import uuid
from PIL import Image, ImageDraw, ImageFont
from minio import Minio
from minio.error import S3Error
from config import MINIO_ENDPOINT, MINIO_ACCESS_KEY, MINIO_SECRET_KEY, MINIO_SECURE
from io import BytesIO
import requests


class MinioClient:
    def __init__(self):
        self._session = None
        self.MAX_WEBP_DIMENSION = 16383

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

    def generate_placeholder(self, target_size):
        img = Image.new("RGB", target_size, (240, 240, 240))
        draw = ImageDraw.Draw(img)
        text = "No Image"
        font_size = 36
        try:
            font = ImageFont.truetype("arial.ttf", font_size)
        except:
            font = ImageFont.load_default()
        bbox = draw.textbbox((0, 0), text, font=font)
        text_width = bbox[2] - bbox[0]
        text_height = bbox[3] - bbox[1]
        draw.text(((target_size[0] - text_width) // 2,
                   (target_size[1] - text_height) // 2),
                  text, fill=(100, 100, 100), font=font)
        return img

    from typing import Optional, Tuple
    def upload_webp(
            self,
            prefix: str,
            src: str,
            quality: int = 70,
            target_size: Optional[Tuple[int, int]] = None,
            keep_original_ratio: bool = True
    ):
        object_name = f"{prefix}/{uuid.uuid4()}.webp"

        session = getattr(self, "_session", None) or requests.session()
        self._session = session

        if not src or not src.strip():
            img = self.generate_placeholder(target_size or (480, 720))
        else:
            response = session.get(src, timeout=5)
            if response.status_code != 200:
                return None
            original_data = BytesIO(response.content)
            img = Image.open(original_data).convert("RGB")

        if keep_original_ratio:
            if img.width > self.MAX_WEBP_DIMENSION or img.height > self.MAX_WEBP_DIMENSION:
                scale = min(self.MAX_WEBP_DIMENSION / img.width, self.MAX_WEBP_DIMENSION / img.height)
                new_size = (int(img.width * scale), int(img.height * scale))
                img = img.resize(new_size, Image.Resampling.LANCZOS)
        else:
            if not target_size:
                raise ValueError("target_size must be specified when keep_original_ratio=False")

            img.thumbnail(target_size, Image.Resampling.LANCZOS)

            background = Image.new("RGB", target_size, (255, 255, 255))
            offset = (
                (target_size[0] - img.width) // 2,
                (target_size[1] - img.height) // 2
            )
            background.paste(img, offset)
            img = background

        # WebP 저장
        webp_buffer = BytesIO()
        img.save(webp_buffer, format="WEBP", quality=quality)
        webp_buffer.seek(0)
        self.upload_file("ymhn", object_name, webp_buffer)

        return object_name



