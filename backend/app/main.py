"""FastAPI application factory and HTTP middleware configuration."""

import logging
import time
import uuid
from collections.abc import Awaitable, Callable

from fastapi import FastAPI, Request, Response
from fastapi.middleware.cors import CORSMiddleware

from app.api.routes import (
    banking_live,
    companies,
    energy_live,
    glossary,
    health,
    learning,
    sector_content,
    sectors,
)
from app.core.config import Settings, get_settings
from app.core.exceptions import register_exception_handlers
from app.core.logging import configure_logging

logger = logging.getLogger("bizsamjho.http")


def create_app(settings: Settings | None = None) -> FastAPI:
    """Create and configure the FastAPI application instance."""
    active_settings = settings or get_settings()
    configure_logging(
        level=active_settings.log_level,
        use_json=active_settings.environment == "production",
    )

    application = FastAPI(
        title=active_settings.app_name,
        description=(
            f"{active_settings.app_tagline} "
            "Modular API powering plain-language sector research and financial literacy."
        ),
        version=active_settings.app_version,
        docs_url="/docs",
        redoc_url="/redoc",
    )

    application.add_middleware(
        CORSMiddleware,
        allow_origins=active_settings.cors_origins,
        allow_credentials=False,
        allow_methods=active_settings.cors_allow_methods,
        allow_headers=active_settings.cors_allow_headers,
    )

    @application.middleware("http")
    async def request_context_middleware(
        request: Request,
        call_next: Callable[[Request], Awaitable[Response]],
    ) -> Response:
        request_id = request.headers.get("X-Request-ID") or uuid.uuid4().hex[:12]
        request.state.request_id = request_id
        started = time.perf_counter()
        response = await call_next(request)
        duration_ms = round((time.perf_counter() - started) * 1000, 2)
        response.headers["X-Request-ID"] = request_id
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
        logger.info(
            "HTTP request completed",
            extra={
                "request_id": request_id,
                "method": request.method,
                "path": request.url.path,
                "status_code": response.status_code,
                "duration_ms": duration_ms,
            },
        )
        return response

    register_exception_handlers(application)

    application.include_router(health.router)
    application.include_router(energy_live.router)
    application.include_router(banking_live.router)
    application.include_router(learning.router)
    application.include_router(sector_content.router)
    application.include_router(sectors.router)
    application.include_router(glossary.router)
    application.include_router(companies.router)

    return application


app = create_app()
