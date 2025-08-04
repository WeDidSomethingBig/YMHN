from playwright.sync_api import sync_playwright


class TicketlinkCrawler:
    def fetch_upcoming_musicals(self):
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=False)  # 창 안 띄움
            page = browser.new_page(
                user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
            )
            print("시작")

            page.goto(
                "https://tickets.interpark.com/contents/notice",
                wait_until="domcontentloaded"
            )

            page.wait_for_timeout(10000)

            page.click('[aria-label="정렬 필터 열기"]')
            page.click('button:has-text("등록순")')
            page.click('[aria-label="장르 필터 열기"]')
            page.click('button:has-text("뮤지컬")')

            page.wait_for_timeout(5000)

            a_tags = page.locator('[aria-label="상품 리스트"] a')
            count = a_tags.count()

            for i in range(count):
                a_tags = page.locator('[aria-label="상품 리스트"] a')  # 리스트 페이지에서 다시 찾기

                with page.expect_navigation():
                    a_tags.nth(i).click()

                page.wait_for_timeout(5000)

                ticketing_date_element = page.locator('[class*="DetailBooking_scheduleDate"]').last
                ticketing_date = ticketing_date_element.inner_text()

                performance_info_element = page.locator('[class*="DetailInfo_contents"]').first
                performance_info = performance_info_element.inner_text()

                print(ticketing_date)
                print(performance_info)

                # page.click('button:has(span:has-text("예매하러 가기"))')
                page.go_back(wait_until="domcontentloaded")

                page.wait_for_timeout(3000)

            browser.close()
