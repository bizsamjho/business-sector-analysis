"""Glossary repository contract and in-memory implementation."""

from typing import Protocol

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
