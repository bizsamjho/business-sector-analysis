"""Database-backed sector content endpoint with TTL caching and fast seed fallback."""

import time

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.orm import Session

from app.core.config import Settings, get_settings
from app.db.models import (
    SectorEntityProfileRecord,
    SectorMetricRecord,
    SectorSegmentRecord,
    SectorTimelineEventRecord,
)
from app.db.session import get_db_session
from app.pharmaceuticals.seed import (
    build_pharmaceuticals_snapshot,
    seed_pharmaceuticals_if_empty,
)

router = APIRouter(prefix="/api/sectors", tags=["Sectors"])

CACHE_TTL_SECONDS = 60 * 10  # 10 minutes
_content_cache: dict[str, tuple[float, "SectorContentResponse"]] = {}


def clear_sector_content_cache(slug: str | None = None) -> None:
    """Clear cached sector content (for invalidation on updates or tests)."""
    if slug is None:
        _content_cache.clear()
    else:
        _content_cache.pop(slug, None)


class SectorMetricOut(BaseModel):
    metric_group: str
    metric_key: str
    label: str
    value_numeric: str | None = None
    unit: str
    reporting_period: str
    data_classification: str
    source_label: str
    source_url: str
    note: str = ""


class SectorSegmentOut(BaseModel):
    segment_type: str
    item_key: str
    title: str
    subtitle: str
    summary: str
    source_label: str
    sort_order: int
    details_payload: dict[str, object] = Field(default_factory=dict)


class SectorTimelineOut(BaseModel):
    event_date_label: str
    category: str
    title: str
    summary: str
    affected_segments: str
    source_label: str


class SectorEntityOut(BaseModel):
    entity_slug: str
    name: str
    ticker: str
    category: str
    reporting_period: str
    reporting_basis: str
    source_label: str
    profile_payload: dict[str, object] = Field(default_factory=dict)


class SectorContentResponse(BaseModel):
    sector_slug: str
    source_mode: str = "empty"
    cached: bool = False
    metrics: list[SectorMetricOut] = Field(default_factory=list)
    segments: list[SectorSegmentOut] = Field(default_factory=list)
    timeline_events: list[SectorTimelineOut] = Field(default_factory=list)
    entity_profiles: list[SectorEntityOut] = Field(default_factory=list)


@router.get(
    "/{slug}/content",
    response_model=SectorContentResponse,
    summary="Get cached DB-backed metrics, segments, timeline, and entity profiles",
)
def read_sector_content(
    slug: str,
    db: Session = Depends(get_db_session),
    settings: Settings = Depends(get_settings),
) -> SectorContentResponse:
    """Return normalized DB content with 10-minute TTL cache and strict production rules."""
    now = time.monotonic()
    hit = _content_cache.get(slug)
    if hit is not None and (now - hit[0]) < CACHE_TTL_SECONDS:
        return hit[1].model_copy(update={"cached": True})

    db_available = True
    try:
        if slug == "pharmaceuticals":
            seed_pharmaceuticals_if_empty(db)
        metrics_rows = db.scalars(
            select(SectorMetricRecord)
            .where(SectorMetricRecord.sector_slug == slug)
            .order_by(SectorMetricRecord.metric_group, SectorMetricRecord.id)
        ).all()
        segment_rows = db.scalars(
            select(SectorSegmentRecord)
            .where(SectorSegmentRecord.sector_slug == slug)
            .order_by(SectorSegmentRecord.segment_type, SectorSegmentRecord.sort_order)
        ).all()
        timeline_rows = db.scalars(
            select(SectorTimelineEventRecord)
            .where(SectorTimelineEventRecord.sector_slug == slug)
            .order_by(SectorTimelineEventRecord.sort_order, SectorTimelineEventRecord.id)
        ).all()
        entity_rows = db.scalars(
            select(SectorEntityProfileRecord)
            .where(SectorEntityProfileRecord.sector_slug == slug)
            .order_by(SectorEntityProfileRecord.category, SectorEntityProfileRecord.name)
        ).all()
    except SQLAlchemyError as exc:
        db.rollback()
        db_available = False
        if settings.environment == "production" and settings.storage_backend == "database":
            raise HTTPException(
                status_code=503,
                detail="Sector content database is currently unavailable.",
            ) from exc
        metrics_rows = []
        segment_rows = []
        timeline_rows = []
        entity_rows = []

    if db_available and (metrics_rows or segment_rows or timeline_rows or entity_rows):
        response = SectorContentResponse(
            sector_slug=slug,
            source_mode="database",
            cached=False,
            metrics=[
                SectorMetricOut(
                    metric_group=m.metric_group,
                    metric_key=m.metric_key,
                    label=m.label,
                    value_numeric=m.value_numeric,
                    unit=m.unit,
                    reporting_period=m.reporting_period,
                    data_classification=m.data_classification,
                    source_label=m.source_label,
                    source_url=m.source_url,
                    note=m.note,
                )
                for m in metrics_rows
            ],
            segments=[
                SectorSegmentOut(
                    segment_type=s.segment_type,
                    item_key=s.item_key,
                    title=s.title,
                    subtitle=s.subtitle,
                    summary=s.summary,
                    source_label=s.source_label,
                    sort_order=s.sort_order,
                    details_payload=s.details_payload,
                )
                for s in segment_rows
            ],
            timeline_events=[
                SectorTimelineOut(
                    event_date_label=t.event_date_label,
                    category=t.category,
                    title=t.title,
                    summary=t.summary,
                    affected_segments=t.affected_segments,
                    source_label=t.source_label,
                )
                for t in timeline_rows
            ],
            entity_profiles=[
                SectorEntityOut(
                    entity_slug=e.entity_slug,
                    name=e.name,
                    ticker=e.ticker,
                    category=e.category,
                    reporting_period=e.reporting_period,
                    reporting_basis=e.reporting_basis,
                    source_label=e.source_label,
                    profile_payload=e.profile_payload,
                )
                for e in entity_rows
            ],
        )
        # Never cache fallback responses returned because of a transient DB error
        if db_available:
            _content_cache[slug] = (now, response)
        return response

    # Fast backend-owned fallback if DB tables aren't yet created or reachable in dev
    if slug == "pharmaceuticals":
        snap = build_pharmaceuticals_snapshot()
        response = SectorContentResponse(
            sector_slug=slug,
            source_mode="backend_seed",
            cached=False,
            metrics=[SectorMetricOut(**m) for m in snap["metrics"]],
            segments=[SectorSegmentOut(**s) for s in snap["segments"]],
            timeline_events=[SectorTimelineOut(**t) for t in snap["timeline_events"]],
            entity_profiles=[SectorEntityOut(**e) for e in snap["entity_profiles"]],
        )
        # Never cache fallback responses returned because of a transient DB error
        if db_available:
            _content_cache[slug] = (now, response)
        return response

    return SectorContentResponse(sector_slug=slug, source_mode="empty", cached=False)
