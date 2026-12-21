"""Sector exploration and deep-dive research endpoints."""

from fastapi import APIRouter, Depends, Query

from app.api.deps import get_sector_service
from app.sectors.schemas import (
    SectorCatalogResponse,
    SectorDetail,
    SectorRelationshipsResponse,
    SectorSummary,
)
from app.sectors.service import SectorService, SortOption

router = APIRouter(prefix="/api/sectors", tags=["Sectors"])


@router.get(
    "",
    response_model=list[SectorSummary],
    summary="List published sectors",
)
def list_sectors(
    q: str | None = Query(default=None, max_length=120, description="Search term"),
    category: str | None = Query(default=None, max_length=100, description="Filter by category"),
    macro_sector: str | None = Query(
        default=None, max_length=100, description="Filter by canonical macro-sector"
    ),
    region: str | None = Query(default=None, max_length=100, description="Filter by region"),
    sort: SortOption = Query(default="featured", description="Sort order"),
    offset: int = Query(default=0, ge=0, description="Pagination offset"),
    limit: int = Query(default=50, ge=1, le=100, description="Maximum items to return"),
    service: SectorService = Depends(get_sector_service),
) -> list[SectorSummary]:
    """Return sector summaries supporting search, filtering, sorting, and pagination."""
    return service.list_sector_summaries(
        q=q,
        category=category,
        macro_sector=macro_sector,
        region=region,
        sort=sort,
        offset=offset,
        limit=limit,
    )


@router.get(
    "/catalog",
    response_model=SectorCatalogResponse,
    summary="Get paginated sector catalog with facets and insights",
)
def get_sector_catalog(
    q: str | None = Query(default=None, max_length=120, description="Search term"),
    category: str | None = Query(default=None, max_length=100, description="Filter by category"),
    macro_sector: str | None = Query(
        default=None, max_length=100, description="Filter by canonical macro-sector"
    ),
    region: str | None = Query(default=None, max_length=100, description="Filter by region"),
    sort: SortOption = Query(default="featured", description="Sort order"),
    offset: int = Query(default=0, ge=0, description="Pagination offset"),
    limit: int = Query(default=20, ge=1, le=100, description="Maximum items to return"),
    service: SectorService = Depends(get_sector_service),
) -> SectorCatalogResponse:
    """Return paginated sectors alongside filter facets, planned roadmap, and key insights."""
    return service.get_catalog(
        q=q,
        category=category,
        macro_sector=macro_sector,
        region=region,
        sort=sort,
        offset=offset,
        limit=limit,
    )


@router.get(
    "/{slug}/relationships",
    response_model=SectorRelationshipsResponse,
    summary="Get canonical industry relationships and linked companies",
)
def get_sector_relationships(
    slug: str,
    service: SectorService = Depends(get_sector_service),
) -> SectorRelationshipsResponse:
    """Return structured cross-industry relationships without duplicating full research."""
    return service.get_sector_relationships(slug)


@router.get(
    "/{slug}",
    response_model=SectorDetail,
    summary="Get full sector analysis by slug",
)
def get_sector_detail(
    slug: str,
    service: SectorService = Depends(get_sector_service),
) -> SectorDetail:
    """Return the complete 12-section guided analysis for a sector."""
    return service.get_sector_detail(slug)
