"""Company case-study API routes."""

from fastapi import APIRouter, Depends, Query

from app.api.deps import get_company_service
from app.companies.schemas import CompanyProfile, CompanySummary
from app.companies.service import CompanyService

router = APIRouter(prefix="/api/companies", tags=["Companies"])


@router.get("", response_model=list[CompanySummary], summary="List company case studies")
def list_companies(
    sector: str | None = Query(
        default=None, max_length=100, description="Filter by related sector"
    ),
    service: CompanyService = Depends(get_company_service),
) -> list[CompanySummary]:
    return service.list_companies(sector=sector)


@router.get("/{slug}", response_model=CompanyProfile, summary="Get company case study by slug")
def get_company_detail(
    slug: str,
    service: CompanyService = Depends(get_company_service),
) -> CompanyProfile:
    return service.get_company(slug)
