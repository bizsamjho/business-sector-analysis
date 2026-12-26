"""Cached live-metrics endpoint for the Energy & Power sector."""

from fastapi import APIRouter

from app.energy_live.schemas import EnergyLiveMetricsResponse
from app.energy_live.service import get_energy_live_metrics

router = APIRouter(prefix="/api/sectors/energy-power", tags=["Sectors"])


@router.get(
    "/live-metrics",
    response_model=EnergyLiveMetricsResponse,
    summary="Get cached live Energy & Power macro indicators",
)
def read_energy_live_metrics() -> EnergyLiveMetricsResponse:
    """Return World Bank live indicators for India with 24h cache and safe fallback."""
    return get_energy_live_metrics()
