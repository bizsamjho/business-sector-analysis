"""Integration tests for SQLAlchemy repositories, seed sync, data quality & prod safety."""

import pytest
from fastapi.testclient import TestClient
from pydantic import ValidationError
from sqlalchemy import create_engine, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import sessionmaker

from app.api.deps import get_company_service, get_glossary_service, get_sector_service
from app.companies.repository import InMemoryCompanyRepository, SQLAlchemyCompanyRepository
from app.core.config import Settings, get_settings
from app.core.data_quality import validate_all_curated_data
from app.db.base import Base
from app.db.models import CompanyRecord, GlossaryTermRecord, LearningTopicRecord, SectorRecord
from app.db.sync import sync_all_seeds
from app.glossary.repository import InMemoryGlossaryRepository, SQLAlchemyGlossaryRepository
from app.main import app
from app.sectors.repository import InMemorySectorRepository, SQLAlchemySectorRepository


@pytest.fixture()
def sqlite_session():
    engine = create_engine("sqlite:///:memory:", future=True)
    Base.metadata.create_all(engine)
    factory = sessionmaker(bind=engine, autoflush=False, autocommit=False)
    session = factory()
    try:
        yield session
    finally:
        session.close()
        engine.dispose()


def test_sync_all_seeds_is_idempotent_and_matches_memory_repos(sqlite_session) -> None:
    first = sync_all_seeds(sqlite_session)
    second = sync_all_seeds(sqlite_session)
    assert first == second
    assert first["sectors"] >= 1
    assert first["glossary_terms"] >= 1
    assert first["companies"] >= 1

    # Zero duplicate rows on second run
    assert len(sqlite_session.scalars(select(CompanyRecord)).all()) == first["companies"]
    assert len(sqlite_session.scalars(select(GlossaryTermRecord)).all()) == first["glossary_terms"]
    assert len(sqlite_session.scalars(select(LearningTopicRecord)).all()) == 13

    # Full parity between InMemory and SQLAlchemy repositories
    mem_s, db_s = InMemorySectorRepository(), SQLAlchemySectorRepository(sqlite_session)
    assert {x.slug for x in mem_s.list_all()} == {x.slug for x in db_s.list_all()}

    mem_g, db_g = InMemoryGlossaryRepository(), SQLAlchemyGlossaryRepository(sqlite_session)
    assert {x.slug for x in mem_g.list_all()} == {x.slug for x in db_g.list_all()}

    mem_c, db_c = InMemoryCompanyRepository(), SQLAlchemyCompanyRepository(sqlite_session)
    assert {x.slug for x in mem_c.list_all()} == {x.slug for x in db_c.list_all()}
    sample_slug = mem_c.list_all()[0].slug
    assert db_c.get_by_slug(sample_slug) is not None
    assert db_c.get_by_slug("missing-company") is None


def test_unique_slug_constraint_enforced(sqlite_session) -> None:
    sqlite_session.add(SectorRecord(id="s1", slug="dup-slug", name="A", summary="A"))
    sqlite_session.commit()
    sqlite_session.add(SectorRecord(id="s2", slug="dup-slug", name="B", summary="B"))
    with pytest.raises(IntegrityError):
        sqlite_session.commit()
    sqlite_session.rollback()


def test_curated_data_quality_checks_pass() -> None:
    errors = validate_all_curated_data()
    assert errors == [], f"Data-quality errors found: {errors}"


def test_production_safety_rejects_memory_and_default_credentials() -> None:
    with pytest.raises(ValidationError, match="STORAGE_BACKEND must be 'database'"):
        Settings(environment="production", storage_backend="memory")

    with pytest.raises(ValidationError, match="Default development DATABASE_URL"):
        Settings(
            environment="production",
            storage_backend="database",
            database_url="postgresql+psycopg://bizsamjho:bizsamjho@localhost:5432/bizsamjho",
        )

    valid = Settings(
        environment="production",
        storage_backend="database",
        database_url="postgresql+psycopg://app_user:secret_pass@db.internal:5432/bizsamjho",
    )
    assert valid.storage_backend == "database"


def test_readiness_returns_503_when_database_unreachable(monkeypatch) -> None:
    import app.api.routes.health as health_mod

    db_settings = Settings(
        environment="development",
        storage_backend="database",
        database_url="postgresql+psycopg://u:p@127.0.0.1:1/none",
    )
    monkeypatch.setattr(health_mod, "check_database_connection", lambda: False)
    app.dependency_overrides[get_settings] = lambda: db_settings
    # Prevent dependency factories from opening unreachable socket during 503 short-circuit
    app.dependency_overrides[get_sector_service] = lambda: None
    app.dependency_overrides[get_glossary_service] = lambda: None
    app.dependency_overrides[get_company_service] = lambda: None
    try:
        res = TestClient(app).get("/api/health/ready")
        assert res.status_code == 503
        body = res.json()
        assert body["status"] == "degraded"
        assert body["database"] == "unreachable"
    finally:
        app.dependency_overrides.clear()
