"""Tests for DB-backed Business Fundamentals learning API routes."""

from fastapi.testclient import TestClient

from app.api.routes.learning import clear_learning_cache
from app.main import app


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
