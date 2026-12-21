import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, BookOpen, Building2, Factory, GitBranch, Search, X } from 'lucide-react';
import { searchTaxonomy } from '../../data/industryTaxonomy';
import { fetchCompanies } from '../../services/companiesApi';
import { fetchGlossary } from '../../services/glossaryApi';
import { fetchSectors } from '../../services/sectorsApi';
import type { GlossaryTerm, SectorSummary } from '../../types/api';
import type { CompanySummary } from '../../types/company';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const [sectors, setSectors] = useState<SectorSummary[]>([]);
  const [companies, setCompanies] = useState<CompanySummary[]>([]);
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
        fetchCompanies(undefined, controller.signal),
        fetchGlossary({ q: query || undefined }, controller.signal),
      ])
        .then(([secRes, compRes, glossRes]) => {
          if (!controller.signal.aborted) {
            const needle = query.trim().toLowerCase();
            const matchedCompanies = needle
              ? compRes.filter((c) =>
                  [c.name, c.ticker, c.tagline, c.summary, c.ecosystem_role]
                    .join(' ')
                    .toLowerCase()
                    .includes(needle),
                )
              : compRes;
            setSectors(secRes);
            setCompanies(matchedCompanies.slice(0, 6));
            setTerms(glossRes.items.slice(0, 6));
            setLoading(false);
          }
        })
        .catch(() => {
          if (!controller.signal.aborted) {
            setSectors([]);
            setCompanies([]);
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

  const taxonomyHits = query.trim() ? searchTaxonomy(query).slice(0, 6) : [];
  const hasResults =
    sectors.length > 0 || taxonomyHits.length > 0 || companies.length > 0 || terms.length > 0;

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
            placeholder="Search sectors, industries, sub-industries, companies, or terms…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search sectors, industries, companies, and business terms"
          />
          <button
            type="button"
            className="search-close-btn"
            onClick={onClose}
            aria-label="Close search"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="search-results">
          {loading && (
            <div className="search-empty">Searching industries, taxonomy, companies, and glossary…</div>
          )}

          {!loading && !hasResults && (
            <div className="search-empty">
              No matching results found for &ldquo;{query}&rdquo;. Try searching for
              &ldquo;transformer&rdquo;, &ldquo;Solar&rdquo;, &ldquo;Techno Electric&rdquo;, or
              &ldquo;EBITDA&rdquo;.
            </div>
          )}

          {!loading && sectors.length > 0 && (
            <div>
              <div className="search-group-title">Published Industry Guides</div>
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

          {!loading && taxonomyHits.length > 0 && (
            <div>
              <div className="search-group-title">Sector Taxonomy (Sectors, Industries &amp; Sub-industries)</div>
              {taxonomyHits.map((hit) => (
                <button
                  key={`${hit.level}-${hit.id}`}
                  type="button"
                  className="search-result-item"
                  onClick={() => go(hit.to)}
                >
                  <span className="search-result-title">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                      <GitBranch size={14} color="var(--brand-secondary)" aria-hidden="true" />
                      {hit.name}
                    </span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 500 }}>
                      {hit.level}
                    </span>
                  </span>
                  <span className="search-result-desc">{hit.path}</span>
                </button>
              ))}
            </div>
          )}

          {!loading && companies.length > 0 && (
            <div>
              <div className="search-group-title">Company Case Studies</div>
              {companies.map((company) => (
                <button
                  key={company.id}
                  type="button"
                  className="search-result-item"
                  onClick={() => go(`/companies/${company.slug}`)}
                >
                  <span className="search-result-title">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                      <Building2 size={14} color="var(--brand-primary)" aria-hidden="true" />
                      {company.name} ({company.exchange}: {company.ticker})
                    </span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                  <span className="search-result-desc">{company.tagline}</span>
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
