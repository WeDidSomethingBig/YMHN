receipt_schema = {
    "name": "receipt_schema",
    "description": "Schema representing the structured data extracted from a ticket reservation receipt.",
    "schema": {
        "type": "object",
        "properties": {
            "title": {
                "type": "string",
                "description": "The name of the performance or show. Avoid including brackets such as <, >, [, ]. Ex: 'The Phantom of the Opera'"
            },
            "seat": {
                "type": "string",
                "description": "Detailed seat information, such as section, row, and seat number. Ex: '1F A12'"
            },
            "code": {
                "type": "string",
                "description": "Reservation or ticket number. Ex: 'ABC123456'"
            },
            "name": {
                "type": "string",
                "description": "The name of the person who made the reservation. Ex: 'Kim Minji'"
            },
            "discount_type": {
                "type": "string",
                "description": "The type of discount applied to the ticket. Ex: 'Student discount', 'Membership discount'"
            },
            "datetime": {
                "type": "string",
                "description": "Date and time of the performance in the format YYYY-MM-DD'T'HH:mm:ss. Ex: '2025.08.12T19:00:00'"
            },
            "phone_tail": {
                "type": "string",
                "description": "The last four digits of the phone number used for reservation, typically for verification. Ex: '1234'"
            }
        },
        "required": ["title", "seat", "code", "name", "datetime"]
    }
}


casting_schema = {
    "name": "document_schema",
    "schema": {
        "type": "object",
        "properties": {
            "characterName": {
                "type": "array",
                "items": {
                    "type": "string"
                },
                "description": "List of character names in the order they appear in the image."
            },
            "castingSchedule": {
                "type": "array",
                "items": {
                    "type": "object",
                    "properties": {
                        "performanceDate": {
                            "type": "string",
                            "description": "Date of the performance in the format 'YYYY-MM-DD'."
                        },
                        "dayOfWeek": {
                            "type": "string",
                            "description": "Day of the week for the performance."
                        },
                        "performanceTime": {
                            "type": "string",
                            "description": "Time of the performance (e.g., '19:30')."
                        },
                        "actorName": {
                            "type": "array",
                            "items": {
                                "type": "string"
                            },
                            "description": "List of actor names matched to the characters in the same order as 'characterName'."
                        }
                    },
                    "required": ["performanceDate", "dayOfWeek", "performanceTime", "actorName"]
                },
                "description": "List of casting schedules, each with date, day, time, and actors in order."
            }
        },
        "required": ["characterName", "castingSchedule"]
    }
}
