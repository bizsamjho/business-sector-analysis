import { apiGet } from './apiClient';

export const FUNDAMENTALS_TRACK = 'business-fundamentals';
export const FUNDAMENTALS_PATH = `/learn/${FUNDAMENTALS_TRACK}`;

export function learningLessonPath(slug: string): string {
  return `${FUNDAMENTALS_PATH}/${encodeURIComponent(slug)}`;
}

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

export function flattenLearningTopics(modules: LearningModuleDto[]) {
  return modules.flatMap((mod) => mod.topics.map((topic) => ({ mod, topic })));
}

export function searchLearningTopics(modules: LearningModuleDto[], query: string) {
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];

  return flattenLearningTopics(modules).filter(({ mod, topic }) => {
    const index = [
      mod.title,
      topic.title,
      topic.short_title,
      topic.summary,
      topic.what_is_it,
      ...topic.key_terms.map(({ term }) => term),
    ].join(' ').toLowerCase();
    return words.every((word) => index.includes(word));
  });
}

/**
 * Fetch 100% backend/database-driven Business Fundamentals curriculum.
 * Zero lesson content or visual preset datasets are hardcoded on the client.
 */
export function fetchLearningTrack(
  trackSlug = FUNDAMENTALS_TRACK,
  signal?: AbortSignal,
): Promise<LearningTrackPayload> {
  return apiGet<LearningTrackPayload>(`/api/learning/${encodeURIComponent(trackSlug)}`, {
    signal,
    cacheTtlMs: 120_000,
    retries: 1,
  });
}
