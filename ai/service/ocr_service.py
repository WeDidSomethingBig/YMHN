import json
from openai import OpenAI
from utils.minio_util import get_presigned_url
from utils.image_util import encode_image_from_url_to_base64
from core.config import settings

UPSTAGE_API_KEY = settings.UPSTAGE_API_KEY
BASE_URL = settings.BASE_URL
MIME_TYPE = "application/pdf"

client = OpenAI(
    base_url=BASE_URL,
    api_key=UPSTAGE_API_KEY
)


async def process_ocr(object_name: str, bucket_name: str, json_schema: dict):
    presigned_url = get_presigned_url(bucket_name, object_name)
    base64_encoded = encode_image_from_url_to_base64(presigned_url)

    extraction_response = client.chat.completions.create(
        model="information-extract",
        messages=[{
            "role": "user",
            "content": [
                {
                    "type": "image_url",
                    "image_url": {"url": f"data:{MIME_TYPE};base64,{base64_encoded}"},
                }
            ],
        }],
        response_format={
            "type": "json_schema",
            "json_schema": json_schema
        }
    )
    return json.loads(extraction_response.choices[0].message.content)
