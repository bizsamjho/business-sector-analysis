"""Pydantic v2 schemas for BizSamjho sector research APIs."""

from datetime import date
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, HttpUrl

ClaimType = Literal["fact", "calculated", "interpretation", "assumption", "unavailable"]
SectorStatus = Literal["published", "draft", "planned"]
CostWeight = Literal["high", "medium", "low", "variable"]
SectorLevel = Literal["macro_sector", "sector", "industry", "sub_sector"]
BarrierLevel = Literal["low", "medium", "high", "very_high"]
BarrierScore = Literal[1, 2, 3, 4]
RelationshipType = Literal[
    "official_classification",
    "value_chain",
    "end_user",
    "adjacent_sector",
    "company_ecosystem",
]


class IndustryRelationship(BaseModel):
    """Explicit relationship separating taxonomy, value-chain, and end-user links."""

    target_id: str
    target_name: str
    target_slug: str | None = None
    relationship_type: RelationshipType
    direction: Literal["upstream", "downstream", "lateral", "classification"] = "lateral"
    explanation: str
    is_canonical: bool = False


class SectorRelationshipsResponse(BaseModel):
    """Canonical industry relationships and linked company slugs."""

    sector_slug: str
    sector_name: str
    canonical_macro_sector: str
    functional_route: list[str] = Field(default_factory=list)
    relationships: list[IndustryRelationship] = Field(default_factory=list)
    related_company_slugs: list[str] = Field(default_factory=list)


class AtAGlanceItem(BaseModel):
    """Concise summary card answering one core question in the first 60 seconds."""

    id: str
    label: str
    value: str
    detail: str
    icon: str = "layers"


class EcosystemStep(BaseModel):
    """High-level ecosystem layer connecting suppliers, OEMs, channels, and customers."""

    role: str
    title: str
    description: str


class HierarchyNode(BaseModel):
    """Recursive node strictly separating taxonomy levels, product categories & subcategories."""

    id: str
    name: str
    level_label: str
    description: str = ""
    code: str = ""
    segment_ref: str | None = None
    is_target: bool = False
    children: list["HierarchyNode"] = Field(default_factory=list)


class SegmentProfile(BaseModel):
    """Rich drill-down profile for clicking an individual product segment in context."""

    id: str
    name: str
    short_label: str
    voltage_band: str
    plain_summary: str
    entry_barrier: BarrierLevel
    subcategories: list[str] = Field(default_factory=list)
    applications: list[str] = Field(default_factory=list)
    manufacturing_requirements: list[str] = Field(default_factory=list)
    key_raw_materials: list[str] = Field(default_factory=list)
    major_players: list[str] = Field(default_factory=list)
    competitive_landscape: str
    new_entrant_opportunity: str
    time_to_credibility: str


class EntryBarrierScores(BaseModel):
    """Qualitative 1–4 factor scores (1=Low, 2=Medium, 3=High, 4=Very High)."""

    capital_and_machinery: BarrierScore
    technical_expertise: BarrierScore
    testing_and_certifications: BarrierScore
    customer_approvals: BarrierScore
    working_capital_and_scale: BarrierScore
    raw_material_access: BarrierScore


class EntryBarrierItem(BaseModel):
    """Independent barrier-to-entry assessment for a single ecosystem segment."""

    id: str
    segment: str
    layer: Literal["product_category", "sub_component", "service"]
    overall_rating: BarrierLevel
    rating_reason: str
    scores: EntryBarrierScores
    difficulty_summary: str
    investments_and_capabilities: str
    time_to_credibility: str
    incumbent_advantages: str
    opportunity_for_new_entrants: str
    segment_ref: str | None = None


class SourceReference(BaseModel):
    """Attributed source supporting qualitative or quantitative claims."""

    model_config = ConfigDict(extra="ignore")

    title: str
    url: HttpUrl
    organization: str = ""
    source_type: str = "government"
    note: str = ""
    verified_date: date | None = None
    availability: Literal["available", "unavailable"] = "available"


class ClaimBlock(BaseModel):
    """Structured content block carrying explicit epistemic/claim classification."""

    title: str
    summary: str
    details: str = ""
    claim_type: ClaimType = "fact"
    bullets: list[str] = Field(default_factory=list)


class ClassificationFramework(BaseModel):
    """Maps a sub-sector inside a recognized national or global industry taxonomy."""

    standard: str
    code: str
    source_name: str = ""
    verified_date: date | None = None
    level_1: str
    level_2: str
    level_3: str
    level_4: str
    note: str = ""


class IndustryClassification(BaseModel):
    """Explicit parent-sector / sub-sector placement for a researched industry."""

    is_standalone_sector: bool = False
    verdict: str
    why_classified_here: str
    macro_sector: str
    parent_sector: str
    industry: str
    sub_sector: str
    conceptual_hierarchy_note: str = ""
    source_note: str = ""
    last_verified_date: date | None = None
    frameworks: list[ClassificationFramework] = Field(default_factory=list)
    sibling_segments: list[str] = Field(default_factory=list)


