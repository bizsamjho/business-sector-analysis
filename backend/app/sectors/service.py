"""Sector domain service handling search, filtering, sorting, and pagination."""

import re
from typing import Literal

from app.core.exceptions import InvalidInputError, ResourceNotFoundError
from app.sectors.repository import (
    InMemorySectorRepository,
    SectorRepository,
    build_summary,
    extract_insights,
)
from app.sectors.schemas import (
    SectorCatalogResponse,
    SectorDetail,
    SectorRelationshipsResponse,
    SectorSummary,
)

SortOption = Literal[
    "featured",
    "name",
    "-name",
    "reviewed_at",
    "-reviewed_at",
    "reading_time",
    "-reading_time",
]

SLUG_PATTERN = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")


def _matches_query(sector: SectorDetail, query: str) -> bool:
    needle = query.strip().lower()
    if not needle:
        return True
    segment_text = " ".join(
        f"{seg.name} {seg.short_label} {' '.join(seg.subcategories)}"
        for seg in sector.analysis.segment_profiles
    )
    haystack = " ".join(
        [
            sector.name,
            sector.tagline,
            sector.summary,
            sector.macro_sector,
            sector.canonical_macro_sector,
            sector.parent_sector,
            sector.industry_group,
            sector.category,
            sector.region,
            sector.what_it_does,
            sector.why_it_matters,
            " ".join(sector.tags),
            " ".join(sector.key_trends),
            " ".join(sector.analysis.functional_route),
            segment_text,
        ]
    ).lower()
    return needle in haystack


def _normalize_key(value: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", value.strip().lower()).strip("-")


def _sort_sectors(items: list[SectorDetail], sort: SortOption) -> list[SectorDetail]:
    if sort == "featured":
        return items
    if sort == "name":
        return sorted(items, key=lambda s: s.name.lower())
    if sort == "-name":
        return sorted(items, key=lambda s: s.name.lower(), reverse=True)
    if sort == "reading_time":
        return sorted(items, key=lambda s: s.reading_time_minutes)
    if sort == "-reading_time":
        return sorted(items, key=lambda s: s.reading_time_minutes, reverse=True)
    if sort == "reviewed_at":
        return sorted(items, key=lambda s: str(s.last_reviewed_date or ""))
    if sort == "-reviewed_at":
        return sorted(items, key=lambda s: str(s.last_reviewed_date or ""), reverse=True)
    return items


class SectorService:
    """Application service for discovering and reading sector research."""

    def __init__(self, repository: SectorRepository) -> None:
        self._repository = repository

    def _filter_and_sort(
        self,
        *,
        q: str | None = None,
        category: str | None = None,
        macro_sector: str | None = None,
        region: str | None = None,
        sort: SortOption = "featured",
    ) -> tuple[list[SectorDetail], list[SectorDetail]]:
        all_sectors = self._repository.list_all()
        filtered = all_sectors
        if q:
            filtered = [item for item in filtered if _matches_query(item, q)]
        if category:
            cat_lower = category.strip().lower()
            filtered = [item for item in filtered if item.category.lower() == cat_lower]
        if macro_sector:
            macro_norm = _normalize_key(macro_sector)
            filtered = [
                item
                for item in filtered
                if _normalize_key(item.canonical_macro_sector or item.macro_sector) == macro_norm
                or _normalize_key(item.macro_sector) == macro_norm
            ]
        if region:
            reg_lower = region.strip().lower()
            filtered = [item for item in filtered if item.region.lower() == reg_lower]
        return all_sectors, _sort_sectors(filtered, sort)

    def list_sector_summaries(
        self,
        *,
        q: str | None = None,
        category: str | None = None,
        macro_sector: str | None = None,
        region: str | None = None,
        sort: SortOption = "featured",
        offset: int = 0,
        limit: int = 50,
    ) -> list[SectorSummary]:
        _, filtered = self._filter_and_sort(
            q=q,
            category=category,
            macro_sector=macro_sector,
            region=region,
            sort=sort,
        )
        page = filtered[offset : offset + limit]
        return [build_summary(item) for item in page]

    def get_catalog(
        self,
        *,
        q: str | None = None,
        category: str | None = None,
        macro_sector: str | None = None,
        region: str | None = None,
        sort: SortOption = "featured",
        offset: int = 0,
        limit: int = 20,
    ) -> SectorCatalogResponse:
        all_sectors, filtered = self._filter_and_sort(
            q=q,
            category=category,
            macro_sector=macro_sector,
            region=region,
            sort=sort,
        )
        total = len(filtered)
        page = filtered[offset : offset + limit]
        categories = sorted({item.category for item in all_sectors})
        regions = sorted({item.region for item in all_sectors})
        return SectorCatalogResponse(
            items=[build_summary(item) for item in page],
            total=total,
            offset=offset,
            limit=limit,
            has_more=(offset + limit) < total,
            categories=categories,
            regions=regions,
            upcoming_sectors=self._repository.list_upcoming(),
            insights=extract_insights(all_sectors),
        )

    def get_sector_detail(self, slug: str) -> SectorDetail:
        cleaned = slug.strip().lower()
        if not cleaned or len(cleaned) > 100 or not SLUG_PATTERN.match(cleaned):
            raise InvalidInputError(
                "Invalid sector identifier. Use lowercase letters, numbers, and hyphens only."
            )
        sector = self._repository.get_by_slug(cleaned)
        if sector is None:
            raise ResourceNotFoundError("Sector not found")
        return sector

    def get_sector_relationships(self, slug: str) -> SectorRelationshipsResponse:
        """Return canonical taxonomy, cross-industry links, and related companies."""
        sector = self.get_sector_detail(slug)
        return SectorRelationshipsResponse(
            sector_slug=sector.slug,
            sector_name=sector.name,
            canonical_macro_sector=sector.canonical_macro_sector or sector.macro_sector,
            functional_route=sector.analysis.functional_route,
            relationships=sector.analysis.related_industries,
            related_company_slugs=sector.related_company_slugs,
        )


# Backwards-compatible functional helpers for any existing direct imports.
_default_service = SectorService(InMemorySectorRepository())


def list_sectors() -> list[dict[str, object]]:
    return [item.model_dump(mode="json") for item in _default_service.list_sector_summaries()]


def get_sector(slug: str) -> dict[str, object] | None:
    try:
        return _default_service.get_sector_detail(slug).model_dump(mode="json")
    except (ResourceNotFoundError, InvalidInputError):
        return None
