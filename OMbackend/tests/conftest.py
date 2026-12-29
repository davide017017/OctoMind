import os

os.environ["GITHUB_TOKEN"] = ""
os.environ["ALLOWED_ORIGINS"] = "https://octomind.netlify.app"

import httpx
import pytest
from fastapi.testclient import TestClient

from app.core.limiter import limiter
from app.main import app

USER = {
    "login": "octocat",
    "name": "Octocat",
    "avatar_url": "https://example.com/a.png",
    "public_repos": 3,
    "followers": 1,
    "following": 2,
    "html_url": "https://github.com/octocat",
}


def make_repo(name: str, stars: int, language: str | None = "Python") -> dict:
    return {
        "name": name,
        "full_name": f"octocat/{name}",
        "description": None,
        "stargazers_count": stars,
        "language": language,
        "fork": False,
        "html_url": f"https://github.com/octocat/{name}",
    }


class FakeGitHub:
    """Sostituisce httpx.get: nessun test contatta la rete."""

    def __init__(self):
        self.user = dict(USER)
        self.repos = [make_repo("a", 1), make_repo("b", 9), make_repo("c", 5)]
        self.status = 200
        self.error = None
        self.calls = []

    def get(self, url, params=None, **kwargs):
        self.calls.append(url)
        if self.error:
            raise self.error
        if self.status != 200:
            return httpx.Response(self.status, json={"message": "secret detail"})
        if url.endswith("/repos"):
            start = (params["page"] - 1) * params["per_page"]
            return httpx.Response(
                200, json=self.repos[start : start + params["per_page"]]
            )
        if url.endswith("/events/public"):
            return httpx.Response(200, json=[])
        return httpx.Response(200, json=self.user)


@pytest.fixture
def github(monkeypatch):
    fake = FakeGitHub()
    monkeypatch.setattr("app.services.github._client.httpx.get", fake.get)
    return fake


@pytest.fixture
def client():
    limiter.reset()
    return TestClient(app, headers={"Origin": "https://octomind.netlify.app"})
