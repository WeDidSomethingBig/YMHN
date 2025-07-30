receipt_schema = {
    "name": "document_schema",
    "schema": {
        "type": "object",
        "properties": {
            "title": {"type": "string", "description": "공연명 (뮤지컬, 공연 등의 장르 설명과 제목을 감싸는 <, >, [, ] 제외)"},
            "seat": {"type": "string", "description": "좌석 정보"},
            "code": {"type": "string", "description": "예매 번호"},
            "name": {"type": "string", "description": "예매자 이름"},
            "discount_type": {"type": "string", "description": "할인 정보"},
            "datetime": {"type": "string", "description": "관람일시 (YYYY.MM.DD HH:mm)"}
        }
    }
}
