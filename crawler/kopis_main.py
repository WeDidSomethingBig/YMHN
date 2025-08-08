from utils.db import MySQLConnection
from kopis_crawler.crawler import KopisCrawler
from config import DB_HOST, DB_USER, DB_PASSWORD, DB_NAME
from utils.minio_util import MinioClient


def main():
    minio_client = MinioClient()

    db_conn = MySQLConnection(
        host=DB_HOST,
        user=DB_USER,
        password=DB_PASSWORD,
        database=DB_NAME,
    )

    crawler = KopisCrawler(db_conn, minio_client)
    crawler.fetch_performance('GGGA')
    crawler.fetch_performance_rank('GGGA')
    crawler.fetch_performance('AAAA')
    crawler.fetch_performance_rank('AAAA')

    db_conn.close()


if __name__ == "__main__":
    main()
