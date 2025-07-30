from minio import Minio
from core.config import settings
from datetime import timedelta

minio_client = Minio(
    endpoint=settings.MINIO_ENDPOINT,
    access_key=settings.MINIO_ACCESS_KEY,
    secret_key=settings.MINIO_SECRET_KEY,
    secure=settings.MINIO_SECURE,
)

def get_presigned_url(bucket_name: str, object_name: str, expiry_seconds: int = 3600) -> str:
    return minio_client.presigned_get_object(
        bucket_name=bucket_name,
        object_name=object_name,
        expires=timedelta(seconds=expiry_seconds)
    )
