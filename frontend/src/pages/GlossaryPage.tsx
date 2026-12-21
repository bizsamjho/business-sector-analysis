import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { EmptyState, ErrorState, LoadingCards } from '../components/ui/States';
import { useAsyncData } from '../hooks/useAsyncData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { fetchGlossary } from '../services/glossaryApi';

export function GlossaryPage() {
  useDocumentTitle('Plain-Language Business & Finance Glossary');
  const [searchParams, setSearchParams] = useSearchParams();
  const highlightedSlug = searchParams.get('term') ?? '';
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');

  const glossary = useAsyncData(
    (signal) => fetchGlossary({ q: query || undefined, category: category || undefined }, signal),
    [query, category],
  );

  useEffect(() => {
    if (!highlightedSlug || !glossary.data) return;
    const target = document.getElementById(`term-${highlightedSlug}`);
    target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [highlightedSlug, glossary.data]);

  const clearFilters = () => {
    setQuery('');
    setCategory('');
    setSearchParams({});
  };

  return (
    <div className="container">
      <section className="page-header-block">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Glossary' }]} />
        <div className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Plain-Language Dictionary
        </div>
        <h1>Business &amp; finance terms, explained simply</h1>
        <p className="section-subtitle">
          Every entry gives you two layers: a plain-English explanation anyone can follow and the
          precise financial definition used by analysts.
        </p>
      </section>

      <section className="page-band">
        <div className="filter-toolbar" role="search" aria-label="Filter glossary">
          <div className="filter-input-wrap">
            <Search size={16} color="var(--text-muted)" aria-hidden="true" />
            <label htmlFor="glossary-search" className="sr-only">
              Search glossary terms
            </label>
            <input
              id="glossary-search"
              type="search"
              placeholder="Search EBITDA, ROCE, working capital, CRGO…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>

        {(glossary.data?.categories.length ?? 0) > 0 && (
          <div className="chip-filters" role="group" aria-label="Filter glossary by category">
            <button
              type="button"
              className={`filter-chip ${category === '' ? 'active' : ''}`}
              aria-pressed={category === ''}
              onClick={() => setCategory('')}
            >
              All topics
            </button>
            {glossary.data?.categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-chip ${category === cat ? 'active' : ''}`}
                aria-pressed={category === cat}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {glossary.loading && <LoadingCards count={4} label="Loading glossary terms…" />}
        {glossary.error && <ErrorState message={glossary.error.message} onRetry={glossary.reload} />}

        {!glossary.loading && !glossary.error && (glossary.data?.items.length ?? 0) === 0 && (
          <EmptyState
            title="No terms matched your search"
            description="Try searching with a broader term or switch back to all topics."
            actionLabel="Show all terms"
            onAction={clearFilters}
          />
        )}

        {!glossary.loading && !glossary.error && (glossary.data?.items.length ?? 0) > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {glossary.data?.items.map((item) => {
              const isHighlighted = highlightedSlug === item.slug;
              return (
                <article
                  key={item.id}
                  id={`term-${item.slug}`}
                  className="info-panel"
                  style={{
                    borderColor: isHighlighted ? 'var(--brand-primary)' : undefined,
                    boxShadow: isHighlighted ? 'var(--shadow-sm)' : undefined,
                  }}
                >
                  <div className="card-top-row" style={{ marginBottom: '0.5rem' }}>
                    <h2 style={{ fontSize: '1.25rem', margin: 0 }}>{item.term}</h2>
                    <span className="tag-chip">{item.category}</span>
                  </div>

                  <p style={{ fontSize: '0.98rem', color: 'var(--text-primary)', marginBottom: '0.85rem' }}>
                    <strong>In plain English:</strong> {item.simple_explanation}
                  </p>

                  <div className="two-col-grid">
                    <div>
                      <div className="eyebrow" style={{ marginBottom: '0.35rem' }}>
                        Detailed financial definition
                      </div>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', margin: 0 }}>
                        {item.detailed_definition}
                      </p>
                      {item.formula && (
                        <div className="formula-box" style={{ marginTop: '0.65rem' }}>
                          Formula: {item.formula}
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="eyebrow" style={{ marginBottom: '0.35rem' }}>
                        Why it matters
                      </div>
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', margin: 0 }}>
                        {item.why_it_matters}
                      </p>
                      {item.example && (
                        <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.6rem', marginBottom: 0 }}>
                          {item.example}
                        </p>
                      )}
                    </div>
                  </div>

                  {item.related_sectors.length > 0 && (
                    <div style={{ marginTop: '0.9rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)' }}>
                      {item.related_sectors.map((secSlug) => (
                        <Link
                          key={secSlug}
                          to={`/sectors/${secSlug}#financial-performance`}
                          className="sector-card-cta"
                          style={{ paddingTop: 0 }}
                        >
                          See how this applies to the Indian Transformer Sector{' '}
                          <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
