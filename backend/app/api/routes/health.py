"""Health and readiness probe endpoints."""

from fastapi import APIRouter, Depends
from fastapi.responses import JSONResponse

from app.api.deps import get_company_service, get_glossary_service, get_sector_service
from app.companies.service import CompanyService
from app.core.config import Settings, get_settings
from app.db.session import check_database_connection
from app.glossary.service import GlossaryService
from app.sectors.service import SectorService

router = APIRouter(tags=["Health"])


@router.get("/api/health", summary="Liveness check")
def health() -> dict[str, str]:
    """Return minimal liveness status (preserved for backwards compatibility)."""
    return {"status": "ok"}


@router.get("/api/health/ready", summary="Readiness diagnostics")
def readiness(
    settings: Settings = Depends(get_settings),
    sector_service: SectorService = Depends(get_sector_service),
    glossary_service: GlossaryService = Depends(get_glossary_service),
    company_service: CompanyService = Depends(get_company_service),
) -> JSONResponse:
    """Report application readiness and storage connectivity (503 if DB unreachable)."""
    db_status = "not_required"
    if settings.storage_backend == "database":
        db_status = "connected" if check_database_connection() else "unreachable"

    if db_status == "unreachable":
        return JSONResponse(
            status_code=503,
            content={
                "status": "degraded",
                "version": settings.app_version,
                "environment": settings.environment,
                "storage_backend": settings.storage_backend,
                "database": db_status,
                "sectors_loaded": 0,
                "glossary_terms_loaded": 0,
                "companies_loaded": 0,
            },
        )

    sectors_count = len(sector_service.list_sector_summaries(limit=100))
    glossary_count = glossary_service.list_terms().total
    companies_count = len(company_service.list_companies())
    return JSONResponse(
        status_code=200,
        content={
            "status": "ok",
            "version": settings.app_version,
            "environment": settings.environment,
            "storage_backend": settings.storage_backend,
            "database": db_status,
            "sectors_loaded": sectors_count,
            "glossary_terms_loaded": glossary_count,
            "companies_loaded": companies_count,
        },
    )
