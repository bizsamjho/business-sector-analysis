import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowDown, Car, CheckCircle2, ExternalLink, ShieldCheck } from 'lucide-react';
import {
  Bar,
  BarChart,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  CommodityImpactSection,
  CompanyExposureMatrix,
  GeopoliticalCauseEffectSection,
  GlobalTradeDependencySection,
} from '../components/intelligence/GlobalIntelligenceSections';
import {
  CompanyDependencyMap,
  CurrencyFinancingSection,
  IndustryTimelineSection,
  WhatIfScenarioSimulator,
} from '../components/intelligence/ScenarioAndTimelineSections';
import {
  AUTO_COMPANY_DEPENDENCIES,
  AUTO_CURRENCY_FINANCING,
  AUTO_SCENARIO_ARCHETYPES,
  AUTO_TIMELINE_EVENTS,
} from '../data/automotiveAdvancedIntel';
import { EvVsIceDiagram, VehicleAssemblyFlow } from '../components/sectors/AutomotiveVisuals';
import {
  AUTO_COMMODITIES,
  AUTO_COMPANY_EXPOSURES,
  AUTO_DEPENDENCY_BARS,
  AUTO_SHOCK_CHAINS,
  AUTO_TRADE_CORRIDORS,
  AUTO_TRADE_KPIS,
} from '../data/automotiveGlobalIntel';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import {
  AUTO_BUSINESS_MODELS,
  AUTO_COMPONENTS,
  AUTO_DATA_SOURCES,
  AUTO_FY26_HIGHLIGHTS,
  AUTO_ILLUSTRATIVE_ECONOMICS,
  AUTO_METRICS,
  AUTO_REGULATIONS,
  AUTO_RESEARCH_META,
  AUTO_SEGMENTS,
} from '../data/automotiveData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import '../styles/energyPower.css';

const COMP_SYSTEMS = ['All', 'ICE / Universal', 'EV-Specific', 'Electronics & Safety'] as const;

