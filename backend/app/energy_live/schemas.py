"""Pydantic v2 schemas for cached Energy & Power live/fallback metrics."""

from datetime import datetime
from typing import Literal

from pydantic import BaseModel, Field


class LiveMetricPoint(BaseModel):
    """Single auditable indicator with explicit source, period, and unit."""

    id: str
    label: str
    value: float | None = None
    unit: str
    data_period: str
    source_name: str
    source_url: str
    note: str = ""
    status: Literal["live", "curated_fallback", "unavailable"] = "curated_fallback"


class EnergyLiveMetricsResponse(BaseModel):
    """Response envelope for GET /api/sectors/energy-power/live-metrics."""

    sector_slug: str = "energy-power"
    fetch_status: Literal["live", "partial", "fallback"] = "fallback"
    cached: bool = False
    last_checked_at: datetime
    capacity_snapshot_as_of: str = "November 30, 2026"
    total_installed_gw: float = 569.35
    non_fossil_gw: float = 318.48
    non_fossil_share_pct: float = 55.94
    metrics: list[LiveMetricPoint] = Field(default_factory=list)
    disclaimer: str = (
        "Live macro indicators pull from the free World Bank Indicators API v2 "
        "with server-side caching and graceful fallback. Core capacity figures "
        "reflect dated CEA / MNRE / PIB official disclosures."
    )
