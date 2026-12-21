"""Domain exceptions and safe HTTP exception handlers."""

import logging

from fastapi import FastAPI, HTTPException, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

logger = logging.getLogger(__name__)


class BizSamjhoError(Exception):
    """Base application exception."""

    status_code: int = 500
    error_code: str = "internal_error"

    def __init__(self, message: str) -> None:
        super().__init__(message)
        self.message = message


class ResourceNotFoundError(BizSamjhoError):
    """Raised when a requested sector or glossary term does not exist."""

    status_code = 404
    error_code = "not_found"


class InvalidInputError(BizSamjhoError):
    """Raised when request input fails domain validation."""

    status_code = 400
    error_code = "invalid_input"


def _error_payload(detail: str, code: str, request_id: str | None = None) -> dict[str, object]:
    payload: dict[str, object] = {
        "detail": detail,
        "error": {"code": code, "message": detail},
    }
    if request_id:
        payload["request_id"] = request_id
    return payload


def register_exception_handlers(app: FastAPI) -> None:
    """Attach consistent, safe exception handlers to the FastAPI app."""

    @app.exception_handler(BizSamjhoError)
    async def handle_domain_error(request: Request, exc: BizSamjhoError) -> JSONResponse:
        request_id = getattr(request.state, "request_id", None)
        return JSONResponse(
            status_code=exc.status_code,
            content=_error_payload(exc.message, exc.error_code, request_id),
        )

    @app.exception_handler(HTTPException)
    async def handle_http_exception(request: Request, exc: HTTPException) -> JSONResponse:
        request_id = getattr(request.state, "request_id", None)
        detail = exc.detail if isinstance(exc.detail, str) else "Request failed"
        code = "not_found" if exc.status_code == 404 else "http_error"
        return JSONResponse(
            status_code=exc.status_code,
            content=_error_payload(detail, code, request_id),
        )

    @app.exception_handler(RequestValidationError)
    async def handle_validation_error(
        request: Request, exc: RequestValidationError
    ) -> JSONResponse:
        request_id = getattr(request.state, "request_id", None)
        fields = [
            {
                "field": ".".join(str(part) for part in err.get("loc", ())),
                "message": err.get("msg", "Invalid value"),
            }
            for err in exc.errors()
        ]
        payload = _error_payload("Invalid request parameters", "validation_error", request_id)
        payload["errors"] = fields
        return JSONResponse(status_code=422, content=payload)

    @app.exception_handler(Exception)
    async def handle_unexpected_error(request: Request, exc: Exception) -> JSONResponse:
        request_id = getattr(request.state, "request_id", None)
        logger.exception("Unhandled server error", extra={"request_id": request_id})
        return JSONResponse(
            status_code=500,
            content=_error_payload(
                "An unexpected error occurred. Please try again later.",
                "internal_error",
                request_id,
            ),
        )
