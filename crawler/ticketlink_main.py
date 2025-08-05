import os
from dotenv import load_dotenv

from ticketlink_crawler.ongoing_crawler import TicketlinkOngoingCrawler
from utils.minio_util import MinioClient
from utils.db import MySQLConnection


def main():
    load_dotenv()

    minio_endpoint = os.getenv('MINIO_ENDPOINT')
    minio_access_key = os.getenv('MINIO_ACCESS_KEY')
    minio_secret_key = os.getenv('MINIO_SECRET_KEY')
    minio_secure = os.getenv('MINIO_SECURE', 'false').lower() == 'true'

    minio_client = MinioClient(
        minio_endpoint,
        minio_access_key,
        minio_secret_key,
        minio_secure
    )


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

    ticketlink_ongoing_crawler = TicketlinkOngoingCrawler(minio_client, db_conn)
    ticketlink_ongoing_crawler.run()


if __name__ == "__main__":
    main()
