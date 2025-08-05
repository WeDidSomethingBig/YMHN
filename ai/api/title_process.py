from fastapi import APIRouter
from service.ocr_service import title_processing

router = APIRouter()


@router.get("/")
async def receipt_ocr(title: str):
    return await title_processing(title)
