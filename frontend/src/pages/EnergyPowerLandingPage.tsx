import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ChevronRight,
  Factory,
  Home,
  Layers,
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
import { EnergySegmentArt } from '../components/sectors/EnergySegmentArt';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import {
  ENERGY_SEGMENTS,
  ENERGY_STAGES,
  ILLUSTRATIVE_ECONOMICS,
  INDUSTRY_DRIVERS,
  LEARNING_JOURNEY_TOPICS,
  MONEY_PILLARS,
  type EnergySegmentCategory,
  type EnergySegmentId,
  type EnergyStageId,
} from '../data/energyPowerData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import '../styles/energyPower.css';

const STAGE_ICONS: Record<EnergyStageId, typeof Zap> = {
  generation: Zap,
  transmission: Layers,
  distribution: Factory,
  consumers: Home,
};

type SegmentFilter = 'all' | EnergySegmentCategory;
type LearningMode = 'beginner' | 'analyst';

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

  const [activeStageId, setActiveStageId] = useState<EnergyStageId>('generation');
  const [segmentFilter, setSegmentFilter] = useState<SegmentFilter>('all');
  const [selectedSegmentId, setSelectedSegmentId] = useState<EnergySegmentId>('thermal');
  const [activeEconId, setActiveEconId] = useState<string>(ILLUSTRATIVE_ECONOMICS[0].id);
  const [activePillarId, setActivePillarId] = useState<string>(MONEY_PILLARS[0].id);
  const [activeDriverId, setActiveDriverId] = useState<string>(INDUSTRY_DRIVERS[0].id);
  const [learningMode, setLearningMode] = useState<LearningMode>('beginner');

  const activeStage = ENERGY_STAGES.find((s) => s.id === activeStageId) ?? ENERGY_STAGES[0];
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
      {/* 1. Industry Introduction (Hero) */}
      <section id="ep-overview" className="ep-hero" aria-label="Energy and Power sector introduction">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Explore Industries', to: '/sectors' },
            { label: 'Energy & Power' },
          ]}
        />

        <div className="ep-hero-grid">
          <div className="ep-hero-copy">
            <span className="ep-eyebrow">
              <span className="ep-dot" aria-hidden="true" />
              Macro Sector · Interactive Visual Guide
            </span>
            <h1>How Electricity Powers Every Business &amp; Home</h1>
            <p className="ep-hero-lead">
              From a coal boiler or solar panel to your phone charger and city metro — explore how
              power is made, moved, priced, and turned into real businesses. No engineering or
              finance background needed.
            </p>

            <div className="ep-hero-stats" aria-label="Quick overview">
              <div>
                <strong>4</strong>
                <span>Value-chain stages</span>
              </div>
              <div>
                <strong>8</strong>
                <span>Core segments</span>
              </div>
              <div>
                <strong>Beginner → Analyst</strong>
                <span>Interactive depth</span>
              </div>
            </div>

            <div className="ep-hero-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => scrollTo('ep-how-it-works')}
              >
                Explore the power flow <ArrowDown size={15} aria-hidden="true" />
              </button>
              <Link to="/sectors/indian-transformer" className="btn btn-secondary">
                Transformer Deep Dive <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="ep-hero-media">
            <img
              src="/images/transformer-substation-editorial.jpg"
              alt="High-voltage electricity substation and power transformer infrastructure"
            />
            <div className="ep-hero-media-caption">
              <Zap size={14} aria-hidden="true" />
              <span>Every watt passes through substations before reaching your home</span>
            </div>
          </div>
        </div>
      </section>

      {/* Compact section jump bar */}
      <nav className="ep-jump-nav" aria-label="Energy and Power page sections">
        {[
          { id: 'ep-how-it-works', label: 'How It Works' },
          { id: 'ep-segments', label: '8 Segments' },
          { id: 'ep-money', label: 'Follow the Money' },
          { id: 'ep-drivers', label: 'Industry Drivers' },
          { id: 'ep-journey', label: 'Learning Journey' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            className="ep-jump-btn"
            onClick={() => scrollTo(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* 2. How the Industry Works (Interactive 4-Stage Flow) */}
      <section id="ep-how-it-works" className="ep-section" aria-labelledby="ep-flow-heading">
        <div className="ep-section-head">
          <div>
            <span className="ep-eyebrow">01 · How the Industry Works</span>
            <h2 id="ep-flow-heading">Generation → Transmission → Distribution → End Consumers</h2>
            <p className="ep-section-sub">
              Click any stage below to see what happens, which businesses run it, and how they get
              paid.
            </p>
          </div>
        </div>

        <div className="ep-stage-rail" role="tablist" aria-label="Electricity value-chain stages">
          {ENERGY_STAGES.map((stage, idx) => {
            const Icon = STAGE_ICONS[stage.id];
            const isActive = stage.id === activeStageId;
            return (
              <div key={stage.id} className="ep-stage-wrap">
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`ep-stage-node ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveStageId(stage.id)}
                >
                  <div className="ep-stage-top">
                    <span className="ep-stage-step">{stage.step}</span>
                    <Icon size={18} style={{ color: stage.accent }} aria-hidden="true" />
                  </div>
                  <strong>{stage.title}</strong>
                  <span className="ep-stage-role">{stage.shortRole}</span>
                  <span className="ep-voltage-pill">{stage.voltageRange}</span>
                </button>
                {idx < ENERGY_STAGES.length - 1 && (
                  <ChevronRight className="ep-stage-arrow" size={18} aria-hidden="true" />
                )}
              </div>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeStage.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="ep-stage-detail"
            role="tabpanel"
            aria-label={`${activeStage.title} stage details`}
          >
            <div className="ep-stage-detail-main">
              <span className="ep-eyebrow" style={{ color: activeStage.accent }}>
                Stage {activeStage.step} · {activeStage.voltageRange}
              </span>
              <h3>{activeStage.title}: {activeStage.shortRole}</h3>
              <p className="ep-analogy-line">
                <strong>Everyday analogy:</strong> {activeStage.analogy}
              </p>
              <p>{activeStage.whatHappens}</p>
            </div>

            <div className="ep-stage-detail-grid">
              <div className="ep-mini-box">
                <span className="ep-mini-label">Businesses Involved</span>
                <div className="ep-chip-row">
                  {activeStage.businesses.map((biz) => (
                    <span key={biz} className="ep-chip">
                      {biz}
                    </span>
                  ))}
                </div>
              </div>
              <div className="ep-mini-box">
                <span className="ep-mini-label">How They Earn</span>
                <p>{activeStage.howTheyEarn}</p>
              </div>
              <div className="ep-mini-box">
                <span className="ep-mini-label">Key Challenge</span>
                <p>{activeStage.keyChallenge}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 3. Industry Segments (8 Visual Cards + Focused Inspector) */}
      <section id="ep-segments" className="ep-section" aria-labelledby="ep-segments-heading">
        <div className="ep-section-head">
          <div>
            <span className="ep-eyebrow">02 · Industry Segments</span>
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

      {/* 4. Follow the Money */}
      <section id="ep-money" className="ep-section" aria-labelledby="ep-money-heading">
        <div className="ep-section-head">
          <div>
            <span className="ep-eyebrow">03 · Follow the Money</span>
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

      {/* 5. Industry Drivers */}
      <section id="ep-drivers" className="ep-section" aria-labelledby="ep-drivers-heading">
        <div className="ep-section-head">
          <div>
            <span className="ep-eyebrow">04 · Industry Drivers</span>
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

      {/* 6. Learning Journey (Beginner ↔ Analyst Toggle) */}
      <section id="ep-journey" className="ep-section" aria-labelledby="ep-journey-heading">
        <div className="ep-section-head">
          <div>
            <span className="ep-eyebrow">05 · Guided Learning Journey</span>
            <h2 id="ep-journey-heading">6 big ideas to master the sector</h2>
            <p className="ep-section-sub">
              Switch between plain-language Beginner takeaways and deeper Analyst insights anytime.
            </p>
          </div>

          <div className="audience-toggle" role="group" aria-label="Choose reading depth">
            <button
              type="button"
              className={`audience-btn ${learningMode === 'beginner' ? 'active' : ''}`}
              aria-pressed={learningMode === 'beginner'}
              onClick={() => setLearningMode('beginner')}
            >
              Beginner View
            </button>
            <button
              type="button"
              className={`audience-btn ${learningMode === 'analyst' ? 'active' : ''}`}
              aria-pressed={learningMode === 'analyst'}
              onClick={() => setLearningMode('analyst')}
            >
              Analyst View
            </button>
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
              <p>
                {learningMode === 'beginner' ? topic.beginnerSummary : topic.analystInsight}
              </p>
              {topic.link && (
                <Link to={topic.link.to} className="ep-journey-link">
                  {topic.link.label} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* 7. Sub-industries & Deep-Dive Tools */}
      <section id="ep-sub-industries" className="ep-section" aria-labelledby="ep-sub-heading">
        <div className="ep-section-head">
          <div>
            <span className="ep-eyebrow">06 · Sub-industries &amp; Deep Dives</span>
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

      {/* Next-Step Exploration Footer Strip */}
      <section className="ep-next-strip" aria-label="Continue exploring">
        <div>
          <span className="ep-eyebrow">Ready to go deeper?</span>
          <h3>Explore the real equipment &amp; companies behind India’s grid</h3>
        </div>
        <div className="ep-hero-actions">
          <Link to="/sectors/indian-transformer" className="btn btn-primary">
            Indian Transformer Industry <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link to="/companies/techno-electric" className="btn btn-secondary">
            Techno Electric Case Study
          </Link>
        </div>
      </section>
    </div>
  );
}
