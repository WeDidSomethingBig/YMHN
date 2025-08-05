import re, uuid
from datetime import datetime, timedelta
from dataclasses import field, dataclass
from io import BytesIO
import json
from typing import List

import requests
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright
from utils.db import MySQLConnection
from utils.minio_util import MinioClient


@dataclass
class CastingInfo:
    actor: str
    role: str
    priority: int


@dataclass
class SessionCasting:
    datetime: str
    castings: List[CastingInfo] = field(default_factory=list)


@dataclass
class PerformanceInfo:
    title: str
    ticketing_date: str
    open_start_date: str
    open_end_date: str
    place: str
    info_images: List[str] = field(default_factory=list)
    sessions: List[SessionCasting] = field(default_factory=list)


class TicketlinkOngoingCrawler:
    BASE_URL = "https://tickets.interpark.com"
    RANKING_URL = f"{BASE_URL}/contents/ranking?genre=MUSICAL"

    def __init__(self, minio_client: MinioClient, db_conn: MySQLConnection):
        self.minio_client = minio_client
        self.db = db_conn
        self.session = requests.Session()
        self.session.headers.update({
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
        })

    def fetch_ranking_page(self):
        response = self.session.get(self.RANKING_URL)
        response.raise_for_status()
        return BeautifulSoup(response.text, 'html.parser')

    def extract_goods_ids(self, soup):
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
            browser = p.chromium.launch(headless=False)
            page = browser.new_page()
            page.goto(detail_url)
            page.wait_for_timeout(5000)

            title = page.locator('.prdTitle').inner_text()

            info_item = page.locator('.infoItem')

            infotext = info_item.nth(1).locator('.infoText').inner_text()
            open_start_date, open_end_date = [s.strip() for s in infotext.split("~")]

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
                    info_images.append(src)

            target = page.locator('.contentTitle.false', has_text="공연상세 / 캐스팅일정")
            sibling = target.locator('xpath=following-sibling::*[1]')
            img_tags = sibling.locator('p > strong > img')
            count = img_tags.count()

            castings = []
            for i in range(count - 1, -1, -1):
                src = img_tags.nth(i).get_attribute('src')
                if src and src.startswith('//'):
                    object_name, is_casting = self.is_casting_image("https:" + src)
                    if not is_casting:
                        continue
                    castings = self.extract_data(object_name)
                    break

            print(castings)

            # performance_info = PerformanceInfo(
            #     title=title,
            #     ticketing_date=ticketing_date,
            #     open_start_date=open_start_date,
            #     open_end_date=open_end_date,
            #     info_images=info_images,
            #     castings=castings
            # )
            #
            # print(performance_info)
            # self.insert_to_database(performance_info)

            browser.close()

    def extract_title(self, title: str):
        api_url = f"http://localhost:3710/title?title={title}"

        res = requests.get(api_url)
        res.raise_for_status()
        response = json.loads(res.json())

        return response.get("title")

    def extract_data(self, object_name: str):
        api_url = f"http://localhost:3710/ocr/casting?object_name={object_name}"

        res = requests.get(api_url)
        res.raise_for_status()
        response = res.json()
        print(response)
        return response

    def is_casting_image(self, src: str):
        object_name = f"{uuid.uuid4()}.jpg"
        response = requests.get(src, stream=True)
        if response.status_code == 200:
            image_data = BytesIO(response.content)
            self.minio_client.upload_file("ymhn", object_name, image_data)
        api_url = f"http://localhost:3710/ocr/image?object_name={object_name}"

        res = requests.get(api_url)
        res.raise_for_status()
        response = json.loads(res.json())

        print(response)
        is_casting = response.get("is_casting")
        return object_name, is_casting



    def run(self):
        soup = self.fetch_ranking_page()
        goods_ids = self.extract_goods_ids(soup)
        for goods_id in goods_ids:
            self.parse_detail_page(goods_id)

    def insert_to_database(self, performance_info: PerformanceInfo):
        title = "%" + self.extract_title(performance_info.title) + "%"
        start_date = performance_info.open_start_date.replace('.', '-') + "%"

        select_query = """
            SELECT id FROM performance
            WHERE name LIKE %s
                AND start_datetime LIKE %s
            LIMIT 1
        """

        self.db.cursor.execute(select_query, (title, start_date))
        result = self.db.cursor.fetchone()

        if result:
            performance_id = result[0]
            print(performance_id)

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
                        updated_at
                    ) VALUES (%s, %s, %s, %s, %s, NOW(), NOW())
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

            session_insert_query = """
                INSERT INTO session (
                    performance_id,
                    round_id,
                    datetime,
                    created_at,
                    updated_at
                ) VALUES (%s, %s, %s, NOW(), NOW())
            """

            casting_insert_query = """
                INSERT INTO casting (
                    priority,
                    created_at,
                    session_id,
                    updated_at,
                    actor,
                    role_name,
                ) VALUES (%s, NOW(), %s, NOW(), %s, %s)
            """

            for casting in performance_info.castings:
                session_datetime = casting.date.replace('.', '-')
                self.db.cursor.execute(session_insert_query, (performance_id, round_id, session_datetime))
                self.db.conn.commit()

                session_id = self.db.cursor.lastrowid


if __name__ == "__main__":
    crawler = TicketlinkOngoingCrawler()
    crawler.run()
