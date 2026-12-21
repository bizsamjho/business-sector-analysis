import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Factory, Search, X } from 'lucide-react';
import { fetchGlossary } from '../../services/glossaryApi';
import { fetchSectors } from '../../services/sectorsApi';
import type { GlossaryTerm, SectorSummary } from '../../types/api';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const [sectors, setSectors] = useState<SectorSummary[]>([]);
  const [terms, setTerms] = useState<GlossaryTerm[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const timer = setTimeout(() => inputRef.current?.focus(), 20);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    const timer = setTimeout(() => {
      setLoading(true);
      Promise.all([
        fetchSectors({ q: query || undefined, limit: 6 }, controller.signal),
        fetchGlossary({ q: query || undefined }, controller.signal),
      ])
        .then(([secRes, glossRes]) => {
          if (!controller.signal.aborted) {
            setSectors(secRes);
            setTerms(glossRes.items.slice(0, 6));
            setLoading(false);
          }
        })
        .catch(() => {
          if (!controller.signal.aborted) {
            setSectors([]);
            setTerms([]);
            setLoading(false);
          }
        });
    }, 150);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [open, query]);

  if (!open) return null;

  const go = (path: string) => {
    onClose();
    navigate(path);
  };

  return (
    <div
      className="search-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="search-dialog" role="dialog" aria-modal="true" aria-label="Search BizSamjho">
        <div className="search-input-row">
          <Search size={18} color="var(--text-muted)" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            className="search-input"
            placeholder="Search sectors (e.g. transformer) or terms (e.g. EBITDA, ROCE)…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search sectors and business terms"
          />
          <button type="button" className="search-close-btn" onClick={onClose} aria-label="Close search">
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="search-results">
          {loading && <div className="search-empty">Searching research guides and glossary…</div>}

          {!loading && sectors.length === 0 && terms.length === 0 && (
            <div className="search-empty">
              No matching sectors or terms found for &ldquo;{query}&rdquo;. Try searching for
              &ldquo;transformer&rdquo;, &ldquo;EBITDA&rdquo;, or &ldquo;working capital&rdquo;.
            </div>
          )}

          {!loading && sectors.length > 0 && (
            <div>
              <div className="search-group-title">Sector Guides</div>
              {sectors.map((sector) => (
                <button
                  key={sector.id}
                  type="button"
                  className="search-result-item"
                  onClick={() => go(`/sectors/${sector.slug}`)}
                >
                  <span className="search-result-title">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                      <Factory size={14} color="var(--brand-primary)" aria-hidden="true" />
                      {sector.name}
                    </span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                  <span className="search-result-desc">{sector.summary}</span>
                </button>
              ))}
            </div>
          )}

          {!loading && terms.length > 0 && (
            <div>
              <div className="search-group-title">Plain-Language Glossary</div>
              {terms.map((term) => (
                <button
                  key={term.id}
                  type="button"
                  className="search-result-item"
                  onClick={() => go(`/glossary?term=${term.slug}`)}
                >
                  <span className="search-result-title">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                      <BookOpen size={14} color="var(--brand-accent)" aria-hidden="true" />
                      {term.term}
                    </span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                      {term.category}
                    </span>
                  </span>
                  <span className="search-result-desc">{term.simple_explanation}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
