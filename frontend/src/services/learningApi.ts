import { apiGet } from './apiClient';

export interface KeyTermDto {
  term: string;
  definition: string;
}

export interface SourceRefDto {
  label: string;
  url: string;
}

export interface ExamplePayloadDto {
  sector_tag?: string;
  classification?: 'actual' | 'estimated' | 'illustrative' | string;
  reporting_period?: string;
  currency?: string;
  verified_date?: string;
  assumptions?: string;
  title?: string;
  body?: string;
  link?: { label: string; to: string };
}

export interface LearningTopicDto {
  slug: string;
  module_slug: string;
  lesson_number: string;
  title: string;
  short_title: string;
  summary: string;
  reading_minutes: number;
  layout_variant: 'stage' | 'lab' | 'compare' | 'market' | string;
  visual_key: string;
  what_is_it: string;
  why_it_matters: string;
  how_it_works: string[];
  business_impact: string[];
  example_payload: ExamplePayloadDto;
  key_terms: KeyTermDto[];
  visual_config: Record<string, unknown>;
  sources: SourceRefDto[];
  sort_order: number;
}

export interface LearningModuleDto {
  slug: string;
  title: string;
  description: string;
  sort_order: number;
  topics: LearningTopicDto[];
}

export interface LearningTrackPayload {
  track_slug: string;
  source_mode: 'database' | 'backend_seed' | 'empty';
  cached?: boolean;
  total_topics: number;
  modules: LearningModuleDto[];
}

/**
 * Fetch 100% backend/database-driven Business Fundamentals curriculum.
 * Zero lesson content or visual preset datasets are hardcoded on the client.
 */
export function fetchLearningTrack(
  trackSlug = 'business-fundamentals',
  signal?: AbortSignal,
): Promise<LearningTrackPayload> {
  return apiGet<LearningTrackPayload>(`/api/learning/${encodeURIComponent(trackSlug)}`, {
    signal,
    cacheTtlMs: 120_000,
    retries: 1,
  });
}
