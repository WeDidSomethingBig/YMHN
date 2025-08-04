import os
from dotenv import load_dotenv

from ticketlink_crawler.ongoing_crawler import TicketlinkOngoingCrawler
from utils.minio_util import MinioClient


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

    ticketlink_ongoing_crawler = TicketlinkOngoingCrawler(minio_client)
    ticketlink_ongoing_crawler.run()


if __name__ == "__main__":
    main()
