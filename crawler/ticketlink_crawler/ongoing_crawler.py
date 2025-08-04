import re, uuid
from datetime import datetime, timedelta
from dataclasses import field, dataclass
from io import BytesIO

import requests
from bs4 import BeautifulSoup
from playwright.sync_api import sync_playwright

from utils.minio_util import MinioClient


@dataclass
class CastingInfo:
    date: str
    day_of_week: str
    role: str
    actor: str
    priority: int


@dataclass
class PerformanceInfo:
    title: str
    ticketing_date: str
    open_start_date: str
    open_end_date: str
    info_images: list[str] = field(default_factory=list)
    castings: list[CastingInfo] = field(default_factory=list)


class TicketlinkOngoingCrawler():
    BASE_URL = "https://tickets.interpark.com"
    RANKING_URL = f"{BASE_URL}/contents/ranking?genre=MUSICAL"

    def __init__(self, minio_client: MinioClient):
        self.minio_client = minio_client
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

            infotext = page.locator('.infoItem').nth(1).locator('.infoText').inner_text()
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

            cast_images = ""
            for i in range(count - 1, -1, -1):
                src = img_tags.nth(i).get_attribute('src')
                if src and src.startswith('//') and self.is_casting_image("https:" + src):
                    cast_images = src
                    break

            performance_info = PerformanceInfo(
                title=title,
                ticketing_date=ticketing_date,
                open_start_date=open_start_date,
                open_end_date=open_end_date,
                info_images=info_images,
                castings=[],
            )

            browser.close()

    def is_casting_image(self, src: str):
        object_name = f"{uuid.uuid4()}.jpg"
        print(src)
        print(object_name)
        response = requests.get(src, stream=True)
        if response.status_code == 200:
            image_data = BytesIO(response.content)
            self.minio_client.upload_file("ymhn", object_name, image_data)
        return True

    def run(self):
        soup = self.fetch_ranking_page()
        goods_ids = self.extract_goods_ids(soup)
        for goods_id in goods_ids:
            self.parse_detail_page(goods_id)


if __name__ == "__main__":
    crawler = TicketlinkOngoingCrawler()
    crawler.run()
