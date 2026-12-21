import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Car,
  ChevronDown,
  ChevronRight,
  Cpu,
  Factory,
  FlaskConical,
  GitCompareArrows,
  Landmark,
  Layers,
  X,
  Zap,
} from 'lucide-react';
import {
  BUSINESS_LANDSCAPE,
  countSubIndustries,
  findIndustryById,
  findMacroById,
  getAdjacentIndustries,
  type BusinessActivity,
  type TaxonomyIndustry,
  type TaxonomyMacroSector,
} from '../../data/industryTaxonomy';

const MACRO_ICONS: Record<TaxonomyMacroSector['iconKey'], typeof Zap> = {
  zap: Zap,
  factory: Factory,
  car: Car,
  landmark: Landmark,
  flask: FlaskConical,
  cpu: Cpu,
};

interface InteractiveSectorExplorerProps {
  query: string;
  selectedMacroId: string;
  selectedActivity: BusinessActivity | '';
  selectedIndustryId: string;
  onSelectMacro: (macroId: string) => void;
  onSelectIndustry: (industryId: string, macroId?: string) => void;
  onClearFilters: () => void;
}

export function InteractiveSectorExplorer({
  query,
  selectedMacroId,
  selectedActivity,
  selectedIndustryId,
  onSelectMacro,
  onSelectIndustry,
  onClearFilters,
}: InteractiveSectorExplorerProps) {
  const [expandedMacros, setExpandedMacros] = useState<Set<string>>(
    () => new Set([selectedMacroId || 'energy-power']),
  );
  const [expandedIndustries, setExpandedIndustries] = useState<Set<string>>(
    () => new Set([selectedIndustryId || 'transformers']),
  );
  const [compareIds, setCompareIds] = useState<string[]>(['transformers']);
  const [viewMode, setViewMode] = useState<'tree' | 'map'>('tree');

  const needle = query.trim().toLowerCase();

  const filteredMacros = useMemo(() => {
    return BUSINESS_LANDSCAPE.map((macro) => {
      if (selectedMacroId && macro.id !== selectedMacroId) return null;
      const matchingIndustries = macro.industries.filter((ind) => {
        if (selectedActivity && ind.businessActivity !== selectedActivity) return false;
        if (!needle) return true;
        const subText = ind.subIndustries.map((s) => `${s.name} ${s.summary ?? ''}`).join(' ');
        const haystack = [
          macro.name,
          ind.name,
          ind.sector_name ?? '',
          ind.businessActivity,
          ind.summary,
          subText,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(needle);
      });

      if (matchingIndustries.length === 0) {
        if (!needle && !selectedActivity) return macro;
        return null;
      }

      return { ...macro, industries: matchingIndustries };
    }).filter((m): m is TaxonomyMacroSector => m !== null);
  }, [needle, selectedMacroId, selectedActivity]);

  const totalMatchingIndustries = filteredMacros.reduce((sum, m) => sum + m.industries.length, 0);

  const activeIndustry: TaxonomyIndustry | undefined =
    findIndustryById(selectedIndustryId) ??
    filteredMacros[0]?.industries[0];
  const activeMacro = activeIndustry ? findMacroById(activeIndustry.macro_sector_id) : undefined;
  const adjacent = activeIndustry ? getAdjacentIndustries(activeIndustry.id) : {};

  const toggleMacroExpand = (id: string) => {
    setExpandedMacros((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleIndustryExpand = (id: string) => {
    setExpandedIndustries((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => {
    setExpandedMacros(new Set(BUSINESS_LANDSCAPE.map((m) => m.id)));
    setExpandedIndustries(
      new Set(BUSINESS_LANDSCAPE.flatMap((m) => m.industries.map((i) => i.id))),
    );
  };

  const collapseAll = () => {
    setExpandedMacros(new Set());
    setExpandedIndustries(new Set());
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const handleNavigateIndustry = (industryId: string) => {
    const target = findIndustryById(industryId);
    if (!target) return;
    setExpandedMacros((prev) => new Set(prev).add(target.macro_sector_id));
    setExpandedIndustries((prev) => new Set(prev).add(target.id));
    onSelectIndustry(target.id, target.macro_sector_id);
  };

  const comparedIndustries = compareIds
    .map((id) => findIndustryById(id))
    .filter((i): i is TaxonomyIndustry => Boolean(i));

  return (
    <div className="se-wrap" aria-label="Interactive Sector Classification Explorer">
      {/* Level Legend Bar */}
      <div className="se-level-strip">
        <div className="se-level-chain" aria-label="Classification hierarchy levels">
          <span className="se-tier-pill tier-macro">Macro Sector</span>
          <ArrowRight size={12} aria-hidden="true" />
          <span className="se-tier-pill tier-sector">Sector</span>
          <ArrowRight size={12} aria-hidden="true" />
          <span className="se-tier-pill tier-industry">Industry</span>
          <ArrowRight size={12} aria-hidden="true" />
          <span className="se-tier-pill tier-sub">Sub-industry</span>
          <ArrowRight size={12} aria-hidden="true" />
          <span className="se-tier-pill tier-seg">Business Segment</span>
          <ArrowRight size={12} aria-hidden="true" />
          <span className="se-tier-pill tier-company">Companies</span>
        </div>
        <div className="se-tree-controls">
          <span className="mono-figure se-count-label">
            {totalMatchingIndustries} {totalMatchingIndustries === 1 ? 'industry' : 'industries'} shown
          </span>
          <button
            type="button"
            className={`filter-chip ${viewMode === 'tree' ? 'active' : ''}`}
            aria-pressed={viewMode === 'tree'}
            onClick={() => setViewMode('tree')}
          >
            Tree view
          </button>
          <button
            type="button"
            className={`filter-chip ${viewMode === 'map' ? 'active' : ''}`}
            aria-pressed={viewMode === 'map'}
            onClick={() => setViewMode('map')}
          >
            Branch map
          </button>
          {viewMode === 'tree' && (
            <>
              <button type="button" className="filter-chip" onClick={expandAll}>
                Expand all
              </button>
              <button type="button" className="filter-chip" onClick={collapseAll}>
                Collapse all
              </button>
            </>
          )}
        </div>
      </div>

      {filteredMacros.length === 0 ? (
        <div className="info-panel" style={{ textAlign: 'center', padding: 'var(--space-8)' }}>
          <h3>No sectors or industries match these filters</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
            Try clearing your search keyword, macro-sector filter, or business activity filter.
          </p>
          <button type="button" className="btn btn-secondary" onClick={onClearFilters}>
            Reset all filters
          </button>
        </div>
      ) : viewMode === 'map' ? (
        <div className="bm-wrap explorer-panel-in" aria-label="Interactive branching taxonomy map">
          <div className="bm-columns">
            <div>
              <div className="bm-col-title">1. Macro Sector</div>
              <div className="bm-node-stack">
                {BUSINESS_LANDSCAPE.map((macro) => {
                  const isActive = (activeMacro?.id ?? 'energy-power') === macro.id;
                  return (
                    <button
                      key={macro.id}
                      type="button"
                      className={`bm-node ${isActive ? 'is-selected' : ''}`}
                      onClick={() => {
                        const first = macro.industries[0];
                        if (first) handleNavigateIndustry(first.id);
                      }}
                    >
                      <span>{macro.name}</span>
                      <ChevronRight size={13} aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="bm-col-title">2. Sector</div>
              <div className="bm-node-stack">
                {Array.from(
                  new Map(
                    (activeMacro?.industries ?? []).map((ind) => [
                      ind.sector_id ?? ind.id,
                      ind.sector_name ?? ind.name,
                    ]),
                  ).entries(),
                ).map(([secId, secName]) => {
                  const isSelected = (activeIndustry?.sector_id ?? activeIndustry?.id) === secId;
                  return (
                    <button
                      key={secId}
                      type="button"
                      className={`bm-node ${isSelected ? 'is-selected' : ''}`}
                      onClick={() => {
                        const match = activeMacro?.industries.find(
                          (ind) => (ind.sector_id ?? ind.id) === secId,
                        );
                        if (match) handleNavigateIndustry(match.id);
                      }}
                    >
                      <span>{secName}</span>
                      <ChevronRight size={13} aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="bm-col-title">3. Industry</div>
              <div className="bm-node-stack">
                {(activeMacro?.industries ?? []).map((ind) => {
                  const isSelected = activeIndustry?.id === ind.id;
                  return (
                    <button
                      key={ind.id}
                      type="button"
                      className={`bm-node ${isSelected ? 'is-selected' : ''}`}
                      onClick={() => handleNavigateIndustry(ind.id)}
                    >
                      <span>{ind.name}</span>
                      <ChevronRight size={13} aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="bm-col-title">4. Sub-industry &amp; Action</div>
              <div className="bm-node-stack">
                {activeIndustry?.subIndustries.length ? (
                  activeIndustry.subIndustries.map((sub) =>
                    sub.to ? (
                      <Link key={sub.id} to={sub.to} className="bm-node is-selected">
                        <span>{sub.name}</span>
                        <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    ) : (
                      <div key={sub.id} className="bm-node">
                        <span>{sub.name}</span>
                        <span className="se-planned-tag">Planned</span>
                      </div>
                    ),
                  )
                ) : (
                  <div className="info-panel" style={{ padding: '0.85rem' }}>
                    <strong style={{ fontSize: '0.88rem' }}>{activeIndustry?.name}</strong>
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      {activeIndustry?.summary}
                    </p>
                  </div>
                )}
                {activeIndustry?.to && (
                  <Link
                    to={activeIndustry.to}
                    className="btn btn-primary"
                    style={{ marginTop: '0.4rem', justifyContent: 'center' }}
                  >
                    Open {activeIndustry.name} Guide <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="se-split-layout">
          {/* Left: Expandable Macro-Sector -> Industry -> Sub-industry Tree */}
          <div className="se-tree-column" role="tree" aria-label="Business sector hierarchy">
            {filteredMacros.map((macro) => {
              const Icon = MACRO_ICONS[macro.iconKey];
              const isOpen =
                expandedMacros.has(macro.id) ||
                Boolean(needle) ||
                Boolean(selectedActivity) ||
                selectedMacroId === macro.id;
              const subCount = countSubIndustries(macro);
              const isActiveMacro = selectedMacroId === macro.id;

              return (
                <div
                  key={macro.id}
                  className={`se-macro-group ${isActiveMacro ? 'is-focused' : ''}`}
                  role="treeitem"
                  aria-expanded={isOpen}
                >
                  <div className="se-macro-row">
                    <button
                      type="button"
                      className="se-macro-toggle"
                      onClick={() => toggleMacroExpand(macro.id)}
                      aria-expanded={isOpen}
                      aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${macro.name}`}
                    >
                      {isOpen ? (
                        <ChevronDown size={16} aria-hidden="true" />
                      ) : (
                        <ChevronRight size={16} aria-hidden="true" />
                      )}
                      <span className={`ix-sector-icon accent-${macro.accent}`} aria-hidden="true">
                        <Icon size={16} />
                      </span>
                      <span className="se-macro-title-block">
                        <span className="se-macro-name">{macro.name}</span>
                        <span className="se-macro-meta mono-figure">
                          {macro.industries.length} industries
                          {subCount > 0 ? ` · ${subCount} sub-industries` : ''}
                        </span>
                      </span>
                    </button>

                    <div className="se-macro-actions">
                      <span
                        className={
                          macro.status === 'published'
                            ? 'claim-badge claim-fact'
                            : 'claim-badge claim-unavailable'
                        }
                      >
                        {macro.status === 'published' ? 'Live' : 'Planned'}
                      </span>
                      <button
                        type="button"
                        className="filter-chip"
                        onClick={() => onSelectMacro(isActiveMacro ? '' : macro.id)}
                        title={isActiveMacro ? 'Show all macro-sectors' : `Focus on ${macro.name}`}
                      >
                        {isActiveMacro ? 'Show all' : 'Focus'}
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="se-industry-list" role="group">
                      {macro.industries.map((ind) => {
                        const isIndOpen =
                          expandedIndustries.has(ind.id) ||
                          Boolean(needle) ||
                          activeIndustry?.id === ind.id;
                        const isSelected = activeIndustry?.id === ind.id;
                        const isCompared = compareIds.includes(ind.id);

                        return (
                          <div key={ind.id} className="se-industry-node">
                            <div className={`se-industry-row ${isSelected ? 'is-selected' : ''}`}>
                              <button
                                type="button"
                                className="se-ind-expand-btn"
                                onClick={() => toggleIndustryExpand(ind.id)}
                                aria-expanded={isIndOpen}
                                aria-label={`${isIndOpen ? 'Collapse' : 'Expand'} ${ind.name}`}
                              >
                                {ind.subIndustries.length > 0 ? (
                                  isIndOpen ? (
                                    <ChevronDown size={14} aria-hidden="true" />
                                  ) : (
                                    <ChevronRight size={14} aria-hidden="true" />
                                  )
                                ) : (
                                  <span className="se-leaf-dot" aria-hidden="true" />
                                )}
                              </button>

                              <button
                                type="button"
                                className="se-ind-select-btn"
                                onClick={() => handleNavigateIndustry(ind.id)}
                                aria-current={isSelected ? 'true' : undefined}
                              >
                                <span className="se-ind-main">
                                  <strong>{ind.name}</strong>
                                  <span className="se-ind-submeta">
                                    {ind.sector_name ? `${ind.sector_name} · ` : ''}
                                    {ind.businessActivity}
                                  </span>
                                </span>
                                <span
                                  className={
                                    ind.status === 'published'
                                      ? 'claim-badge claim-fact'
                                      : 'claim-badge claim-unavailable'
                                  }
                                >
                                  {ind.status === 'published' ? 'Guide live' : 'Planned'}
                                </span>
                              </button>

                              <button
                                type="button"
                                className={`se-compare-btn ${isCompared ? 'active' : ''}`}
                                onClick={() => toggleCompare(ind.id)}
                                aria-pressed={isCompared}
                                aria-label={`${isCompared ? 'Remove' : 'Add'} ${ind.name} to comparison`}
                                title="Compare industry"
                              >
                                <GitCompareArrows size={14} aria-hidden="true" />
                              </button>
                            </div>

                            {isIndOpen && ind.subIndustries.length > 0 && (
                              <ul className="se-sub-list" role="group">
                                {ind.subIndustries.map((sub) => (
                                  <li key={sub.id} className="se-sub-row">
                                    <span className="se-tier-dot tier-sub" aria-hidden="true" />
                                    <div className="se-sub-body">
                                      <span className="se-sub-name">{sub.name}</span>
                                      {sub.summary && (
                                        <span className="se-sub-desc">{sub.summary}</span>
                                      )}
                                    </div>
                                    {sub.to ? (
                                      <Link to={sub.to} className="se-sub-link">
                                        Explore <ArrowRight size={12} aria-hidden="true" />
                                      </Link>
                                    ) : (
                                      <span className="se-planned-tag">Planned</span>
                                    )}
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Selected Industry Context & Navigation Panel */}
          {activeIndustry && activeMacro && (
            <aside
              className="se-inspector-card explorer-panel-in"
              key={activeIndustry.id}
              aria-label={`Details for ${activeIndustry.name}`}
            >
              <div className="se-inspector-path">
                <button
                  type="button"
                  className="se-path-link"
                  onClick={() => onSelectMacro(activeMacro.id)}
                >
                  {activeMacro.name}
                </button>
                {activeIndustry.sector_name && (
                  <>
                    <ChevronRight size={12} aria-hidden="true" />
                    <span>{activeIndustry.sector_name}</span>
                  </>
                )}
                <ChevronRight size={12} aria-hidden="true" />
                <strong>{activeIndustry.name}</strong>
              </div>

              <div className="card-top-row" style={{ marginTop: '0.65rem' }}>
                <span className="hierarchy-path-pill">{activeIndustry.businessActivity}</span>
                <span
                  className={
                    activeIndustry.status === 'published'
                      ? 'claim-badge claim-fact'
                      : 'claim-badge claim-unavailable'
                  }
                >
                  {activeIndustry.status === 'published' ? 'Published Guide' : 'Planned'}
                </span>
              </div>

              <h3 style={{ margin: '0.65rem 0 0.4rem', fontSize: '1.3rem' }}>
                {activeIndustry.name}
              </h3>
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                {activeIndustry.summary}
              </p>

              {activeIndustry.officialClassificationNote && (
                <div className="guide-callout amber" style={{ margin: '0.9rem 0 0', padding: '0.65rem 0.85rem', fontSize: '0.8rem' }}>
                  <strong>Official classification note:</strong>{' '}
                  {activeIndustry.officialClassificationNote}
                </div>
              )}

              {activeIndustry.to && (
                <div style={{ marginTop: '1rem' }}>
                  <Link to={activeIndustry.to} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    Open Full Industry Guide <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              )}

              {/* Business Segments */}
              {activeIndustry.business_segments && activeIndustry.business_segments.length > 0 && (
                <div className="se-inspector-block">
                  <div className="eyebrow">
                    <Layers size={12} aria-hidden="true" /> Business Segments
                  </div>
                  <div className="tag-row" style={{ marginTop: '0.45rem' }}>
                    {activeIndustry.business_segments.map((seg) => (
                      <span className="tag-chip" key={seg}>
                        {seg}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Linked Companies */}
              {activeIndustry.company_slugs && activeIndustry.company_slugs.length > 0 && (
                <div className="se-inspector-block">
                  <div className="eyebrow">
                    <Building2 size={12} aria-hidden="true" /> Companies in this Industry
                  </div>
                  <div className="se-chip-links">
                    {activeIndustry.company_slugs.map((slug) => (
                      <Link
                        key={slug}
                        to={`/companies/${slug}`}
                        className="ix-related-chip"
                      >
                        {slug === 'techno-electric' ? 'Techno Electric (TECHNOE)' : slug}
                        <ArrowRight size={12} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Upstream / Downstream / Related Links */}
              {(activeIndustry.upstream_ids?.length ||
                activeIndustry.downstream_ids?.length ||
                activeIndustry.related_industry_ids?.length) ? (
                <div className="se-inspector-block">
                  <div className="eyebrow">Value Chain &amp; Related Industries</div>
                  <div className="se-rel-groups">
                    {activeIndustry.upstream_ids && activeIndustry.upstream_ids.length > 0 && (
                      <div>
                        <span className="se-rel-label">
                          <ArrowUpRight size={12} aria-hidden="true" /> Upstream (suppliers)
                        </span>
                        <div className="se-chip-links">
                          {activeIndustry.upstream_ids.map((id) => {
                            const target = findIndustryById(id);
                            if (!target) return null;
                            return (
                              <button
                                key={id}
                                type="button"
                                className="ix-related-chip"
                                onClick={() => handleNavigateIndustry(id)}
                              >
                                {target.name}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {activeIndustry.downstream_ids && activeIndustry.downstream_ids.length > 0 && (
                      <div>
                        <span className="se-rel-label">
                          <ArrowDownRight size={12} aria-hidden="true" /> Downstream (buyers)
                        </span>
                        <div className="se-chip-links">
                          {activeIndustry.downstream_ids.map((id) => {
                            const target = findIndustryById(id);
                            if (!target) return null;
                            return (
                              <button
                                key={id}
                                type="button"
                                className="ix-related-chip"
                                onClick={() => handleNavigateIndustry(id)}
                              >
                                {target.name}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {activeIndustry.related_industry_ids && activeIndustry.related_industry_ids.length > 0 && (
                      <div>
                        <span className="se-rel-label">Related industries</span>
                        <div className="se-chip-links">
                          {activeIndustry.related_industry_ids.map((id) => {
                            const target = findIndustryById(id);
                            if (!target) return null;
                            return (
                              <button
                                key={id}
                                type="button"
                                className="ix-related-chip"
                                onClick={() => handleNavigateIndustry(id)}
                              >
                                {target.name}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : null}

              {/* Previous / Next Industry Navigation */}
              <div className="se-prev-next">
                {adjacent.prev ? (
                  <button
                    type="button"
                    className="se-pn-btn"
                    onClick={() => handleNavigateIndustry(adjacent.prev!.id)}
                  >
                    <ArrowLeft size={13} aria-hidden="true" />
                    <span>{adjacent.prev.name}</span>
                  </button>
                ) : (
                  <span />
                )}
                {adjacent.next && (
                  <button
                    type="button"
                    className="se-pn-btn is-next"
                    onClick={() => handleNavigateIndustry(adjacent.next!.id)}
                  >
                    <span>{adjacent.next.name}</span>
                    <ArrowRight size={13} aria-hidden="true" />
                  </button>
                )}
              </div>
            </aside>
          )}
        </div>
      )}

      {/* Side-by-Side Industry Comparison Drawer (up to 3 industries) */}
      {comparedIndustries.length > 0 && (
        <section className="se-compare-panel" aria-label="Compare selected industries">
          <div className="card-top-row" style={{ flexWrap: 'wrap', marginBottom: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <GitCompareArrows size={16} color="var(--brand-primary)" aria-hidden="true" />
              <h3 style={{ margin: 0, fontSize: '1.02rem' }}>
                Compare Industries ({comparedIndustries.length}/3)
              </h3>
            </div>
            <button
              type="button"
              className="filter-chip"
              onClick={() => setCompareIds([])}
            >
              Clear comparison
            </button>
          </div>

          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Attribute</th>
                  {comparedIndustries.map((ind) => (
                    <th key={ind.id}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.4rem' }}>
                        <span>{ind.name}</span>
                        <button
                          type="button"
                          className="se-remove-compare"
                          onClick={() => toggleCompare(ind.id)}
                          aria-label={`Remove ${ind.name} from comparison`}
                        >
                          <X size={13} aria-hidden="true" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Macro Sector</strong></td>
                  {comparedIndustries.map((ind) => (
                    <td key={ind.id}>{findMacroById(ind.macro_sector_id)?.name ?? '—'}</td>
                  ))}
                </tr>
                <tr>
                  <td><strong>Sector</strong></td>
                  {comparedIndustries.map((ind) => (
                    <td key={ind.id}>{ind.sector_name ?? '—'}</td>
                  ))}
                </tr>
                <tr>
                  <td><strong>Business Activity</strong></td>
                  {comparedIndustries.map((ind) => (
                    <td key={ind.id}>{ind.businessActivity}</td>
                  ))}
                </tr>
                <tr>
                  <td><strong>Sub-industries</strong></td>
                  {comparedIndustries.map((ind) => (
                    <td key={ind.id}>
                      {ind.subIndustries.length > 0
                        ? ind.subIndustries.map((s) => s.name).join(', ')
                        : 'Not yet broken down'}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td><strong>Status</strong></td>
                  {comparedIndustries.map((ind) => (
                    <td key={ind.id}>
                      <span className={ind.status === 'published' ? 'claim-badge claim-fact' : 'claim-badge claim-unavailable'}>
                        {ind.status === 'published' ? 'Published guide' : 'Planned'}
                      </span>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
