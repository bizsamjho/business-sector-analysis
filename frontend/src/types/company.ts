export type CompanyClaimType =
  | 'fact'
  | 'calculated'
  | 'interpretation'
  | 'assumption'
  | 'guidance'
  | 'unavailable';

export type SegmentStatus = 'operational' | 'under_development' | 'planned';

export interface CompanySource {
  title: string;
  url: string;
  organization: string;
  source_type: string;
  note: string;
  verified_date: string;
}

export interface CompanyClassification {
  functional_route: string[];
  official_classification: string[];
  explanation: string;
  is_pure_play_transformer_oem: boolean;
  ecosystem_role: string;
}

export interface CompanySegment {
  id: string;
  name: string;
  status: SegmentStatus;
  plain_summary: string;
  what_it_does: string;
  key_details: string;
  order_book_share_pct: number | null;
  revenue_note: string;
}

export interface FinancialDataPoint {
  id: string;
  label: string;
  period: string;
  value: number | null;
  unit: string;
  basis: 'Consolidated' | 'Standalone' | 'Not applicable';
  yoy_note: string;
  plain_explanation: string;
  technical_definition: string;
  claim_type: CompanyClaimType;
  source_note: string;
}

export interface QuarterlySnapshot {
  period: string;
  basis: 'Consolidated' | 'Standalone';
  revenue_cr: number | null;
  ebitda_cr: number | null;
  ebitda_margin_pct: number | null;
  pat_cr: number | null;
  yoy_revenue_note: string;
  note: string;
}

export interface OrderBookSlice {
  segment: string;
  share_pct: number;
  value_cr: number | null;
  note: string;
}

export interface CashFlowComparisonItem {
  period: string;
  operating_cash_flow_cr?: number | null;
  pat_cr?: number | null;
  note?: string;
}

export interface MarginCauseItem {
  title: string;
  category:
    | 'industry_wide'
    | 'company_specific'
    | 'temporary_pressure'
    | 'structural_risk';
  plain_explanation: string;
  evidence_note: string;
  claim_type: CompanyClaimType;
}

export interface PeerComparisonRow {
  company: string;
  ticker: string;
  period: string;
  basis: 'Consolidated' | 'Standalone';
  revenue_cr: number | null;
  ebitda_cr: number | null;
  ebitda_margin_pct: number | null;
  order_book_note: string;
  business_mix_note: string;
  is_subject: boolean;
}

export interface OutlookItem {
  title: string;
  classification:
    | 'confirmed'
    | 'management_guidance'
    | 'announced_plan'
    | 'interpretation';
  summary: string;
  watch_out: string;
}

export interface QuarterlyWatchItem {
  id: string;
  indicator: string;
  what_it_means: string;
  why_it_matters: string;
  improvement_signal: string;
  deterioration_signal: string;
  where_to_find: string;
}

export interface CompanyTermExplanation {
  term: string;
  simple_explanation: string;
  technical_definition: string;
  company_example: string;
  glossary_slug: string | null;
}

export interface CompanySummary {
  id: string;
  slug: string;
  name: string;
  ticker: string;
  exchange: string;
  tagline: string;
  summary: string;
  ecosystem_role: string;
  related_sector_slug: string;
  last_reported_period: string;
  last_verified_date: string;
}

export interface CompanyListResponse {
  items: CompanySummary[];
  total: number;
}

export interface CompanyProfile extends CompanySummary {
  classification: CompanyClassification;
  eli5_overview: Record<string, string>;
  simple_analogy: string;
  business_segments: CompanySegment[];
  key_clients: string[];
  revenue_model_summary: string;
  how_money_flows: string[];
  financial_metrics: FinancialDataPoint[];
  quarterly_history: QuarterlySnapshot[];
  order_book_as_of: string;
  order_book_total_cr: number | null;
  order_book_breakdown: OrderBookSlice[];
  cash_flow_comparison: CashFlowComparisonItem[];
  why_order_book_ne_profit: string;
  margin_analysis: MarginCauseItem[];
  peer_comparison: PeerComparisonRow[];
  peer_note: string;
  future_outlook: OutlookItem[];
  risks: string[];
  quarterly_checklist: QuarterlyWatchItem[];
  next_reporting_note: string;
  terms_explained: CompanyTermExplanation[];
  sources: CompanySource[];
  disclaimer: string;
}
