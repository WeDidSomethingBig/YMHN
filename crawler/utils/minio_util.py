from minio import Minio
from minio.error import S3Error


class MinioClient:
    def __init__(self, endpoint, access_key, secret_key, secure=False):
        try:
            self.client = Minio(
                endpoint=endpoint,
                access_key=access_key,
                secret_key=secret_key,
                secure=secure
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
