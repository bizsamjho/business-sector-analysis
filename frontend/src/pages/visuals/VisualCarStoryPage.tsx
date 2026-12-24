import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronRight, Lightbulb } from 'lucide-react';
import { CAR_PRICE_BREAKDOWN, CAR_STORY_STAGES } from '../../data/visualStudioData';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function VisualCarStoryPage() {
  useDocumentTitle('How a Car Manufacturer Makes Money');
  const [activeIndex, setActiveIndex] = useState(2); // Default to Manufacturing & Assembly (as in Stitch)
  const stage = CAR_STORY_STAGES[activeIndex];

  const handlePrev = () => setActiveIndex((i) => Math.max(0, i - 1));
  const handleNext = () => setActiveIndex((i) => Math.min(CAR_STORY_STAGES.length - 1, i + 1));

  return (
    <motion.div
      className="vs-page"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="vs-topbar-meta">
        <Link to="/visuals" className="vs-breadcrumb">
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Visual Learning Hub</span>
        </Link>
        <span className="vs-badge is-slate">ILLUSTRATIVE CASE · AUTOMOBILES</span>
      </div>

      <div className="vs-hero-row">
        <div>
          <h1 className="vs-hero-title">How a Car Manufacturer Makes Money</h1>
          <p className="vs-hero-subtitle">
            Follow one ₹10,00,000 passenger car across 8 visual stages—from raw steel and stamping
            to showroom sale and leftover net profit.
          </p>
        </div>
      </div>

      <div className="vs-card">
        <div className="vs-section-head">
          <div>
            <span className="vs-section-label">8-STAGE VISUAL BUSINESS STORY</span>
            <h2 className="vs-card-title" style={{ marginTop: 4 }}>From Raw Ore to Net Profit</h2>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="vs-btn-secondary"
              onClick={handlePrev}
              disabled={activeIndex === 0}
              style={{ opacity: activeIndex === 0 ? 0.45 : 1 }}
            >
              <ArrowLeft size={14} aria-hidden="true" /> Prev Stage
            </button>
            <button
              type="button"
              className="vs-btn-primary"
              onClick={handleNext}
              disabled={activeIndex === CAR_STORY_STAGES.length - 1}
              style={{ opacity: activeIndex === CAR_STORY_STAGES.length - 1 ? 0.45 : 1 }}
            >
              Next Stage <ArrowRight size={14} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="vs-pipeline-wrap">
          <div className="vs-pipeline" role="tablist" aria-label="Car manufacturing value chain stages">
            {CAR_STORY_STAGES.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div key={item.id} style={{ display: 'flex', alignItems: 'stretch', flex: 1 }}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`vs-node-btn ${isActive ? 'is-active' : ''} ${
                      item.highlightColor === 'amber' ? 'is-amber' : ''
                    }`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <span className="vs-node-num">STAGE {item.num}</span>
                    <span className="vs-node-title">{item.shortTitle}</span>
                    <span className="vs-node-sub">{item.subLabel}</span>
                    <span className="vs-node-metric">{item.metric}</span>
                  </button>
                  {idx < CAR_STORY_STAGES.length - 1 && (
                    <div className="vs-node-connector" aria-hidden="true">
                      <ChevronRight size={16} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={stage.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="vs-detail-grid"
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <span className="vs-badge is-emerald" style={{ alignSelf: 'flex-start' }}>
                {stage.category}
              </span>
              <h3 className="vs-card-title" style={{ fontSize: '1.4rem' }}>
                {stage.fullTitle}
              </h3>
              <p className="vs-card-sub" style={{ fontSize: '0.96rem', lineHeight: 1.65 }}>
                {stage.summary}
              </p>
              <div className="vs-investor-strip">
                <Lightbulb size={18} style={{ flexShrink: 0, marginTop: 2, color: 'var(--brand-accent)' }} aria-hidden="true" />
                <div>
                  <strong>Investor Lens:</strong> {stage.investorLens}
                </div>
              </div>
            </div>

            <div className="vs-impact-box">
              <span className="vs-kpi-label">STAGE ECONOMIC IMPACT</span>
              <span className="vs-impact-value">{stage.economicImpact}</span>
              <p className="vs-card-sub" style={{ fontSize: '0.84rem' }}>
                {stage.impactDetail}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="vs-two-col">
        <div className="vs-card">
          <div className="vs-section-head">
            <h2 className="vs-card-title">Where One Car’s ₹10.0L Price Goes</h2>
            <span className="vs-badge">ILLUSTRATIVE BREAKDOWN</span>
          </div>

          <div style={{ marginTop: 14 }}>
            {CAR_PRICE_BREAKDOWN.map((row) => (
              <div key={row.label} className="vs-share-row">
                <div className="vs-share-head">
                  <span>
                    {row.label} <strong>({row.share}%)</strong>
                  </span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                    {row.amount}
                  </span>
                </div>
                <div className="vs-share-track">
                  <div
                    className="vs-share-fill"
                    style={{ width: `${row.share}%`, background: row.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="vs-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <span className="vs-section-label">CONTINUE EXPLORING</span>
            <h2 className="vs-card-title" style={{ marginTop: 6 }}>
              Experiment With These Numbers
            </h2>
            <p className="vs-card-sub">
              What happens if steel prices jump 10% or factory utilization drops below break-even?
              Test it live with interactive sliders in the Business Simulation Lab.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <Link to="/visuals/simulator" className="vs-btn-primary">
              <span>Open Business Simulation Lab</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/visuals/processes" className="vs-btn-secondary">
              <span>See Animated Process Explorer</span>
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
