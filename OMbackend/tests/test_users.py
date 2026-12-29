import httpx
import pytest

from tests.conftest import make_repo


@pytest.mark.parametrize("username", ["a_b", "a%20b", "%2E%2E", "a" * 40, "a%3Fb"])
def test_invalid_username(client, github, username):
    response = client.get(f"/users/{username}/summary")

    assert response.status_code == 422
    assert response.json()["error"]["code"] == "INVALID_USERNAME"
    assert github.calls == []


@pytest.mark.parametrize(
    ("github_status", "status", "code"),
    [
        (404, 404, "GITHUB_USER_NOT_FOUND"),
        (401, 502, "GITHUB_AUTH_FAILED"),
        (429, 503, "GITHUB_RATE_LIMITED"),
        (500, 502, "GITHUB_ERROR"),
    ],
)
def test_github_errors(client, github, github_status, status, code):
    github.status = github_status
    response = client.get("/users/octocat")

    assert response.status_code == status
    assert response.json()["error"]["code"] == code
    assert "secret detail" not in response.text


@pytest.mark.parametrize(
    ("error", "status"),
    [
        (httpx.ConnectTimeout("internal"), 504),
        (httpx.ConnectError("internal"), 502),
        (RuntimeError("internal"), 500),
    ],
)
def test_failures_are_json_with_cors(client, github, error, status):
    github.error = error
    response = client.get("/users/octocat")

    assert response.status_code == status
    assert "internal" not in response.text
    assert set(response.json()["error"]) == {"code", "message"}
    assert (
        response.headers["access-control-allow-origin"]
        == "https://octomind.netlify.app"
    )
    assert "access-control-allow-credentials" not in response.headers


def test_repos_sorted_by_stars(client, github):
    response = client.get("/users/octocat/repos")

    assert [r["stars"] for r in response.json()] == [9, 5, 1]


def test_summary_complete(client, github):
    stats = client.get("/users/octocat/summary").json()["stats"]

    assert stats == {
        "total_repos": 3,
        "total_stars": 15,
        "counted_repos": 3,
        "partial": False,
    }


def test_summary_partial_over_page_limit(client, github):
    github.user["public_repos"] = 620
    github.repos = [make_repo(str(n), 1) for n in range(620)]
    data = client.get("/users/octocat/summary").json()

    assert len(data["repos"]) == 100
    assert data["stats"] == {
        "total_repos": 620,
        "total_stars": 500,
        "counted_repos": 500,
        "partial": True,
    }


def test_rate_limit(client, github):
    responses = [client.get("/users/octocat") for _ in range(31)]

    assert responses[-2].status_code == 200
    assert responses[-1].status_code == 429
    assert responses[-1].json()["error"]["code"] == "TOO_MANY_REQUESTS"
