import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  Briefcase,
  Building2,
  Check,
  Compass,
  GitBranch,
  Layers,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { CompaniesTab } from '../components/explorer/CompaniesTab';
import { DeepResearchTab } from '../components/explorer/DeepResearchTab';
import { HowItWorksTab } from '../components/explorer/HowItWorksTab';
import { OverviewTab } from '../components/explorer/OverviewTab';
import { SectorHero } from '../components/explorer/SectorHero';
import { SegmentsTab } from '../components/explorer/SegmentsTab';
import { TabStepFooter, type ExplorerStep } from '../components/explorer/TabStepFooter';
import { TopSectorNav } from '../components/sectors/TopSectorNav';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ClaimBadge } from '../components/ui/ClaimBadge';
import { ErrorState, LoadingCards } from '../components/ui/States';
import { ClassificationHierarchyDiagram } from '../components/visuals/ClassificationHierarchyDiagram';
import { EntryBarriersHeatmap } from '../components/visuals/EntryBarriersHeatmap';
import { InteractiveHierarchyTree } from '../components/visuals/InteractiveHierarchyTree';
import { SegmentDetailDrawer } from '../components/visuals/SegmentDetailDrawer';
import { useAsyncData } from '../hooks/useAsyncData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { recordIndustryVisit } from '../hooks/useRecentIndustries';
import { fetchGlossary } from '../services/glossaryApi';
import { fetchSectorDetail } from '../services/sectorsApi';
import type { AudienceMode, GlossaryTerm } from '../types/api';

type ExplorerTab =
  | 'understand'
  | 'hierarchy'
  | 'segments'
  | 'how-it-works'
  | 'business'
  | 'companies'
  | 'opportunities';

const ALL_TABS: (ExplorerStep & { id: ExplorerTab; icon: typeof Compass })[] = [
  { id: 'understand', label: 'Overview', hint: 'Basics & big picture', icon: Compass },
  { id: 'hierarchy', label: 'Industry Structure', hint: 'Hierarchy & taxonomy', icon: GitBranch },
  { id: 'segments', label: 'Products & Segments', hint: 'Categories & specs', icon: Layers },
  { id: 'how-it-works', label: 'How It Works', hint: 'Grid, cutaway & build', icon: Wrench },
  { id: 'business', label: 'Business Economics', hint: 'Money, costs & value chain', icon: Briefcase },
  { id: 'companies', label: 'Companies', hint: 'OEMs, EPCs & profiles', icon: Building2 },
  { id: 'opportunities', label: 'Opportunities & Risks', hint: 'Barriers & outlook', icon: Sparkles },
];

const TAB_ALIASES: Record<string, ExplorerTab> = {
  understand: 'understand',
  overview: 'understand',
  hierarchy: 'hierarchy',
  structure: 'hierarchy',
  segments: 'segments',
  'how-it-works': 'how-it-works',
  business: 'business',
  economics: 'business',
  'deep-dive': 'business',
  companies: 'companies',
  opportunities: 'opportunities',
  barriers: 'opportunities',
};

const HASH_TO_TAB: Record<string, ExplorerTab> = {
  'understand-industry': 'understand',
  'learning-checkpoints': 'understand',
  'industry-classification': 'hierarchy',
  'segment-comparison': 'segments',
  'how-it-works': 'how-it-works',
  'follow-the-product': 'how-it-works',
  components: 'how-it-works',
  'transformer-types': 'how-it-works',
  'manufacturing-process': 'how-it-works',
  'raw-materials-costs': 'business',
  'follow-the-money': 'business',
  'value-chain': 'business',
  applications: 'business',
  'financial-performance': 'business',
  'major-players': 'companies',
  'linked-company-profiles': 'companies',
  'entry-barriers': 'opportunities',
  'demand-opportunities': 'opportunities',
  'emerging-trends': 'opportunities',
  'risks-outlook': 'opportunities',
  sources: 'opportunities',
};

