"""Company domain service."""

from app.companies.repository import CompanyRepository, to_company_summary
from app.companies.schemas import CompanyProfile, CompanySummary
from app.core.exceptions import ResourceNotFoundError


class CompanyService:
    """Provides listing and deep-dive retrieval for company case studies."""

    def __init__(self, repository: CompanyRepository) -> None:
        self._repository = repository

    def list_companies(self, *, sector: str | None = None) -> list[CompanySummary]:
        items = self._repository.list_all()
        if sector:
            sec_lower = sector.strip().lower()
            items = [c for c in items if c.related_sector_slug.lower() == sec_lower]
        return [to_company_summary(c) for c in items]

    def get_company(self, slug: str) -> CompanyProfile:
        company = self._repository.get_by_slug(slug.strip().lower())
        if company is None:
            raise ResourceNotFoundError("Company not found")
        return company
