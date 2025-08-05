from fastapi import FastAPI
from api import receipt_ocr, casting_ocr, image_ocr, title_process
from fastapi.responses import JSONResponse

app = FastAPI(title="OCR Server", version="1.0.0")


@app.get("/health", tags=["Health"])
def health_check():
    return JSONResponse(status_code=200, content={"status": "Server ok"})


app.include_router(receipt_ocr.router, prefix="/ocr/receipt", tags=["Receipt OCR"])
app.include_router(casting_ocr.router, prefix="/ocr/casting", tags=["Casting OCR"])
app.include_router(image_ocr.router, prefix="/ocr/image", tags=["Image OCR"])
app.include_router(title_process.router, prefix="/title", tags=["Title Processing"])
