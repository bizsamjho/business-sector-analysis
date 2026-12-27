import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Factory,
  TrendingUp,
  Zap,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  Cell,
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
  ENERGY_COMPANY_DEPENDENCIES,
  ENERGY_CURRENCY_FINANCING,
  ENERGY_SCENARIO_ARCHETYPES,
  ENERGY_TIMELINE_EVENTS,
} from '../data/energyAdvancedIntel';
import { ElectricityJourneyMap } from '../components/sectors/ElectricityJourneyMap';
import {
  ENERGY_COMMODITIES,
  ENERGY_COMPANY_EXPOSURES,
  ENERGY_DEPENDENCY_BARS,
  ENERGY_SHOCK_CHAINS,
  ENERGY_TRADE_CORRIDORS,
  ENERGY_TRADE_KPIS,
} from '../data/energyGlobalIntel';
import { EquipmentAndTransitionSection } from '../components/sectors/EquipmentAndTransitionSection';
import {
  AnalystPlaybookSection,
  IndiaCapacitySnapshotSection,
  PricingAndRegulationSection,
  SourcesAndApisSection,
} from '../components/sectors/EnergyResearchSections';
import { EnergySegmentArt } from '../components/sectors/EnergySegmentArt';
import { GenerationTechShowcase } from '../components/sectors/GenerationTechShowcase';
import { NuclearEnergySection } from '../components/sectors/NuclearEnergySection';
import { DataCentrePowerSection } from '../components/sectors/DataCentrePowerSection';
import { MetricsDecoderSection } from '../components/sectors/MetricsDecoderSection';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import {
  ENERGY_SEGMENTS,
  ILLUSTRATIVE_ECONOMICS,
  INDUSTRY_DRIVERS,
  LEARNING_JOURNEY_TOPICS,
  MONEY_PILLARS,
  type EnergySegmentCategory,
  type EnergySegmentId,
} from '../data/energyPowerData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import '../styles/energyPower.css';

type SegmentFilter = 'all' | EnergySegmentCategory;

