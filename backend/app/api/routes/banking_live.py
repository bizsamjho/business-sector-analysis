"""Cached live-metrics endpoint for the Banking & Finance sector."""

from fastapi import APIRouter

from app.banking_live.schemas import BankingLiveMetricsResponse
from app.banking_live.service import get_banking_live_metrics

router = APIRouter(prefix="/api/sectors/banking-finance", tags=["Sectors"])


@router.get(
    "/live-metrics",
    response_model=BankingLiveMetricsResponse,
    summary="Get cached live Banking & Finance macro indicators",
)
def read_banking_live_metrics() -> BankingLiveMetricsResponse:
    """Return World Bank live banking indicators for India with 24h cache and safe fallback."""
    return get_banking_live_metrics()
