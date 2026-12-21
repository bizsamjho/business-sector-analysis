"""Tests for the Companies API module and Techno Electric case study."""

from fastapi.testclient import TestClient


def test_list_companies(client: TestClient) -> None:
    response = client.get("/api/companies")
    assert response.status_code == 200
    items = response.json()
    assert isinstance(items, list)
    assert len(items) >= 1
    slugs = [item["slug"] for item in items]
    assert "techno-electric" in slugs


def test_list_companies_filter_by_sector(client: TestClient) -> None:
    response = client.get("/api/companies", params={"sector": "indian-transformer"})
    assert response.status_code == 200
    items = response.json()
    assert len(items) == 1
    assert items[0]["ticker"] == "TECHNOE"

    empty = client.get("/api/companies", params={"sector": "nonexistent-sector"})
    assert empty.status_code == 200
    assert empty.json() == []


def test_get_techno_electric_detail(client: TestClient) -> None:
    response = client.get("/api/companies/techno-electric")
    assert response.status_code == 200
    data = response.json()

    assert data["ticker"] == "TECHNOE"
    assert data["exchange"] == "NSE"
    assert data["classification"]["is_pure_play_transformer_oem"] is False
    assert data["classification"]["functional_route"][0] == "Energy & Power"

    # Key audited FY26 financial figures
    assert data["quarterly_history"][0]["revenue_cr"] == 3252.0
    metrics_by_id = {m["id"]: m for m in data["financial_metrics"]}
    assert metrics_by_id["fy26-pat"]["value"] == 449.0
    assert metrics_by_id["fy26-ocf"]["value"] == -589.96

    # Order book, peers, and quarterly checklist
    assert data["order_book_total_cr"] == 9566.5
    assert len(data["peer_comparison"]) == 3
    assert len(data["quarterly_checklist"]) == 13
    assert len(data["sources"]) >= 3


def test_get_missing_company_returns_404(client: TestClient) -> None:
    response = client.get("/api/companies/does-not-exist")
    assert response.status_code == 404
