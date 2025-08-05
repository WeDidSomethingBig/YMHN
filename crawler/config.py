import os
from dotenv import load_dotenv

load_dotenv()

KOPIS_API_KEY = os.getenv("KOPIS_API_KEY")
X_USERNAME = os.getenv("X_USERNAME")
X_EMAIL = os.getenv("X_EMAIL")
X_PASSWORD = os.getenv("X_PASSWORD")

DB_HOST = os.getenv("DB_HOST")
DB_USER = os.getenv("DB_USER")
DB_PASSWORD = os.getenv("DB_PASSWORD")
DB_NAME = os.getenv("DB_NAME")

AI_ENDPOINT = os.getenv("AI_ENDPOINT")