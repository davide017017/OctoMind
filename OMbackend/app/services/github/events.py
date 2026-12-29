from app.services.github._client import github_get
from app.services.github.exceptions import GitHubEventsNotFound


def get_github_events(username: str) -> list[dict]:
    events = github_get(
        f"/users/{username}/events/public",
        GitHubEventsNotFound,
        params={"per_page": 10},
    )

    return [
        {
            "type": event["type"],
            "repo": event["repo"]["name"] if event.get("repo") else None,
            "created_at": event["created_at"],
        }
        for event in events
    ]
