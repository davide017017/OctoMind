import os

from dotenv import load_dotenv

load_dotenv()

DEFAULT_ORIGIN = "https://octomind.netlify.app"


def parse_origins(value: str | None) -> list[str]:
    origins = [o.strip().rstrip("/") for o in (value or "").split(",")]
    return [o for o in origins if o] or [DEFAULT_ORIGIN]


GITHUB_TOKEN = (os.getenv("GITHUB_TOKEN") or "").strip()
ALLOWED_ORIGINS = parse_origins(os.getenv("ALLOWED_ORIGINS"))
