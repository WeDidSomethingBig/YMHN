from pydantic.v1 import BaseSettings

class Settings(BaseSettings):
    MINIO_ENDPOINT: str
    MINIO_ACCESS_KEY: str
    MINIO_SECRET_KEY: str
    MINIO_SECURE: bool = False
    UPSTAGE_API_KEY: str
    BASE_URL: str
    RECEIPT_BUCKET_NAME: str
    CASTING_BUCKET_NAME: str

    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"

settings = Settings()