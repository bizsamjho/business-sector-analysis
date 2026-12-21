"""Unit tests for SectorService search, filtering, sorting, pagination, and validation."""

import pytest

from app.core.exceptions import InvalidInputError, ResourceNotFoundError
from app.sectors.repository import InMemorySectorRepository
from app.sectors.service import SectorService


def _make_sample_sectors() -> list[dict[str, object]]:
    base_analysis: dict[str, object] = {
        "how_it_works": "Sample mechanics",
        "revenue_model": "Sample revenue",
        "costs": ["Material"],
        "growth_drivers": ["Demand"],
        "risks": ["Volatility"],
        "opportunities": ["Efficiency"],
        "players_note": "No ranking",
        "sources": [{"title": "Official Source", "url": "https://example.org/source"}],
        "data_note": "Sample note",
    }
    return [
        {
            "id": "alpha-power",
            "name": "Alpha Power",
            "slug": "alpha-power",
            "summary": "Electricity transmission hardware",
            "category": "Energy",
            "region": "India",
            "reading_time_minutes": 15,
            "last_reviewed_date": "2026-10-01",
            "tags": ["grid", "transmission"],
            "analysis": base_analysis,
        },
        {
            "id": "beta-bank",
            "name": "Beta Banking",
            "slug": "beta-bank",
            "summary": "Deposits and lending services",
            "category": "Finance",
            "region": "Global",
            "reading_time_minutes": 8,
            "last_reviewed_date": "2026-12-10",
            "tags": ["credit", "deposits"],
            "analysis": base_analysis,
        },
    ]


def test_filter_and_sort_sectors() -> None:
    service = SectorService(InMemorySectorRepository(raw_sectors=_make_sample_sectors()))

    by_name = service.list_sector_summaries(sort="-name")
    assert [s.slug for s in by_name] == ["beta-bank", "alpha-power"]

    by_time = service.list_sector_summaries(sort="reading_time")
    assert [s.slug for s in by_time] == ["beta-bank", "alpha-power"]

    by_reviewed = service.list_sector_summaries(sort="-reviewed_at")
    assert [s.slug for s in by_reviewed] == ["beta-bank", "alpha-power"]

    filtered = service.list_sector_summaries(category="Finance", region="Global")
    assert [s.slug for s in filtered] == ["beta-bank"]

    searched = service.list_sector_summaries(q="transmission")
    assert [s.slug for s in searched] == ["alpha-power"]


def test_catalog_pagination() -> None:
    service = SectorService(InMemorySectorRepository(raw_sectors=_make_sample_sectors()))
    page_one = service.get_catalog(limit=1, offset=0)
    assert page_one.total == 2
    assert page_one.has_more is True
    assert len(page_one.items) == 1

    page_two = service.get_catalog(limit=1, offset=1)
    assert page_two.has_more is False
    assert page_two.items[0].slug == "beta-bank"


def test_invalid_and_missing_slugs() -> None:
    service = SectorService(InMemorySectorRepository(raw_sectors=_make_sample_sectors()))

    with pytest.raises(InvalidInputError):
        service.get_sector_detail("Bad Slug!")

    with pytest.raises(InvalidInputError):
        service.get_sector_detail("../secret")

    with pytest.raises(ResourceNotFoundError):
        service.get_sector_detail("does-not-exist")
