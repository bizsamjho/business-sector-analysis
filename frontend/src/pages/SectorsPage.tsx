import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Clock, Search, SlidersHorizontal, X } from 'lucide-react';
import { InteractiveSectorExplorer } from '../components/sectors/InteractiveSectorExplorer';
import { PlannedSectorCard, PublishedSectorCard } from '../components/sectors/SectorCard';
import { TopSectorNav } from '../components/sectors/TopSectorNav';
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
  const [filtersOpen, setFiltersOpen] = useState(false);
  const { recent } = useRecentIndustries();

  const query = searchParams.get('q') ?? '';
  const rawMacro = searchParams.get('macro_sector') ?? '';
  const selectedMacroId = normalizeMacroParam(rawMacro);
  const selectedIndustryId = searchParams.get('industry') ?? '';
  const selectedActivity = (searchParams.get('activity') ?? '') as BusinessActivity | '';
  const category = searchParams.get('category') ?? '';
  const region = searchParams.get('region') ?? '';
  const sort = (searchParams.get('sort') ?? 'featured') as NonNullable<SectorQueryParams['sort']>;

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams);
    if (value.trim()) next.set(key, value);
    else next.delete(key);
    // Clear stale industry selection when switching macro-sectors
    if (key === 'macro_sector') {
      next.delete('industry');
    }
    setSearchParams(next, { replace: false });
  };

  const resetFilters = () => {
    setSearchParams({}, { replace: false });
  };

  const advancedFilterCount = [selectedActivity, category, region, sort !== 'featured' ? sort : ''].filter(Boolean).length;
  const hasActiveFilters = Boolean(query || selectedMacroId || advancedFilterCount > 0);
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
    <div className="explorer-fade-in">
      {/* 1. Primary Horizontal Sector Navigation — directly below main header */}
      <TopSectorNav
        activeMacroId={selectedMacroId}
        onSelectMacro={(macroId) => updateParam('macro_sector', macroId)}
      />

      <div className="container">
        {/* 2. Sector Heading & Short Explanation */}
        <section className="se-page-header">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              ...(selectedMacroObj
                ? [
                    { label: 'Explore Industries', to: '/sectors' },
                    { label: selectedMacroObj.name },
                  ]
                : [{ label: 'Explore Industries' }]),
            ]}
          />
          <div className="se-page-title-row">
            <div>
              <h1>{selectedMacroObj ? selectedMacroObj.name : 'Explore Industries'}</h1>
              <p className="se-page-desc">
                {selectedMacroObj
                  ? selectedMacroObj.description
                  : 'Select a sector above to browse its hierarchy, discover related industries, and open full research guides.'}
              </p>
            </div>
            {recent.length > 0 && !selectedMacroObj && (
              <div className="se-recent-compact" aria-label="Recently visited industries">
                <span className="ix-recent-label">
                  <Clock size={13} aria-hidden="true" /> Recent:
                </span>
                {recent.slice(0, 2).map((item) => (
                  <Link key={item.slug} to={`/sectors/${item.slug}`} className="ix-recent-pill">
                    <span>{item.name}</span>
                    <ArrowRight size={11} aria-hidden="true" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        <div className="vs-atlas-banner" role="region" aria-label="Visual Sector Segregation Atlas">
          <div>
            <span className="vs-badge is-emerald" style={{ marginBottom: 6 }}>NEW · VISUAL SEGREGATION ATLAS</span>
            <h2 className="vs-card-title" style={{ margin: '4px 0 4px', fontSize: '1.15rem' }}>
              Explore Sectors Visually With Diagrams, Artwork &amp; Money Flows
            </h2>
            <p className="vs-card-sub" style={{ fontSize: '0.88rem' }}>
              Switch between Interactive Tree Maps, Circular Ecosystems, Treemaps, and Cross-Sector Dependencies.
            </p>
          </div>
          <Link to="/sectors/atlas" className="vs-btn-primary">
            <span>Open Visual Atlas</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        {/* 3. Prominent Search + Collapsible Advanced Filters */}
        <section className="se-search-section" role="search" aria-label="Search and filter industries">
          <div className="se-search-bar-row">
            <div className="se-search-input-wrap">
              <Search size={16} color="var(--text-muted)" aria-hidden="true" />
              <label htmlFor="sector-search" className="sr-only">
                Search sectors, industries, or sub-industries
              </label>
              <input
                id="sector-search"
                type="search"
                placeholder="Search industries or sub-industries (e.g. Transformers, Solar, EV)…"
                value={query}
                onChange={(event) => updateParam('q', event.target.value)}
              />
              {query && (
                <button
                  type="button"
                  className="lk-search-clear"
                  onClick={() => updateParam('q', '')}
                  aria-label="Clear search"
                >
                  <X size={14} aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="button"
              className={`btn btn-secondary se-filters-toggle ${filtersOpen || advancedFilterCount > 0 ? 'is-active' : ''}`}
              aria-expanded={filtersOpen}
              onClick={() => setFiltersOpen((prev) => !prev)}
            >
              <SlidersHorizontal size={14} aria-hidden="true" />
              <span>Filters{advancedFilterCount > 0 ? ` (${advancedFilterCount})` : ''}</span>
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                className="btn btn-ghost se-clear-btn"
                onClick={resetFilters}
              >
                <X size={13} aria-hidden="true" /> Clear
              </button>
            )}
          </div>

          {filtersOpen && (
            <div className="se-advanced-filters explorer-panel-in">
              <div className="se-filter-field">
                <label htmlFor="sector-activity">Business Activity</label>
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
              </div>

              <div className="se-filter-field">
                <label htmlFor="sector-category">Category</label>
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
              </div>

              <div className="se-filter-field">
                <label htmlFor="sector-region">Region</label>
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
              </div>

              <div className="se-filter-field">
                <label htmlFor="sector-sort">Sort Guides</label>
                <select
                  id="sector-sort"
                  aria-label="Sort industries"
                  className="filter-select"
                  value={sort}
                  onChange={(event) => updateParam('sort', event.target.value)}
                >
                  <option value="featured">Featured</option>
                  <option value="name">Name (A–Z)</option>
                  <option value="-name">Name (Z–A)</option>
                  <option value="-reviewed_at">Recently reviewed</option>
                  <option value="reading_time">Shortest read</option>
                </select>
              </div>
            </div>
          )}
        </section>

        {/* 4. Interactive Industry Hierarchy & Selected Industry Panel */}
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
            setSearchParams(next, { replace: false });
          }}
          onClearFilters={resetFilters}
        />

        {/* 5. Published Research Guides */}
        <section className="se-guides-section">
          <div className="se-guides-head">
            <div>
              <span className="eyebrow">Published Research Guides</span>
              <h2>
                Complete sector dossiers
                {!catalog.loading && !catalog.error && (
                  <span className="mono-figure se-count-inline">
                    ({catalog.data?.total ?? 0})
                  </span>
                )}
              </h2>
            </div>
          </div>

          {catalog.loading && <LoadingCards count={2} label="Loading industry guides…" />}

          {catalog.error && (
            <ErrorState message={catalog.error.message} onRetry={catalog.reload} />
          )}

          {!catalog.loading && !catalog.error && (catalog.data?.items.length ?? 0) === 0 && (
            <EmptyState
              title="No published guides match this view"
              description="Try switching to All Sectors or clearing your filters. You can still inspect planned industries in the hierarchy above."
              actionLabel="Show all sectors"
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
            <div style={{ marginTop: 'var(--space-10)' }}>
              <span className="eyebrow" style={{ display: 'block', marginBottom: '0.35rem' }}>
                Upcoming Pipeline
              </span>
              <h3 style={{ fontSize: '1.15rem', marginBottom: 'var(--space-4)' }}>
                Guides in preparation
              </h3>
              <div className="roadmap-grid">
                {catalog.data?.upcoming_sectors.map((sector) => (
                  <PlannedSectorCard sector={sector} key={sector.id} />
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
