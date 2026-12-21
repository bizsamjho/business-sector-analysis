import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Clock,
  Compass,
  Factory,
  GitBranch,
  Globe2,
  Layers,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Video,
  Wrench,
} from 'lucide-react';
import { AudienceToggle } from '../components/ui/AudienceToggle';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ClaimBadge } from '../components/ui/ClaimBadge';
import { ExpandableCard } from '../components/ui/ExpandableCard';
import { ErrorState, LoadingCards } from '../components/ui/States';
import { TermTooltip } from '../components/ui/TermTooltip';
import { ClassificationHierarchyDiagram } from '../components/visuals/ClassificationHierarchyDiagram';
import { CostStructureVisual } from '../components/visuals/CostStructureVisual';
import { EcosystemMap } from '../components/visuals/EcosystemMap';
import { EntryBarriersHeatmap } from '../components/visuals/EntryBarriersHeatmap';
import { FinancialLensChart } from '../components/visuals/FinancialLensChart';
import { GridVoltageDiagram } from '../components/visuals/GridVoltageDiagram';
import { InteractiveHierarchyTree } from '../components/visuals/InteractiveHierarchyTree';
import { ManufacturingProcessFlow } from '../components/visuals/ManufacturingProcessFlow';
import { SegmentDetailDrawer } from '../components/visuals/SegmentDetailDrawer';
import { TransformerCutawayDiagram } from '../components/visuals/TransformerCutawayDiagram';
import { TransformerTypesTable } from '../components/visuals/TransformerTypesTable';
import { ValueChainFlow } from '../components/visuals/ValueChainFlow';
import { useAsyncData } from '../hooks/useAsyncData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { fetchGlossary } from '../services/glossaryApi';
import { fetchSectorDetail } from '../services/sectorsApi';
import type { AudienceMode, BarrierLevel, GlossaryTerm } from '../types/api';

type ExplorerTab = 'overview' | 'hierarchy' | 'barriers' | 'how-it-works' | 'deep-dive';

const TABS: { id: ExplorerTab; label: string; icon: typeof Compass }[] = [
  { id: 'overview', label: 'Overview', icon: Compass },
  { id: 'hierarchy', label: 'Hierarchy', icon: GitBranch },
  { id: 'barriers', label: 'Entry Barriers', icon: ShieldAlert },
  { id: 'how-it-works', label: 'How It Works', icon: Wrench },
  { id: 'deep-dive', label: 'Deep Dive', icon: Layers },
];

