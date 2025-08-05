from fastapi import APIRouter
from service.ocr_service import image_ocr_upstage

router = APIRouter()


@router.get("/")
async def image_ocr(object_name: str):
    return await image_ocr_upstage(object_name)
