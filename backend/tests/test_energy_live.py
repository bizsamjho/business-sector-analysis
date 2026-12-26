"""Tests for the cached Energy & Power live-metrics backend endpoint."""

from unittest.mock import patch

from fastapi.testclient import TestClient

from app.energy_live.service import clear_energy_live_cache


def test_live_metrics_returns_live_and_caches(client: TestClient) -> None:
    clear_energy_live_cache()
    with patch(
        "app.energy_live.service._fetch_world_bank_indicator",
        side_effect=[(99.6, "2023"), (1250.4, "2022")],
    ) as mock_fetch:
        first = client.get("/api/sectors/energy-power/live-metrics")
        assert first.status_code == 200
        body = first.json()
        assert body["fetch_status"] == "live"
        assert body["cached"] is False
        assert body["total_installed_gw"] == 569.35
        assert body["metrics"][0]["value"] == 99.6
        assert body["metrics"][0]["status"] == "live"
        assert mock_fetch.call_count == 2

        second = client.get("/api/sectors/energy-power/live-metrics")
        assert second.status_code == 200
        assert second.json()["cached"] is True
        assert mock_fetch.call_count == 2  # served from 24h cache


def test_live_metrics_graceful_fallback_on_failure(client: TestClient) -> None:
    clear_energy_live_cache()
    with patch(
        "app.energy_live.service._fetch_world_bank_indicator",
        return_value=None,
    ):
        response = client.get("/api/sectors/energy-power/live-metrics")
        assert response.status_code == 200
        body = response.json()
        assert body["fetch_status"] == "fallback"
        assert body["total_installed_gw"] == 569.35
        assert all(m["status"] == "unavailable" for m in body["metrics"])
