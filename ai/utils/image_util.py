import base64
import requests

def encode_image_from_url_to_base64(image_url: str) -> str:
    response = requests.get(image_url)
    response.raise_for_status()
    return base64.b64encode(response.content).decode("utf-8")

def image_from_url_to_bytes(image_url: str) -> str:
    response = requests.get(image_url)
    response.raise_for_status()
    from io import BytesIO
    return BytesIO(response.content)