export function SectorDetailPage() {
  const { slug = '' } = useParams();
  const { hash } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [audience, setAudience] = useState<AudienceMode>('beginner');
  const [selectedSegmentId, setSelectedSegmentId] = useState<string | null>(null);

  const rawTab = searchParams.get('tab') ?? 'understand';
  const activeTab: ExplorerTab = TAB_ALIASES[rawTab] ?? 'understand';

  const [visitedTabs, setVisitedTabs] = useState<Set<ExplorerTab>>(() => new Set([activeTab]));

  const sectorState = useAsyncData((signal) => fetchSectorDetail(slug, signal), [slug]);
  const glossaryState = useAsyncData((signal) => fetchGlossary({ sector: slug }, signal), [slug]);

  useDocumentTitle(sectorState.data?.name ?? 'Industry Explorer');

  useEffect(() => {
    setVisitedTabs((prev) => {
      if (prev.has(activeTab)) return prev;
      const next = new Set(prev);
      next.add(activeTab);
      return next;
    });
  }, [activeTab]);

  useEffect(() => {
    if (!sectorState.data) return;
    recordIndustryVisit({
      slug: sectorState.data.slug,
      name: sectorState.data.name,
      macroSector: sectorState.data.canonical_macro_sector || sectorState.data.macro_sector,
    });
  }, [sectorState.data]);

  const glossaryBySlug = useMemo<Record<string, GlossaryTerm>>(() => {
    const map: Record<string, GlossaryTerm> = {};
    for (const term of glossaryState.data?.items ?? []) {
      map[term.slug] = term;
    }
    return map;
  }, [glossaryState.data]);

  const setTab = (next: string, scrollToBar = false) => {
    const mapped = TAB_ALIASES[next];
    if (!mapped) return;
    const params = new URLSearchParams(searchParams);
    if (mapped === 'understand') {
      params.delete('tab');
    } else {
      params.set('tab', mapped === 'hierarchy' ? 'structure' : mapped);
    }
    setSearchParams(params, { replace: false });
    if (scrollToBar) {
      setTimeout(() => {
        document.getElementById('explorer-tabs-anchor')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }, 30);
    }
  };

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const targetTab = HASH_TO_TAB[id];
    if (targetTab && targetTab !== activeTab) {
      const params = new URLSearchParams(searchParams);
      if (targetTab === 'understand') params.delete('tab');
      else params.set('tab', targetTab === 'hierarchy' ? 'structure' : targetTab);
      setSearchParams(params, { replace: true });
    }
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 90);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash, sectorState.data]);

  if (sectorState.loading) {
    return (
      <div className="container page-band">
        <LoadingCards count={3} label="Loading sector explorer…" />
      </div>
    );
  }

  if (sectorState.error || !sectorState.data) {
    return (
      <div className="container page-band">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Industries', to: '/sectors' },
            { label: 'Industry Unavailable' },
          ]}
        />
        <ErrorState
          title="Could not load this industry guide"
          message={sectorState.error?.message ?? 'This industry analysis is currently unavailable.'}
          onRetry={sectorState.reload}
        />
        <div style={{ marginTop: 'var(--space-5)' }}>
          <Link to="/sectors" className="btn btn-secondary">
            <ArrowLeft size={15} aria-hidden="true" /> Back to all industries
          </Link>
        </div>
      </div>
    );
  }

  const sector = sectorState.data;
  const analysis = sector.analysis;
  const segments = analysis.segment_profiles ?? [];
  const enabledModules = analysis.enabled_modules ?? [];
  const hasCompaniesContent =
    (sector.related_company_slugs?.length ?? 0) > 0 ||
    (analysis.ecosystem_player_groups?.length ?? 0) > 0;

  const visibleTabs =
    enabledModules.length > 0
      ? ALL_TABS.filter(
          (tab) =>
            enabledModules.includes(tab.id) || (tab.id === 'companies' && hasCompaniesContent),
        )
      : ALL_TABS;

  const selectedSegment = segments.find((s) => s.id === selectedSegmentId) ?? null;
  const currentIdx = Math.max(
    0,
    visibleTabs.findIndex((t) => t.id === activeTab),
  );
  const prevStep = currentIdx > 0 ? visibleTabs[currentIdx - 1] : undefined;
  const nextStep = currentIdx < visibleTabs.length - 1 ? visibleTabs[currentIdx + 1] : undefined;
  const exploredCount = visibleTabs.filter((tab) => visitedTabs.has(tab.id)).length;

  const activeMacroSlug = (sector.canonical_macro_sector || sector.macro_sector || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  return (
    <div className="explorer-fade-in">
      <TopSectorNav activeMacroId={activeMacroSlug} />
      <SectorHero
        sector={sector}
        audience={audience}
        onAudienceChange={setAudience}
        onStartExploring={() => setTab('segments', true)}
      />

      <div id="explorer-tabs-anchor" className="ix-explorer-bar">
        <div className="container ix-explorer-bar-inner">
          <div className="explorer-tabs" role="tablist" aria-label="Industry explorer sections">
            {visibleTabs.map((tab, index) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              const isVisited = visitedTabs.has(tab.id);
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`explorer-tab-btn ${isSelected ? 'active' : ''} ${isVisited ? 'is-visited' : ''}`}
                  onClick={() => setTab(tab.id)}
                >
                  <span className="tab-step-num" aria-hidden="true">
                    {isVisited && !isSelected ? <Check size={11} /> : index + 1}
                  </span>
                  <Icon size={14} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
          <div className="ix-progress-pill" aria-live="polite">
            <span>
              {exploredCount}/{visibleTabs.length} explored
            </span>
          </div>
        </div>
      </div>

      <div className="container explorer-content-area">
        {activeTab === 'understand' && (
          <div className="explorer-panel-in">
            <OverviewTab
              sector={sector}
              glossaryBySlug={glossaryBySlug}
              onSelectSegment={(id) => setSelectedSegmentId(id)}
              onSwitchTab={(tab) => setTab(tab, true)}
            />
          </div>
        )}

        {activeTab === 'hierarchy' && (
          <div role="tabpanel" aria-label="Industry Structure" className="explorer-stack explorer-panel-in">
            <section id="industry-classification">
              <div className="guide-section-head">
                <div>
                  <div className="eyebrow">Validated Industry Classification</div>
                  <h2>Where this sub-sector sits in the industrial ecosystem</h2>
                </div>
                <ClaimBadge type="fact" />
              </div>

              {analysis.industry_classification && (
                <div className="guide-callout">
                  <strong>{analysis.industry_classification.verdict}</strong>
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.9rem' }}>
                    {analysis.industry_classification.why_classified_here}
                  </p>
                </div>
              )}

              {analysis.hierarchy_tree && (
                <InteractiveHierarchyTree
                  root={analysis.hierarchy_tree}
                  onInspectSegment={(segId) => setSelectedSegmentId(segId)}
                />
              )}

              {analysis.industry_classification && (
                <ClassificationHierarchyDiagram classification={analysis.industry_classification} />
              )}
            </section>
          </div>
        )}

        {activeTab === 'segments' && (
          <div className="explorer-panel-in">
            <SegmentsTab sector={sector} onSelectSegment={(id) => setSelectedSegmentId(id)} />
          </div>
        )}

        {activeTab === 'how-it-works' && (
          <div className="explorer-panel-in">
            <HowItWorksTab sector={sector} audience={audience} glossaryBySlug={glossaryBySlug} />
          </div>
        )}

        {activeTab === 'business' && (
          <div className="explorer-panel-in">
            <DeepResearchTab sector={sector} audience={audience} glossaryBySlug={glossaryBySlug} />
          </div>
        )}

        {activeTab === 'companies' && <CompaniesTab sector={sector} />}

        {activeTab === 'opportunities' && (
          <div role="tabpanel" aria-label="Opportunities and Risks" className="explorer-stack explorer-panel-in">
            <section id="entry-barriers">
              <div className="guide-section-head">
                <div>
                  <div className="eyebrow">Competitive Moats &amp; Entrant Openings</div>
                  <h2>Entry Barriers vs. Business Opportunities</h2>
                </div>
                <ClaimBadge type="interpretation" />
              </div>

              <EntryBarriersHeatmap
                items={analysis.entry_barriers ?? []}
                note={analysis.entry_barriers_note ?? ''}
                onInspectSegment={(segId) => setSelectedSegmentId(segId)}
              />
            </section>

            <section id="demand-opportunities" className="guide-section">
              <div className="guide-section-head">
                <div>
                  <div className="eyebrow">Growth, Trends &amp; Outlook</div>
                  <h2>Demand Drivers, Emerging Tech &amp; Future Outlook</h2>
                </div>
                <ClaimBadge type="assumption" />
              </div>
              <div className="two-col-grid" style={{ marginBottom: 'var(--space-4)' }}>
                <div className="info-panel">
                  <h3>Growth Opportunities</h3>
                  <ul className="clean-list">
                    {analysis.opportunities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="info-panel">
                  <h3>Risks &amp; Bottlenecks</h3>
                  <ul className="clean-list">
                    {analysis.risks.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              {(analysis.emerging_trends?.length ?? 0) > 0 && (
                <div className="trends-grid">
                  {(analysis.emerging_trends ?? []).map((trend) => (
                    <article key={trend.title} className="info-panel">
                      <div className="card-top-row" style={{ marginBottom: '0.4rem' }}>
                        <span className="tag-chip">{trend.category}</span>
                        <ClaimBadge type={trend.claim_type} />
                      </div>
                      <h3>{trend.title}</h3>
                      <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: 0 }}>
                        {trend.summary}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        <TabStepFooter
          prev={prevStep}
          next={nextStep}
          onSelect={(id) => setTab(id, true)}
        />
      </div>

      <SegmentDetailDrawer
        segment={selectedSegment}
        allSegments={segments}
        onSelectSegment={(id) => setSelectedSegmentId(id)}
        onClose={() => setSelectedSegmentId(null)}
        onJumpToBarriers={() => setTab('opportunities', true)}
      />
    </div>
  );
}
