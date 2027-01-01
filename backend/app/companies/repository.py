"""Company repository contract, in-memory, and SQLAlchemy implementations."""

from typing import Protocol

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.companies.data import COMPANIES
from app.companies.schemas import CompanyProfile, CompanySummary
from app.db.models import CompanyRecord


class CompanyRepository(Protocol):
    def list_all(self) -> list[CompanyProfile]: ...

    def get_by_slug(self, slug: str) -> CompanyProfile | None: ...


class InMemoryCompanyRepository:
    def __init__(self, raw_companies: list[dict[str, object]] | None = None) -> None:
        source = COMPANIES if raw_companies is None else raw_companies
        self._companies = [CompanyProfile.model_validate(item) for item in source]
        self._by_slug = {c.slug: c for c in self._companies}

    def list_all(self) -> list[CompanyProfile]:
        return list(self._companies)

    def get_by_slug(self, slug: str) -> CompanyProfile | None:
        return self._by_slug.get(slug)


class SQLAlchemyCompanyRepository:
    """PostgreSQL/SQLite repository built on the normalized CompanyRecord ORM model."""

    def __init__(self, session: Session) -> None:
        self._session = session

    @staticmethod
    def _record_to_profile(record: CompanyRecord) -> CompanyProfile:
        payload = dict(record.profile_payload or {})
        payload.update(
            {
                "id": record.id,
                "slug": record.slug,
                "name": record.name,
                "ticker": record.ticker,
                "exchange": record.exchange,
                "tagline": record.tagline,
                "summary": record.summary,
                "ecosystem_role": record.ecosystem_role,
                "related_sector_slug": record.related_sector_slug,
                "last_reported_period": record.last_reported_period,
                "last_verified_date": record.last_verified_date,
            }
        )
        return CompanyProfile.model_validate(payload)

    def list_all(self) -> list[CompanyProfile]:
        stmt = select(CompanyRecord).order_by(CompanyRecord.name.asc())
        return [self._record_to_profile(row) for row in self._session.scalars(stmt).all()]

    def get_by_slug(self, slug: str) -> CompanyProfile | None:
        stmt = select(CompanyRecord).where(CompanyRecord.slug == slug)
        record = self._session.scalars(stmt).first()
        if record is None:
            return None
        return self._record_to_profile(record)


def to_company_summary(profile: CompanyProfile) -> CompanySummary:
    return CompanySummary(
        id=profile.id,
        slug=profile.slug,
        name=profile.name,
        ticker=profile.ticker,
        exchange=profile.exchange,
        tagline=profile.tagline,
        summary=profile.summary,
        ecosystem_role=profile.ecosystem_role,
        related_sector_slug=profile.related_sector_slug,
        last_reported_period=profile.last_reported_period,
        last_verified_date=profile.last_verified_date,
    )
