import os
from dotenv import load_dotenv
from utils.db import MySQLConnection
from kopis_crawler.crawler import KopisCrawler

def main():
    load_dotenv()

    db_host = os.getenv('DB_HOST')
    db_user = os.getenv('DB_USER')
    db_password = os.getenv('DB_PASSWORD')
    db_name = os.getenv('DB_NAME')

    db_conn = MySQLConnection(
        host=db_host,
        user=db_user,
        password=db_password,
        database=db_name
    )

    crawler = KopisCrawler(db_conn)
    crawler.fetch_performance('GGGA')
    crawler.fetch_performance_rank('GGGA')
    crawler.fetch_performance('AAAA')
    crawler.fetch_performance_rank('AAAA')

    db_conn.close()

if __name__ == "__main__":
    main()
