"""Pydantic v2 schemas for cached Banking & Finance live/fallback metrics."""

from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field


class BankingLiveMetricPoint(BaseModel):
    """Single auditable banking indicator with source, period, and unit."""

    id: str
    label: str
    value: float | None = None
    unit: str
    data_period: str
    source_name: str
    source_url: str
    note: str = ""
    status: Literal["live", "curated_fallback", "unavailable"] = "curated_fallback"


class BankingLiveMetricsResponse(BaseModel):
    """Response envelope for GET /api/sectors/banking-finance/live-metrics."""

    sector_slug: str = "banking-finance"
    fetch_status: Literal["live", "partial", "fallback"] = "fallback"
    cached: bool = False
    last_checked_at: datetime
    rbi_snapshot_as_of: str = "December 2026 MPC / March 2026 RBI FSR"
    repo_rate_pct: float = 6.0
    gnpa_scb_pct: float = 1.8
    crar_scb_pct: float = 17.7
    metrics: list[BankingLiveMetricPoint] = Field(default_factory=list)
    disclaimer: str = (
        "Live macro indicators pull from the free World Bank Indicators API v2 "
        "with server-side 24h caching and graceful fallback. Policy rates and SCB "
        "asset-quality snapshots reflect dated RBI MPC & Financial Stability Reports."
    )