class ProductJourneyStage(BaseModel):
    """Reusable stage in an interactive 'Follow the Product' journey."""

    step: int = Field(ge=1)
    name: str
    short_label: str
    what_happens: str
    participants: list[str] = Field(default_factory=list)
    inputs_required: list[str] = Field(default_factory=list)
    cost_and_quality_drivers: str
    value_created: str


class MoneyFlowParticipant(BaseModel):
    """Reusable participant node in an interactive 'Follow the Money' diagram."""

    id: str
    role: str
    short_title: str
    sells_to: str
    provides: str
    paid_by: str
    revenue_drivers: str
    profitability_drivers: str
    major_costs_and_risks: str


class MoneyFlowSection(BaseModel):
    """Commercial flow wrapper noting industry-specific differences."""

    overview: str
    commercial_note: str
    participants: list[MoneyFlowParticipant] = Field(default_factory=list)


class SegmentComparisonRow(BaseModel):
    """Structured side-by-side comparison attribute for a product segment."""

    id: str
    name: str
    applications: str
    typical_customers: str
    manufacturing_complexity: str
    capital_requirements: str
    technical_capabilities: str
    testing_infrastructure: str
    customer_approvals: str
    working_capital: str
    new_entrant_opportunities: str


class LearningCheckpoint(BaseModel):
    """Optional beginner knowledge-check question with immediate explanation."""

    id: str
    question: str
    options: list[str]
    correct_index: int = Field(ge=0)
    explanation: str
    related_term_slug: str | None = None


class TransformerTypeItem(BaseModel):
    """Comparison row describing a distinct type of transformer."""

    id: str
    name: str
    group: Literal["grid", "renewables_data", "industrial_safety"]
    voltage_role: str
    cooling_insulation: str
    typical_applications: str
    key_differentiator: str
    beginner_note: str


class ComponentItem(BaseModel):
    """Physical component mapped to an interactive architecture cutaway zone."""

    id: str
    name: str
    role: str
    plain_analogy: str
    material_or_type: str
    cost_or_reliability_note: str
    svg_zone: str


class ManufacturingStage(BaseModel):
    """Single stage in the end-to-end transformer factory process."""

    step: int = Field(ge=1)
    name: str
    plain_explanation: str
    technical_detail: str
    quality_check: str
    bottleneck_note: str = ""


class TestComparisonItem(BaseModel):
    """Routine vs. Type test comparison entry grounded in IS 1180 / IS 2026."""

    name: str
    category: Literal["routine", "type"]
    purpose: str
    plain_meaning: str
    frequency: str


class ApplicationIndustry(BaseModel):
    """End-user industry powered by transformers."""

    id: str
    name: str
    summary: str
    transformer_types_used: str
    growth_catalyst: str


class EcosystemPlayer(BaseModel):
    """Qualitative company capability profile (explicitly NOT a market-share ranking)."""

    name: str
    ownership_type: str
    focus_areas: str
    notable_strength: str


class EcosystemPlayerGroup(BaseModel):
    """Grouping of real market participants by business archetype."""

    group_name: str
    description: str
    players: list[EcosystemPlayer] = Field(default_factory=list)


class EmergingTrend(BaseModel):
    """Technology, regulatory, or structural trend shaping the industry."""

    title: str
    category: str
    summary: str
    why_it_matters: str
    claim_type: ClaimType = "interpretation"


class ValueChainStage(BaseModel):
    """Single stage in an industry value chain."""

    step: int = Field(ge=1)
    name: str
    plain_role: str
    analyst_detail: str
    key_inputs_or_players: list[str] = Field(default_factory=list)
    value_driver: str = ""
    claim_type: ClaimType = "fact"


class CostItem(BaseModel):
    """Qualitative cost component without fabricated percentage shares."""

    name: str
    category: str
    relative_importance: CostWeight = "variable"
    plain_explanation: str
    cost_driver: str
    volatility_note: str = ""


class FinancialMetricGuide(BaseModel):
    """Explains which financial metric analysts inspect and why it matters here."""

    slug: str
    name: str
    short_label: str
    simple_explanation: str
    detailed_definition: str
    why_it_matters_here: str
    what_to_watch: str
    data_status: Literal["framework_only", "unavailable"] = "framework_only"


class DemandSupplyFactor(BaseModel):
    """Single demand or supply driver with balanced beginner and analyst framing."""

    title: str
    description: str
    time_horizon: Literal["near_term", "medium_term", "structural"] = "structural"
    claim_type: ClaimType = "interpretation"


class DemandSupplySection(BaseModel):
    """Structured demand and supply dynamics."""

    overview: str
    demand_factors: list[DemandSupplyFactor] = Field(default_factory=list)
    supply_factors: list[DemandSupplyFactor] = Field(default_factory=list)
    bottlenecks: list[str] = Field(default_factory=list)


class DataAvailabilityNote(BaseModel):
    """Transparent disclosure of what data is included vs. not yet published."""

    metric_or_topic: str
    status: Literal["included", "qualitative_only", "unavailable"]
    explanation: str
    recommended_source: str


class SectorInsight(BaseModel):
    """Key editorial insight linked directly to a section inside a sector guide."""

    id: str
    title: str
    summary: str
    section_anchor: str
    sector_slug: str = ""
    audience: Literal["beginner", "analyst", "both"] = "both"
    claim_type: ClaimType = "interpretation"


