import uuid

import requests
from PIL import Image, ImageDraw, ImageFont

from config import KOPIS_API_KEY
from bs4 import BeautifulSoup

from utils.db import MySQLConnection
from utils.minio_util import MinioClient
from io import BytesIO


class KopisCrawler:
    def __init__(self, db_conn: MySQLConnection, minio_client: MinioClient):
        self.base_url = "http://www.kopis.or.kr/openApi/restful"
        self.api_key = KOPIS_API_KEY
        self.db = db_conn
        self.minio = minio_client
        self.headers = {
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7',
            'Accept-Language': 'ko-KR,ko;q=0.9,en-US;q=0.8,en;q=0.7',
            'Cache-Control': 'max-age=0',
            'Connection': 'keep-alive',
            'Upgrade-Insecure-Requests': '1',
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36',
        }

    def fetch_performance(self, catecode):
        cpage = 1
        while True:
            params = {
                'service': self.api_key,
                'stdate': '20230601',
                'eddate': '20290630',
                'cpage': str(cpage),
                'rows': '100',
                'shcate': catecode
            }

            response = requests.get(
                self.base_url + "/pblprfr",
                params=params,
                headers=self.headers,
                verify=False,
            )
            soup = BeautifulSoup(response.text, 'xml')
            performances = soup.find_all('db')

            if not performances:
                print("모든 페이지 조회 완료")
                break

            for perf in performances:
                kopis_id = perf.find('mt20id').text
                if not self.is_registered(kopis_id):
                    print(f"신규 등록: {kopis_id}")
                    self.insert_performance(self.fetch_performance_detail(kopis_id))
                else:
                    print(f"이미 등록되어 있음: {kopis_id}")

            cpage += 1

    def upload_image_to_minio(self, prefix: str, src: str):
        object_name = f"{prefix}/{uuid.uuid4()}.webp"
        target_size = (480, 720)

        if not src.strip():
            img = Image.new("RGB", target_size, (240, 240, 240))  # 회색 배경

            draw = ImageDraw.Draw(img)
            text = "No Image"
            font_size = 36

            try:
                font = ImageFont.truetype("arial.ttf", font_size)
            except:
                font = ImageFont.load_default()

            bbox = draw.textbbox((0, 0), text, font=font)
            text_width = bbox[2] - bbox[0]
            text_height = bbox[3] - bbox[1]

            text_position = (
                (target_size[0] - text_width) // 2,
                (target_size[1] - text_height) // 2,
            )

            draw.text(text_position, text, fill=(100, 100, 100), font=font)

            webp_buffer = BytesIO()
            img.save(webp_buffer, format="WEBP", quality=70)
            webp_buffer.seek(0)
            self.minio.upload_file("ymhn", object_name, webp_buffer)
            return object_name

        response = requests.get(src, stream=True)
        if response.status_code == 200:
            original_data = BytesIO(response.content)
            with Image.open(original_data) as img:
                img = img.convert("RGB")

                target_size = (480, 720)
                img.thumbnail(target_size, Image.Resampling.LANCZOS)

                background = Image.new("RGB", target_size, (255, 255, 255))
                offset = (
                    (target_size[0] - img.width) // 2,
                    (target_size[1] - img.height) // 2
                )
                background.paste(img, offset)

                webp_buffer = BytesIO()
                img.save(webp_buffer, format="WEBP", quality=70)
                webp_buffer.seek(0)
                self.minio.upload_file("ymhn", object_name, webp_buffer)

        return object_name

    def fetch_performance_detail(self, kopis_id):
        detail_url = f"{self.base_url}/pblprfr/{kopis_id}"
        params = {
            'service': self.api_key,
        }

        response = requests.get(detail_url, params=params, headers=self.headers, verify=False)

        soup = BeautifulSoup(response.content, 'lxml-xml')

        name = soup.find('prfnm').text if soup.find('prfnm') else None
        start_datetime = soup.find('prfpdfrom').text if soup.find('prfpdfrom') else None
        end_datetime = soup.find('prfpdto').text if soup.find('prfpdto') else None
        place = soup.find('fcltynm').text if soup.find('fcltynm') else None
        cast = soup.find('prfcast').text if soup.find('prfcast') else None
        runtime = soup.find('prfruntime').text if soup.find('prfruntime') else None
        enterprise = soup.find('entrpsnm').text if soup.find('entrpsnm') else None
        price = soup.find('pcseguidance').text if soup.find('pcseguidance') else None
        poster = soup.find('poster').text if soup.find('poster') else None
        genre = soup.find('genrenm').text if soup.find('genrenm') else None
        state = PERFORMANCE_STATE_ENUM_MAP.get(soup.find('prfstate').text.strip() if soup.find('prfstate') else None,
                                               None)

        poster = self.upload_image_to_minio("/poster", poster)

        relates = soup.find_all('relate')
        relates_data = []
        for relate in relates:
            relate_name = relate.find('relatenm')
            relate_url = relate.find('relateurl')
            if relate_name and relate_url:
                relates_data.append({
                    'name': relate_name.text.strip(),
                    'url': relate_url.text.strip()
                })

        info_imgs = []
        styurls = soup.find('styurls')
        if styurls:
            for styurl in styurls.find_all('styurl'):
                url = styurl.text.strip()
                if url:
                    info_imgs.append(url)

        return {
            'kopis_id': kopis_id,
            'name': name,
            'start_datetime': start_datetime,
            'end_datetime': end_datetime,
            'place': place,
            'cast': cast,
            'runtime': runtime,
            'enterprise': enterprise,
            'price': price,
            'poster': poster,
            'genre': genre,
            'state': state,
            'info_imgs': info_imgs,
            'relates': relates_data,
        }

    def insert_performance(self, details):
        try:
            insert_performance_query = """
                                       INSERT INTO performance (kopis_id, name, start_datetime, end_datetime, \
                                                                place, cast, runtime, enterprise, price, \
                                                                poster, genre, state, performance_rank)
                                       VALUES (%(kopis_id)s, %(name)s, %(start_datetime)s, %(end_datetime)s, \
                                               %(place)s, %(cast)s, %(runtime)s, %(enterprise)s, %(price)s, \
                                               %(poster)s, %(genre)s, %(state)s, 999999) \
                                       """

            performance_data = {
                k: v for k, v in details.items() if k not in ('relates', 'info_imgs')
            }

            self.db.cursor.execute(insert_performance_query, performance_data)

            performance_id = self.db.cursor.lastrowid
            insert_info_query = """
                                INSERT INTO performance_info_images (performance_id, info_img)
                                VALUES (%s, %s)
                                """
            info_data_to_insert = [(performance_id, img_url) for img_url in details['info_imgs']]
            self.db.cursor.executemany(insert_info_query, info_data_to_insert)

            insert_platform_query = """
                                    INSERT INTO platform (performance_id, link, name)
                                    VALUES (%s, %s, %s) \
                                    """
            platform_data_to_insert = []
            for relate in details['relates']:
                platform_data_to_insert.append((performance_id, relate['url'], relate['name']))

            self.db.cursor.executemany(insert_platform_query, platform_data_to_insert)
            self.db.conn.commit()
        except Exception as e:
            print(e)
            return

    def is_registered(self, kopis_id):
        query = "SELECT 1 FROM performance WHERE kopis_id = %s"
        self.db.cursor.execute(query, (kopis_id,))
        return self.db.cursor.fetchone() is not None

    def fetch_performance_rank(self, catecode):
        params = {
            'service': self.api_key,
            'stdate': '20250628',
            'eddate': '20250728',
            'catecode': catecode
        }

        response = requests.get(
            self.base_url + "/boxoffice",
            params=params,
            headers=self.headers,
            verify=False,
        )
        soup = BeautifulSoup(response.text, 'xml')
        performances = soup.find_all('boxof')

        update_rank_query = """
                            UPDATE performance
                            SET performance_rank = %s
                            WHERE kopis_id = %s \
                            """

        data_to_update = []
        for perf in performances:
            kopis_id = perf.find('mt20id').text
            rank = perf.find('rnum').text
            data_to_update.append((rank, kopis_id))

        self.db.cursor.executemany(update_rank_query, data_to_update)
        self.db.conn.commit()

        print("랭킹 업데이트 완료")


PERFORMANCE_STATE_ENUM_MAP = {
    "공연예정": "UPCOMING",
    "공연중": "ONGOING",
    "공연완료": "ENDED",
    "오픈런": "OPEN_RUN",
    "마감임박": "CLOSING_SOON",
    "리미티드런": "LIMITED_RUN"
}