export function AutomotiveLandingPage() {
  useDocumentTitle('Automotive Industry — Interactive Visual Guide');
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
    return () => clearTimeout(timer);
  }, [hash]);

  const [compFilter, setCompFilter] = useState<(typeof COMP_SYSTEMS)[number]>('All');
  const [selectedCompId, setSelectedCompId] = useState(AUTO_COMPONENTS[0].id);
  const [activeEconId, setActiveEconId] = useState(AUTO_ILLUSTRATIVE_ECONOMICS[0].id);

  const visibleComponents =
    compFilter === 'All'
      ? AUTO_COMPONENTS
      : AUTO_COMPONENTS.filter((c) => c.system === compFilter);
  const selectedComp =
    AUTO_COMPONENTS.find((c) => c.id === selectedCompId) ?? AUTO_COMPONENTS[0];
  const activeEcon =
    AUTO_ILLUSTRATIVE_ECONOMICS.find((e) => e.id === activeEconId) ?? AUTO_ILLUSTRATIVE_ECONOMICS[0];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="ep-page">
      {/* 1. Editorial Hero */}
      <section id="auto-overview" className="ep-hero" aria-label="Automotive industry introduction">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Business Sectors', to: '/sectors' },
            { label: 'Automotive' },
          ]}
        />

        <div
          className="ep-cinematic-hero"
          style={{
            background:
              'radial-gradient(circle at 80% 30%, rgba(79, 209, 147, 0.22), transparent 46%), linear-gradient(125deg, #0b1613 0%, #101f19 52%, #19261f 100%)',
          }}
        >
          <div className="ep-cinematic-content">
            <span className="ep-hero-kicker">
              <Car size={13} aria-hidden="true" />
              Automotive · Visual Industry Guide
            </span>
            <h1>
              From Raw Steel to <em>Electric Wheels.</em>
            </h1>
            <p className="ep-cinematic-lead">
              How India builds, finances, sells, services, and electrifies cars, SUVs,
              motorcycles, trucks, and auto-rickshaws — and where OEMs and suppliers really earn
              their profits.
            </p>
            <div className="ep-hero-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => scrollTo('auto-value-chain')}
              >
                Explore the assembly line <ArrowDown size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="ep-hero-ghost-btn"
                onClick={() => scrollTo('auto-ev-ice')}
              >
                Compare EV vs. ICE
              </button>
            </div>
            <div className="ep-pulse-ribbon">
              {['Raw Materials', 'Tier 1/2/3 Parts', 'Assembly Plant', 'Dealerships', 'After-Sales'].map(
                (label, idx, arr) => (
                  <div key={label} className="ep-pulse-step">
                    <span className="ep-pulse-node" aria-hidden="true" />
                    <span>{label}</span>
                    {idx < arr.length - 1 && <span className="ep-pulse-line" aria-hidden="true" />}
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Verified FY26 SIAM Highlights */}
      <section className="ep-section" aria-labelledby="auto-fy26-heading">
        <div className="ep-section-head">
          <div>
            <span className="ep-eyebrow">Verified Snapshot · {AUTO_RESEARCH_META.periodLabel}</span>
            <h2 id="auto-fy26-heading">Record scale across India’s vehicle market</h2>
          </div>
          <span className="claim-badge claim-fact">
            <CheckCircle2 size={12} aria-hidden="true" /> Verified Fact ({AUTO_RESEARCH_META.primarySourceLabel})
          </span>
        </div>

        <div className="ep-snapshot-kpis" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
          {AUTO_FY26_HIGHLIGHTS.map((item) => (
            <div key={item.id} className="ep-kpi-card is-emerald">
              <span className="ep-mini-label">{item.label}</span>
              <strong>{item.value}</strong>
              <small>{item.note}</small>
            </div>
          ))}
        </div>
      </section>

      {/* 2b. Global Trade, ACMA FY26 Balance & China Dependency */}
      <GlobalTradeDependencySection
        id="auto-global-trade"
        eyebrow="Global Trade & Supply Dependency"
        title="India’s auto component trade & China dependency"
        subtitle="While India exports $24B of auto parts globally, imports grew faster ($25.4B in FY26) — led by China’s 36% share across EV cells, electronics, and sub-assemblies."
        sourceNote="Sources: ACMA Industry Performance Review FY26 (₹7.60L Cr turnover, $24B exports, $25.4B imports, $1.37B deficit, 36% China share up from 29% in FY25); SIAM FY26 (9.05L PV exports)."
        kpis={AUTO_TRADE_KPIS}
        dependencies={AUTO_DEPENDENCY_BARS}
        corridors={AUTO_TRADE_CORRIDORS}
      />

      {/* 2c. Commodity & Critical Mineral Impact */}
      <CommodityImpactSection
        id="auto-commodities"
        eyebrow="Commodity & Mineral Economics"
        title="Raw materials & critical minerals driving auto margins"
        subtitle="From steel and natural rubber to lithium, rare earth magnets, and semiconductors — see who absorbs price spikes and where supply concentrates."
        commodities={AUTO_COMMODITIES}
      />

      {/* 2d. Geopolitical & Trade Shock Cause-Effect Chains */}
      <GeopoliticalCauseEffectSection
        id="auto-geopolitics"
        eyebrow="Geopolitics & Trade Shocks"
        title="How global trade shifts hit Indian automakers & suppliers"
        subtitle="Trace real cause-and-effect chains from export curbs, chip bottlenecks, tariffs, and commodity spikes straight to vehicle margins and delivery wait times."
        shocks={AUTO_SHOCK_CHAINS}
      />

      {/* 3. Vehicle Segments (PV, 2W, CV, 3W) */}
      <section id="auto-segments" className="ep-section" aria-labelledby="auto-seg-heading">
        <div className="ep-section-head">
          <div>
            <span className="ep-eyebrow">01 · Industry Structure</span>
            <h2 id="auto-seg-heading">Four core vehicle segments</h2>
          </div>
        </div>

        <div className="ep-metrics-check-grid">
          {AUTO_SEGMENTS.map((seg) => (
            <article key={seg.id} className="ep-journey-card">
              <span className="ep-eyebrow">{seg.shortTag}</span>
              <h3>{seg.name}</h3>
              <p>{seg.plainSummary}</p>
              <p className="ep-small-line"><strong>Buyers:</strong> {seg.whoBuys}</p>
              <p className="ep-small-line"><strong>EV Shift:</strong> {seg.evTransition}</p>
              <p className="ep-source-line">Examples: {seg.examples}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 4. Interactive Vehicle Assembly & Value Chain */}
      <section id="auto-value-chain" className="ep-section" aria-labelledby="auto-vc-heading">
        <div className="ep-section-head">
          <div>
            <span className="ep-eyebrow">02 · Automotive Value Chain</span>
            <h2 id="auto-vc-heading">How raw metal becomes a road-ready vehicle</h2>
          </div>
        </div>
        <VehicleAssemblyFlow />
      </section>

      {/* 5. EV vs. ICE Interactive Architecture */}
      <section id="auto-ev-ice" className="ep-section" aria-labelledby="auto-ev-heading">
        <div className="ep-section-head">
          <div>
            <span className="ep-eyebrow">03 · Vehicle Technologies</span>
            <h2 id="auto-ev-heading">Electric (EV) vs. Combustion (ICE) architecture</h2>
          </div>
        </div>
        <EvVsIceDiagram />
      </section>

      {/* 6. Components & EV Disruption Explorer */}
      <section id="auto-components" className="ep-section" aria-labelledby="auto-comp-heading">
        <div className="ep-section-head">
          <div>
            <span className="ep-eyebrow">04 · Automotive Components</span>
            <h2 id="auto-comp-heading">What’s inside — and who wins or loses from EVs</h2>
          </div>
          <div className="ep-filter-pills" role="group" aria-label="Filter automotive components">
            {COMP_SYSTEMS.map((sys) => (
              <button
                key={sys}
                type="button"
                className={`ep-pill ${compFilter === sys ? 'is-active' : ''}`}
                onClick={() => setCompFilter(sys)}
              >
                {sys}
              </button>
            ))}
          </div>
        </div>

        <div className="ep-equipment-layout">
          <div className="ep-equipment-list" role="listbox" aria-label="Automotive component list">
            {visibleComponents.map((comp) => (
              <button
                key={comp.id}
                type="button"
                role="option"
                aria-selected={comp.id === selectedCompId}
                className={`ep-equip-row ${comp.id === selectedCompId ? 'is-active' : ''}`}
                onClick={() => setSelectedCompId(comp.id)}
              >
                <strong>{comp.name}</strong>
                <span>{comp.system}</span>
              </button>
            ))}
          </div>

          <div className="ep-story-v2" style={{ ['--stage-accent' as string]: '#4fd193' }}>
            <div className="ep-story-v2-intro">
              <span className="ep-eyebrow">{selectedComp.system}</span>
              <h3>{selectedComp.name}</h3>
              <p className="ep-story-v2-copy">{selectedComp.whatItDoes}</p>
            </div>
            <div className="ep-story-v2-flow">
              <div className="ep-flow-col">
                <span className="ep-mini-label">EV Transition Impact</span>
                <p className="ep-revenue-copy">{selectedComp.evImpact}</p>
              </div>
              <div className="ep-flow-col">
                <span className="ep-mini-label">Key Materials</span>
                <p className="ep-revenue-copy">{selectedComp.keyMaterials}</p>
              </div>
              <div className="ep-flow-col">
                <span className="ep-mini-label">Illustrative Players</span>
                <p className="ep-revenue-copy">{selectedComp.illustrativePlayers}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Business Models & Illustrative ₹100 Economics */}
      <section id="auto-economics" className="ep-section" aria-labelledby="auto-econ-heading">
        <div className="ep-section-head">
          <div>
            <span className="ep-eyebrow">05 · Business Models &amp; Economics</span>
            <h2 id="auto-econ-heading">Where the money flows across the auto ecosystem</h2>
          </div>
          <span className="claim-badge claim-assumption">Illustrative Examples</span>
        </div>

        <div className="ep-money-layout">
          <div className="ep-metrics-check-grid" style={{ gridTemplateColumns: '1fr' }}>
            {AUTO_BUSINESS_MODELS.map((bm) => (
              <div key={bm.name} className="ep-mini-box">
                <strong>{bm.name}</strong>
                <p>{bm.role}</p>
              </div>
            ))}
          </div>

          <div className="ep-chart-card">
            <div className="ep-chart-head">
              <div>
                <span className="ep-mini-label">Illustrative ₹100 Revenue Breakdown</span>
                <h3>{activeEcon.label}</h3>
              </div>
              <div className="ep-filter-pills" role="tablist" aria-label="Compare auto business models">
                {AUTO_ILLUSTRATIVE_ECONOMICS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={item.id === activeEconId}
                    className={`ep-pill ${item.id === activeEconId ? 'is-active' : ''}`}
                    onClick={() => setActiveEconId(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="ep-chart-wrap" role="img" aria-label={`Illustrative ₹100 revenue split for ${activeEcon.label}`}>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={activeEcon.bars} margin={{ top: 12, right: 12, left: -12, bottom: 4 }}>
                  <XAxis dataKey="name" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} axisLine={{ stroke: 'var(--border-subtle)' }} tickLine={false} />
                  <YAxis unit="₹" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <ReferenceLine y={0} stroke="var(--border-strong)" />
                  <Tooltip
                    formatter={(val) => [`₹${val} of ₹100`, 'Share']}
                    contentStyle={{
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-strong)',
                      borderRadius: 10,
                      color: 'var(--text-primary)',
                    }}
                  />
                  <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                    {activeEcon.bars.map((bar) => (
                      <Cell key={bar.name} fill={bar.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <p className="ep-chart-caption">{activeEcon.note}</p>
          </div>
        </div>
      </section>

      {/* 8. Key Analyst Metrics & Regulations */}
      <section id="auto-regulations" className="ep-section" aria-labelledby="auto-reg-heading">
        <div className="ep-section-head">
          <div>
            <span className="ep-eyebrow">06 · Metrics &amp; Regulation</span>
            <h2 id="auto-reg-heading">How analysts evaluate OEMs &amp; policy tailwinds</h2>
          </div>
        </div>

        <div className="ep-stakeholders-grid">
          {AUTO_METRICS.map((m) => (
            <div key={m.code} className="ep-stakeholder-card">
              <span className="ep-stage-step">{m.code}</span>
              <strong>{m.name}</strong>
              <p>{m.meaning}</p>
            </div>
          ))}
        </div>

        <div className="ep-stakeholders-grid" style={{ marginTop: 8 }}>
          {AUTO_REGULATIONS.map((r) => (
            <div key={r.code} className="ep-stakeholder-card">
              <span className="ep-stage-step" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <ShieldCheck size={13} aria-hidden="true" /> {r.code}
              </span>
              <strong>{r.title}</strong>
              <p>{r.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8b. Company-Level Commodity, Import & Export Exposure Matrix */}
      <CompanyExposureMatrix
        id="auto-company-exposure"
        eyebrow="Company-Level Lens"
        title="How global forces map to Indian automotive businesses"
        subtitle="Qualitative exposure across PV/2W/CV OEMs, global Tier 1 suppliers, and tyre manufacturers (not investment advice)."
        rows={AUTO_COMPANY_EXPOSURES}
        footerNote="Check individual company annual reports and NSE/BSE filings for exact raw-material %, export share, and standalone vs. consolidated margins."
      />

      {/* 8c. Currency & Vehicle Financing Exposure */}
      <CurrencyFinancingSection
        id="auto-fx-financing"
        eyebrow="Currency & Retail Financing"
        title="How EMIs, USD/INR & dealer credit move auto demand"
        subtitle="Interest rates shape buyer affordability while FX swings hit both imported components and global export realizations."
        items={AUTO_CURRENCY_FINANCING}
      />

      {/* 8d. Interactive Company Dependency Map */}
      <CompanyDependencyMap
        id="auto-dependency-map"
        eyebrow="Connected Dependency Network"
        title="Trace how countries, minerals & tariffs hit Indian automakers"
        subtitle="Click a company or group to map its key country ties, raw materials, and global risk triggers."
        companies={AUTO_COMPANY_DEPENDENCIES}
      />

      {/* 8e. Interactive Macro What-If Scenario Simulator */}
      <WhatIfScenarioSimulator
        id="auto-what-if"
        eyebrow="What-If Stress Lab"
        title="Test steel, FX, volume & interest-rate shocks interactively"
        subtitle="Illustrative margin sensitivity showing how operating leverage and FX exports offset or amplify commodity moves."
        archetypes={AUTO_SCENARIO_ARCHETYPES}
      />

      {/* 8f. Automotive Development Timeline */}
      <IndustryTimelineSection
        id="auto-timeline"
        eyebrow="Historical Context (2022–FY26)"
        title="Key auto shocks, policy shifts & FY26 milestones"
        subtitle="How chip shortages, safety rules, China dependencies, and record volumes shaped today’s industry."
        events={AUTO_TIMELINE_EVENTS}
      />

      {/* 9. Verified Sources & API Availability */}
      <section id="auto-sources" className="ep-section" aria-labelledby="auto-src-heading">
        <div className="ep-section-head">
          <div>
            <span className="ep-eyebrow">07 · Sources &amp; API Availability</span>
            <h2 id="auto-src-heading">Official Automotive data sources</h2>
          </div>
        </div>

        <div className="ep-table-scroll">
          <table className="ep-sources-table">
            <thead>
              <tr>
                <th>Source</th>
                <th>Coverage</th>
                <th>Access Type</th>
                <th>Cost / Licensing</th>
              </tr>
            </thead>
            <tbody>
              {AUTO_DATA_SOURCES.map((src) => (
                <tr key={src.name}>
                  <td>
                    <a href={src.url} target="_blank" rel="noreferrer" className="ep-source-link">
                      <strong>{src.name}</strong>
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                    <div className="ep-source-note">{src.note}</div>
                  </td>
                  <td>{src.scope}</td>
                  <td><span className="ep-access-badge">{src.access}</span></td>
                  <td>{src.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="ep-source-line">
          Need cross-sector context? Compare how EVs connect directly back to the grid in{' '}
          <Link to="/sectors/energy-power" className="ep-source-link">Energy &amp; Power</Link>.
        </p>
      </section>
    </div>
  );
}
