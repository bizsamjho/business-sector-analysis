import { useCallback, useEffect, useState } from 'react';

export interface RecentIndustryEntry {
  slug: string;
  name: string;
  macroSector?: string;
  visitedAt: number;
}

const STORAGE_KEY = 'bizsamjho_recent_industries_v1';
const MAX_RECENT = 5;

function readRecent(): RecentIndustryEntry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is RecentIndustryEntry =>
          item &&
          typeof item.slug === 'string' &&
          typeof item.name === 'string' &&
          typeof item.visitedAt === 'number',
      )
      .slice(0, MAX_RECENT);
  } catch {
    return [];
  }
}

export function recordIndustryVisit(entry: Omit<RecentIndustryEntry, 'visitedAt'>) {
  try {
    const existing = readRecent().filter((item) => item.slug !== entry.slug);
    const updated: RecentIndustryEntry[] = [
      { ...entry, visitedAt: Date.now() },
      ...existing,
    ].slice(0, MAX_RECENT);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
}

export function useRecentIndustries() {
  const [recent, setRecent] = useState<RecentIndustryEntry[]>(() =>
    typeof window === 'undefined' ? [] : readRecent(),
  );

  const refresh = useCallback(() => {
    setRecent(readRecent());
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { recent, refresh };
}
