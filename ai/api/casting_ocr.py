from fastapi import APIRouter
from service.ocr_service import process_casting_image

router = APIRouter()


@router.get("/")
async def casting_ocr(object_name: str):
    return await process_casting_image(object_name)
