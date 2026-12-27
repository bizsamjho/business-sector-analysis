"""Tests for the cached Banking & Finance live-metrics endpoint."""

from fastapi.testclient import TestClient

from app.banking_live import service as banking_service
from app.main import app


def test_banking_live_metrics_fallback_and_cache(monkeypatch) -> None:
    banking_service.clear_banking_live_cache()
    monkeypatch.setattr(banking_service, "_fetch_world_bank_indicator", lambda _code: None)

    client = TestClient(app)
    first = client.get("/api/sectors/banking-finance/live-metrics")
    assert first.status_code == 200
    body = first.json()
    assert body["sector_slug"] == "banking-finance"
    assert body["fetch_status"] == "fallback"
    assert body["cached"] is False
    assert body["repo_rate_pct"] == 6.0
    assert body["gnpa_scb_pct"] == 1.8
    assert len(body["metrics"]) == 4

    second = client.get("/api/sectors/banking-finance/live-metrics")
    assert second.status_code == 200
    assert second.json()["cached"] is True


def test_banking_live_metrics_live_success(monkeypatch) -> None:
    banking_service.clear_banking_live_cache()
    monkeypatch.setattr(
        banking_service,
        "_fetch_world_bank_indicator",
        lambda code: (52.4, "2024") if code == "FD.AST.PRVT.GD.ZS" else (2.1, "2024"),
    )

    client = TestClient(app)
    resp = client.get("/api/sectors/banking-finance/live-metrics")
    assert resp.status_code == 200
    body = resp.json()
    assert body["fetch_status"] == "partial" or body["fetch_status"] == "live"
    assert body["metrics"][0]["value"] == 52.4
    assert body["metrics"][0]["status"] == "live"
    banking_service.clear_banking_live_cache()
