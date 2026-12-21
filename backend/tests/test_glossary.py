"""Tests for the plain-language glossary module and API endpoints."""

from fastapi.testclient import TestClient


def test_glossary_list_and_filters(client: TestClient) -> None:
    response = client.get("/api/glossary")
    assert response.status_code == 200
    body = response.json()
    assert body["total"] >= 10
    assert body["categories"]

    slugs = {item["slug"] for item in body["items"]}
    for required in (
        "ebitda",
        "roce",
        "working-capital",
        "operating-margin",
        "debt-to-equity",
        "free-cash-flow",
    ):
        assert required in slugs

    searched = client.get("/api/glossary?q=day-to-day")
    assert searched.status_code == 200
    assert any(item["slug"] == "working-capital" for item in searched.json()["items"])

    by_sector = client.get("/api/glossary?sector=indian-transformer")
    assert by_sector.status_code == 200
    assert by_sector.json()["total"] >= 6


def test_glossary_term_detail_and_not_found(client: TestClient) -> None:
    ok = client.get("/api/glossary/roce")
    assert ok.status_code == 200
    term = ok.json()
    assert term["term"] == "ROCE"
    assert term["simple_explanation"]
    assert term["detailed_definition"]
    assert term["formula"]

    missing = client.get("/api/glossary/unknown-ratio")
    assert missing.status_code == 404
    assert missing.json()["error"]["code"] == "not_found"
