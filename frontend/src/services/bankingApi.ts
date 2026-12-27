import { apiGet } from './apiClient';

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

export interface SectorContentPayload {
  sector_slug: string;
  source_mode: 'database' | 'empty';
  metrics: unknown[];
  timeline_events: unknown[];
  entity_profiles: unknown[];
}

/** Fetch cached live World Bank banking macro indicators from the FastAPI backend. */
export function fetchBankingLiveMetrics(signal?: AbortSignal): Promise<BankingLivePayload> {
  return apiGet<BankingLivePayload>('/api/sectors/banking-finance/live-metrics', {
    signal,
    cacheTtlMs: 60_000,
    retries: 1,
  });
}

/** Fetch DB-backed normalized content (metrics, timeline, entities) for a sector slug. */
export function fetchSectorContent(
  slug: string,
  signal?: AbortSignal,
): Promise<SectorContentPayload> {
  return apiGet<SectorContentPayload>(
    `/api/sectors/${encodeURIComponent(slug)}/content`,
    { signal, cacheTtlMs: 120_000 },
  );
}
