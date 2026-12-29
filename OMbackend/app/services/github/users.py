from app.services.github._client import github_get
from app.services.github.exceptions import GitHubUserNotFound


def get_github_user(username: str) -> dict:
    data = github_get(f"/users/{username}", GitHubUserNotFound)

    return {
        "login": data["login"],
        "name": data["name"],
        "avatar_url": data["avatar_url"],
        "public_repos": data["public_repos"],
        "followers": data["followers"],
        "following": data["following"],
        "profile_url": data["html_url"],
    }
