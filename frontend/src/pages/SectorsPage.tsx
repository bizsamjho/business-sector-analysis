import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Clock, Search, X } from 'lucide-react';
import { InteractiveSectorExplorer } from '../components/sectors/InteractiveSectorExplorer';
import { PlannedSectorCard, PublishedSectorCard } from '../components/sectors/SectorCard';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { EmptyState, ErrorState, LoadingCards } from '../components/ui/States';
import {
  BUSINESS_ACTIVITIES,
  BUSINESS_LANDSCAPE,
  findMacroById,
  type BusinessActivity,
} from '../data/industryTaxonomy';
import { useAsyncData } from '../hooks/useAsyncData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useRecentIndustries } from '../hooks/useRecentIndustries';
import { fetchSectorCatalog, type SectorQueryParams } from '../services/sectorsApi';

function normalizeMacroParam(raw: string): string {
  if (!raw) return '';
  const cleaned = raw.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  return BUSINESS_LANDSCAPE.some((m) => m.id === cleaned) ? cleaned : '';
}

export function SectorsPage() {
  useDocumentTitle('Explore Industries');
  const [searchParams, setSearchParams] = useSearchParams();
  const { recent } = useRecentIndustries();

  const query = searchParams.get('q') ?? '';
  const rawMacro = searchParams.get('macro_sector') ?? '';
  const selectedMacroId = normalizeMacroParam(rawMacro);
  const selectedIndustryId = searchParams.get('industry') ?? 'transformers';
  const selectedActivity = (searchParams.get('activity') ?? '') as BusinessActivity | '';
  const category = searchParams.get('category') ?? '';
  const region = searchParams.get('region') ?? '';
  const sort = (searchParams.get('sort') ?? 'featured') as NonNullable<SectorQueryParams['sort']>;

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value.trim()) next.set(key, value);
    else next.delete(key);
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilters = Boolean(query || selectedMacroId || selectedActivity || category || region);

  const selectedMacroObj = selectedMacroId ? findMacroById(selectedMacroId) : undefined;

  const params = useMemo<SectorQueryParams>(
    () => ({
      q: query || undefined,
      macro_sector: selectedMacroObj?.name || undefined,
      category: category || undefined,
      region: region || undefined,
      sort,
      limit: 50,
    }),
    [query, selectedMacroObj?.name, category, region, sort],
  );

  const catalog = useAsyncData((signal) => fetchSectorCatalog(params, signal), [params]);

  return (
    <div className="container explorer-fade-in">
      <section className="page-header-block">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            ...(selectedMacroObj
              ? [
                  { label: 'Industries', to: '/sectors' },
                  { label: selectedMacroObj.name },
                ]
              : [{ label: 'Industry Directory' }]),
          ]}
        />
        <div className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Interactive Sector Explorer
        </div>
        <h1>Explore the business landscape</h1>
        <p className="section-subtitle">
          Navigate macro-sectors, sectors, industries, sub-industries, business segments, and
          companies — or filter published research guides below.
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

        {/* Unified Search & Filter Toolbar (URL-synced) */}
        <div className="filter-toolbar" role="search" aria-label="Filter sectors and industry guides">
          <div className="filter-input-wrap">
            <Search size={16} color="var(--text-muted)" aria-hidden="true" />
            <label htmlFor="sector-search" className="sr-only">
              Search sectors, industries, or sub-industries
            </label>
            <input
              id="sector-search"
              type="search"
              placeholder="Search sectors, industries, sub-industries (e.g. Solar, Transformers, EV)…"
              value={query}
              onChange={(event) => updateParam('q', event.target.value)}
            />
          </div>

          <label htmlFor="sector-activity" className="sr-only">
            Filter by business activity
          </label>
          <select
            id="sector-activity"
            aria-label="Filter by business activity"
            className="filter-select"
            value={selectedActivity}
            onChange={(event) => updateParam('activity', event.target.value)}
          >
            <option value="">All activities</option>
            {BUSINESS_ACTIVITIES.map((act) => (
              <option value={act} key={act}>
                {act}
              </option>
            ))}
          </select>

          <label htmlFor="sector-category" className="sr-only">
            Filter by category
          </label>
          <select
            id="sector-category"
            aria-label="Filter by category"
            className="filter-select"
            value={category}
            onChange={(event) => updateParam('category', event.target.value)}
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
            onChange={(event) => updateParam('region', event.target.value)}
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
            onChange={(event) => updateParam('sort', event.target.value)}
          >
            <option value="featured">Sort: Featured</option>
            <option value="name">Sort: Name (A–Z)</option>
            <option value="-name">Sort: Name (Z–A)</option>
            <option value="-reviewed_at">Sort: Recently reviewed</option>
            <option value="reading_time">Sort: Shortest read</option>
          </select>
        </div>

        {/* Interactive Macro-Sector Filter Chips */}
        <div
          className="chip-filters"
          role="group"
          aria-label="Filter by macro-sector"
          style={{ marginBottom: 'var(--space-5)', alignItems: 'center' }}
        >
          <button
            type="button"
            className={`filter-chip ${selectedMacroId === '' ? 'active' : ''}`}
            aria-pressed={selectedMacroId === ''}
            onClick={() => updateParam('macro_sector', '')}
          >
            All macro-sectors
          </button>
          {BUSINESS_LANDSCAPE.map((macro) => {
            const isSelected = selectedMacroId === macro.id;
            return (
              <button
                key={macro.id}
                type="button"
                className={`filter-chip ${isSelected ? 'active' : ''}`}
                aria-pressed={isSelected}
                onClick={() => updateParam('macro_sector', isSelected ? '' : macro.id)}
              >
                {macro.name}
                {macro.publishedGuides > 0 ? ` · ${macro.publishedGuides} live` : ''}
              </button>
            );
          })}
          {hasActiveFilters && (
            <button
              type="button"
              className="filter-chip"
              onClick={resetFilters}
              style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
            >
              <X size={12} aria-hidden="true" /> Clear filters
            </button>
          )}
        </div>

        {/* Interactive 6-Level Sector Explorer Tree & Comparison */}
        <InteractiveSectorExplorer
          query={query}
          selectedMacroId={selectedMacroId}
          selectedActivity={selectedActivity}
          selectedIndustryId={selectedIndustryId}
          onSelectMacro={(macroId) => updateParam('macro_sector', macroId)}
          onSelectIndustry={(industryId, macroId) => {
            const next = new URLSearchParams(searchParams);
            next.set('industry', industryId);
            if (macroId && selectedMacroId && selectedMacroId !== macroId) {
              next.set('macro_sector', macroId);
            }
            setSearchParams(next, { replace: true });
          }}
          onClearFilters={resetFilters}
        />

        {/* Published Research Guides Section */}
        <div className="se-published-divider">
          <div className="eyebrow" style={{ marginBottom: '0.35rem' }}>
            Published Research Guides
          </div>
          <h2 style={{ fontSize: '1.45rem', marginBottom: 'var(--space-4)' }}>
            Full interactive sector dossiers
            {!catalog.loading && !catalog.error && (
              <span
                className="mono-figure"
                style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginLeft: '0.6rem', fontWeight: 500 }}
              >
                ({catalog.data?.total ?? 0} matching)
              </span>
            )}
          </h2>
        </div>

        {catalog.loading && <LoadingCards count={3} label="Loading industries…" />}

        {catalog.error && (
          <ErrorState message={catalog.error.message} onRetry={catalog.reload} />
        )}

        {!catalog.loading && !catalog.error && (catalog.data?.items.length ?? 0) === 0 && (
          <EmptyState
            title="No published industry guides match your filters"
            description="Try clearing your search keyword, macro-sector, or category filter. You can still browse planned industries in the interactive tree above."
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
            <h2 style={{ fontSize: '1.45rem', fontWeight: 600, marginBottom: 'var(--space-5)' }}>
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
