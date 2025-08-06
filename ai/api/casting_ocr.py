from fastapi import APIRouter
from service.ocr_service import casting_image_processing

router = APIRouter()


@router.get("/")
async def casting_ocr(object_name: str):
    return await casting_image_processing(object_name)