const BARRIER_LABEL: Record<BarrierLevel, string> = {
  low: 'Low Barrier',
  medium: 'Medium Barrier',
  high: 'High Barrier',
  very_high: 'Very High Barrier',
};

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
  const [audience, setAudience] = useState<AudienceMode>('beginner');
  const [activeTab, setActiveTab] = useState<ExplorerTab>('overview');
  const [selectedSegmentId, setSelectedSegmentId] = useState<string | null>(null);

  const sectorState = useAsyncData((signal) => fetchSectorDetail(slug, signal), [slug]);
  const glossaryState = useAsyncData((signal) => fetchGlossary({ sector: slug }, signal), [slug]);

  useDocumentTitle(sectorState.data?.name ?? 'Sector Analysis');

  const glossaryBySlug = useMemo<Record<string, GlossaryTerm>>(() => {
    const map: Record<string, GlossaryTerm> = {};
    for (const term of glossaryState.data?.items ?? []) {
      map[term.slug] = term;
    }
    return map;
  }, [glossaryState.data]);

  // Honor URL hash anchors cleanly by activating the owning tab first.
  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const targetTab = HASH_TO_TAB[id];
    if (targetTab) {
      setActiveTab(targetTab);
    }
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
    return () => clearTimeout(timer);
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
            { label: 'Sector Unavailable' },
          ]}
        />
        <ErrorState
          title="Could not load this sector guide"
          message={sectorState.error?.message ?? 'This sector analysis is currently unavailable.'}
          onRetry={sectorState.reload}
        />
        <div style={{ marginTop: 'var(--space-5)' }}>
          <Link to="/sectors" className="btn btn-secondary">
            <ArrowLeft size={15} aria-hidden="true" /> Back to all sectors
          </Link>
        </div>
      </div>
    );
  }

  const sector = sectorState.data;
  const analysis = sector.analysis;
  const segments = analysis.segment_profiles ?? [];
  const selectedSegment = segments.find((s) => s.id === selectedSegmentId) ?? null;
  const barriers = analysis.entry_barriers ?? [];
  const classification = analysis.industry_classification;

  const switchTab = (tab: ExplorerTab) => {
    setActiveTab(tab);
    document.getElementById('explorer-tabs-anchor')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  return (
    <>
      {/* 1. Compact Header + 60-Second Big Picture Strip */}
      <section className="detail-hero explorer-hero">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Explore Sectors', to: '/sectors' },
              ...(sector.macro_sector ? [{ label: sector.macro_sector, to: '/sectors' }] : []),
              { label: sector.name },
            ]}
          />

          <div className="explorer-hero-top">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                {sector.macro_sector
                  ? `${sector.macro_sector} · ${sector.parent_sector} · ${sector.industry_group}`
                  : `Interactive Industry Explorer · ${sector.category}`}
              </div>
              <h1>{sector.name}</h1>
              <p className="detail-hero-summary" style={{ marginBottom: 0 }}>
                {sector.tagline || sector.summary}
              </p>
            </div>

            <div className="explorer-hero-controls">
              <AudienceToggle mode={audience} onChange={setAudience} />
              <div className="detail-meta-items">
                <span className="detail-meta-item">
                  <Globe2 size={13} aria-hidden="true" /> {sector.region}
                </span>
                <span className="detail-meta-item">
                  <Clock size={13} aria-hidden="true" /> {sector.reading_time_minutes} min
                </span>
                {sector.last_reviewed_date && (
                  <span className="detail-meta-item">
                    <Calendar size={13} aria-hidden="true" /> {sector.last_reviewed_date}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* 6 At-a-Glance Answer Cards */}
          <div className="glance-grid" aria-label="Industry at a glance">
            <div className="glance-card">
              <span className="glance-label">
                <Factory size={13} aria-hidden="true" /> What is it?
              </span>
              <strong>Voltage-control hardware</strong>
              <span>Steps AC voltage up or down so power travels safely from plants to users.</span>
            </div>
            <div className="glance-card">
              <span className="glance-label">
                <ShieldCheck size={13} aria-hidden="true" /> Importance &amp; Size
              </span>
              <strong>Grid-critical backbone</strong>
              <span>Numeric INR/MVA market size marked pending verified primary filings.</span>
            </div>
            <div className="glance-card">
              <span className="glance-label">
                <Layers size={13} aria-hidden="true" /> Major Segments
              </span>
              <strong>{segments.length || 4} product categories</strong>
              <span>Power, Distribution, Instrument &amp; Special-Purpose transformers.</span>
            </div>
            <div className="glance-card">
              <span className="glance-label">
                <TrendingUp size={13} aria-hidden="true" /> Key Demand Drivers
              </span>
              <strong>T&amp;D, Solar &amp; Data Centres</strong>
              <span>Grid upgrades, renewable parks, HVDC corridors &amp; rail electrification.</span>
            </div>
            <div className="glance-card">
              <span className="glance-label">
                <ShieldAlert size={13} aria-hidden="true" /> Entry Barriers
              </span>
              <strong>Low → Very High</strong>
              <span>Low in servicing; High in OLTC/IDT; Very High in 400 kV+ &amp; HVDC.</span>
            </div>
            <div className="glance-card">
              <span className="glance-label">
                <Sparkles size={13} aria-hidden="true" /> Where Openings Exist
              </span>
              <strong>Niches &amp; Localization</strong>
              <span>Dry-type, ester-oil, solar IDTs, component localization &amp; DGA services.</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Sticky Progressive-Disclosure Workspace Tab Bar */}
      <div id="explorer-tabs-anchor" className="explorer-tabs-bar">
        <div className="container">
          <div className="explorer-tabs" role="tablist" aria-label="Transformer industry explorer sections">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`explorer-tab-btn ${isSelected ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <Icon size={15} aria-hidden="true" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Active Progressive-Disclosure Workspace */}
      <div className="container explorer-content-area">
        {/* === TAB 1: OVERVIEW (Big Picture -> Segments -> Quick Jumps) === */}
        {activeTab === 'overview' && (
          <div role="tabpanel" aria-label="Overview" className="explorer-stack">
            <section id="understand-industry">
              <div className="section-header" style={{ marginBottom: 'var(--space-5)' }}>
                <div>
                  <div className="eyebrow">Step 1 · Explore the 4 Core Segments</div>
                  <h2>Click any segment to drill down without leaving context</h2>
                  <p className="section-subtitle">
                    Each card opens an in-context guide covering subcategories, applications,
                    manufacturing requirements, players, competitive dynamics, and entry barriers.
                  </p>
                </div>
                <ClaimBadge type="fact" />
              </div>

              <div className="segment-cards-grid">
                {segments.map((seg) => (
                  <button
                    key={seg.id}
                    type="button"
                    className="segment-explorer-card"
                    onClick={() => setSelectedSegmentId(seg.id)}
                  >
                    <div className="card-top-row">
                      <span className="card-meta-tag">{seg.short_label}</span>
                      <span className={`barrier-pill barrier-${seg.entry_barrier}`}>
                        {BARRIER_LABEL[seg.entry_barrier]}
                      </span>
                    </div>
                    <h3>{seg.name}</h3>
                    <div className="segment-voltage-chip">{seg.voltage_band}</div>
                    <p>{seg.plain_summary}</p>
                    <div className="tag-row" style={{ marginTop: '0.25rem' }}>
                      {seg.subcategories.slice(0, 3).map((sub) => (
                        <span className="tag-chip" key={sub}>
                          {sub}
                        </span>
                      ))}
                    </div>
                    <span className="sector-card-cta">
                      Inspect segment <ArrowRight size={15} aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* Quick Big-Picture Ecosystem Strip */}
            <section className="visual-frame" style={{ margin: 0 }}>
              <div className="eyebrow" style={{ marginBottom: '0.8rem' }}>
                <span className="eyebrow-dot" aria-hidden="true" />
                How the Ecosystem Connects (Distinct Roles)
              </div>
              <div className="eco-strip">
                {[
                  {
                    role: 'Upstream Inputs',
                    title: 'Raw Materials & Parts',
                    desc: 'CRGO steel, copper, aluminium, oil, bushings & OLTCs.',
                  },
                  {
                    role: 'Manufacturers',
                    title: 'Transformer OEMs',
                    desc: 'Global grid leaders, PSU (BHEL), Indian OEMs, specialists & MSMEs.',
                  },
                  {
                    role: 'Channel',
                    title: 'EPC & Heavy Logistics',
                    desc: 'Substation contractors, tender boards & multi-axle transport.',
                  },
                  {
                    role: 'Customers',
                    title: 'End-User Industries',
                    desc: 'Utilities, solar/wind parks, data centres, railways & factories.',
                  },
                ].map((step, i, arr) => (
                  <div key={step.role} className="eco-strip-wrap">
                    <div className="eco-strip-node">
                      <span className="hierarchy-tier">{step.role}</span>
                      <strong>{step.title}</strong>
                      <p>{step.desc}</p>
                    </div>
                    {i < arr.length - 1 && (
                      <ArrowRight size={16} className="hierarchy-arrow" aria-hidden="true" />
                    )}
                  </div>
                ))}
              </div>
            </section>

            {/* Smart Next-Step Exploration Cards */}
            <section className="insights-grid">
              <button
                type="button"
                className="insight-card jump-card"
                onClick={() => switchTab('hierarchy')}
              >
                <span className="card-meta-tag">Taxonomy &amp; Structure</span>
                <h3>Why Transformers aren&rsquo;t a standalone sector</h3>
                <p>
                  Explore the 6-level expandable tree separating Macro-Sector, Capital Goods,
                  Electrical Equipment, T&amp;D, and the 4 product categories.
                </p>
                <span className="sector-card-cta">
                  Open Industry Hierarchy <ArrowRight size={15} aria-hidden="true" />
                </span>
              </button>

              <button
                type="button"
                className="insight-card jump-card"
                onClick={() => switchTab('barriers')}
              >
                <span className="card-meta-tag">Moat Analysis</span>
                <h3>Compare Entry Barriers across 9 segments</h3>
                <p>
                  See our interactive heatmap rating capital, engineering, testing, approvals,
                  working capital, and CRGO access — from Low to Very High.
                </p>
                <span className="sector-card-cta">
                  Open Barrier Heatmap <ArrowRight size={15} aria-hidden="true" />
                </span>
              </button>

              <button
                type="button"
                className="insight-card jump-card"
                onClick={() => switchTab('how-it-works')}
              >
                <span className="card-meta-tag">Visual Mechanics</span>
                <h3>Look inside a Transformer cutaway</h3>
                <p>
                  Tap core, windings, OLTC, bushings, and oil inside the interactive diagram, plus
                  explore the 7-step factory build &amp; testing process.
                </p>
                <span className="sector-card-cta">
                  Explore How It Works <ArrowRight size={15} aria-hidden="true" />
                </span>
              </button>
            </section>

            {/* Concise Plain-English Overview Callout */}
            <section className="info-panel">
              <div className="card-top-row" style={{ flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                <h3 style={{ margin: 0 }}>The 1-minute plain-English takeaway</h3>
                {glossaryBySlug['kva-mva-rating'] && (
                  <TermTooltip label="What is kVA / MVA?" term={glossaryBySlug['kva-mva-rating']} />
                )}
              </div>
              <p className="guide-lead" style={{ fontSize: '0.96rem' }}>
                {analysis.understand_industry?.summary ?? sector.summary}
              </p>
              <ExpandableCard
                title="Read deeper industry context"
                subtitle="Key players, why it matters, and overview summary"
              >
                <p className="guide-detail-text">{analysis.understand_industry?.details}</p>
                <ul className="clean-list">
                  {(analysis.understand_industry?.bullets ?? []).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </ExpandableCard>
            </section>
          </div>
        )}

        {/* === TAB 2: HIERARCHY & TAXONOMY === */}
        {activeTab === 'hierarchy' && (
          <div role="tabpanel" aria-label="Hierarchy" className="explorer-stack">
            <section id="industry-classification">
              <div className="guide-section-head">
                <div>
                  <div className="eyebrow">Validated Industry Classification</div>
                  <h2>Where Transformers sit in the industrial ecosystem</h2>
                </div>
                <ClaimBadge type="fact" />
              </div>

              {classification && (
                <div className="guide-callout">
                  <strong>{classification.verdict}</strong>
                  <p style={{ margin: '0.35rem 0 0', fontSize: '0.9rem' }}>
                    {classification.why_classified_here}
                  </p>
                </div>
              )}

              {analysis.hierarchy_tree && (
                <InteractiveHierarchyTree
                  root={analysis.hierarchy_tree}
                  onInspectSegment={(segId) => setSelectedSegmentId(segId)}
                />
              )}

              {classification && (
                <ClassificationHierarchyDiagram classification={classification} />
              )}
            </section>
          </div>
        )}

        {/* === TAB 3: ENTRY BARRIERS HEATMAP === */}
        {activeTab === 'barriers' && (
          <div role="tabpanel" aria-label="Entry Barriers" className="explorer-stack">
            <section id="entry-barriers">
              <div className="guide-section-head">
                <div>
                  <div className="eyebrow">Competitive Moats &amp; Entrant Openings</div>
                  <h2>Entry Barriers Across the Transformer Ecosystem</h2>
                </div>
                <ClaimBadge type="interpretation" />
              </div>

              <EntryBarriersHeatmap
                items={barriers}
                note={analysis.entry_barriers_note ?? ''}
                onInspectSegment={(segId) => setSelectedSegmentId(segId)}
              />
            </section>
          </div>
        )}

        {/* === TAB 4: HOW IT WORKS (Diagrams, Types, Cutaway, Manufacturing) === */}
        {activeTab === 'how-it-works' && (
          <div role="tabpanel" aria-label="How It Works" className="explorer-stack">
            <section id="how-it-works">
              <div className="guide-section-head">
                <div>
                  <div className="eyebrow">01 / Grid Role</div>
                  <h2>How Transformers Work</h2>
                </div>
                <ClaimBadge type="fact" />
              </div>
              <p className="guide-lead">
                {analysis.how_it_works}{' '}
                {glossaryBySlug['step-up-step-down'] && (
                  <TermTooltip
                    label="Step-Up vs. Step-Down"
                    term={glossaryBySlug['step-up-step-down']}
                  />
                )}
              </p>
              {sector.slug === 'indian-transformer' && <GridVoltageDiagram />}
              {(analysis.how_it_works_steps?.length ?? 0) > 0 && (
                <ExpandableCard
                  title="Step-by-step electrical principle"
                  subtitle="How AC current induces voltage across coils"
                  defaultOpen={audience === 'analyst'}
                >
                  <ol className="step-list" style={{ marginTop: 0 }}>
                    {analysis.how_it_works_steps?.map((step, i) => (
                      <li className="step-item" key={step}>
                        <span className="step-badge" aria-hidden="true">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </ExpandableCard>
              )}
            </section>

            <section id="components" className="guide-section">
              <div className="guide-section-head">
                <div>
                  <div className="eyebrow">02 / Architecture Cutaway</div>
                  <h2>Transformer Components &amp; Architecture</h2>
                </div>
                <ClaimBadge type="fact" />
              </div>
              {(analysis.components?.length ?? 0) > 0 && (
                <TransformerCutawayDiagram components={analysis.components ?? []} audience={audience} />
              )}
            </section>

            <section id="transformer-types" className="guide-section">
              <div className="guide-section-head">
                <div>
                  <div className="eyebrow">03 / Side-by-Side Comparison</div>
                  <h2>Types of Transformers</h2>
                </div>
                <ClaimBadge type="fact" />
              </div>
              {(analysis.transformer_types?.length ?? 0) > 0 && (
                <TransformerTypesTable items={analysis.transformer_types ?? []} audience={audience} />
              )}
            </section>

            <section id="manufacturing-process" className="guide-section">
              <div className="guide-section-head">
                <div>
                  <div className="eyebrow">04 / Factory Process &amp; Testing</div>
                  <h2>Manufacturing Process (IS 1180 / IS 2026)</h2>
                </div>
                <ClaimBadge type="fact" />
              </div>
              {(analysis.manufacturing_process?.length ?? 0) > 0 && (
                <ManufacturingProcessFlow
                  stages={analysis.manufacturing_process ?? []}
                  tests={analysis.testing_standards ?? []}
                  audience={audience}
                />
              )}
            </section>
          </div>
        )}

        {/* === TAB 5: DEEP DIVE (Economics, Value Chain, Players, Ratios, Trends, Sources) === */}
        {activeTab === 'deep-dive' && (
          <div role="tabpanel" aria-label="Deep Dive" className="explorer-stack">
            <section id="raw-materials-costs">
              <div className="guide-section-head">
                <div>
                  <div className="eyebrow">01 / Business Economics</div>
                  <h2>Raw Materials &amp; Cost Structure</h2>
                </div>
                <ClaimBadge type="fact" />
              </div>
              <p className="guide-lead">
                {analysis.revenue_model}{' '}
                {glossaryBySlug['price-variation-clause'] && (
                  <TermTooltip
                    label="Price Variation Clause (PVC)"
                    term={glossaryBySlug['price-variation-clause']}
                  />
                )}
              </p>
              {(analysis.revenue_streams?.length ?? 0) > 0 && (
                <div className="insights-grid" style={{ marginBottom: 'var(--space-5)' }}>
                  {analysis.revenue_streams?.map((stream) => (
                    <div className="info-panel" key={stream.title}>
                      <div style={{ marginBottom: '0.45rem' }}>
                        <ClaimBadge type={stream.claim_type} />
                      </div>
                      <h3>{stream.title}</h3>
                      <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: 0 }}>
                        {stream.summary}
                      </p>
                      {audience === 'analyst' && stream.details && (
                        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.5rem', marginBottom: 0 }}>
                          {stream.details}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}
              {(analysis.cost_structure?.length ?? 0) > 0 && (
                <CostStructureVisual items={analysis.cost_structure ?? []} audience={audience} />
              )}
            </section>

            <section id="value-chain" className="guide-section">
              <div className="guide-section-head">
                <div>
                  <div className="eyebrow">02 / End-to-End Flow</div>
                  <h2>Industry Value Chain</h2>
                </div>
                <ClaimBadge type="fact" />
              </div>
              {(analysis.value_chain?.length ?? 0) > 0 && (
                <ValueChainFlow stages={analysis.value_chain ?? []} audience={audience} />
              )}
            </section>

            <section id="major-players" className="guide-section">
              <div className="guide-section-head">
                <div>
                  <div className="eyebrow">03 / Ecosystem Archetypes</div>
                  <h2>Key Players &amp; Ecosystem</h2>
                </div>
                <ClaimBadge type="interpretation" />
              </div>
              <div className="guide-callout amber">{analysis.players_note}</div>
              {(analysis.ecosystem_player_groups?.length ?? 0) > 0 && (
                <EcosystemMap groups={analysis.ecosystem_player_groups ?? []} />
              )}
            </section>

            <section id="applications" className="guide-section">
              <div className="guide-section-head">
                <div>
                  <div className="eyebrow">04 / Demand Sources</div>
                  <h2>Applications &amp; End-User Industries</h2>
                </div>
                <ClaimBadge type="fact" />
              </div>
              <div className="applications-grid">
                {(analysis.applications ?? []).map((app) => (
                  <article key={app.id} className="info-panel">
                    <h3 style={{ marginBottom: '0.35rem' }}>{app.name}</h3>
                    <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                      {app.summary}
                    </p>
                    <p style={{ fontSize: '0.78rem', color: 'var(--brand-primary)', margin: '0 0 0.2rem' }}>
                      <strong>Units:</strong> {app.transformer_types_used}
                    </p>
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>
                      <strong>Catalyst:</strong> {app.growth_catalyst}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <section id="financial-performance" className="guide-section">
              <div className="guide-section-head">
                <div>
                  <div className="eyebrow">05 / Financial Lens</div>
                  <h2>Financial Performance Metrics</h2>
                </div>
                <ClaimBadge type="unavailable" />
              </div>
              {(analysis.financial_metrics_guide?.length ?? 0) > 0 && (
                <FinancialLensChart
                  metrics={analysis.financial_metrics_guide ?? []}
                  audience={audience}
                  glossaryBySlug={glossaryBySlug}
                />
              )}
            </section>

            <section id="demand-opportunities" className="guide-section">
              <div className="guide-section-head">
                <div>
                  <div className="eyebrow">06 / Balance &amp; Trends</div>
                  <h2>Demand, Supply &amp; Emerging Tech</h2>
                </div>
                <ClaimBadge type="interpretation" />
              </div>
              {analysis.demand_and_supply && (
                <div className="two-col-grid" style={{ marginBottom: 'var(--space-5)' }}>
                  <div className="info-panel">
                    <h3>Demand forces</h3>
                    <ul className="clean-list">
                      {analysis.demand_and_supply.demand_factors.map((f) => (
                        <li key={f.title}>
                          <strong>{f.title}:</strong> {f.description}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="info-panel">
                    <h3>Supply constraints</h3>
                    <ul className="clean-list">
                      {analysis.demand_and_supply.supply_factors.map((f) => (
                        <li key={f.title}>
                          <strong>{f.title}:</strong> {f.description}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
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
            </section>

            <section id="risks-outlook" className="guide-section">
              <div className="guide-section-head">
                <div>
                  <div className="eyebrow">07 / Risks &amp; Outlook</div>
                  <h2>Risks, Bottlenecks &amp; Future Outlook</h2>
                </div>
                <ClaimBadge type="assumption" />
              </div>
              <div className="two-col-grid" style={{ marginBottom: 'var(--space-4)' }}>
                <div className="info-panel">
                  <h3>Key risks</h3>
                  <ul className="clean-list">
                    {analysis.risks.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="info-panel">
                  <h3>Growth opportunities</h3>
                  <ul className="clean-list">
                    {analysis.opportunities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="insights-grid">
                {(analysis.future_outlook ?? []).map((item) => (
                  <div className="info-panel" key={item.title}>
                    <div style={{ marginBottom: '0.45rem' }}>
                      <ClaimBadge type={item.claim_type} />
                    </div>
                    <h3>{item.title}</h3>
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: 0 }}>
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section id="sources" className="guide-section">
              <div className="guide-section-head">
                <div>
                  <div className="eyebrow">08 / Sources &amp; Disclosures</div>
                  <h2>Sources and References</h2>
                </div>
                <ClaimBadge type="fact" />
              </div>

              <div className="guide-callout" style={{ display: 'flex', gap: '0.75rem' }}>
                <BookOpen size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                <div>
                  <strong>Research integrity note</strong>
                  <p style={{ margin: '0.25rem 0 0', fontSize: '0.86rem' }}>{analysis.data_note}</p>
                </div>
              </div>

              <h3 style={{ fontSize: '1.05rem', marginBottom: 'var(--space-3)' }}>
                Primary Institutions &amp; Standards
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: 'var(--space-5)' }}>
                {analysis.sources.map((src) => (
                  <a key={src.url} href={src.url} target="_blank" rel="noreferrer" className="source-card">
                    <div>
                      <h3>{src.title}</h3>
                      {src.note && <p>{src.note}</p>}
                    </div>
                    <ArrowUpRight size={17} color="var(--brand-primary)" style={{ flexShrink: 0 }} aria-hidden="true" />
                  </a>
                ))}
              </div>

              {(analysis.video_references?.length ?? 0) > 0 && (
                <>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: 'var(--space-3)', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <Video size={17} color="var(--brand-accent)" aria-hidden="true" />
                    Supplementary Video References
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: 'var(--space-5)' }}>
                    {analysis.video_references?.map((vid) => (
                      <a key={vid.url} href={vid.url} target="_blank" rel="noreferrer" className="source-card">
                        <div>
                          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                            <h3 style={{ margin: 0 }}>{vid.title}</h3>
                            {vid.availability === 'unavailable' && (
                              <span className="claim-badge claim-unavailable">Unavailable on YouTube</span>
                            )}
                          </div>
                          {vid.note && <p>{vid.note}</p>}
                        </div>
                        <ArrowUpRight size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </>
              )}

              {(analysis.data_availability?.length ?? 0) > 0 && (
                <div className="table-scroll">
                  <table className="data-table">
                    <thead>
                      <tr>
                        <th>Topic / Metric</th>
                        <th>Status</th>
                        <th>Details</th>
                        <th>Recommended Source</th>
                      </tr>
                    </thead>
                    <tbody>
                      {analysis.data_availability?.map((row) => (
                        <tr key={row.metric_or_topic}>
                          <td>
                            <strong>{row.metric_or_topic}</strong>
                          </td>
                          <td>
                            <span
                              className={`claim-badge ${
                                row.status === 'included'
                                  ? 'claim-fact'
                                  : row.status === 'qualitative_only'
                                    ? 'claim-interpretation'
                                    : 'claim-unavailable'
                              }`}
                            >
                              {row.status.replace('_', ' ')}
                            </span>
                          </td>
                          <td>{row.explanation}</td>
                          <td>{row.recommended_source}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </div>
        )}
      </div>

      <SegmentDetailDrawer
        segment={selectedSegment}
        onClose={() => setSelectedSegmentId(null)}
        onJumpToBarriers={() => switchTab('barriers')}
      />
    </>
  );
}
