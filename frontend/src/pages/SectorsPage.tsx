import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Factory, Globe2, Search } from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { EmptyState, ErrorState, LoadingCards } from '../components/ui/States';
import { useAsyncData } from '../hooks/useAsyncData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { fetchSectorCatalog, type SectorQueryParams } from '../services/sectorsApi';

export function SectorsPage() {
  useDocumentTitle('Explore Sectors');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [region, setRegion] = useState('');
  const [sort, setSort] = useState<NonNullable<SectorQueryParams['sort']>>('featured');

  const params = useMemo<SectorQueryParams>(
    () => ({
      q: query || undefined,
      category: category || undefined,
      region: region || undefined,
      sort,
      limit: 50,
    }),
    [query, category, region, sort],
  );

  const catalog = useAsyncData((signal) => fetchSectorCatalog(params, signal), [params]);

  const resetFilters = () => {
    setQuery('');
    setCategory('');
    setRegion('');
    setSort('featured');
  };

  return (
    <div className="container">
      <section className="page-header-block">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Explore Sectors' }]} />
        <div className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Sector Explorer
        </div>
        <h1>Explore industries from the ground up</h1>
        <p className="section-subtitle">
          Browse published sector field guides designed for both first-time learners and experienced
          researchers. Filter by region, category, or keyword.
        </p>
      </section>

      <section className="page-band">
        <div className="filter-toolbar" role="search" aria-label="Filter sector guides">
          <div className="filter-input-wrap">
            <Search size={16} color="var(--text-muted)" aria-hidden="true" />
            <label htmlFor="sector-search" className="sr-only">
              Search sectors
            </label>
            <input
              id="sector-search"
              type="search"
              placeholder="Search by industry, trend, or topic…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>

          <label htmlFor="sector-category" className="sr-only">
            Filter by category
          </label>
          <select
            id="sector-category"
            aria-label="Filter by category"
            className="filter-select"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">All categories</option>
            {(catalog.data?.categories ?? []).map((cat) => (
              <option value={cat} key={cat}>
                {cat}
              </option>
            ))}
          </select>

          <label htmlFor="sector-region" className="sr-only">
            Filter by region
          </label>
          <select
            id="sector-region"
            aria-label="Filter by region"
            className="filter-select"
            value={region}
            onChange={(event) => setRegion(event.target.value)}
          >
            <option value="">All regions</option>
            {(catalog.data?.regions ?? []).map((reg) => (
              <option value={reg} key={reg}>
                {reg}
              </option>
            ))}
          </select>

          <label htmlFor="sector-sort" className="sr-only">
            Sort sectors
          </label>
          <select
            id="sector-sort"
            aria-label="Sort sectors"
            className="filter-select"
            value={sort}
            onChange={(event) => setSort(event.target.value as NonNullable<SectorQueryParams['sort']>)}
          >
            <option value="featured">Sort: Featured</option>
            <option value="name">Sort: Name (A–Z)</option>
            <option value="-name">Sort: Name (Z–A)</option>
            <option value="-reviewed_at">Sort: Recently reviewed</option>
            <option value="reading_time">Sort: Shortest read</option>
          </select>
        </div>

        {catalog.loading && <LoadingCards count={3} label="Loading sectors…" />}

        {catalog.error && (
          <ErrorState message={catalog.error.message} onRetry={catalog.reload} />
        )}

        {!catalog.loading && !catalog.error && (catalog.data?.items.length ?? 0) === 0 && (
          <EmptyState
            title="No published sectors match your filters"
            description="Try clearing your search keyword or selecting all categories and regions."
            actionLabel="Reset filters"
            onAction={resetFilters}
          />
        )}

        {!catalog.loading && !catalog.error && (catalog.data?.items.length ?? 0) > 0 && (
          <div className={catalog.data?.items.length === 1 ? 'sector-single-wrap' : 'sector-grid'}>
            {catalog.data?.items.map((sector) => {
              const isSingle = catalog.data?.items.length === 1;
              return (
                <Link
                  key={sector.id}
                  to={`/sectors/${sector.slug}`}
                  className={`sector-card ${isSingle ? 'sector-card-featured' : ''}`}
                >
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                    <div className="card-top-row">
                      <span className="card-icon" aria-hidden="true">
                        <Factory size={20} />
                      </span>
                      <span className="claim-badge claim-fact">Published</span>
                    </div>

                    <div>
                      <div className="hierarchy-path-pill" style={{ marginBottom: '0.3rem' }}>
                        {sector.macro_sector
                          ? `${sector.macro_sector} · ${sector.parent_sector} · ${sector.industry_group}`
                          : sector.category}
                      </div>
                      <h3 style={isSingle ? { fontSize: '1.55rem' } : undefined}>{sector.name}</h3>
                    </div>

                    <p>{sector.summary}</p>

                    {sector.why_it_matters && (
                      <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                        <strong style={{ color: 'var(--text-secondary)' }}>Why it matters:</strong>{' '}
                        {sector.why_it_matters}
                      </p>
                    )}

                    <div className="sector-card-meta">
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Globe2 size={14} aria-hidden="true" /> {sector.region}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                        <Clock size={14} aria-hidden="true" /> {sector.reading_time_minutes} min
                      </span>
                      {sector.last_reviewed_date && <span>Reviewed {sector.last_reviewed_date}</span>}
                    </div>

                    <span className="sector-card-cta">
                      Read 15-section guide <ArrowRight size={15} aria-hidden="true" />
                    </span>
                  </div>

                  {isSingle && sector.highlights.length > 0 && (
                    <div className="featured-highlights">
                      <div>
                        <div className="eyebrow" style={{ marginBottom: '0.65rem' }}>
                          Key takeaways inside
                        </div>
                        <ul>
                          {sector.highlights.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>
                      {sector.tags.length > 0 && (
                        <div className="tag-row">
                          {sector.tags.slice(0, 5).map((tag) => (
                            <span className="tag-chip" key={tag}>
                              {tag.replace(/-/g, ' ')}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        )}

        {(catalog.data?.upcoming_sectors?.length ?? 0) > 0 && (
          <div style={{ marginTop: 'var(--space-12)' }}>
            <div className="eyebrow" style={{ marginBottom: '0.5rem' }}>
              Research Pipeline
            </div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 500, marginBottom: 'var(--space-5)' }}>
              Upcoming sectors in preparation
            </h2>
            <div className="sector-grid">
              {catalog.data?.upcoming_sectors.map((sector) => (
                <div key={sector.id} className="sector-card sector-card-planned">
                  <div className="card-top-row">
                    <span className="card-meta-tag">{sector.category}</span>
                    <span className="claim-badge claim-unavailable">Planned</span>
                  </div>
                  <h3>{sector.name}</h3>
                  <p>{sector.summary}</p>
                  <div className="sector-card-meta" style={{ marginTop: 'auto' }}>
                    <span>{sector.region}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