export function EnergyPowerLandingPage() {
  useDocumentTitle('Energy & Power Sector — Interactive Visual Guide');
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const targetId = hash.replace('#', '');
    const timer = setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
    return () => clearTimeout(timer);
  }, [hash]);

  const [segmentFilter, setSegmentFilter] = useState<SegmentFilter>('all');
  const [selectedSegmentId, setSelectedSegmentId] = useState<EnergySegmentId>('thermal');
  const [activeEconId, setActiveEconId] = useState<string>(ILLUSTRATIVE_ECONOMICS[0].id);
  const [activePillarId, setActivePillarId] = useState<string>(MONEY_PILLARS[0].id);
  const [activeDriverId, setActiveDriverId] = useState<string>(INDUSTRY_DRIVERS[0].id);

  const filteredSegments =
    segmentFilter === 'all'
      ? ENERGY_SEGMENTS
      : ENERGY_SEGMENTS.filter((seg) => seg.category === segmentFilter);
  const selectedSegment =
    ENERGY_SEGMENTS.find((s) => s.id === selectedSegmentId) ?? ENERGY_SEGMENTS[0];
  const activeEcon =
    ILLUSTRATIVE_ECONOMICS.find((e) => e.id === activeEconId) ?? ILLUSTRATIVE_ECONOMICS[0];
  const activePillar = MONEY_PILLARS.find((p) => p.id === activePillarId) ?? MONEY_PILLARS[0];
  const activeDriver = INDUSTRY_DRIVERS.find((d) => d.id === activeDriverId) ?? INDUSTRY_DRIVERS[0];

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="ep-page">
      {/* 1. Immersive Editorial Hero */}
      <section id="ep-overview" className="ep-hero" aria-label="Energy and Power sector introduction">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Business Sectors', to: '/sectors' },
            { label: 'Energy & Power' },
          ]}
        />

        <div className="ep-cinematic-hero">
          <img
            src="/images/transformer-substation-editorial.jpg"
            alt="High-voltage power substation connecting electricity generation to cities"
            className="ep-cinematic-bg"
          />
          <div className="ep-cinematic-scrim" aria-hidden="true" />

          <div className="ep-cinematic-content">
            <motion.span
              className="ep-hero-kicker"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <span className="ep-live-dot" aria-hidden="true" />
              Energy &amp; Power · Visual Industry Guide
            </motion.span>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
            >
              Behind Every Switch Is an <em>Entire Industry.</em>
            </motion.h1>

            <motion.p
              className="ep-cinematic-lead"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
            >
              Every time you flip on a light, ride a metro, or charge your phone, a vast invisible
              chain of power plants, high-voltage towers, transformers, and local utilities leaps
              into motion. Explore how electricity becomes a business — visually.
            </motion.p>

            <motion.div
              className="ep-hero-actions"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.18 }}
            >
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => scrollTo('ep-how-it-works')}
              >
                Trace the electricity journey <ArrowDown size={15} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="ep-hero-ghost-btn"
                onClick={() => scrollTo('ep-segments')}
              >
                Explore 8 segments <ArrowRight size={15} aria-hidden="true" />
              </button>
            </motion.div>

            {/* Subtle connected ecosystem pulse ribbon */}
            <div className="ep-pulse-ribbon" aria-label="Power flow overview">
              {['Power Plants', 'Transmission Lines', 'Substations', 'Factories & Cities', 'Homes'].map(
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

      {/* 2. Rethought Interactive Electricity Journey */}
      <section id="ep-how-it-works" className="ep-section" aria-labelledby="ep-flow-heading">
        <div className="ep-section-head">
          <div>
            <span className="ep-eyebrow">01 · How the Industry Works</span>
            <h2 id="ep-flow-heading">Follow electricity from nature to your socket</h2>
            <p className="ep-section-sub">
              Six connected stages turn raw fuel or sunlight into power on demand. Click any node
              on the live map to see its infrastructure, companies, and revenue model.
            </p>
          </div>
        </div>

        <ElectricityJourneyMap />
      </section>

      {/* 3. Visual Generation Technologies Showcase */}
      <section id="ep-gen-tech" className="ep-section" aria-labelledby="ep-gen-tech-heading">
        <div className="ep-section-head">
          <div>
            <span className="ep-eyebrow">02 · How Power Is Generated</span>
            <h2 id="ep-gen-tech-heading">Four ways to turn nature into electricity</h2>
            <p className="ep-section-sub">
              No single source does everything well. Compare reliability, fuel cost, and build
              speed at a glance across Thermal, Hydro, Solar, and Wind.
            </p>
          </div>
          <span className="claim-badge claim-assumption">Qualitative Comparison</span>
        </div>

        <GenerationTechShowcase />
      </section>

      {/* 3b. Verified India Installed Capacity Snapshot (CEA / MNRE / PIB) */}
      <IndiaCapacitySnapshotSection />

      {/* 3b-ii. Animated Nuclear Energy Deep Dive (ref: Markets by Zerodha Hindi) */}
      <NuclearEnergySection />

      {/* 3b-iii. Animated Data Centre & AI Power Demand Deep Dive */}
      <DataCentrePowerSection />

      {/* 3c. Global Dependencies, Trade & Energy Security */}
      <GlobalTradeDependencySection
        id="ep-global-trade"
        eyebrow="Global Trade & Energy Security"
        title="Where India imports its fuel & critical grid materials"
        subtitle="Energy security depends on more than local power plants — crude oil, LNG, solar cells, and CRGO steel tie Indian electricity directly to global supply chains."
        sourceNote="Sources: PPAC (FY26 provisional 88.7% crude import dependency), Ministry of Coal, PIB (230+ GW solar module vs ~49 GW cell capacity), DGTR CRGO anti-dumping investigation."
        kpis={ENERGY_TRADE_KPIS}
        dependencies={ENERGY_DEPENDENCY_BARS}
        corridors={ENERGY_TRADE_CORRIDORS}
      />

      {/* 3d. Commodity & Raw-Material Profitability Impact */}
      <CommodityImpactSection
        id="ep-commodities"
        eyebrow="Commodity Economics"
        title="How raw materials & fuel prices move industry profits"
        subtitle="Explore where key energy commodities come from, how dependent India is, and whether companies can pass price spikes through to customers."
        commodities={ENERGY_COMMODITIES}
      />

      {/* 3e. Geopolitical & Trade Shock Cause-Effect Chains */}
      <GeopoliticalCauseEffectSection
        id="ep-geopolitics"
        eyebrow="Geopolitics & Trade Risk"
        title="How global events ripple into Indian power companies"
        subtitle="Trace real cause-and-effect chains from international shocks and tariffs straight down to company margins, lead times, and cash flows."
        shocks={ENERGY_SHOCK_CHAINS}
      />

      {/* 4. Preserved 8 Core Segments Section */}
      <section id="ep-segments" className="ep-section" aria-labelledby="ep-segments-heading">
        <div className="ep-section-head">
          <div>
            <span className="ep-eyebrow">03 · Industry Segments</span>
            <h2 id="ep-segments-heading">Explore the 8 core segments</h2>
            <p className="ep-section-sub">
              Filter by role in the power system, then click any segment card to inspect how it
              works and where its risks sit.
            </p>
          </div>

          <div className="ep-filter-pills" role="group" aria-label="Filter energy segments">
            {[
              { id: 'all', label: 'All (8)' },
              { id: 'generation', label: 'Generation (5)' },
              { id: 'grid', label: 'Grid & Delivery (2)' },
              { id: 'equipment', label: 'Equipment (1)' },
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                className={`ep-pill ${segmentFilter === pill.id ? 'is-active' : ''}`}
                onClick={() => setSegmentFilter(pill.id as SegmentFilter)}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </div>

        <div className="ep-segments-grid">
          {filteredSegments.map((seg) => {
            const isSelected = seg.id === selectedSegmentId;
            return (
              <button
                key={seg.id}
                type="button"
                className={`ep-segment-card ${isSelected ? 'is-selected' : ''}`}
                onClick={() => setSelectedSegmentId(seg.id)}
                aria-pressed={isSelected}
              >
                <EnergySegmentArt segmentId={seg.id} />
                <div className="ep-seg-card-head">
                  <strong>{seg.name}</strong>
                  <span className="ep-seg-cat">{seg.categoryLabel}</span>
                </div>
                <p>{seg.tagline}</p>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedSegment.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="ep-segment-inspector"
          >
            <div className="ep-inspector-head">
              <div>
                <span className="ep-eyebrow" style={{ color: selectedSegment.accent }}>
                  Selected Segment · {selectedSegment.categoryLabel}
                </span>
                <h3>{selectedSegment.name}</h3>
                <p>{selectedSegment.plainSummary}</p>
              </div>
              {selectedSegment.deepLink && (
                <Link to={selectedSegment.deepLink.to} className="btn btn-primary">
                  {selectedSegment.deepLink.label} <ArrowRight size={15} aria-hidden="true" />
                </Link>
              )}
            </div>

            <div className="ep-inspector-metrics">
              <div>
                <span className="ep-mini-label">Revenue Type</span>
                <strong>{selectedSegment.revenueType}</strong>
              </div>
              <div>
                <span className="ep-mini-label">CAPEX Intensity</span>
                <strong>{selectedSegment.capexLevel}</strong>
              </div>
              <div>
                <span className="ep-mini-label">Fuel / Input Risk</span>
                <strong>{selectedSegment.fuelRisk}</strong>
              </div>
            </div>

            <div className="ep-inspector-split">
              <div className="ep-pros-box">
                <span className="ep-mini-label">Key Strengths</span>
                <ul>
                  {selectedSegment.strengths.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
              <div className="ep-cons-box">
                <span className="ep-mini-label">Watch-outs &amp; Trade-offs</span>
                <ul>
                  {selectedSegment.watchOuts.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 4b. Products, Equipment & Emerging Tech (BESS, Green H2, Smart Grids) */}
      <EquipmentAndTransitionSection />

      {/* 5. Follow the Money */}
      <section id="ep-money" className="ep-section" aria-labelledby="ep-money-heading">
        <div className="ep-section-head">
          <div>
            <span className="ep-eyebrow">04 · Follow the Money</span>
            <h2 id="ep-money-heading">How energy companies earn, spend &amp; manage cash</h2>
            <p className="ep-section-sub">
              Click any financial building block on the left, or compare how ₹100 of revenue gets
              split across different business models.
            </p>
          </div>
          <span className="claim-badge claim-assumption">Illustrative Examples</span>
        </div>

        <div className="ep-money-layout">
          <div className="ep-pillar-grid">
            {MONEY_PILLARS.map((pillar) => {
              const isAct = pillar.id === activePillarId;
              return (
                <button
                  key={pillar.id}
                  type="button"
                  className={`ep-pillar-btn ${isAct ? 'is-active' : ''}`}
                  onClick={() => setActivePillarId(pillar.id)}
                  aria-pressed={isAct}
                >
                  <span className="ep-pillar-tag">{pillar.shortTag}</span>
                  <strong>{pillar.title}</strong>
                </button>
              );
            })}

            <div className="ep-pillar-detail">
              <h3>{activePillar.title}</h3>
              <p>{activePillar.plainMeaning}</p>
              <p className="ep-analogy-line">
                <strong>Think of it like:</strong> {activePillar.analogy}
              </p>
              <p className="ep-small-line">
                <strong>Example:</strong> {activePillar.example}
              </p>
              <p className="ep-small-line">
                <strong>What to watch:</strong> {activePillar.watchFor}
              </p>
            </div>
          </div>

          <div className="ep-chart-card">
            <div className="ep-chart-head">
              <div>
                <span className="ep-mini-label">Illustrative ₹100 Revenue Breakdown</span>
                <h3>{activeEcon.label}</h3>
              </div>
              <div className="ep-filter-pills" role="tablist" aria-label="Compare business models">
                {ILLUSTRATIVE_ECONOMICS.map((item) => (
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
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={activeEcon.bars} margin={{ top: 12, right: 12, left: -12, bottom: 4 }}>
                  <XAxis
                    dataKey="name"
                    tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                    axisLine={{ stroke: 'var(--border-subtle)' }}
                    tickLine={false}
                  />
                  <YAxis
                    unit="₹"
                    tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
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

      {/* 5b. Pricing, Contracts (PPAs/Exchanges) & Who Regulates Power */}
      <PricingAndRegulationSection />

      {/* 5c. Interactive Power Metrics Decoder & Plant Economics Simulator */}
      <MetricsDecoderSection />

      {/* 6. Industry Drivers */}
      <section id="ep-drivers" className="ep-section" aria-labelledby="ep-drivers-heading">
        <div className="ep-section-head">
          <div>
            <span className="ep-eyebrow">05 · Industry Drivers</span>
            <h2 id="ep-drivers-heading">What moves demand, costs &amp; investment</h2>
            <p className="ep-section-sub">
              Click a driver to see who benefits most and who feels the squeeze across the power
              value chain.
            </p>
          </div>
        </div>

        <div className="ep-drivers-grid">
          {INDUSTRY_DRIVERS.map((driver) => {
            const isAct = driver.id === activeDriverId;
            return (
              <button
                key={driver.id}
                type="button"
                className={`ep-driver-card ${isAct ? 'is-active' : ''}`}
                onClick={() => setActiveDriverId(driver.id)}
                aria-pressed={isAct}
              >
                <div className="ep-driver-top">
                  <TrendingUp size={16} aria-hidden="true" />
                  <span className="ep-driver-badge">{driver.direction}</span>
                </div>
                <strong>{driver.title}</strong>
                <p>{driver.plainTakeaway}</p>
              </button>
            );
          })}
        </div>

        <div className="ep-driver-detail">
          <div>
            <span className="ep-eyebrow">{activeDriver.direction} Driver</span>
            <h3>{activeDriver.title}</h3>
            <p>{activeDriver.summary}</p>
          </div>
          <div className="ep-inspector-split">
            <div className="ep-pros-box">
              <span className="ep-mini-label">Who Benefits</span>
              <p>{activeDriver.whoBenefits}</p>
            </div>
            <div className="ep-cons-box">
              <span className="ep-mini-label">Who Faces Pressure</span>
              <p>{activeDriver.whoFacesPressure}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Learning Journey (Unified plain-language + expandable deeper insight) */}
      <section id="ep-journey" className="ep-section" aria-labelledby="ep-journey-heading">
        <div className="ep-section-head">
          <div>
            <span className="ep-eyebrow">06 · Guided Learning Journey</span>
            <h2 id="ep-journey-heading">6 big ideas to master the sector</h2>
            <p className="ep-section-sub">
              Start with the simple explanation, then expand any card for deeper technical and
              financial context.
            </p>
          </div>
        </div>

        <div className="ep-journey-grid">
          {LEARNING_JOURNEY_TOPICS.map((topic) => (
            <article key={topic.id} className="ep-journey-card">
              <div className="ep-journey-top">
                <span className="ep-stage-step">{topic.step}</span>
                <div className="ep-chip-row">
                  {topic.keyTerms.map((term) => (
                    <span key={term} className="ep-chip">
                      {term}
                    </span>
                  ))}
                </div>
              </div>
              <h3>{topic.title}</h3>
              <p>{topic.beginnerSummary}</p>
              <details className="ep-deep-note">
                <summary>Deeper technical &amp; analyst insight</summary>
                <p>{topic.analystInsight}</p>
              </details>
              {topic.link && (
                <Link to={topic.link.to} className="ep-journey-link">
                  {topic.link.label} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* 7b. How to Analyze an Energy & Power Company */}
      <AnalystPlaybookSection />

      {/* 7c. Company-Level Exposure & Pricing Power Matrix */}
      <CompanyExposureMatrix
        id="ep-company-exposure"
        eyebrow="Company-Level Lens"
        title="How global commodities & trade hit Indian power businesses"
        subtitle="Qualitative positioning across utilities, grid OEMs, EPC contractors, and cable makers (not investment advice)."
        rows={ENERGY_COMPANY_EXPOSURES}
        footerNote="Read verified company financials and cash conversion in the Techno Electric case study under Companies."
      />

      {/* 7d. Currency & Financing Exposure */}
      <CurrencyFinancingSection
        id="ep-fx-financing"
        eyebrow="Currency & Financing"
        title="How USD/INR, project debt & interest rates shape returns"
        subtitle="Beyond electricity volume, exchange rates and borrowing costs drive profitability across India’s power value chain."
        items={ENERGY_CURRENCY_FINANCING}
      />

      {/* 7e. Interactive Company Dependency Map */}
      <CompanyDependencyMap
        id="ep-dependency-map"
        eyebrow="Connected Dependency Network"
        title="Trace how countries, commodities & events hit real companies"
        subtitle="Select a company or group to see its exact upstream inputs, trade links, and macro triggers."
        companies={ENERGY_COMPANY_DEPENDENCIES}
      />

      {/* 7f. Interactive Macro What-If Scenario Simulator */}
      <WhatIfScenarioSimulator
        id="ep-what-if"
        eyebrow="What-If Stress Lab"
        title="Test commodity, FX, demand & rate shocks interactively"
        subtitle="Adjust assumptions below to see illustrative margin sensitivity (basis points) across three power archetypes."
        archetypes={ENERGY_SCENARIO_ARCHETYPES}
      />

      {/* 7g. Industry Development Timeline */}
      <IndustryTimelineSection
        id="ep-timeline"
        eyebrow="Historical Context (2022–2026)"
        title="Key policy, trade & commodity milestones"
        subtitle="Dated events that reshaped India’s energy security, solar localization, and grid supply chains."
        events={ENERGY_TIMELINE_EVENTS}
      />

      {/* 8. Sub-industries & Deep-Dive Tools */}
      <section id="ep-sub-industries" className="ep-section" aria-labelledby="ep-sub-heading">
        <div className="ep-section-head">
          <div>
            <span className="ep-eyebrow">07 · Sub-industries &amp; Deep Dives</span>
            <h2 id="ep-sub-heading">Go deeper into real sub-sectors &amp; businesses</h2>
            <p className="ep-section-sub">
              Explore published sub-industry guides, company case studies, and interactive tools
              connected to the Energy &amp; Power ecosystem.
            </p>
          </div>
        </div>

        <div className="ep-drivers-grid">
          <Link to="/sectors/indian-transformer" className="ep-driver-card is-active" style={{ textDecoration: 'none' }}>
            <div className="ep-driver-top">
              <Zap size={16} aria-hidden="true" />
              <span className="ep-driver-badge">Published Guide</span>
            </div>
            <strong>Indian Transformer Industry</strong>
            <p>Cutaway diagrams, 9-step manufacturing process, raw materials, and entry barriers.</p>
          </Link>

          <Link to="/companies/techno-electric" className="ep-driver-card" style={{ textDecoration: 'none' }}>
            <div className="ep-driver-top">
              <Factory size={16} aria-hidden="true" />
              <span className="ep-driver-badge">Company Case Study</span>
            </div>
            <strong>Techno Electric (NSE: TECHNOE)</strong>
            <p>How a power EPC, smart-metering, and data-centre builder turns orders into cash.</p>
          </Link>

          <Link to="/visuals/govt-capex" className="ep-driver-card" style={{ textDecoration: 'none' }}>
            <div className="ep-driver-top">
              <TrendingUp size={16} aria-hidden="true" />
              <span className="ep-driver-badge">Interactive Tool</span>
            </div>
            <strong>Govt. Capex &amp; Money Flows</strong>
            <p>Trace how national power &amp; infrastructure budgets flow into real sectors.</p>
          </Link>
        </div>
      </section>

      {/* 9. Verified Sources & Live Data Architecture */}
      <SourcesAndApisSection />
    </div>
  );
}
