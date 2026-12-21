export type ClaimType = 'fact' | 'calculated' | 'interpretation' | 'assumption' | 'unavailable';
export type SectorStatus = 'published' | 'draft' | 'planned';
export type CostWeight = 'high' | 'medium' | 'low' | 'variable';
export type SectorLevel = 'macro_sector' | 'sector' | 'industry' | 'sub_sector';
export type BarrierLevel = 'low' | 'medium' | 'high' | 'very_high';
export type BarrierScore = 1 | 2 | 3 | 4;
export type AudienceMode = 'beginner' | 'analyst';

export interface AtAGlanceItem {
  id: string;
  label: string;
  value: string;
  detail: string;
  icon: string;
}

export interface EcosystemStep {
  role: string;
  title: string;
  description: string;
}

export interface HierarchyNode {
  id: string;
  name: string;
  level_label: string;
  description: string;
  code: string;
  segment_ref: string | null;
  is_target: boolean;
  children: HierarchyNode[];
}

export interface SegmentProfile {
  id: string;
  name: string;
  short_label: string;
  voltage_band: string;
  plain_summary: string;
  entry_barrier: BarrierLevel;
  subcategories: string[];
  applications: string[];
  manufacturing_requirements: string[];
  key_raw_materials: string[];
  major_players: string[];
  competitive_landscape: string;
  new_entrant_opportunity: string;
  time_to_credibility: string;
}

export interface EntryBarrierScores {
  capital_and_machinery: BarrierScore;
  technical_expertise: BarrierScore;
  testing_and_certifications: BarrierScore;
  customer_approvals: BarrierScore;
  working_capital_and_scale: BarrierScore;
  raw_material_access: BarrierScore;
}

export interface EntryBarrierItem {
  id: string;
  segment: string;
  layer: 'product_category' | 'sub_component' | 'service';
  overall_rating: BarrierLevel;
  rating_reason: string;
  scores: EntryBarrierScores;
  difficulty_summary: string;
  investments_and_capabilities: string;
  time_to_credibility: string;
  incumbent_advantages: string;
  opportunity_for_new_entrants: string;
  segment_ref: string | null;
}

export interface SourceReference {
  title: string;
  url: string;
  organization: string;
  source_type: string;
  note: string;
  verified_date: string | null;
  availability?: 'available' | 'unavailable';
}

export interface ClaimBlock {
  title: string;
  summary: string;
  details: string;
  claim_type: ClaimType;
  bullets: string[];
}

export interface ClassificationFramework {
  standard: string;
  code: string;
  source_name?: string;
  verified_date?: string | null;
  level_1: string;
  level_2: string;
  level_3: string;
  level_4: string;
  note: string;
}

export interface IndustryClassification {
  is_standalone_sector: boolean;
  verdict: string;
  why_classified_here: string;
  macro_sector: string;
  parent_sector: string;
  industry: string;
  sub_sector: string;
  conceptual_hierarchy_note?: string;
  source_note?: string;
  last_verified_date?: string | null;
  frameworks: ClassificationFramework[];
  sibling_segments: string[];
}

export interface ProductJourneyStage {
  step: number;
  name: string;
  short_label: string;
  what_happens: string;
  participants: string[];
  inputs_required: string[];
  cost_and_quality_drivers: string;
  value_created: string;
}

export interface MoneyFlowParticipant {
  id: string;
  role: string;
  short_title: string;
  sells_to: string;
  provides: string;
  paid_by: string;
  revenue_drivers: string;
  profitability_drivers: string;
  major_costs_and_risks: string;
}

export interface MoneyFlowSection {
  overview: string;
  commercial_note: string;
  participants: MoneyFlowParticipant[];
}

export interface SegmentComparisonRow {
  id: string;
  name: string;
  applications: string;
  typical_customers: string;
  manufacturing_complexity: string;
  capital_requirements: string;
  technical_capabilities: string;
  testing_infrastructure: string;
  customer_approvals: string;
  working_capital: string;
  new_entrant_opportunities: string;
}

export interface LearningCheckpoint {
  id: string;
  question: string;
  options: string[];
  correct_index: number;
  explanation: string;
  related_term_slug?: string | null;
}

export interface TransformerTypeItem {
  id: string;
  name: string;
  group: 'grid' | 'renewables_data' | 'industrial_safety';
  voltage_role: string;
  cooling_insulation: string;
  typical_applications: string;
  key_differentiator: string;
  beginner_note: string;
}

export interface ComponentItem {
  id: string;
  name: string;
  role: string;
  plain_analogy: string;
  material_or_type: string;
  cost_or_reliability_note: string;
  svg_zone: string;
}

export interface ManufacturingStage {
  step: number;
  name: string;
  plain_explanation: string;
  technical_detail: string;
  quality_check: string;
  bottleneck_note: string;
}

export interface TestComparisonItem {
  name: string;
  category: 'routine' | 'type';
  purpose: string;
  plain_meaning: string;
  frequency: string;
}

export interface ApplicationIndustry {
  id: string;
  name: string;
  summary: string;
  transformer_types_used: string;
  growth_catalyst: string;
}

export interface EcosystemPlayer {
  name: string;
  ownership_type: string;
  focus_areas: string;
  notable_strength: string;
}

export interface EcosystemPlayerGroup {
  group_name: string;
  description: string;
  players: EcosystemPlayer[];
}

export interface EmergingTrend {
  title: string;
  category: string;
  summary: string;
  why_it_matters: string;
  claim_type: ClaimType;
}

