"""Glossary repository contract, in-memory, and SQLAlchemy implementations."""

from typing import Protocol

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.models import GlossaryTermRecord
from app.glossary.data import GLOSSARY_TERMS
from app.glossary.schemas import GlossaryTerm


class GlossaryRepository(Protocol):
    def list_all(self) -> list[GlossaryTerm]: ...

    def get_by_slug(self, slug: str) -> GlossaryTerm | None: ...


class InMemoryGlossaryRepository:
    def __init__(self, raw_terms: list[dict[str, object]] | None = None) -> None:
        source = GLOSSARY_TERMS if raw_terms is None else raw_terms
        self._terms = [GlossaryTerm.model_validate(item) for item in source]
        self._by_slug = {term.slug: term for term in self._terms}

    def list_all(self) -> list[GlossaryTerm]:
        return list(self._terms)

    def get_by_slug(self, slug: str) -> GlossaryTerm | None:
        return self._by_slug.get(slug)


class SQLAlchemyGlossaryRepository:
    """PostgreSQL/SQLite repository built on the normalized GlossaryTermRecord ORM model."""

    def __init__(self, session: Session) -> None:
        self._session = session

    @staticmethod
    def _record_to_term(record: GlossaryTermRecord) -> GlossaryTerm:
        return GlossaryTerm(
            id=record.id,
            slug=record.slug,
            term=record.term,
            short_label=record.short_label,
            category=record.category,
            simple_explanation=record.simple_explanation,
            detailed_definition=record.detailed_definition,
            why_it_matters=record.why_it_matters,
            example=record.example,
            formula=record.formula,
            related_sectors=list(record.related_sectors or []),
        )

    def list_all(self) -> list[GlossaryTerm]:
        stmt = select(GlossaryTermRecord).order_by(GlossaryTermRecord.term.asc())
        return [self._record_to_term(row) for row in self._session.scalars(stmt).all()]

    def get_by_slug(self, slug: str) -> GlossaryTerm | None:
        stmt = select(GlossaryTermRecord).where(GlossaryTermRecord.slug == slug)
        record = self._session.scalars(stmt).first()
        if record is None:
            return None
        return self._record_to_term(record)
