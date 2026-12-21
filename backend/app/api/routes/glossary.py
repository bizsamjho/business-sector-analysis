"""Plain-language financial and industry glossary endpoints."""

from fastapi import APIRouter, Depends, Query

from app.api.deps import get_glossary_service
from app.glossary.schemas import GlossaryListResponse, GlossaryTerm
from app.glossary.service import GlossaryService

router = APIRouter(prefix="/api/glossary", tags=["Glossary"])


@router.get(
    "",
    response_model=GlossaryListResponse,
    summary="List glossary terms",
)
def list_glossary_terms(
    q: str | None = Query(default=None, max_length=120, description="Search term"),
    category: str | None = Query(default=None, max_length=80, description="Filter by category"),
    sector: str | None = Query(
        default=None, max_length=100, description="Filter by related sector"
    ),
    service: GlossaryService = Depends(get_glossary_service),
) -> GlossaryListResponse:
    """Return plain-language explanations and detailed financial definitions."""
    return service.list_terms(q=q, category=category, sector=sector)


@router.get(
    "/{slug}",
    response_model=GlossaryTerm,
    summary="Get a single glossary term by slug",
)
def get_glossary_term(
    slug: str,
    service: GlossaryService = Depends(get_glossary_service),
) -> GlossaryTerm:
    """Return full plain-language and technical explanation for a term."""
    return service.get_term(slug)
