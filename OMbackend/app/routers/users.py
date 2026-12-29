from collections import Counter
from typing import Annotated

from fastapi import APIRouter, Path, Request

from app.core.limiter import limiter
from app.services.github import (
    MAX_FETCHED_REPOS,
    MAX_LISTED_REPOS,
    fetch_repos,
    get_github_events,
    get_github_user,
)

router = APIRouter()

Username = Annotated[str, Path(pattern=r"^[A-Za-z0-9-]{1,39}$")]


MAX_LANGUAGES = 5


def top_languages(repos: list[dict]) -> list[dict]:
    counts = Counter(r["language"] for r in repos if r["language"])
    return [
        {"language": language, "repos": count}
        for language, count in counts.most_common(MAX_LANGUAGES)
    ]


@router.get("/users/{username}")
@limiter.limit("30/minute")
def get_user(request: Request, username: Username):
    return get_github_user(username)


@router.get("/users/{username}/repos")
@limiter.limit("30/minute")
def get_user_repos(request: Request, username: Username):
    return fetch_repos(username)[:MAX_LISTED_REPOS]


@router.get("/users/{username}/summary")
@limiter.limit("30/minute")
def get_user_summary(request: Request, username: Username):
    user = get_github_user(username)
    repos = fetch_repos(username)
    events = get_github_events(username)

    return {
        "user": user,
        "repos": repos[:MAX_LISTED_REPOS],
        "events": events,
        "stats": {
            "total_repos": user["public_repos"],
            "total_stars": sum(r["stars"] for r in repos),
            "top_languages": top_languages(repos),
            "counted_repos": len(repos),
            "partial": MAX_FETCHED_REPOS <= len(repos) < user["public_repos"],
        },
    }
