class GitHubError(Exception):
    status_code = 502
    code = "GITHUB_ERROR"
    message = "GitHub returned an unexpected response"


class GitHubUserNotFound(GitHubError):
    status_code = 404
    code = "GITHUB_USER_NOT_FOUND"
    message = "GitHub user not found"


class GitHubReposNotFound(GitHubError):
    status_code = 404
    code = "GITHUB_REPOS_NOT_FOUND"
    message = "GitHub repositories not found"


class GitHubEventsNotFound(GitHubError):
    status_code = 404
    code = "GITHUB_EVENTS_NOT_FOUND"
    message = "GitHub events not found"


class GitHubTimeout(GitHubError):
    status_code = 504
    code = "GITHUB_TIMEOUT"
    message = "GitHub did not respond in time"


class GitHubUnreachable(GitHubError):
    code = "GITHUB_UNREACHABLE"
    message = "GitHub is unreachable"


class GitHubAuthFailed(GitHubError):
    code = "GITHUB_AUTH_FAILED"
    message = "GitHub authentication failed"


class GitHubRateLimited(GitHubError):
    status_code = 503
    code = "GITHUB_RATE_LIMITED"
    message = "GitHub rate limit reached, try again later"
