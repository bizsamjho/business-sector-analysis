import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'bizsamjho_learning_progress_v1';

export interface LearningProgress {
  completedSlugs: string[];
  lastVisitedSlug: string | null;
}

function isLessonSlug(value: unknown): value is string {
  return typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

export function readLearningProgress(): LearningProgress {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? 'null');
    return {
      completedSlugs: Array.isArray(saved?.completedSlugs)
        ? [...new Set<string>(saved.completedSlugs.filter(isLessonSlug))]
        : [],
      lastVisitedSlug: isLessonSlug(saved?.lastVisitedSlug) ? saved.lastVisitedSlug : null,
    };
  } catch {
    return { completedSlugs: [], lastVisitedSlug: null };
  }
}

export function useLearningProgress() {
  const [progress, setProgress] = useState(readLearningProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Keep progress in memory if storage is unavailable.
    }
  }, [progress]);

  const visit = useCallback((slug: string) => {
    setProgress((current) => current.lastVisitedSlug === slug ? current : { ...current, lastVisitedSlug: slug });
  }, []);

  const complete = useCallback((slug: string) => {
    setProgress((current) => current.completedSlugs.includes(slug)
      ? current
      : { ...current, completedSlugs: [...current.completedSlugs, slug] });
  }, []);

  return { progress, visit, complete };
}
