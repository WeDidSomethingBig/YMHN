import json, requests
from openai import OpenAI
from utils.minio_util import get_presigned_url
from utils.image_util import encode_image_from_url_to_base64, image_from_url_to_bytes
from core.config import settings
from models.response_format import TITLE_PROCESSING_RESPONSE_FORMAT, IS_CASTING_RESPONSE_FORMAT, \
    CASTING_IMAGE_PROCESSING_RESPONSE_FORMAT
from models.prompt import TITLE_PROCESSING_SYSTEM_PROMPT, IS_CASTING_IMAGE_SYSTEM_PROMPT, \
    CASTING_IMAGE_PROCESSING_SYSTEM_PROMPT

UPSTAGE_API_KEY = settings.UPSTAGE_API_KEY
BASE_URL = settings.BASE_URL
MIME_TYPE = "application/pdf"

client = OpenAI(
    base_url=BASE_URL,
    api_key=UPSTAGE_API_KEY
)

chat_client = OpenAI(
    base_url="https://api.upstage.ai/v1",
    api_key=UPSTAGE_API_KEY
)


async def call_chat_client(system_prompt: str, user_input: str, response_format: dict) -> str:
    messages = [
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": user_input}
    ]
    response = chat_client.chat.completions.create(
        model="solar-pro2",
        messages=messages,
        response_format=response_format
    )
    return response.choices[0].message.content


async def image_ocr_upstage(object_name: str):
    presigned_url = get_presigned_url(settings.BUCKET_NAME, object_name)
    image_bytes = image_from_url_to_bytes(presigned_url)
    url = "https://api.upstage.ai/v1/document-digitization"
    headers = {"Authorization": f"Bearer {UPSTAGE_API_KEY}"}
    files = {"document": ("image.jpg", image_bytes)}
    data = {"model": "ocr"}

    response = requests.post(url, headers=headers, files=files, data=data)
    return response.json().get("text")


async def title_processing(title: str):
    return call_chat_client(TITLE_PROCESSING_SYSTEM_PROMPT, title, TITLE_PROCESSING_RESPONSE_FORMAT)


def is_casting_image(text: str) -> bool:
    return call_chat_client(IS_CASTING_IMAGE_SYSTEM_PROMPT, f"OCR text:\n{text}", IS_CASTING_RESPONSE_FORMAT)


async def casting_image_processing(object_name: str):
    text = await image_ocr_upstage(object_name)
    return call_chat_client(CASTING_IMAGE_PROCESSING_SYSTEM_PROMPT, f"OCR text:\n{text}",
                            CASTING_IMAGE_PROCESSING_RESPONSE_FORMAT)


async def process_ocr(object_name: str, json_schema: dict):
    presigned_url = get_presigned_url(settings.BUCKET_NAME, object_name)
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
