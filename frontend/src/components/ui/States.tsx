import { AlertCircle, RefreshCw, SearchX } from 'lucide-react';

export function LoadingCards({ count = 3, label = 'Loading content…' }: { count?: number; label?: string }) {
  return (
    <div role="status" aria-live="polite">
      <span className="sr-only">{label}</span>
      <div className="sector-grid">
        {Array.from({ length: count }).map((_, idx) => (
          <div className="skeleton-card" key={idx} aria-hidden="true">
            <div className="skeleton-line" style={{ width: '40%', height: 12 }} />
            <div className="skeleton-line" style={{ width: '75%', height: 22 }} />
            <div className="skeleton-line" style={{ width: '100%' }} />
            <div className="skeleton-line" style={{ width: '88%' }} />
            <div className="skeleton-line" style={{ width: '35%', marginTop: 12 }} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ErrorState({
  title = 'Could not load research data',
  message,
  onRetry,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="state-card error" role="alert">
      <AlertCircle size={22} aria-hidden="true" />
      <h2 style={{ fontSize: '1.1rem', margin: 0 }}>{title}</h2>
      <p style={{ fontSize: '0.9rem' }}>{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-secondary" onClick={onRetry}>
          <RefreshCw size={15} aria-hidden="true" />
          Try again
        </button>
      )}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  actionLabel,
  onAction,
}: {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="state-card centered">
      <SearchX size={28} color="#56635b" aria-hidden="true" />
      <h2 style={{ fontSize: '1.15rem', margin: 0 }}>{title}</h2>
      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', maxWidth: '48ch', margin: 0 }}>
        {description}
      </p>
      {actionLabel && onAction && (
        <button type="button" className="btn btn-secondary" onClick={onAction}>
          {actionLabel}
        </button>
      )}
    </div>
  );
}
