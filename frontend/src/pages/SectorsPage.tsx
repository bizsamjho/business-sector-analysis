import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Search } from 'lucide-react';
import { PlannedSectorCard, PublishedSectorCard } from '../components/sectors/SectorCard';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { EmptyState, ErrorState, LoadingCards } from '../components/ui/States';
import { BUSINESS_LANDSCAPE } from '../data/industryTaxonomy';
import { useAsyncData } from '../hooks/useAsyncData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useRecentIndustries } from '../hooks/useRecentIndustries';
import { fetchSectorCatalog, type SectorQueryParams } from '../services/sectorsApi';

export function SectorsPage() {
  useDocumentTitle('Explore Industries');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [region, setRegion] = useState('');
  const [sort, setSort] = useState<NonNullable<SectorQueryParams['sort']>>('featured');
  const { recent } = useRecentIndustries();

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
    <div className="container explorer-fade-in">
      <section className="page-header-block">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Industry Directory' }]} />
        <div className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Industry Explorer Directory
        </div>
        <h1>Explore the business landscape</h1>
        <p className="section-subtitle">
          Browse interactive industry guides, trace how sub-industries fit into broader sectors, and
          jump directly into business models and value chains.
        </p>
      </section>

      <section className="page-band">
        {recent.length > 0 && (
          <div className="ix-recent-strip" aria-label="Recently visited industries">
            <span className="ix-recent-label">
              <Clock size={14} aria-hidden="true" /> Recently visited:
            </span>
            {recent.map((item) => (
              <Link key={item.slug} to={`/sectors/${item.slug}`} className="ix-recent-pill">
                <span>{item.name}</span>
                <ArrowRight size={12} aria-hidden="true" />
              </Link>
            ))}
          </div>
        )}

        <div className="filter-toolbar" role="search" aria-label="Filter industry guides">
          <div className="filter-input-wrap">
            <Search size={16} color="var(--text-muted)" aria-hidden="true" />
            <label htmlFor="sector-search" className="sr-only">
              Search industries
            </label>
            <input
              id="sector-search"
              type="search"
              placeholder="Search by industry, hierarchy, trend, or topic…"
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
            Sort industries
          </label>
          <select
            id="sector-sort"
            aria-label="Sort industries"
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

        {/* Macro-sector taxonomy overview chips */}
        <div
          className="chip-filters"
          role="group"
          aria-label="Macro-sector landscape overview"
          style={{ marginBottom: 'var(--space-6)' }}
        >
          {BUSINESS_LANDSCAPE.map((macro) =>
            macro.to ? (
              <Link key={macro.id} to={macro.to} className="filter-chip active">
                {macro.name} · {macro.publishedGuides} live
              </Link>
            ) : (
              <span
                key={macro.id}
                className="filter-chip"
                aria-disabled="true"
                style={{ opacity: 0.72, cursor: 'default' }}
              >
                {macro.name} · Planned
              </span>
            ),
          )}
        </div>

        {catalog.loading && <LoadingCards count={3} label="Loading industries…" />}

        {catalog.error && (
          <ErrorState message={catalog.error.message} onRetry={catalog.reload} />
        )}

        {!catalog.loading && !catalog.error && (catalog.data?.items.length ?? 0) === 0 && (
          <EmptyState
            title="No published industries match your filters"
            description="Try clearing your search keyword or selecting all categories and regions."
            actionLabel="Reset filters"
            onAction={resetFilters}
          />
        )}

        {!catalog.loading && !catalog.error && (catalog.data?.items.length ?? 0) > 0 && (
          <div className={catalog.data?.items.length === 1 ? 'sector-single-wrap' : 'sector-grid'}>
            {catalog.data?.items.map((sector) => (
              <PublishedSectorCard
                key={sector.id}
                sector={sector}
                featured={catalog.data?.items.length === 1}
              />
            ))}
          </div>
        )}

        {(catalog.data?.upcoming_sectors?.length ?? 0) > 0 && (
          <div style={{ marginTop: 'var(--space-12)' }}>
            <div className="eyebrow" style={{ marginBottom: '0.5rem' }}>
              Research Pipeline
            </div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: 'var(--space-5)' }}>
              Upcoming industries in preparation
            </h2>
            <div className="roadmap-grid">
              {catalog.data?.upcoming_sectors.map((sector) => (
                <PlannedSectorCard sector={sector} key={sector.id} />
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
