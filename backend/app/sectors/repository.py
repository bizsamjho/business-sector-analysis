"""Sector repository interface and concrete implementations."""

from typing import Protocol

from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.db.models import SectorRecord
from app.sectors.data import SECTORS, UPCOMING_SECTORS
from app.sectors.schemas import SectorDetail, SectorInsight, SectorSummary, UpcomingSector


def _to_summary(detail: SectorDetail) -> SectorSummary:
    return SectorSummary.model_validate(detail.model_dump(exclude={"analysis"}))


class SectorRepository(Protocol):
    """Data-access contract separating domain services from storage backends."""

    def list_all(self) -> list[SectorDetail]: ...

    def get_by_slug(self, slug: str) -> SectorDetail | None: ...

    def list_upcoming(self) -> list[UpcomingSector]: ...


class InMemorySectorRepository:
    """Default zero-database repository backed by curated Python data modules."""

    def __init__(
        self,
        raw_sectors: list[dict[str, object]] | None = None,
        raw_upcoming: list[dict[str, str]] | None = None,
    ) -> None:
        source = SECTORS if raw_sectors is None else raw_sectors
        upcoming_source = UPCOMING_SECTORS if raw_upcoming is None else raw_upcoming
        self._sectors = [SectorDetail.model_validate(item) for item in source]
        self._by_slug = {sector.slug: sector for sector in self._sectors}
        self._upcoming = [UpcomingSector.model_validate(item) for item in upcoming_source]

    def list_all(self) -> list[SectorDetail]:
        return list(self._sectors)

    def get_by_slug(self, slug: str) -> SectorDetail | None:
        return self._by_slug.get(slug)

    def list_upcoming(self) -> list[UpcomingSector]:
        return list(self._upcoming)


class SQLAlchemySectorRepository:
    """PostgreSQL/SQLite repository built on SQLAlchemy 2.x ORM models."""

    def __init__(self, session: Session) -> None:
        self._session = session

    def _record_to_detail(self, record: SectorRecord) -> SectorDetail:
        analysis_dict = dict(record.analysis_payload)
        if record.sources:
            analysis_dict["sources"] = [
                {
                    "title": src.title,
                    "url": src.url,
                    "organization": src.organization,
                    "source_type": src.source_type,
                    "note": src.note,
                    "verified_date": src.verified_date.isoformat() if src.verified_date else None,
                }
                for src in record.sources
            ]
        return SectorDetail.model_validate(
            {
                "id": record.id,
                "name": record.name,
                "slug": record.slug,
                "tagline": record.tagline,
                "summary": record.summary,
                "category": record.category,
                "region": record.region,
                "status": record.status,
                "research_type": record.research_type,
                "reading_time_minutes": record.reading_time_minutes,
                "last_reviewed_date": record.last_reviewed_date,
                "tags": record.tags,
                "highlights": record.highlights,
                "analysis": analysis_dict,
            }
        )

    def list_all(self) -> list[SectorDetail]:
        stmt = (
            select(SectorRecord)
            .options(selectinload(SectorRecord.sources))
            .where(SectorRecord.status == "published")
            .order_by(SectorRecord.name.asc())
        )
        records = self._session.scalars(stmt).all()
        return [self._record_to_detail(record) for record in records]

    def get_by_slug(self, slug: str) -> SectorDetail | None:
        stmt = (
            select(SectorRecord)
            .options(selectinload(SectorRecord.sources))
            .where(SectorRecord.slug == slug)
        )
        record = self._session.scalars(stmt).first()
        if record is None:
            return None
        return self._record_to_detail(record)

    def list_upcoming(self) -> list[UpcomingSector]:
        stmt = (
            select(SectorRecord)
            .where(SectorRecord.status == "planned")
            .order_by(SectorRecord.name.asc())
        )
        records = self._session.scalars(stmt).all()
        return [
            UpcomingSector(
                id=record.id,
                name=record.name,
                category=record.category,
                region=record.region,
                summary=record.summary,
                status="planned",
            )
            for record in records
        ]


def build_summary(detail: SectorDetail) -> SectorSummary:
    return _to_summary(detail)


def extract_insights(sectors: list[SectorDetail]) -> list[SectorInsight]:
    insights: list[SectorInsight] = []
    for sector in sectors:
        for insight in sector.analysis.insights:
            insights.append(
                insight.model_copy(update={"sector_slug": insight.sector_slug or sector.slug})
            )
    return insights
