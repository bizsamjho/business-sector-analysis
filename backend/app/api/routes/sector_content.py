"""Database-backed sector content endpoint (metrics, timeline, entity profiles)."""

from fastapi import APIRouter, Depends
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.models import (
    SectorEntityProfileRecord,
    SectorMetricRecord,
    SectorTimelineEventRecord,
)
from app.db.session import get_db_session

router = APIRouter(prefix="/api/sectors", tags=["Sectors"])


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
    metrics: list[SectorMetricOut] = Field(default_factory=list)
    timeline_events: list[SectorTimelineOut] = Field(default_factory=list)
    entity_profiles: list[SectorEntityOut] = Field(default_factory=list)


@router.get(
    "/{slug}/content",
    response_model=SectorContentResponse,
    summary="Get DB-backed metrics, timeline events, and entity profiles for a sector",
)
def read_sector_content(
    slug: str,
    db: Session = Depends(get_db_session),
) -> SectorContentResponse:
    """Return normalized DB content explicitly reporting source_mode='database' or 'empty'."""
    metrics_rows = db.scalars(
        select(SectorMetricRecord)
        .where(SectorMetricRecord.sector_slug == slug)
        .order_by(SectorMetricRecord.metric_group, SectorMetricRecord.id)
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

    has_data = bool(metrics_rows or timeline_rows or entity_rows)
    return SectorContentResponse(
        sector_slug=slug,
        source_mode="database" if has_data else "empty",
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
