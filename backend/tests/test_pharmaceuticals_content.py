"""Integration tests for the DB-backed Pharmaceuticals sector content API."""

from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.db.base import Base
from app.db.session import get_db_session
from app.main import create_app


def test_pharmaceuticals_content_seeded_from_database(tmp_path) -> None:
    db_path = tmp_path / "test_pharma.db"
    engine = create_engine(f"sqlite:///{db_path}", future=True)
    Base.metadata.create_all(engine)
    session_local = sessionmaker(bind=engine, autoflush=False, autocommit=False)

    def override_db():
        with session_local() as session:
            yield session

    test_app = create_app()
    test_app.dependency_overrides[get_db_session] = override_db
    client = TestClient(test_app)

    resp = client.get("/api/sectors/pharmaceuticals/content")
    assert resp.status_code == 200
    body = resp.json()

    assert body["sector_slug"] == "pharmaceuticals"
    assert body["source_mode"] == "database"
    assert any(m["value_numeric"] == "$31.12B" for m in body["metrics"])
    assert any(m["value_numeric"] == "~73.7%" for m in body["metrics"])

    segment_types = {s["segment_type"] for s in body["segments"]}
    expected_types = {
        "value_chain",
        "segment",
        "shock_chain",
        "market",
        "regulation",
        "metric_guide",
        "source",
    }
    assert expected_types <= segment_types
    assert len(body["entity_profiles"]) == 12
    assert any(e["ticker"] == "SUNPHARMA" for e in body["entity_profiles"])
    assert len(body["timeline_events"]) >= 4

    # Calling a second time is idempotent (no duplicate rows)
    second = client.get("/api/sectors/pharmaceuticals/content")
    assert second.status_code == 200
    assert len(second.json()["entity_profiles"]) == 12
    engine.dispose()
