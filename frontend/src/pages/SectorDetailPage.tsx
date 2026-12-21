import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Compass, GitBranch, Layers, ShieldAlert, Wrench } from 'lucide-react';
import { DeepResearchTab } from '../components/explorer/DeepResearchTab';
import { HowItWorksTab } from '../components/explorer/HowItWorksTab';
import { OverviewTab } from '../components/explorer/OverviewTab';
import { SectorHero } from '../components/explorer/SectorHero';
import { TabStepFooter, type ExplorerStep } from '../components/explorer/TabStepFooter';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ClaimBadge } from '../components/ui/ClaimBadge';
import { ErrorState, LoadingCards } from '../components/ui/States';
import { ClassificationHierarchyDiagram } from '../components/visuals/ClassificationHierarchyDiagram';
import { EntryBarriersHeatmap } from '../components/visuals/EntryBarriersHeatmap';
import { InteractiveHierarchyTree } from '../components/visuals/InteractiveHierarchyTree';
import { SegmentDetailDrawer } from '../components/visuals/SegmentDetailDrawer';
import { useAsyncData } from '../hooks/useAsyncData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { fetchGlossary } from '../services/glossaryApi';
import { fetchSectorDetail } from '../services/sectorsApi';
import type { AudienceMode, GlossaryTerm } from '../types/api';

type ExplorerTab = 'overview' | 'hierarchy' | 'barriers' | 'how-it-works' | 'deep-dive';

const TABS: (ExplorerStep & { id: ExplorerTab; icon: typeof Compass })[] = [
  { id: 'overview', label: 'Overview', hint: 'Big picture', icon: Compass },
  { id: 'hierarchy', label: 'Hierarchy', hint: 'Where it fits', icon: GitBranch },
  { id: 'barriers', label: 'Entry Barriers', hint: 'Moats & openings', icon: ShieldAlert },
  { id: 'how-it-works', label: 'How It Works', hint: 'Diagrams & build', icon: Wrench },
  { id: 'deep-dive', label: 'Deep Research', hint: 'Economics & sources', icon: Layers },
];

const VALID_TABS = new Set<string>(TABS.map((t) => t.id));

const HASH_TO_TAB: Record<string, ExplorerTab> = {
  'understand-industry': 'overview',
  'industry-classification': 'hierarchy',
  'entry-barriers': 'barriers',
  'how-it-works': 'how-it-works',
  'transformer-types': 'how-it-works',
  components: 'how-it-works',
  'manufacturing-process': 'how-it-works',
  'raw-materials-costs': 'deep-dive',
  'value-chain': 'deep-dive',
  applications: 'deep-dive',
  'major-players': 'deep-dive',
  'financial-performance': 'deep-dive',
  'demand-opportunities': 'deep-dive',
  'emerging-trends': 'deep-dive',
  'risks-outlook': 'deep-dive',
  sources: 'deep-dive',
};

export function SectorDetailPage() {
  const { slug = '' } = useParams();
  const { hash } = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [audience, setAudience] = useState<AudienceMode>('beginner');
  const [selectedSegmentId, setSelectedSegmentId] = useState<string | null>(null);

  const rawTab = searchParams.get('tab') ?? 'overview';
  const activeTab: ExplorerTab = VALID_TABS.has(rawTab) ? (rawTab as ExplorerTab) : 'overview';

  const sectorState = useAsyncData((signal) => fetchSectorDetail(slug, signal), [slug]);
  const glossaryState = useAsyncData((signal) => fetchGlossary({ sector: slug }, signal), [slug]);

  useDocumentTitle(sectorState.data?.name ?? 'Industry Explorer');

  const glossaryBySlug = useMemo<Record<string, GlossaryTerm>>(() => {
    const map: Record<string, GlossaryTerm> = {};
    for (const term of glossaryState.data?.items ?? []) {
      map[term.slug] = term;
    }
    return map;
  }, [glossaryState.data]);

  const setTab = (next: string, scrollToBar = false) => {
    if (!VALID_TABS.has(next)) return;
    const params = new URLSearchParams(searchParams);
    if (next === 'overview') {
      params.delete('tab');
    } else {
      params.set('tab', next);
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

  // Honor legacy or insight URL hash anchors cleanly by syncing the owning tab.
  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const targetTab = HASH_TO_TAB[id];
    if (targetTab && targetTab !== activeTab) {
      const params = new URLSearchParams(searchParams);
      if (targetTab === 'overview') params.delete('tab');
      else params.set('tab', targetTab);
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
            { label: 'Explore Sectors', to: '/sectors' },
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
  const selectedSegment = segments.find((s) => s.id === selectedSegmentId) ?? null;
  const currentIdx = TABS.findIndex((t) => t.id === activeTab);
  const prevStep = currentIdx > 0 ? TABS[currentIdx - 1] : undefined;
  const nextStep = currentIdx < TABS.length - 1 ? TABS[currentIdx + 1] : undefined;

  return (
    <>
      <SectorHero sector={sector} audience={audience} onAudienceChange={setAudience} />

      <div id="explorer-tabs-anchor" className="explorer-tabs-bar">
        <div className="container">
          <div className="explorer-tabs" role="tablist" aria-label="Industry explorer stages">
            {TABS.map((tab, index) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`explorer-tab-btn ${isSelected ? 'active' : ''}`}
                  onClick={() => setTab(tab.id)}
                >
                  <span className="tab-step-num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <Icon size={14} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="container explorer-content-area">
        {activeTab === 'overview' && (
          <OverviewTab
            sector={sector}
            glossaryBySlug={glossaryBySlug}
            onSelectSegment={(id) => setSelectedSegmentId(id)}
            onSwitchTab={(tab) => setTab(tab, true)}
          />
        )}

        {activeTab === 'hierarchy' && (
          <div role="tabpanel" aria-label="Hierarchy" className="explorer-stack">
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

        {activeTab === 'barriers' && (
          <div role="tabpanel" aria-label="Entry Barriers" className="explorer-stack">
            <section id="entry-barriers">
              <div className="guide-section-head">
                <div>
                  <div className="eyebrow">Competitive Moats &amp; Entrant Openings</div>
                  <h2>Entry Barriers Across Ecosystem Segments</h2>
                </div>
                <ClaimBadge type="interpretation" />
              </div>

              <EntryBarriersHeatmap
                items={analysis.entry_barriers ?? []}
                note={analysis.entry_barriers_note ?? ''}
                onInspectSegment={(segId) => setSelectedSegmentId(segId)}
              />
            </section>
          </div>
        )}

        {activeTab === 'how-it-works' && (
          <HowItWorksTab sector={sector} audience={audience} glossaryBySlug={glossaryBySlug} />
        )}

        {activeTab === 'deep-dive' && (
          <DeepResearchTab sector={sector} audience={audience} glossaryBySlug={glossaryBySlug} />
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
        onJumpToBarriers={() => setTab('barriers', true)}
      />
    </>
  );
}