class SectorAnalysis(BaseModel):
    """Full guided industry analysis preserving backwards-compatible keys."""

    # --- Original backwards-compatible fields ---
    how_it_works: str
    revenue_model: str
    costs: list[str]
    growth_drivers: list[str]
    risks: list[str]
    opportunities: list[str]
    players_note: str
    sources: list[SourceReference]
    data_note: str

    # --- Extended structured research ---
    understand_industry: ClaimBlock | None = None
    at_a_glance: list[AtAGlanceItem] = Field(default_factory=list)
    ecosystem_flow: list[EcosystemStep] = Field(default_factory=list)
    visual_key: str | None = None
    industry_classification: IndustryClassification | None = None
    hierarchy_tree: HierarchyNode | None = None
    segment_profiles: list[SegmentProfile] = Field(default_factory=list)
    segment_comparison: list[SegmentComparisonRow] = Field(default_factory=list)
    product_journey: list[ProductJourneyStage] = Field(default_factory=list)
    money_flow: MoneyFlowSection | None = None
    learning_checkpoints: list[LearningCheckpoint] = Field(default_factory=list)
    entry_barriers: list[EntryBarrierItem] = Field(default_factory=list)
    entry_barriers_note: str = ""
    how_it_works_steps: list[str] = Field(default_factory=list)
    transformer_types: list[TransformerTypeItem] = Field(default_factory=list)
    components: list[ComponentItem] = Field(default_factory=list)
    manufacturing_process: list[ManufacturingStage] = Field(default_factory=list)
    testing_standards: list[TestComparisonItem] = Field(default_factory=list)
    applications: list[ApplicationIndustry] = Field(default_factory=list)
    ecosystem_player_groups: list[EcosystemPlayerGroup] = Field(default_factory=list)
    emerging_trends: list[EmergingTrend] = Field(default_factory=list)
    market_size_and_growth: ClaimBlock | None = None
    value_chain: list[ValueChainStage] = Field(default_factory=list)
    demand_and_supply: DemandSupplySection | None = None
    players_evaluation_framework: list[str] = Field(default_factory=list)
    revenue_streams: list[ClaimBlock] = Field(default_factory=list)
    cost_structure: list[CostItem] = Field(default_factory=list)
    financial_metrics_guide: list[FinancialMetricGuide] = Field(default_factory=list)
    future_outlook: list[ClaimBlock] = Field(default_factory=list)
    data_availability: list[DataAvailabilityNote] = Field(default_factory=list)
    video_references: list[SourceReference] = Field(default_factory=list)
    key_terms: list[str] = Field(default_factory=list)
    insights: list[SectorInsight] = Field(default_factory=list)
    source_verification_guidance: list[str] = Field(default_factory=list)
    reporting_metadata: dict[str, str] = Field(default_factory=dict)

    # --- Canonical taxonomy, configurability & relationship fields ---
    functional_route: list[str] = Field(default_factory=list)
    primary_buyers: list[str] = Field(default_factory=list)
    related_industries: list[IndustryRelationship] = Field(default_factory=list)
    enabled_modules: list[str] = Field(default_factory=list)


class UpcomingSector(BaseModel):
    """Planned sector or sub-sector in the research pipeline."""

    id: str
    name: str
    category: str
    macro_sector: str = ""
    parent_sector: str = ""
    sector_level: SectorLevel = "sector"
    region: str
    summary: str
    status: Literal["planned"] = "planned"


class SectorSummary(BaseModel):
    """Summary representation returned by `/api/sectors`."""

    id: str
    name: str
    slug: str
    summary: str
    tagline: str = ""
    macro_sector: str = ""
    canonical_macro_sector: str = ""
    parent_sector: str = ""
    industry_group: str = ""
    sector_level: SectorLevel = "sub_sector"
    category: str = "Industrials"
    region: str = "India"
    status: SectorStatus = "published"
    research_type: str = "qualitative"
    reading_time_minutes: int = Field(default=10, ge=1)
    last_reviewed_date: date | None = None
    published_date: date | None = None
    tags: list[str] = Field(default_factory=list)
    highlights: list[str] = Field(default_factory=list)
    what_it_does: str = ""
    why_it_matters: str = ""
    key_trends: list[str] = Field(default_factory=list)
    related_company_slugs: list[str] = Field(default_factory=list)


class SectorDetail(SectorSummary):
    """Full sector representation returned by `/api/sectors/{slug}`."""

    analysis: SectorAnalysis


class SectorCatalogResponse(BaseModel):
    """Paginated catalog envelope with filter facets and planned roadmap sectors."""

    items: list[SectorSummary]
    total: int = Field(ge=0)
    offset: int = Field(ge=0)
    limit: int = Field(ge=1)
    has_more: bool
    categories: list[str] = Field(default_factory=list)
    regions: list[str] = Field(default_factory=list)
    upcoming_sectors: list[UpcomingSector] = Field(default_factory=list)
    insights: list[SectorInsight] = Field(default_factory=list)
