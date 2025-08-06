TITLE_PROCESSING_RESPONSE_FORMAT = {
    "type": "json_schema",
    "json_schema": {
        "name": "musical_title_extraction",
        "strict": True,
        "schema": {
            "type": "object",
            "properties": {
                "title": {
                    "type": "string",
                    "description": "The most likely musical or play title extracted from the input text."
                }
            },
            "required": ["title"]
        }
    }
}

IS_CASTING_RESPONSE_FORMAT = {
    "type": "json_schema",
    "json_schema": {
        "name": "casting_image_check",
        "strict": True,
        "schema": {
            "type": "object",
            "properties": {
                "is_casting": {
                    "type": "boolean",
                    "description": "Whether the text is from a casting schedule image."
                }
            },
            "required": ["is_casting"]
        }
    }
}

CASTING_IMAGE_PROCESSING_RESPONSE_FORMAT = {
    "type": "json_schema",
    "json_schema": {
        "name": "casting_image_and_info",
        "strict": True,
        "schema": {
            "type": "object",
            "properties": {
                "result": {
                    "type": "object",
                    "description": "Casting information extracted from the image.",
                    "properties": {
                        "characterName": {
                            "type": "array",
                            "items": {"type": "string"},
                            "description": "List of character names in order."
                        },
                        "sessions": {
                            "type": "array",
                            "items": {
                                "type": "object",
                                "properties": {
                                    "datetime": {
                                        "type": "string",
                                        "description": "Date and time of the performance in 2025, e.g., '2025-MM-DD HH:MM:SS'"
                                    },
                                    "actorName": {
                                        "type": "array",
                                        "items": {"type": "string"},
                                        "description": "List of actor's name in order."
                                    }
                                },
                                "required": ["datetime", "actorName"]
                            },
                            "description": "List of performance sessions with casting details."
                        }
                    },
                    "required": ["characterName", "sessions"]
                }
            },
            "required": ["result"]
        }
    }
}