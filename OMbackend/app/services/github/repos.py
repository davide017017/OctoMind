from app.services.github._client import github_get
from app.services.github.exceptions import GitHubReposNotFound

PER_PAGE = 100
MAX_PAGES = 5
MAX_FETCHED_REPOS = PER_PAGE * MAX_PAGES
MAX_LISTED_REPOS = 100


def fetch_repos(username: str) -> list[dict]:
    """Repo ordinate per stelle, fino a MAX_FETCHED_REPOS."""
    raw = []
    for page in range(1, MAX_PAGES + 1):
        items = github_get(
            f"/users/{username}/repos",
            GitHubReposNotFound,
            params={"per_page": PER_PAGE, "page": page, "sort": "pushed"},
        )
        raw.extend(items)
        if len(items) < PER_PAGE:
            break

    # GitHub non offre l'ordinamento per stelle su questo endpoint.
    raw.sort(key=lambda repo: repo["stargazers_count"], reverse=True)

    return [
        {
            "name": repo["name"],
            "full_name": repo["full_name"],
            "description": repo["description"],
            "stars": repo["stargazers_count"],
            "language": repo["language"],
            "fork": repo["fork"],
            "repo_url": repo["html_url"],
        }
        for repo in raw
    ]
