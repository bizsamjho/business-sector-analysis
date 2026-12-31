"""Tests for DB-backed Business Fundamentals learning API routes."""

from fastapi.testclient import TestClient
from sqlalchemy import create_engine, select
from sqlalchemy.orm import sessionmaker

from app.api.routes.learning import clear_learning_cache
from app.db.base import Base
from app.db.models import LearningModuleRecord, LearningTopicRecord
from app.db.session import get_db_session
from app.learning import seed
from app.main import app, create_app

TRACK_URL = "/api/learning/business-fundamentals"


def test_learning_track_returns_all_13_topics() -> None:
    clear_learning_cache()
    client = TestClient(app)
    res = client.get("/api/learning/business-fundamentals")
    assert res.status_code == 200
    body = res.json()
    assert body["track_slug"] == "business-fundamentals"
    assert body["source_mode"] in {"database", "backend_seed"}
    assert len(body["modules"]) == 4
    assert body["total_topics"] == 13
    topics = [t for m in body["modules"] for t in m["topics"]]
    assert len(topics) == 13
    assert all(t["visual_key"] and t["visual_config"] for t in topics)
    assert [t["lesson_number"] for t in topics] == [f"{i:02}" for i in range(1, 14)]
    waterfall = next(t for t in topics if t["slug"] == "revenue-expenses-profit")
    config = waterfall["visual_config"]
    assert 180 <= config["defaultPrice"] <= 320
    assert 2500 <= config["defaultUnits"] <= 7000
    assert 30 <= config["defaultCogsPct"] <= 65
    assert 200_000 <= config["defaultFixedOpex"] <= 550_000


def test_learning_single_topic_navigation_and_404() -> None:
    clear_learning_cache()
    client = TestClient(app)
    res = client.get("/api/learning/business-fundamentals/topics/how-a-business-makes-money")
    assert res.status_code == 200
    body = res.json()
    assert body["topic"]["lesson_number"] == "01"
    assert body["prev_slug"] is None
    assert body["next_slug"] == "suppliers-and-customers"
    assert body["total_topics"] == 13

    missing = client.get("/api/learning/business-fundamentals/topics/does-not-exist")
    assert missing.status_code == 404


def test_learning_track_updates_legacy_rows_and_only_refreshes_on_version_change(
    tmp_path, monkeypatch
) -> None:
    engine = create_engine(f"sqlite:///{tmp_path / 'learning.db'}")
    Base.metadata.create_all(engine)
    sessions = sessionmaker(bind=engine)

    def override_db():
        with sessions() as session:
            yield session

    test_app = create_app()
    test_app.dependency_overrides[get_db_session] = override_db
    client = TestClient(test_app)
    first_lesson = "how-a-business-makes-money"
    with sessions.begin() as db:
        module = LearningModuleRecord(
            track_slug=seed.TRACK_SLUG, slug="core-mechanics", title="Legacy module"
        )
        topic = LearningTopicRecord(
            module=module,
            slug=first_lesson,
            lesson_number="01",
            title="Legacy topic",
            short_title="Legacy",
            summary="Old summary",
            visual_key="grocery-journey",
            what_is_it="Outdated lesson",
            why_it_matters="Outdated explanation",
        )
        db.add(topic)
        db.flush()
        topic_id, module_id = topic.id, module.id

    def load_track():
        clear_learning_cache()
        response = client.get(TRACK_URL)
        assert response.status_code == 200
        track = response.json()
        assert track["source_mode"] == "database"
        assert len(track["modules"]) == 4
        assert track["total_topics"] == 13
        return track["modules"][0]

    try:
        first_module = load_track()
        new_topic = first_module["topics"][0]
        assert first_module["title"] == "How Businesses Work"
        assert new_topic["slug"] == first_lesson
        assert new_topic["title"] == "Creating Value"
        assert new_topic["visual_config"] == seed.MODULES_DATA[0]["topics"][0]["visual_config"]
        assert "_seed_version" not in new_topic["visual_config"]

        with sessions.begin() as db:
            topic = db.get(LearningTopicRecord, topic_id)
            assert topic.module_id == module_id
            topic.title = "Local edit at the current version"

        assert load_track()["topics"][0]["title"] == "Local edit at the current version"
        initial_version = seed.LEARNING_SEED_VERSION
        monkeypatch.setattr(seed, "LEARNING_SEED_VERSION", initial_version + 1)
        assert load_track()["topics"][0]["title"] == "Creating Value"
        with sessions.begin() as db:
            topic = db.scalar(select(LearningTopicRecord).filter_by(slug=first_lesson))
            assert topic.id == topic_id
            assert topic.module_id == module_id
            assert topic.visual_config["_seed_version"] == initial_version + 1
            topic.title = "Newer content"

        monkeypatch.setattr(seed, "LEARNING_SEED_VERSION", initial_version)
        assert load_track()["topics"][0]["title"] == "Newer content"
    finally:
        clear_learning_cache()
        engine.dispose()


def test_learning_track_falls_back_when_tables_are_unavailable(tmp_path) -> None:
    engine = create_engine(f"sqlite:///{tmp_path / 'no-learning-tables.db'}")
    sessions = sessionmaker(bind=engine)

    def override_db():
        with sessions() as session:
            yield session

    test_app = create_app()
    test_app.dependency_overrides[get_db_session] = override_db
    client = TestClient(test_app)
    clear_learning_cache()
    try:
        response = client.get(TRACK_URL)
        assert response.status_code == 200
        track = response.json()
        assert track["source_mode"] == "backend_seed"
        assert track["total_topics"] == 13
        assert track["modules"][0]["topics"][0]["title"] == "Creating Value"

        missing = client.get("/api/learning/unknown-track")
        assert missing.status_code == 200
        assert missing.json()["source_mode"] == "empty"
        assert missing.json()["modules"] == []
    finally:
        clear_learning_cache()
        engine.dispose()
