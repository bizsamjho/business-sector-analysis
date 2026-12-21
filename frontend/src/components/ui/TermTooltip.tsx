import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Info, X } from 'lucide-react';
import type { GlossaryTerm } from '../../types/api';

interface TermTooltipProps {
  label: string;
  term: GlossaryTerm | undefined;
}

export function TermTooltip({ label, term }: TermTooltipProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (event: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  if (!term) {
    return <strong>{label}</strong>;
  }

  return (
    <span className="term-inline-wrap" ref={wrapRef}>
      <button
        type="button"
        className="term-trigger"
        aria-expanded={open}
        aria-label={`Explain ${term.term}`}
        onClick={() => setOpen((prev) => !prev)}
      >
        {label}
        <Info size={13} aria-hidden="true" />
      </button>
      {open && (
        <span className="term-popover" role="dialog" aria-label={`${term.term} explanation`}>
          <span className="term-popover-head">
            <span className="term-popover-title">{term.term}</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close explanation"
              style={{ border: 0, background: 'transparent', padding: 2, color: 'var(--text-muted)' }}
            >
              <X size={14} aria-hidden="true" />
            </button>
          </span>
          <span className="term-popover-simple" style={{ display: 'block' }}>
            <strong>In plain English:</strong> {term.simple_explanation}
          </span>
          <span className="term-popover-detail" style={{ display: 'block' }}>
            <strong>Financial definition:</strong> {term.detailed_definition}
          </span>
          <Link className="term-popover-link" to={`/glossary?term=${term.slug}`} onClick={() => setOpen(false)}>
            Read full glossary entry <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </span>
      )}
    </span>
  );
}
