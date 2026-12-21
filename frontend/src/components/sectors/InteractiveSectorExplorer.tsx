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
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);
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

  const visibleIndustries = useMemo(
    () => filteredMacros.flatMap((m) => m.industries),
    [filteredMacros],
  );
  const totalMatchingIndustries = visibleIndustries.length;

  // Ensure selected industry ALWAYS belongs to the currently visible hierarchy
  const activeIndustry: TaxonomyIndustry | undefined =
    visibleIndustries.find((ind) => ind.id === selectedIndustryId) ??
    visibleIndustries[0];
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
    setExpandedMacros(new Set(filteredMacros.map((m) => m.id)));
    setExpandedIndustries(
      new Set(filteredMacros.flatMap((m) => m.industries.map((i) => i.id))),
    );
  };

  const collapseAll = () => {
    setExpandedMacros(new Set());
    setExpandedIndustries(new Set());
  };

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        const next = prev.filter((item) => item !== id);
        if (next.length === 0) setCompareOpen(false);
        return next;
      }
      setCompareOpen(true);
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
    <div className="se-wrap" aria-label="Industry hierarchy explorer">
      {/* Minimal Toolbar */}
      <div className="se-compact-toolbar">
        <span className="mono-figure se-count-label">
          {totalMatchingIndustries} {totalMatchingIndustries === 1 ? 'industry' : 'industries'}
          {selectedMacroId ? ` in ${findMacroById(selectedMacroId)?.name ?? 'sector'}` : ' across all sectors'}
        </span>

        <div className="se-tree-controls">
          <div className="se-view-toggle" role="group" aria-label="Hierarchy view mode">
            <button
              type="button"
              className={`se-toggle-btn ${viewMode === 'tree' ? 'is-active' : ''}`}
              aria-pressed={viewMode === 'tree'}
              onClick={() => setViewMode('tree')}
            >
              Tree
            </button>
            <button
              type="button"
              className={`se-toggle-btn ${viewMode === 'map' ? 'is-active' : ''}`}
              aria-pressed={viewMode === 'map'}
              onClick={() => setViewMode('map')}
            >
              Map
            </button>
          </div>

          {viewMode === 'tree' && (
            <>
              <button type="button" className="filter-chip" onClick={expandAll}>
                Expand all
              </button>
              <button type="button" className="filter-chip" onClick={collapseAll}>
                Collapse
              </button>
            </>
          )}

          {compareIds.length > 0 && (
            <button
              type="button"
              className={`filter-chip ${compareOpen ? 'active' : ''}`}
              aria-expanded={compareOpen}
              onClick={() => setCompareOpen((prev) => !prev)}
            >
              <GitCompareArrows size={12} style={{ marginRight: 4, verticalAlign: '-1px' }} aria-hidden="true" />
              Compare ({compareIds.length})
            </button>
          )}
        </div>
      </div>

      {filteredMacros.length === 0 ? (
        <div className="info-panel" style={{ textAlign: 'center', padding: 'var(--space-8)' }}>
          <h3>No industries match your search</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
            Try another keyword or clear your filters to browse all sectors.
          </p>
          <button type="button" className="btn btn-secondary" onClick={onClearFilters}>
            Reset filters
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
                        onSelectMacro(macro.id);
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
              <div className="bm-col-title">4. Sub-industry</div>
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
                    Open Full Guide <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="se-split-layout">
          {/* Left: Clean Expandable Hierarchy Tree */}
          <div className="se-tree-column" role="tree" aria-label="Business sector hierarchy">
            {filteredMacros.map((macro) => {
              const Icon = MACRO_ICONS[macro.iconKey];
              const isOpen =
                expandedMacros.has(macro.id) ||
                Boolean(needle) ||
                Boolean(selectedActivity) ||
                selectedMacroId === macro.id;
              const subCount = countSubIndustries(macro);

              return (
                <div key={macro.id} className="se-macro-group" role="treeitem" aria-expanded={isOpen}>
                  <button
                    type="button"
                    className="se-macro-header-btn"
                    onClick={() => toggleMacroExpand(macro.id)}
                    aria-expanded={isOpen}
                    aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${macro.name}`}
                  >
                    {isOpen ? (
                      <ChevronDown size={15} aria-hidden="true" />
                    ) : (
                      <ChevronRight size={15} aria-hidden="true" />
                    )}
                    <span className={`ix-sector-icon accent-${macro.accent}`} aria-hidden="true">
                      <Icon size={15} />
                    </span>
                    <span className="se-macro-title-block">
                      <span className="se-macro-name">{macro.name}</span>
                      <span className="se-macro-meta mono-figure">
                        {macro.industries.length} industries
                        {subCount > 0 ? ` · ${subCount} sub-industries` : ''}
                      </span>
                    </span>
                    <span
                      className={
                        macro.status === 'published'
                          ? 'claim-badge claim-fact'
                          : 'claim-badge claim-unavailable'
                      }
                      style={{ marginLeft: 'auto' }}
                    >
                      {macro.status === 'published' ? 'Live guide' : 'Planned'}
                    </span>
                  </button>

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
                                    {ind.sector_name ?? ind.businessActivity}
                                  </span>
                                </span>
                                {ind.status === 'published' && (
                                  <span className="claim-badge claim-fact">Guide live</span>
                                )}
                              </button>

                              <button
                                type="button"
                                className={`se-compare-btn ${isCompared ? 'active' : ''}`}
                                onClick={() => toggleCompare(ind.id)}
                                aria-pressed={isCompared}
                                aria-label={`${isCompared ? 'Remove' : 'Add'} ${ind.name} to comparison`}
                                title={isCompared ? 'Remove from compare' : 'Add to compare'}
                              >
                                <GitCompareArrows size={13} aria-hidden="true" />
                              </button>
                            </div>

                            {isIndOpen && ind.subIndustries.length > 0 && (
                              <ul className="se-sub-list" role="group">
                                {ind.subIndustries.map((sub) => (
                                  <li key={sub.id} className="se-sub-row">
                                    <span className="se-tier-dot tier-sub" aria-hidden="true" />
                                    <span className="se-sub-name">{sub.name}</span>
                                    {sub.to ? (
                                      <Link to={sub.to} className="se-sub-link">
                                        Open <ArrowRight size={12} aria-hidden="true" />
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

          {/* Right: Contextual Selected Industry Panel (strictly synced to filtered hierarchy) */}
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
              </div>

              <div className="se-inspector-title-row">
                <h3>{activeIndustry.name}</h3>
                <span
                  className={
                    activeIndustry.status === 'published'
                      ? 'claim-badge claim-fact'
                      : 'claim-badge claim-unavailable'
                  }
                >
                  {activeIndustry.status === 'published' ? 'Published' : 'Planned'}
                </span>
              </div>

              <p className="se-inspector-desc">{activeIndustry.summary}</p>

              {activeIndustry.to && (
                <Link
                  to={activeIndustry.to}
                  className="btn btn-primary"
                  style={{ width: '100%', justifyContent: 'center', marginTop: '0.85rem' }}
                >
                  Open Full Industry Guide <ArrowRight size={15} aria-hidden="true" />
                </Link>
              )}

              {activeIndustry.subIndustries.length > 0 && (
                <div className="se-inspector-block">
                  <div className="se-block-label">
                    <Layers size={12} aria-hidden="true" /> Sub-industries
                  </div>
                  <div className="se-chip-links">
                    {activeIndustry.subIndustries.map((sub) =>
                      sub.to ? (
                        <Link key={sub.id} to={sub.to} className="ix-related-chip">
                          {sub.name} <ArrowRight size={11} aria-hidden="true" />
                        </Link>
                      ) : (
                        <span key={sub.id} className="tag-chip">
                          {sub.name}
                        </span>
                      ),
                    )}
                  </div>
                </div>
              )}

              {activeIndustry.company_slugs && activeIndustry.company_slugs.length > 0 && (
                <div className="se-inspector-block">
                  <div className="se-block-label">
                    <Building2 size={12} aria-hidden="true" /> Companies
                  </div>
                  <div className="se-chip-links">
                    {activeIndustry.company_slugs.map((slug) => (
                      <Link key={slug} to={`/companies/${slug}`} className="ix-related-chip">
                        {slug === 'techno-electric' ? 'Techno Electric (TECHNOE)' : slug}
                        <ArrowRight size={11} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {(activeIndustry.upstream_ids?.length ||
                activeIndustry.downstream_ids?.length ||
                activeIndustry.related_industry_ids?.length) ? (
                <div className="se-inspector-block">
                  <div className="se-block-label">Relationships</div>
                  <div className="se-rel-groups">
                    {activeIndustry.upstream_ids && activeIndustry.upstream_ids.length > 0 && (
                      <div>
                        <span className="se-rel-label">
                          <ArrowUpRight size={11} aria-hidden="true" /> Upstream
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
                          <ArrowDownRight size={11} aria-hidden="true" /> Downstream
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
                        <span className="se-rel-label">Related</span>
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

              {activeIndustry.officialClassificationNote && (
                <p className="se-official-footnote">
                  <strong>Official taxonomy:</strong> {activeIndustry.officialClassificationNote}
                </p>
              )}

              <div className="se-prev-next">
                {adjacent.prev ? (
                  <button
                    type="button"
                    className="se-pn-btn"
                    onClick={() => handleNavigateIndustry(adjacent.prev!.id)}
                  >
                    <ArrowLeft size={12} aria-hidden="true" />
                    <span>{adjacent.prev.name}</span>
                  </button>
                ) : (
                  <span />
                )}
                {adjacent.next && (
                  <button
                    type="button"
                    className="se-pn-btn"
                    onClick={() => handleNavigateIndustry(adjacent.next!.id)}
                  >
                    <span>{adjacent.next.name}</span>
                    <ArrowRight size={12} aria-hidden="true" />
                  </button>
                )}
              </div>
            </aside>
          )}
        </div>
      )}

      {/* Optional Comparison Table (theme-aware dark & light contrast) */}
      {compareOpen && comparedIndustries.length > 0 && (
        <section className="se-compare-panel explorer-panel-in" aria-label="Compare selected industries">
          <div className="card-top-row" style={{ flexWrap: 'wrap', marginBottom: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <GitCompareArrows size={16} color="var(--brand-primary)" aria-hidden="true" />
              <h3 style={{ margin: 0, fontSize: '1rem' }}>
                Compare Industries ({comparedIndustries.length}/3)
              </h3>
            </div>
            <div style={{ display: 'flex', gap: '0.45rem' }}>
              <button type="button" className="filter-chip" onClick={() => setCompareOpen(false)}>
                Hide
              </button>
              <button
                type="button"
                className="filter-chip"
                onClick={() => {
                  setCompareIds([]);
                  setCompareOpen(false);
                }}
              >
                Clear
              </button>
            </div>
          </div>

          <div className="table-scroll">
            <table className="data-table se-compare-table">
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
