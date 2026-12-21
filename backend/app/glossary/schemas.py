"""Pydantic v2 schemas for BizSamjho's plain-language glossary."""

from pydantic import BaseModel, Field


class GlossaryTerm(BaseModel):
    """Single business, financial, or industry term explained for two audiences."""

    id: str
    slug: str
    term: str
    short_label: str
    category: str
    simple_explanation: str
    detailed_definition: str
    why_it_matters: str
    example: str = ""
    formula: str | None = None
    related_sectors: list[str] = Field(default_factory=list)


class GlossaryListResponse(BaseModel):
    """Collection envelope for glossary endpoints."""

    items: list[GlossaryTerm]
    total: int = Field(ge=0)
    categories: list[str] = Field(default_factory=list)
