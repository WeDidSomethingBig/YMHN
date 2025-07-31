from fastapi import APIRouter
from service.ocr_service import process_ocr
from core.config import settings
from models.schema import casting_schema

router = APIRouter()


@router.get("/")
async def receipt_ocr(object_name: str):
    return await process_ocr(object_name, settings.CASTING_BUCKET_NAME, casting_schema)
