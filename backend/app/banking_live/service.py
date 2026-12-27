"""Server-side World Bank API v2 fetcher for Indian banking macro indicators."""

import json
import logging
import time
from datetime import UTC, datetime
from urllib.error import URLError
from urllib.request import Request, urlopen

from app.banking_live.schemas import BankingLiveMetricPoint, BankingLiveMetricsResponse

logger = logging.getLogger("bizsamjho.banking_live")

CACHE_TTL_SECONDS = 60 * 60 * 24  # 24 hours
REQUEST_TIMEOUT_SECONDS = 4.0

WORLD_BANK_BANKING_INDICATORS: list[tuple[str, str, str, str]] = [
    (
        "india-private-credit-gdp",
        "FD.AST.PRVT.GD.ZS",
        "Domestic Credit to Private Sector",
        "% of GDP",
    ),
    (
        "india-bank-npl-ratio",
        "FB.AST.NPER.ZS",
        "Bank Non-Performing Loans (Global Series)",
        "% of total gross loans",
    ),
    (
        "india-bank-liquid-reserves",
        "FB.RES.RSRV.ZS",
        "Bank Liquid Reserves to Assets",
        "%",
    ),
    (
        "india-lending-rate",
        "FR.INR.LEND",
        "Lending Interest Rate (Annual Avg)",
        "%",
    ),
]

_cache_entry: tuple[float, BankingLiveMetricsResponse] | None = None


def clear_banking_live_cache() -> None:
    """Clear in-memory cache (primarily for tests)."""
    global _cache_entry
    _cache_entry = None


def _fetch_world_bank_indicator(indicator_code: str) -> tuple[float, str] | None:
    """Return latest non-null (value, year) from World Bank API v2 or None on failure."""
    url = (
        f"https://api.worldbank.org/v2/country/IND/indicator/{indicator_code}"
        "?format=json&per_page=10"
    )
    req = Request(url, headers={"Accept": "application/json", "User-Agent": "BizSamjho/0.1"})
    try:
        with urlopen(req, timeout=REQUEST_TIMEOUT_SECONDS) as response:
            payload = json.loads(response.read().decode("utf-8"))
    except (URLError, TimeoutError, json.JSONDecodeError, OSError) as exc:
        logger.warning("World Bank banking API fetch failed for %s: %s", indicator_code, exc)
        return None

    if not isinstance(payload, list) or len(payload) < 2 or not isinstance(payload[1], list):
        return None

    for row in payload[1]:
        if isinstance(row, dict) and row.get("value") is not None and row.get("date"):
            return round(float(row["value"]), 2), str(row["date"])
    return None


def get_banking_live_metrics(*, allow_external: bool = True) -> BankingLiveMetricsResponse:
    """Return cached live Indian banking macro indicators with safe fallback."""
    global _cache_entry
    now = time.monotonic()

    if _cache_entry is not None and (now - _cache_entry[0]) < CACHE_TTL_SECONDS:
        return _cache_entry[1].model_copy(update={"cached": True})

    metrics: list[BankingLiveMetricPoint] = []
    live_count = 0

    for metric_id, wb_code, label, unit in WORLD_BANK_BANKING_INDICATORS:
        url = f"https://api.worldbank.org/v2/country/IND/indicator/{wb_code}?format=json"
        fetched = _fetch_world_bank_indicator(wb_code) if allow_external else None
        if fetched is not None:
            value, period = fetched
            live_count += 1
            metrics.append(
                BankingLiveMetricPoint(
                    id=metric_id,
                    label=label,
                    value=value,
                    unit=unit,
                    data_period=period,
                    source_name="World Bank Indicators API v2",
                    source_url=url,
                    note="Fetched live server-side and cached for 24 hours.",
                    status="live",
                )
            )
        else:
            metrics.append(
                BankingLiveMetricPoint(
                    id=metric_id,
                    label=label,
                    value=None,
                    unit=unit,
                    data_period="Unavailable",
                    source_name="World Bank Indicators API v2",
                    source_url=url,
                    note=(
                        "External API temporarily unavailable; "
                        "curated RBI benchmarks remain active."
                    ),
                    status="unavailable",
                )
            )

    if live_count == len(WORLD_BANK_BANKING_INDICATORS):
        status = "live"
    elif live_count > 0:
        status = "partial"
    else:
        status = "fallback"

    result = BankingLiveMetricsResponse(
        fetch_status=status,
        cached=False,
        last_checked_at=datetime.now(UTC),
        metrics=metrics,
    )
    _cache_entry = (now, result)
    return result
