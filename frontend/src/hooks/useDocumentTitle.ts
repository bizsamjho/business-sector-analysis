import { useEffect } from 'react';

export function useDocumentTitle(title: string): void {
  useEffect(() => {
    document.title = title ? `${title} | BizSamjho` : 'BizSamjho — Understand Businesses. Beyond the Numbers.';
  }, [title]);
}
