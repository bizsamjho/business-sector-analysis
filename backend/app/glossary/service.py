"""Domain service for BizSamjho's plain-language financial glossary."""

from app.core.exceptions import ResourceNotFoundError
from app.glossary.repository import GlossaryRepository
from app.glossary.schemas import GlossaryListResponse, GlossaryTerm


class GlossaryService:
    """Search, filter, and retrieve plain-language glossary definitions."""

    def __init__(self, repository: GlossaryRepository) -> None:
        self._repository = repository

    def list_terms(
        self,
        *,
        q: str | None = None,
        category: str | None = None,
        sector: str | None = None,
    ) -> GlossaryListResponse:
        all_terms = self._repository.list_all()
        filtered = all_terms

        if q:
            needle = q.strip().lower()
            filtered = [
                term
                for term in filtered
                if needle in term.term.lower()
                or needle in term.short_label.lower()
                or needle in term.simple_explanation.lower()
                or needle in term.detailed_definition.lower()
                or needle in term.category.lower()
            ]
        if category:
            cat_lower = category.strip().lower()
            filtered = [term for term in filtered if term.category.lower() == cat_lower]
        if sector:
            sec_lower = sector.strip().lower()
            filtered = [
                term
                for term in filtered
                if any(rel.lower() == sec_lower for rel in term.related_sectors)
            ]

        categories = sorted({term.category for term in all_terms})
        return GlossaryListResponse(
            items=filtered,
            total=len(filtered),
            categories=categories,
        )

    def get_term(self, slug: str) -> GlossaryTerm:
        term = self._repository.get_by_slug(slug.strip().lower())
        if term is None:
            raise ResourceNotFoundError("Glossary term not found")
        return term
