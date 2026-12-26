import { apiGet } from './apiClient';

export interface LiveMetricPoint {
  id: string;
  label: string;
  value: number | null;
  unit: string;
  data_period: string;
  source_name: string;
  source_url: string;
  note: string;
  status: 'live' | 'curated_fallback' | 'unavailable';
}

export interface EnergyLiveMetricsResponse {
  sector_slug: string;
  fetch_status: 'live' | 'partial' | 'fallback';
  cached: boolean;
  last_checked_at: string;
  capacity_snapshot_as_of: string;
  total_installed_gw: number;
  non_fossil_gw: number;
  non_fossil_share_pct: number;
  metrics: LiveMetricPoint[];
  disclaimer: string;
}

export function fetchEnergyLiveMetrics(
  signal?: AbortSignal,
): Promise<EnergyLiveMetricsResponse> {
  return apiGet<EnergyLiveMetricsResponse>('/api/sectors/energy-power/live-metrics', {
    signal,
    cacheTtlMs: 5 * 60_000,
  });
}
