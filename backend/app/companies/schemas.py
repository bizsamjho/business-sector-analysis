"""Pydantic v2 schemas for reusable BizSamjho company case studies."""

from datetime import date
from typing import Literal

from pydantic import BaseModel, HttpUrl

ClaimType = Literal["fact", "calculated", "interpretation", "assumption", "guidance", "unavailable"]
SegmentStatus = Literal["operational", "under_development", "planned"]


class CompanySource(BaseModel):
    """Primary or secondary source backing company research points."""

    title: str
    url: HttpUrl
    organization: str
    source_type: str
    note: str = ""
    verified_date: date


class CompanyClassification(BaseModel):
    """Separates functional ecosystem placement from official market taxonomy."""

    functional_route: list[str]
    official_classification: list[str]
    explanation: str
    is_pure_play_transformer_oem: bool = False
    ecosystem_role: str


class CompanySegment(BaseModel):
    """Distinct business activity with explicit operational status."""

    id: str
    name: str
    status: SegmentStatus
    plain_summary: str
    what_it_does: str
    key_details: str
    order_book_share_pct: float | None = None
    revenue_note: str = ""


class FinancialDataPoint(BaseModel):
    """Auditable financial figure carrying period, unit, currency, and basis."""

    id: str
    label: str
    period: str
    value: float | None = None
    unit: str = "INR Crore"
    basis: Literal["Consolidated", "Standalone", "Not applicable"] = "Consolidated"
    yoy_note: str = ""
    plain_explanation: str
    technical_definition: str
    claim_type: ClaimType = "fact"
    source_note: str = ""


class QuarterlySnapshot(BaseModel):
    """Verified quarterly / annual comparison row for charts & tables."""

    period: str
    basis: Literal["Consolidated", "Standalone"] = "Consolidated"
    revenue_cr: float | None = None
    ebitda_cr: float | None = None
    ebitda_margin_pct: float | None = None
    pat_cr: float | None = None
    yoy_revenue_note: str = ""
    note: str = ""


class OrderBookSlice(BaseModel):
    """Vertical share of unexecuted order book (with explicit reporting date)."""

    segment: str
    share_pct: float
    value_cr: float | None = None
    note: str = ""


class MarginCauseItem(BaseModel):
    """Categorized explanation of margin or execution pressure."""

    title: str
    category: Literal[
        "industry_wide",
        "company_specific",
        "temporary_pressure",
        "structural_risk",
    ]
    plain_explanation: str
    evidence_note: str
    claim_type: ClaimType = "interpretation"


class PeerComparisonRow(BaseModel):
    """Comparable peer metric row on identical reporting period and basis."""

    company: str
    ticker: str
    period: str
    basis: Literal["Consolidated", "Standalone"] = "Consolidated"
    revenue_cr: float | None = None
    ebitda_cr: float | None = None
    ebitda_margin_pct: float | None = None
    order_book_note: str
    business_mix_note: str
    is_subject: bool = False


class OutlookItem(BaseModel):
    """Forward-looking item distinguishing confirmed, guidance, planned, and interpretation."""

    title: str
    classification: Literal["confirmed", "management_guidance", "announced_plan", "interpretation"]
    summary: str
    watch_out: str = ""


class QuarterlyWatchItem(BaseModel):
    """Beginner-friendly indicator for the interactive quarterly monitoring checklist."""

    id: str
    indicator: str
    what_it_means: str
    why_it_matters: str
    improvement_signal: str
    deterioration_signal: str
    where_to_find: str


class TermExplanation(BaseModel):
    """Plain-language company-contextual glossary item."""

    term: str
    simple_explanation: str
    technical_definition: str
    company_example: str
    glossary_slug: str | None = None


class CompanySummary(BaseModel):
    """Summary metadata for listing companies across the platform."""

    id: str
    slug: str
    name: str
    ticker: str
    exchange: str = "NSE"
    tagline: str
    summary: str
    ecosystem_role: str
    related_sector_slug: str
    last_reported_period: str
    last_verified_date: date


class CompanyProfile(CompanySummary):
    """Full editorial company case study."""

    classification: CompanyClassification
    eli5_overview: dict[str, str]
    simple_analogy: str
    business_segments: list[CompanySegment]
    key_clients: list[str]
    revenue_model_summary: str
    how_money_flows: list[str]
    financial_metrics: list[FinancialDataPoint]
    quarterly_history: list[QuarterlySnapshot]
    order_book_as_of: str
    order_book_total_cr: float | None = None
    order_book_breakdown: list[OrderBookSlice]
    cash_flow_comparison: list[dict[str, object]]
    why_order_book_ne_profit: str
    margin_analysis: list[MarginCauseItem]
    peer_comparison: list[PeerComparisonRow]
    peer_note: str
    future_outlook: list[OutlookItem]
    risks: list[str]
    quarterly_checklist: list[QuarterlyWatchItem]
    next_reporting_note: str
    terms_explained: list[TermExplanation]
    sources: list[CompanySource]
    disclaimer: str
