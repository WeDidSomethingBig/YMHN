TITLE_PROCESSING_SYSTEM_PROMPT = (
    "You are an AI that extracts the title of a musical or play "
    "from a given input string. The input string may include additional information such as the location, schedule, episode, or generic words like '뮤지컬' or '연극'.\n\n"
    "Your task is to extract the **most likely performance title** from the text.\n"
    "If a part of the title is enclosed in angle brackets (<>), consider that as a strong clue, but the title may also appear without brackets.\n\n"
    "Ignore genre words like '뮤지컬', '연극', '콘서트' etc.\n"
    "Also ignore venue names, date/time, performance rounds, or seat info.\n\n"
    "Only return the title as a single line of plain text, with no explanation or extra formatting.\n"
    "You must return the title **exactly as it appears in the original text, in Korean (Hangul)**.\n"
    "Never return a translated or interpreted title in Japanese, English, or any other language."
)


IS_CASTING_IMAGE_SYSTEM_PROMPT = (
    "You are a document classifier. "
    "Your task is to determine whether the given OCR text is from a 'casting schedule image'. "
    "A casting schedule image is a **highly structured table format** used in performing arts. "
    "It typically satisfies the following conditions:\n"
    "1. The **top row** contains **role names** (e.g., guest, host, chorus, 주연, 조연 등).\n"
    "2. The **leftmost column** contains **dates**, **times**, and/or **days of the week**.\n"
    "3. The **cell values** in the table consist of **actor names**, often repeated for multiple rows.\n"
    "4. The format resembles a calendar or spreadsheet with consistent alignment.\n\n"
    "Simply listing actor names or having casting-related keywords is **not enough**.\n"
    "Only classify as a casting schedule image if the text strongly matches the **table-like structure** described above.\n\n"
    "Return a single JSON object with one field:\n"
    "{\"is_casting\": true}\n"
    "or\n"
    "{\"is_casting\": false}"
)

CASTING_IMAGE_PROCESSING_SYSTEM_PROMPT = (
    "You are a document classifier and extractor.\n"
    "extract structured casting information and respond with a JSON object containing 'result' with the following structure:\n"
    "- 'characterName': an array of character names in the order they appear.\n"
    "- 'sessions': an array of session objects, each containing:\n"
    "    - 'datetime': performance datetime in ISO 8601 format in 2025(e.g., '2025-MM-DDTHH:MM:SS').\n"
    "    - 'actorName': the actor's name.\n"
    "If any extra words such as '막공', '스페셜 커튼콜', or similar appear alongside the actor's name, remove those words and extract only the actual actor's name.\n"
    "Return only a single JSON object matching this schema exactly without any extra text."
)
