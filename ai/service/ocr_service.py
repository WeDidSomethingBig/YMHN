import json, requests
from openai import OpenAI
from utils.minio_util import get_presigned_url
from utils.image_util import encode_image_from_url_to_base64, image_from_url_to_bytes
from core.config import settings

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


async def image_ocr_upstage(object_name: str):
    presigned_url = get_presigned_url(settings.BUCKET_NAME, object_name)
    image_bytes = image_from_url_to_bytes(presigned_url)
    url = "https://api.upstage.ai/v1/document-digitization"
    headers = {"Authorization": f"Bearer {UPSTAGE_API_KEY}"}
    files = {"document": ("image.jpg", image_bytes)}
    data = {"model": "ocr"}

    response = requests.post(url, headers=headers, files=files, data=data)
    return is_casting_image(response.json().get("text"))


async def title_processing(title: str):
    response_format = {
        "type": "json_schema",
        "json_schema": {
            "name": "musical_title_extraction",
            "strict": True,
            "schema": {
                "type": "object",
                "properties": {
                    "title": {
                        "type": "string",
                        "description": "The most likely musical or play title extracted from the input text."
                    }
                },
                "required": ["title"]
            }
        }
    }

    messages = [
        {
            "role": "system",
            "content": (
                "You are an AI that extracts the title of a musical or play "
                "from a given input string. The input string may include additional information such as the location, schedule, episode, or generic words like '뮤지컬' or '연극'.\n\n"
                "Your task is to extract the **most likely performance title** from the text.\n"
                "If a part of the title is enclosed in angle brackets (<>), consider that as a strong clue, but the title may also appear without brackets.\n\n"
                "Ignore genre words like '뮤지컬', '연극', '콘서트' etc.\n"
                "Also ignore venue names, date/time, performance rounds, or seat info.\n\n"
                "Only return the title as a single line of plain text, with no explanation or extra formatting.\n"
            )
        },
        {
            "role": "user",
            "content": f"{title}"
        }
    ]

    response = chat_client.chat.completions.create(
        model="solar-pro2",
        messages=messages,
        response_format=response_format
    )

    return response.choices[0].message.content


def is_casting_image(text: str) -> bool:
    messages = [
        {
            "role": "system",
            "content": (
                "You are a document classifier. "
                "Your task is to determine whether the given OCR text is from a 'casting schedule image'. "
                "A casting schedule image typically contains actor names, performance dates, and showtimes. "
                "It may repeat dates or actor names, and often includes terms such as 'casting schedule', '캐스팅', or similar. "
                "Return a single JSON object with one field:\n\n"
                "{\"is_casting\": true}\n"
                "or\n"
                "{\"is_casting\": false}"
            )
        },
        {
            "role": "user",
            "content": f"OCR text:\n{text}"
        }
    ]

    response_format = {
        "type": "json_schema",
        "json_schema": {
            "name": "casting_image_check",
            "strict": True,
            "schema": {
                "type": "object",
                "properties": {
                    "is_casting": {
                        "type": "boolean",
                        "description": "Whether the text is from a casting schedule image."
                    }
                },
                "required": ["is_casting"]
            }
        }
    }

    response = chat_client.chat.completions.create(
        model="solar-pro2",
        messages=messages,
        response_format=response_format
    )

    return response.choices[0].message.content


async def process_casting_image(object_name: str):
    text = image_ocr_upstage(object_name)

    messages = [
        {
            "role": "system",
            "content": (
                "You are a document classifier and extractor.\n"
                "extract structured casting information and respond with a JSON object containing 'result' with the following structure:\n"
                "- 'characterName': an array of character names in the order they appear.\n"
                "- 'sessions': an array of session objects, each containing:\n"
                "    - 'datetime': performance datetime in ISO 8601 format (e.g., 'YYYY-MM-DDTHH:MM:SS').\n"
                "    - 'castings': an array of casting objects, each with:\n"
                "        - 'actorName': the actor's name.\n"
                "        - 'role': the character name.\n"
                "        - 'priority': the order of the actor within the session (integer).\n\n"
                "Return only a single JSON object matching this schema exactly without any extra text."
            )
        },
        {
            "role": "user",
            "content": f"OCR text:\n{text}"
        }
    ]

    response_format = {
        "type": "json_schema",
        "json_schema": {
            "name": "casting_image_and_info",
            "strict": True,
            "schema": {
                "type": "object",
                "properties": {
                    "result": {
                        "type": "object",
                        "description": "Casting information extracted from the image.",
                        "properties": {
                            "characterName": {
                                "type": "array",
                                "items": {"type": "string"},
                                "description": "List of character names in order."
                            },
                            "sessions": {
                                "type": "array",
                                "items": {
                                    "type": "object",
                                    "properties": {
                                        "datetime": {
                                            "type": "string",
                                            "description": "Date and time of the performance in ISO 8601 format, e.g., 'YYYY-MM-DDTHH:MM:SS'"
                                        },
                                        "castings": {
                                            "type": "array",
                                            "items": {
                                                "type": "object",
                                                "properties": {
                                                    "actorName": {
                                                        "type": "string",
                                                        "description": "Actor name"
                                                    },
                                                    "role": {
                                                        "type": "string",
                                                        "description": "Role name"
                                                    },
                                                    "priority": {
                                                        "type": "integer",
                                                        "description": "Priority order"
                                                    }
                                                },
                                                "required": ["actorName", "role", "priority"]
                                            },
                                            "description": "List of castings for this session."
                                        }
                                    },
                                    "required": ["datetime", "castings"]
                                },
                                "description": "List of performance sessions with casting details."
                            }
                        },
                        "required": ["characterName", "sessions"]
                    }
                },
                "required": ["result"]
            }
        }
    }

    response = chat_client.chat.completions.create(
        model="solar-pro2",
        messages=messages,
        response_format=response_format
    )

    return response.choices[0].message.content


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
