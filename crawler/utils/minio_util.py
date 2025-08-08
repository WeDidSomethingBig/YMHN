from minio import Minio
from minio.error import S3Error
from config import MINIO_ENDPOINT, MINIO_ACCESS_KEY, MINIO_SECRET_KEY, \
    MINIO_SECURE


class MinioClient:
    def __init__(self):
        try:
            self.client = Minio(
                endpoint=MINIO_ENDPOINT,
                access_key=MINIO_ACCESS_KEY,
                secret_key=MINIO_SECRET_KEY,
                secure=MINIO_SECURE.lower() == 'true'
            )
            self.client.list_buckets()
        except S3Error as err:
            print("❌ MinIO 연결 실패:", err)
            raise

    def upload_file(self, bucket_name, object_name, data, content_type="application/octet-stream"):
        try:
            self.client.put_object(
                bucket_name=bucket_name,
                object_name=object_name,
                data=data,
                length=data.getbuffer().nbytes,
                content_type=content_type
            )
        except S3Error as err:
            print("❌ 업로드 실패:", err)
            raise
