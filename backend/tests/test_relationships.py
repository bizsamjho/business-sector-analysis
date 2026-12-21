"""Tests for canonical industry identities, cross-industry relationships, and modules."""

from fastapi.testclient import TestClient


def test_canonical_industries_have_unique_ids_and_slugs(client: TestClient) -> None:
    response = client.get("/api/sectors")
    assert response.status_code == 200
    items = response.json()
    ids = [item["id"] for item in items]
    slugs = [item["slug"] for item in items]
    assert len(ids) == len(set(ids))
    assert len(slugs) == len(set(slugs))


def test_filter_by_canonical_macro_sector(client: TestClient) -> None:
    energy = client.get("/api/sectors", params={"macro_sector": "Energy & Power"})
    assert energy.status_code == 200
    items = energy.json()
    assert len(items) == 1
    assert items[0]["slug"] == "indian-transformer"
    assert items[0]["canonical_macro_sector"] == "Energy & Power"
    assert "techno-electric" in items[0]["related_company_slugs"]

    industrials = client.get("/api/sectors", params={"macro_sector": "Industrials"})
    assert industrials.status_code == 200
    assert industrials.json() == []


def test_get_sector_relationships(client: TestClient) -> None:
    response = client.get("/api/sectors/indian-transformer/relationships")
    assert response.status_code == 200
    payload = response.json()

    assert payload["sector_slug"] == "indian-transformer"
    assert payload["canonical_macro_sector"] == "Energy & Power"
    assert payload["functional_route"] == [
        "Energy & Power",
        "Power Transmission & Distribution",
        "Transformers",
    ]
    assert "techno-electric" in payload["related_company_slugs"]

    rel_types = {rel["relationship_type"] for rel in payload["relationships"]}
    assert "official_classification" in rel_types
    assert "value_chain" in rel_types
    assert "end_user" in rel_types


def test_sector_detail_exposes_configurable_modules(client: TestClient) -> None:
    response = client.get("/api/sectors/indian-transformer")
    assert response.status_code == 200
    analysis = response.json()["analysis"]

    assert analysis["visual_key"] == "transformer_grid"
    assert len(analysis["enabled_modules"]) >= 4
    assert len(analysis["primary_buyers"]) >= 4
    assert len(analysis["related_industries"]) >= 3


def test_relationships_missing_sector_returns_404(client: TestClient) -> None:
    response = client.get("/api/sectors/nonexistent/relationships")
    assert response.status_code == 404
