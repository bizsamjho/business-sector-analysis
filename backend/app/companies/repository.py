"""Company repository contract and in-memory implementation."""

from typing import Protocol

from app.companies.data import COMPANIES
from app.companies.schemas import CompanyProfile, CompanySummary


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
