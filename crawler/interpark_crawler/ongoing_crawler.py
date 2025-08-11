import re, uuid
from datetime import datetime, timedelta
from io import BytesIO
import json
from models.performance_info import PerformanceInfo, SessionCasting, CastingInfo

import requests
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
from utils.db import MySQLConnection
from utils.minio_util import MinioClient

from config import AI_ENDPOINT


class InterparkOngoingCrawler:
    BASE_URL = "https://tickets.interpark.com"

    def __init__(self, minio_client: MinioClient, db_conn: MySQLConnection, genre: str):
        self.minio_client = minio_client
        self.db = db_conn
        self.session = requests.Session()
        self.genre = genre
        self.AI_ENDPOINT = AI_ENDPOINT
        self.RANKING_URL = f"{self.BASE_URL}/contents/ranking?genre={self.genre}"
        self.session.headers.update({
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
        })

    def fetch_ranking_page(self):
        response = self.session.get(self.RANKING_URL)
        response.raise_for_status()
        return BeautifulSoup(response.text, 'html.parser')

    def extract_drama_goods_id(self, soup):
        goods_id = []
        json_text = soup.select_one('#__NEXT_DATA__').text
        data = json.loads(json_text)["props"]["pageProps"]["fallback"][
            "@\"/ranking\",\"?period=D&page=1&pageSize=50&rankingTypes=DRAMA\","]

        for drama in data:
            goods_id.append(drama["goodsCode"])

        return goods_id

    def extract_musical_goods_ids(self, soup):
        goods_ids = []
        items = soup.select(".responsive-ranking-list_rankingItemInner__mMLxe")
        for item in items:
            img_url = item.select_one("img").get("src", "")
            match = re.search(r'/(\d{8})_p\.gif$', img_url)
            if match:
                goods_ids.append(match.group(1))
        return goods_ids

    def parse_detail_page(self, goods_id):
        detail_url = f"{self.BASE_URL}/goods/{goods_id}"

        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            context = browser.new_context(user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64)...")
            page = context.new_page()
            page.set_viewport_size({"width": 1280, "height": 800})

            page.goto(detail_url)
            page.wait_for_timeout(5000)

            page.wait_for_selector('.prdTitle', timeout=15000)
            title = page.locator('.prdTitle').inner_text()

            info_item = page.locator('.infoItem')

            infotext = info_item.nth(1).locator('.infoText').inner_text()

            if "~" in infotext:
                open_start_date, open_end_date = [s.strip() for s in infotext.split("~")]
                if open_end_date == "오픈런":
                    open_end_date = "2099.12.31"
            else:
                open_start_date = open_end_date = infotext.strip()

            start_date_obj = datetime.strptime(open_start_date, "%Y.%m.%d")
            ticketing_date_obj = start_date_obj - timedelta(days=7)
            ticketing_date = ticketing_date_obj.strftime("%Y.%m.%d")

            target = page.locator('.contentTitle', has_text="할인정보")
            sibling = target.locator('xpath=following-sibling::*[1]')

            img_tags = sibling.locator('img')
            count = img_tags.count()

            info_images = []
            for i in range(count):
                src = img_tags.nth(i).get_attribute('src')
                if src:
                    if src.startswith('//'):
                        info_images.append(
                            self.minio_client.upload_webp('open', 'https:' + src, 90))
                    else:
                        info_images.append(self.minio_client.upload_webp('open', src, 90))

            target = page.locator('.contentTitle.false', has_text="공연상세 / 캐스팅일정")
            sibling = target.locator('xpath=following-sibling::*[1]')
            img_tags = sibling.locator('p > strong > img')
            count = img_tags.count()

            sessions = []
            for i in range(count - 1, -1, -1):
                src = img_tags.nth(i).get_attribute('src')
                if src and src.startswith('//'):
                    object_name, is_casting = self.is_casting_image("https:" + src)
                    if not is_casting:
                        continue
                    sessions = self.extract_data(object_name)
                    break

            performance_info = PerformanceInfo(
                title=title,
                ticketing_date=ticketing_date,
                open_start_date=open_start_date,
                open_end_date=open_end_date,
                info_images=info_images,
                sessions=sessions
            )

            self.insert_to_database(performance_info)

            browser.close()

    def extract_title(self, title: str):
        api_url = f"{self.AI_ENDPOINT}/title?title={title}"
        res = requests.get(api_url)
        res.raise_for_status()
        response = json.loads(res.json())

        return response.get("title")

    def extract_data(self, object_name: str):
        api_url = f"{AI_ENDPOINT}/ocr/casting/?object_name={object_name}"
        res = requests.get(api_url)
        res.raise_for_status()
        response = json.loads(res.json())

        sessions = []
        try:
            result = response.get("result")
            character_name = result.get("characterName")
            sessions_data = result.get("sessions", [])

            for session in sessions_data:
                datetime = session.get("datetime", "")
                actor_name = session.get("actorName", [])

                castings_list = []

                for idx, actor in enumerate(actor_name):
                    role_index = idx if idx < len(character_name) else len(character_name) - 1
                    casting = CastingInfo(
                        actor=actor,
                        role=character_name[role_index],
                        priority=idx + 1
                    )
                    castings_list.append(casting)

                session_casting = SessionCasting(
                    datetime=datetime,
                    castings=castings_list
                )

                sessions.append(session_casting)
        except Exception as err:
            print(f"[{object_name}]파싱 오류: " + err)
            return []

        return sessions

    def is_casting_image(self, src: str):
        object_name = f"casting/{uuid.uuid4()}.jpg"
        response = requests.get(src, stream=True)
        if response.status_code == 200:
            image_data = BytesIO(response.content)
            self.minio_client.upload_file("ymhn", object_name, image_data)
        api_url = f"{AI_ENDPOINT}/ocr/image/?object_name={object_name}"

        res = requests.get(api_url)
        res.raise_for_status()
        response = json.loads(res.json())

        is_casting = response.get("is_casting")
        return object_name, is_casting

    def run(self):
        soup = self.fetch_ranking_page()

        goods_id = []
        if self.genre == "MUSICAL":
            goods_ids = self.extract_musical_goods_ids(soup)
        else:
            goods_ids = self.extract_drama_goods_id(soup)

        for goods_id in goods_ids:
            self.parse_detail_page(goods_id)

    def insert_to_database(self, performance_info: PerformanceInfo):
        title = self.extract_title(performance_info.title)
        start_date = performance_info.open_start_date.replace('.', '-') + "%"

        select_query = """
            SELECT id FROM performance
            WHERE name LIKE %s
                AND start_datetime LIKE %s
            LIMIT 1
        """

        self.db.cursor.execute(select_query, (f"%{title}%", start_date))
        result = self.db.cursor.fetchone()

        if result:
            performance_id = result[0]

            select_max_round_query = """
                SELECT IFNULL(MAX(round_num), 0)
                FROM round
                WHERE performance_id = %s
            """
            self.db.cursor.execute(select_max_round_query, (performance_id,))
            max_round_num = self.db.cursor.fetchone()[0]

            insert_query = """
                    INSERT INTO round (
                        performance_id,
                        open_start,
                        open_end,
                        round_num,
                        ticketing_datetime,
                        created_at,
                        updated_at,
                        is_deleted
                    ) VALUES (%s, %s, %s, %s, %s, NOW(), NOW(), False)
                """

            self.db.cursor.execute(insert_query, (
                performance_id,
                performance_info.open_start_date.replace('.', '-'),
                performance_info.open_end_date.replace('.', '-'),
                max_round_num + 1,
                performance_info.ticketing_date,
            ))

            self.db.conn.commit()

            round_id = self.db.cursor.lastrowid

            round_info_img_insert_query = """
                INSERT INTO round_open_images (
                    round_id,
                    open_info_img
                ) VALUES (%s, %s)
            """

            for img in performance_info.info_images:
                self.db.cursor.execute(round_info_img_insert_query, (
                    round_id,
                    img
                ))

            self.db.conn.commit()

            session_insert_query = """
                INSERT INTO session (
                    performance_id,
                    round_id,
                    datetime,
                    created_at,
                    updated_at,
                    is_deleted    
                ) VALUES (%s, %s, %s, NOW(), NOW(), False)
            """

            casting_insert_query = """
                INSERT INTO cast (
                    priority,
                    created_at,
                    session_id,
                    updated_at,
                    actor,
                    role_name,
                    is_deleted
                ) VALUES (%s, NOW(), %s, NOW(), %s, %s, False)
            """

            for session in performance_info.sessions:
                session_datetime = session.datetime
                self.db.cursor.execute(session_insert_query, (performance_id, round_id, session_datetime))
                self.db.conn.commit()

                session_id = self.db.cursor.lastrowid

                for casting in session.castings:
                    self.db.cursor.execute(casting_insert_query,
                                           (casting.priority, session_id, casting.actor, casting.role))

                self.db.conn.commit()

        print(f"{title} 삽입 완료")
