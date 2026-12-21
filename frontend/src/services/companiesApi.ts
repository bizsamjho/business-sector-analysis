import type { CompanyProfile, CompanySummary } from '../types/company';
import { apiGet } from './apiClient';

export function fetchCompanies(
  params?: { sector?: string },
  signal?: AbortSignal,
): Promise<CompanySummary[]> {
  const query = params?.sector ? `?sector=${encodeURIComponent(params.sector)}` : '';
  return apiGet<CompanySummary[]>(`/api/companies${query}`, { signal });
}

export function fetchCompanyDetail(
  slug: string,
  signal?: AbortSignal,
): Promise<CompanyProfile> {
  return apiGet<CompanyProfile>(`/api/companies/${encodeURIComponent(slug)}`, { signal });
}