export interface ValueChainStage {
  step: number;
  name: string;
  plain_role: string;
  analyst_detail: string;
  key_inputs_or_players: string[];
  value_driver: string;
  claim_type: ClaimType;
}

export interface CostItem {
  name: string;
  category: string;
  relative_importance: CostWeight;
  plain_explanation: string;
  cost_driver: string;
  volatility_note: string;
}

export interface FinancialMetricGuide {
  slug: string;
  name: string;
  short_label: string;
  simple_explanation: string;
  detailed_definition: string;
  why_it_matters_here: string;
  what_to_watch: string;
  data_status: 'framework_only' | 'unavailable';
}

export interface DemandSupplyFactor {
  title: string;
  description: string;
  time_horizon: 'near_term' | 'medium_term' | 'structural';
  claim_type: ClaimType;
}

export interface DemandSupplySection {
  overview: string;
  demand_factors: DemandSupplyFactor[];
  supply_factors: DemandSupplyFactor[];
  bottlenecks: string[];
}

export interface DataAvailabilityNote {
  metric_or_topic: string;
  status: 'included' | 'qualitative_only' | 'unavailable';
  explanation: string;
  recommended_source: string;
}

export interface SectorInsight {
  id: string;
  title: string;
  summary: string;
  section_anchor: string;
  sector_slug?: string;
  audience: 'beginner' | 'analyst' | 'both';
  claim_type: ClaimType;
}

export type RelationshipType =
  | 'official_classification'
  | 'value_chain'
  | 'end_user'
  | 'adjacent_sector'
  | 'company_ecosystem';

export interface IndustryRelationship {
  target_id: string;
  target_name: string;
  target_slug?: string | null;
  relationship_type: RelationshipType;
  direction: 'upstream' | 'downstream' | 'lateral' | 'classification';
  explanation: string;
  is_canonical: boolean;
}

export interface SectorAnalysis {
  how_it_works: string;
  revenue_model: string;
  costs: string[];
  growth_drivers: string[];
  risks: string[];
  opportunities: string[];
  players_note: string;
  sources: SourceReference[];
  data_note: string;
  understand_industry?: ClaimBlock | null;
  at_a_glance?: AtAGlanceItem[];
  ecosystem_flow?: EcosystemStep[];
  visual_key?: string | null;
  industry_classification?: IndustryClassification | null;
  hierarchy_tree?: HierarchyNode | null;
  segment_profiles?: SegmentProfile[];
  segment_comparison?: SegmentComparisonRow[];
  product_journey?: ProductJourneyStage[];
  money_flow?: MoneyFlowSection | null;
  learning_checkpoints?: LearningCheckpoint[];
  entry_barriers?: EntryBarrierItem[];
  entry_barriers_note?: string;
  how_it_works_steps?: string[];
  transformer_types?: TransformerTypeItem[];
  components?: ComponentItem[];
  manufacturing_process?: ManufacturingStage[];
  testing_standards?: TestComparisonItem[];
  applications?: ApplicationIndustry[];
  ecosystem_player_groups?: EcosystemPlayerGroup[];
  emerging_trends?: EmergingTrend[];
  market_size_and_growth?: ClaimBlock | null;
  value_chain?: ValueChainStage[];
  demand_and_supply?: DemandSupplySection | null;
  players_evaluation_framework?: string[];
  revenue_streams?: ClaimBlock[];
  cost_structure?: CostItem[];
  financial_metrics_guide?: FinancialMetricGuide[];
  future_outlook?: ClaimBlock[];
  data_availability?: DataAvailabilityNote[];
  video_references?: SourceReference[];
  key_terms?: string[];
  insights?: SectorInsight[];
  source_verification_guidance?: string[];
  reporting_metadata?: Record<string, string>;
  functional_route?: string[];
  primary_buyers?: string[];
  related_industries?: IndustryRelationship[];
  enabled_modules?: string[];
}

export interface UpcomingSector {
  id: string;
  name: string;
  category: string;
  macro_sector?: string;
  canonical_macro_sector?: string;
  parent_sector?: string;
  sector_level?: SectorLevel;
  region: string;
  summary: string;
  status: 'planned';
}

export interface SectorSummary {
  id: string;
  name: string;
  slug: string;
  summary: string;
  tagline: string;
  macro_sector?: string;
  canonical_macro_sector?: string;
  parent_sector?: string;
  industry_group?: string;
  sector_level?: SectorLevel;
  category: string;
  region: string;
  status: SectorStatus;
  research_type: string;
  reading_time_minutes: number;
  last_reviewed_date: string | null;
  published_date: string | null;
  tags: string[];
  highlights: string[];
  what_it_does: string;
  why_it_matters: string;
  key_trends: string[];
  related_company_slugs?: string[];
}

export interface SectorDetail extends SectorSummary {
  analysis: SectorAnalysis;
}

export interface SectorCatalogResponse {
  items: SectorSummary[];
  total: number;
  offset: number;
  limit: number;
  has_more: boolean;
  categories: string[];
  regions: string[];
  upcoming_sectors: UpcomingSector[];
  insights: SectorInsight[];
}

export interface GlossaryTerm {
  id: string;
  slug: string;
  term: string;
  short_label: string;
  category: string;
  simple_explanation: string;
  detailed_definition: string;
  why_it_matters: string;
  example: string;
  formula: string | null;
  related_sectors: string[];
}

export interface GlossaryListResponse {
  items: GlossaryTerm[];
  total: number;
  categories: string[];
}
