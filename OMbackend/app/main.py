import logging

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from slowapi.errors import RateLimitExceeded

from app.core.config import ALLOWED_ORIGINS
from app.core.limiter import limiter
from app.routers import health, users
from app.services.github.exceptions import GitHubError

logger = logging.getLogger(__name__)

app = FastAPI(
    title="OctoMind API",
    description="Backend API for GitHub insights",
    version="0.1.0",
)
app.state.limiter = limiter


def error_response(status_code: int, code: str, message: str) -> JSONResponse:
    return JSONResponse(
        status_code=status_code,
        content={"error": {"code": code, "message": message}},
    )


# Registrato prima di CORSMiddleware, che resta il più esterno:
# così anche gli errori imprevisti hanno gli header CORS.
@app.middleware("http")
async def unexpected_error_middleware(request: Request, call_next):
    try:
        return await call_next(request)
    except Exception:
        logger.exception("Unexpected error")
        return error_response(500, "INTERNAL_ERROR", "Internal error")


app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=False,
    allow_methods=["GET"],
)


@app.exception_handler(GitHubError)
async def github_error_handler(request: Request, exc: GitHubError):
    return error_response(exc.status_code, exc.code, exc.message)


@app.exception_handler(RequestValidationError)
async def validation_error_handler(request: Request, exc: RequestValidationError):
    return error_response(422, "INVALID_USERNAME", "Invalid GitHub username")


@app.exception_handler(RateLimitExceeded)
async def rate_limit_handler(request: Request, exc: RateLimitExceeded):
    return error_response(429, "TOO_MANY_REQUESTS", "Too many requests")


app.include_router(health.router)
app.include_router(users.router)
