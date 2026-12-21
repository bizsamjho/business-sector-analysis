import { apiGet } from './apiClient';
import type { GlossaryListResponse, GlossaryTerm } from '../types/api';

export interface GlossaryQueryParams {
  q?: string;
  category?: string;
  sector?: string;
}

function buildQuery(params?: GlossaryQueryParams): string {
  if (!params) return '';
  const sp = new URLSearchParams();
  if (params.q?.trim()) sp.set('q', params.q.trim());
  if (params.category?.trim()) sp.set('category', params.category.trim());
  if (params.sector?.trim()) sp.set('sector', params.sector.trim());
  const encoded = sp.toString();
  return encoded ? `?${encoded}` : '';
}

export function fetchGlossary(
  params?: GlossaryQueryParams,
  signal?: AbortSignal,
): Promise<GlossaryListResponse> {
  return apiGet<GlossaryListResponse>(`/api/glossary${buildQuery(params)}`, { signal });
}

export function fetchGlossaryTerm(slug: string, signal?: AbortSignal): Promise<GlossaryTerm> {
  return apiGet<GlossaryTerm>(`/api/glossary/${encodeURIComponent(slug)}`, { signal });
}
