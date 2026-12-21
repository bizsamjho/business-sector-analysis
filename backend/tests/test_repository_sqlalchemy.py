"""Repository tests covering SQLAlchemy 2.x ORM models using in-memory SQLite."""

from datetime import date

from sqlalchemy import create_engine
from sqlalchemy.orm import Session

from app.db.base import Base
from app.db.models import SectorRecord, SectorSourceRecord
from app.sectors.data import INDIAN_TRANSFORMER_SECTOR
from app.sectors.repository import SQLAlchemySectorRepository


def test_sqlalchemy_sector_repository_roundtrip() -> None:
    engine = create_engine("sqlite:///:memory:", future=True)
    Base.metadata.create_all(engine)

    with Session(engine) as session:
        analysis = dict(INDIAN_TRANSFORMER_SECTOR["analysis"])  # type: ignore[arg-type]
        raw_sources = analysis.pop("sources", [])

        record = SectorRecord(
            id=str(INDIAN_TRANSFORMER_SECTOR["id"]),
            slug=str(INDIAN_TRANSFORMER_SECTOR["slug"]),
            name=str(INDIAN_TRANSFORMER_SECTOR["name"]),
            tagline=str(INDIAN_TRANSFORMER_SECTOR["tagline"]),
            summary=str(INDIAN_TRANSFORMER_SECTOR["summary"]),
            category=str(INDIAN_TRANSFORMER_SECTOR["category"]),
            region=str(INDIAN_TRANSFORMER_SECTOR["region"]),
            status="published",
            reading_time_minutes=12,
            last_reviewed_date=date(2026, 12, 20),
            research_type="qualitative_field_guide",
            tags=list(INDIAN_TRANSFORMER_SECTOR["tags"]),  # type: ignore[arg-type]
            highlights=list(INDIAN_TRANSFORMER_SECTOR["highlights"]),  # type: ignore[arg-type]
            analysis_payload=analysis,
            sources=[
                SectorSourceRecord(
                    title=src["title"],
                    url=src["url"],
                    organization=src.get("organization", ""),
                    source_type=src.get("source_type", "government"),
                    note=src.get("note", ""),
                    verified_date=date(2026, 12, 20),
                )
                for src in raw_sources
            ],
        )
        planned = SectorRecord(
            id="planned-auto",
            slug="planned-auto",
            name="Automotive",
            summary="Planned guide",
            category="Mobility",
            region="India",
            status="planned",
            analysis_payload={},
        )
        session.add_all([record, planned])
        session.commit()

        repo = SQLAlchemySectorRepository(session)
        published = repo.list_all()
        assert len(published) == 1
        assert published[0].slug == "indian-transformer"
        assert len(published[0].analysis.sources) == 5

        found = repo.get_by_slug("indian-transformer")
        assert found is not None
        assert found.analysis.market_size_and_growth is not None
        assert found.analysis.market_size_and_growth.claim_type == "unavailable"
        assert found.analysis.sources[0].url is not None
        assert len(found.analysis.sources) == 5

        assert repo.get_by_slug("nonexistent") is None

        upcoming = repo.list_upcoming()
        assert len(upcoming) == 1
        assert upcoming[0].name == "Automotive"
