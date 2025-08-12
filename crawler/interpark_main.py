from interpark_crawler.ongoing_crawler import InterparkOngoingCrawler
from utils.minio_util import MinioClient
from utils.db import MySQLConnection
from config import DB_HOST, DB_USER, DB_PASSWORD, DB_NAME


def main():
    minio_client = MinioClient()

    db_conn = MySQLConnection(
        host=DB_HOST,
        user=DB_USER,
        password=DB_PASSWORD,
        database=DB_NAME,
    )

    interpark_musical_crawler = InterparkOngoingCrawler(minio_client, db_conn, "MUSICAL")
    interpark_musical_crawler.run()
    interpark_drama_crawler = InterparkOngoingCrawler(minio_client, db_conn, "DRAMA")
    interpark_drama_crawler.run()


if __name__ == "__main__":
    main()
