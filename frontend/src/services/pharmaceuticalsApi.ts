import { apiGet } from './apiClient';
import type { SectorEntityDto, SectorMetricDto, SectorTimelineDto } from './bankingApi';

export interface SectorSegmentDto {
  segment_type: string;
  item_key: string;
  title: string;
  subtitle: string;
  summary: string;
  source_label: string;
  sort_order: number;
  details_payload: Record<string, unknown>;
}

export interface FullSectorContentPayload {
  sector_slug: string;
  source_mode: 'database' | 'backend_seed' | 'empty';
  cached?: boolean;
  metrics: SectorMetricDto[];
  segments: SectorSegmentDto[];
  timeline_events: SectorTimelineDto[];
  entity_profiles: SectorEntityDto[];
}

/**
 * Fetch 100% backend/database-driven Pharmaceuticals sector content.
 * Zero pharmaceutical content is hardcoded in the frontend.
 */
export function fetchPharmaceuticalsContent(
  signal?: AbortSignal,
): Promise<FullSectorContentPayload> {
  return apiGet<FullSectorContentPayload>('/api/sectors/pharmaceuticals/content', {
    signal,
    cacheTtlMs: 120_000,
    retries: 1,
  });
}
