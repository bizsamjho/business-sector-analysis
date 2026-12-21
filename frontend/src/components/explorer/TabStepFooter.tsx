import { ArrowLeft, ArrowRight } from 'lucide-react';

export interface ExplorerStep {
  id: string;
  label: string;
  hint: string;
}

interface TabStepFooterProps {
  prev?: ExplorerStep;
  next?: ExplorerStep;
  onSelect: (id: string) => void;
}

export function TabStepFooter({ prev, next, onSelect }: TabStepFooterProps) {
  if (!prev && !next) return null;

  return (
    <nav className="step-footer-nav" aria-label="Explorer step navigation">
      {prev ? (
        <button type="button" className="step-footer-btn" onClick={() => onSelect(prev.id)}>
          <ArrowLeft size={15} aria-hidden="true" />
          <span>
            <span className="step-footer-eyebrow">Previous</span>
            <strong>{prev.label}</strong>
          </span>
        </button>
      ) : (
        <span />
      )}

      {next && (
        <button
          type="button"
          className="step-footer-btn step-footer-next"
          onClick={() => onSelect(next.id)}
        >
          <span>
            <span className="step-footer-eyebrow">Up Next · {next.hint}</span>
            <strong>{next.label}</strong>
          </span>
          <ArrowRight size={15} aria-hidden="true" />
        </button>
      )}
    </nav>
  );
}
