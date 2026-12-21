"""API integration tests verifying backwards compatibility and new contracts."""

from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_health() -> None:
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}
    assert "X-Request-ID" in response.headers
    assert response.headers["X-Content-Type-Options"] == "nosniff"


def test_readiness_endpoint() -> None:
    response = client.get("/api/health/ready")
    assert response.status_code == 200
    body = response.json()
    assert body["status"] == "ok"
    assert body["storage_backend"] == "memory"
    assert body["database"] == "not_required"
    assert body["sectors_loaded"] >= 1
    assert body["glossary_terms_loaded"] >= 6


def test_sector_list_and_transformer_detail() -> None:
    list_response = client.get("/api/sectors")
    assert list_response.status_code == 200
    items = list_response.json()
    assert items[0]["slug"] == "indian-transformer"
    assert "analysis" not in items[0]

    response = client.get("/api/sectors/indian-transformer")
    assert response.status_code == 200
    detail = response.json()
    analysis = detail["analysis"]
    # Original contract keys preserved
    for key in (
        "how_it_works",
        "revenue_model",
        "costs",
        "growth_drivers",
        "risks",
        "opportunities",
        "players_note",
        "sources",
        "data_note",
    ):
        assert key in analysis
    assert analysis["sources"]
    # Extended structured sections present
    assert analysis["understand_industry"] is not None
    assert analysis["industry_classification"]["is_standalone_sector"] is False
    assert analysis["industry_classification"]["macro_sector"] == "Industrials"
    assert analysis["hierarchy_tree"] is not None
    assert analysis["industry_classification"]["last_verified_date"] is not None
    assert len(analysis["industry_classification"]["frameworks"]) == 4
    assert len(analysis["segment_profiles"]) == 4
    assert len(analysis["segment_comparison"]) == 4
    assert len(analysis["product_journey"]) == 7
    assert analysis["money_flow"] is not None
    assert len(analysis["money_flow"]["participants"]) == 6
    assert len(analysis["learning_checkpoints"]) == 4
    assert len(analysis["entry_barriers"]) == 9
    assert len(analysis["transformer_types"]) >= 8
    assert len(analysis["components"]) >= 8
    assert len(analysis["manufacturing_process"]) == 7
    assert len(analysis["testing_standards"]) >= 8
    assert len(analysis["applications"]) >= 8
    assert len(analysis["ecosystem_player_groups"]) >= 4
    assert len(analysis["emerging_trends"]) >= 7
    assert len(analysis["video_references"]) == 4
    assert analysis["market_size_and_growth"]["claim_type"] == "unavailable"
    assert len(analysis["value_chain"]) >= 4
    assert len(analysis["cost_structure"]) >= 4
    assert len(analysis["financial_metrics_guide"]) >= 6
    assert len(analysis["data_availability"]) >= 3


def test_sector_catalog_with_facets_and_roadmap() -> None:
    response = client.get("/api/sectors/catalog")
    assert response.status_code == 200
    body = response.json()
    assert body["total"] == 1
    assert body["has_more"] is False
    assert body["items"][0]["slug"] == "indian-transformer"
    assert "India" in body["regions"]
    assert body["upcoming_sectors"]
    assert all(item["status"] == "planned" for item in body["upcoming_sectors"])
    assert body["insights"]


def test_sector_search_filter_and_pagination() -> None:
    matched = client.get("/api/sectors?q=transformer&region=India&sort=name&limit=10")
    assert matched.status_code == 200
    assert len(matched.json()) == 1

    unmatched = client.get("/api/sectors?q=cryptocurrency")
    assert unmatched.status_code == 200
    assert unmatched.json() == []

    beyond_offset = client.get("/api/sectors?offset=5&limit=10")
    assert beyond_offset.status_code == 200
    assert beyond_offset.json() == []


def test_missing_sector() -> None:
    response = client.get("/api/sectors/missing")
    assert response.status_code == 404
    body = response.json()
    assert body["detail"] == "Sector not found"
    assert body["error"]["code"] == "not_found"


def test_invalid_sector_slug_and_query_params() -> None:
    bad_slug = client.get("/api/sectors/INVALID_SLUG!")
    assert bad_slug.status_code == 400
    assert bad_slug.json()["error"]["code"] == "invalid_input"

    bad_limit = client.get("/api/sectors?limit=500")
    assert bad_limit.status_code == 422
    assert bad_limit.json()["error"]["code"] == "validation_error"
    assert bad_limit.json()["errors"]

    bad_sort = client.get("/api/sectors?sort=unsupported")
    assert bad_sort.status_code == 422
