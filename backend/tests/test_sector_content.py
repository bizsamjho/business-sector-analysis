"""Integration tests for normalized DB-backed sector content endpoint."""

from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.api.routes.sector_content import clear_sector_content_cache
from app.db.base import Base
from app.db.models import (
    SectorEntityProfileRecord,
    SectorMetricRecord,
    SectorTimelineEventRecord,
)
from app.db.session import get_db_session
from app.main import create_app


def test_sector_content_empty_and_database_modes(tmp_path) -> None:
    db_path = tmp_path / "test_content.db"
    engine = create_engine(f"sqlite:///{db_path}", future=True)
    Base.metadata.create_all(engine)
    session_local = sessionmaker(bind=engine, autoflush=False, autocommit=False)

    def override_db():
        with session_local() as session:
            yield session

    test_app = create_app()
    test_app.dependency_overrides[get_db_session] = override_db
    client = TestClient(test_app)

    # Empty mode explicitly reported (no silent mock data)
    clear_sector_content_cache()
    empty_resp = client.get("/api/sectors/banking-finance/content")
    assert empty_resp.status_code == 200
    assert empty_resp.json()["source_mode"] == "empty"
    assert empty_resp.json()["metrics"] == []

    # Populate normalized tables
    with session_local() as session:
        session.add(
            SectorMetricRecord(
                sector_slug="banking-finance",
                metric_group="rbi_rates",
                metric_key="repo_rate",
                label="RBI Repo Rate",
                value_numeric="6.00",
                unit="%",
                reporting_period="Dec 2026 MPC",
                data_classification="official_historical",
                source_label="RBI",
            )
        )
        session.add(
            SectorTimelineEventRecord(
                sector_slug="banking-finance",
                event_date_label="Dec 2026",
                category="Policy",
                title="Repo Hiked to 6.00%",
                summary="Calibrated tightening.",
                affected_segments="All SCBs",
                source_label="RBI MPC",
                sort_order=1,
            )
        )
        session.add(
            SectorEntityProfileRecord(
                sector_slug="banking-finance",
                entity_slug="sbi",
                name="State Bank of India",
                ticker="SBIN",
                category="PSB",
                reporting_period="FY26",
                reporting_basis="Standalone",
                source_label="NSE Filing",
                profile_payload={"nim": 3.22, "gnpa": 2.2},
            )
        )
        session.commit()

    clear_sector_content_cache()
    populated_resp = client.get("/api/sectors/banking-finance/content")
    assert populated_resp.status_code == 200
    payload = populated_resp.json()
    assert payload["source_mode"] == "database"
    assert payload["metrics"][0]["metric_key"] == "repo_rate"
    assert payload["timeline_events"][0]["title"] == "Repo Hiked to 6.00%"
    assert payload["entity_profiles"][0]["ticker"] == "SBIN"
    engine.dispose()
