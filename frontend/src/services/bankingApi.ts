import { apiGet } from './apiClient';

export type DataClassification = 'live' | 'official_historical' | 'curated' | 'illustrative';

export interface BankingLiveMetricPoint {
  id: string;
  label: string;
  value: number | null;
  unit: string;
  data_period: string;
  source_name: string;
  status: 'live' | 'curated_fallback' | 'unavailable';
}

export interface BankingLivePayload {
  fetch_status: 'live' | 'partial' | 'fallback';
  cached: boolean;
  metrics: BankingLiveMetricPoint[];
}

export interface SectorMetricDto {
  metric_group: string;
  metric_key: string;
  label: string;
  value_numeric: string | null;
  unit: string;
  reporting_period: string;
  data_classification: DataClassification;
  source_label: string;
  source_url: string;
  note: string;
}

export interface SectorTimelineDto {
  event_date_label: string;
  category: string;
  title: string;
  summary: string;
  affected_segments: string;
  source_label: string;
}

export interface EntityProfilePayload {
  nim?: number;
  casa?: number;
  gnpa?: number;
  nnpa?: number;
  roa?: number;
  roe?: number;
  crar_label?: string;
  cd_ratio_label?: string;
  business_model?: string;
  [key: string]: string | number | undefined;
}

export interface SectorEntityDto {
  entity_slug: string;
  name: string;
  ticker: string;
  category: string;
  reporting_period: string;
  reporting_basis: string;
  source_label: string;
  profile_payload: EntityProfilePayload;
}

export interface SectorContentPayload {
  sector_slug: string;
  source_mode: 'database' | 'empty';
  metrics: SectorMetricDto[];
  timeline_events: SectorTimelineDto[];
  entity_profiles: SectorEntityDto[];
}

/** Fetch cached live World Bank banking macro indicators from the FastAPI backend. */
export function fetchBankingLiveMetrics(signal?: AbortSignal): Promise<BankingLivePayload> {
  return apiGet<BankingLivePayload>('/api/sectors/banking-finance/live-metrics', {
    signal,
    cacheTtlMs: 60_000,
    retries: 1,
  });
}

/** Fetch strictly typed DB-backed normalized content (metrics, timeline, entities) for a sector. */
export function fetchSectorContent(
  slug: string,
  signal?: AbortSignal,
): Promise<SectorContentPayload> {
  return apiGet<SectorContentPayload>(
    `/api/sectors/${encodeURIComponent(slug)}/content`,
    { signal, cacheTtlMs: 120_000 },
  );
}
