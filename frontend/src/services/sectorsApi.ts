import { apiGet } from './apiClient';
import type {
  IndustryRelationship,
  SectorCatalogResponse,
  SectorDetail,
  SectorSummary,
} from '../types/api';

export interface SectorQueryParams {
  q?: string;
  category?: string;
  macro_sector?: string;
  region?: string;
  sort?: 'featured' | 'name' | '-name' | 'reviewed_at' | '-reviewed_at' | 'reading_time' | '-reading_time';
  offset?: number;
  limit?: number;
}

export interface SectorRelationshipsResponse {
  sector_slug: string;
  sector_name: string;
  canonical_macro_sector: string;
  functional_route: string[];
  relationships: IndustryRelationship[];
  related_company_slugs: string[];
}

function buildQuery(params?: SectorQueryParams): string {
  if (!params) return '';
  const sp = new URLSearchParams();
  if (params.q?.trim()) sp.set('q', params.q.trim());
  if (params.category?.trim()) sp.set('category', params.category.trim());
  if (params.macro_sector?.trim()) sp.set('macro_sector', params.macro_sector.trim());
  if (params.region?.trim()) sp.set('region', params.region.trim());
  if (params.sort) sp.set('sort', params.sort);
  if (params.offset !== undefined) sp.set('offset', String(params.offset));
  if (params.limit !== undefined) sp.set('limit', String(params.limit));
  const encoded = sp.toString();
  return encoded ? `?${encoded}` : '';
}

export function fetchSectors(params?: SectorQueryParams, signal?: AbortSignal): Promise<SectorSummary[]> {
  return apiGet<SectorSummary[]>(`/api/sectors${buildQuery(params)}`, { signal });
}

export function fetchSectorCatalog(
  params?: SectorQueryParams,
  signal?: AbortSignal,
): Promise<SectorCatalogResponse> {
  return apiGet<SectorCatalogResponse>(`/api/sectors/catalog${buildQuery(params)}`, { signal });
}

export function fetchSectorDetail(slug: string, signal?: AbortSignal): Promise<SectorDetail> {
  return apiGet<SectorDetail>(`/api/sectors/${encodeURIComponent(slug)}`, { signal });
}

export function fetchSectorRelationships(
  slug: string,
  signal?: AbortSignal,
): Promise<SectorRelationshipsResponse> {
  return apiGet<SectorRelationshipsResponse>(
    `/api/sectors/${encodeURIComponent(slug)}/relationships`,
    { signal },
  );
}
