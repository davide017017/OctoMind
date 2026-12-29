import logging
from typing import Any

import httpx

from app.core.config import GITHUB_TOKEN
from app.services.github.exceptions import (
    GitHubAuthFailed,
    GitHubError,
    GitHubRateLimited,
    GitHubTimeout,
    GitHubUnreachable,
)

logger = logging.getLogger(__name__)

GITHUB_API_URL = "https://api.github.com"


def _is_rate_limited(response: httpx.Response) -> bool:
    if response.status_code == 429:
        return True
    return response.status_code == 403 and (
        response.headers.get("x-ratelimit-remaining") == "0"
        or "retry-after" in response.headers
        or "rate limit" in response.text.lower()
    )


def github_get(
    path: str,
    not_found: type[GitHubError],
    params: dict | None = None,
) -> Any:
    headers = {"Accept": "application/vnd.github+json"}
    if GITHUB_TOKEN:
        headers["Authorization"] = f"Bearer {GITHUB_TOKEN}"

    try:
        response = httpx.get(
            f"{GITHUB_API_URL}{path}",
            headers=headers,
            params=params,
            timeout=5.0,
        )
    except httpx.TimeoutException as exc:
        raise GitHubTimeout() from exc
    except httpx.RequestError as exc:
        raise GitHubUnreachable() from exc

    if response.status_code == 404:
        raise not_found()

    if response.status_code != 200:
        logger.warning("GitHub responded with status %s", response.status_code)
        if response.status_code == 401:
            raise GitHubAuthFailed()
        if _is_rate_limited(response):
            raise GitHubRateLimited()
        raise GitHubError()

    try:
        return response.json()
    except ValueError as exc:
        raise GitHubError() from exc
