from fastapi import APIRouter
from service.ocr_service import process_ocr
from models.schema import receipt_schema

router = APIRouter()


@router.get("/")
async def receipt_ocr(object_name: str):
    return await process_ocr(object_name, receipt_schema)
