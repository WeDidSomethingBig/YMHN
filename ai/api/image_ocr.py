from fastapi import APIRouter
from service.ocr_service import image_ocr_upstage, is_casting_image

router = APIRouter()


@router.get("/")
async def image_ocr(object_name: str):
    text = await image_ocr_upstage(object_name)
    return is_casting_image(text)
