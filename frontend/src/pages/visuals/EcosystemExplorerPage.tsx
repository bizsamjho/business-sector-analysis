import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Network } from 'lucide-react';
import { ECOSYSTEM_STAGES, TARIFF_SPLIT } from '../../data/visualStudioData';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

type FilterGroup = 'all' | 'upstream' | 'grid' | 'downstream';

export function EcosystemExplorerPage() {
  useDocumentTitle('Energy & Power Ecosystem');
  const [filter, setFilter] = useState<FilterGroup>('all');
  const [selectedId, setSelectedId] = useState('transformers');

  const visibleStages =
    filter === 'all' ? ECOSYSTEM_STAGES : ECOSYSTEM_STAGES.filter((s) => s.group === filter);
  const selected =
    ECOSYSTEM_STAGES.find((s) => s.id === selectedId) ?? visibleStages[0] ?? ECOSYSTEM_STAGES[0];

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
        <span className="vs-badge is-emerald">INDUSTRY ECOSYSTEM · ENERGY &amp; POWER</span>
      </div>

      <div className="vs-hero-row">
        <div>
          <h1 className="vs-hero-title">Energy &amp; Power Ecosystem</h1>
          <p className="vs-hero-subtitle">
            Explore how an industry works as a connected system—from fuel and generation to
            high-voltage grids, transformers, and end consumers. Click any stage to inspect
            suppliers, manufacturers, companies, and margins.
          </p>
        </div>

        <div className="vs-pills" role="tablist" aria-label="Filter value chain stage group">
          {[
            { id: 'all', label: 'All 6 Stages' },
            { id: 'upstream', label: 'Upstream' },
            { id: 'grid', label: 'Grid & Equipment' },
            { id: 'downstream', label: 'Downstream' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              className={`vs-pill-btn ${filter === tab.id ? 'is-active' : ''}`}
              onClick={() => setFilter(tab.id as FilterGroup)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="vs-card">
        <div className="vs-section-head">
          <span className="vs-section-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Network size={14} aria-hidden="true" /> CONNECTED VALUE CHAIN MAP
          </span>
          <span className="vs-section-label">Select a node to inspect ecosystem roles</span>
        </div>

        <div className="vs-pipeline-wrap">
          <div className="vs-pipeline" role="tablist" aria-label="Energy and power value chain">
            {visibleStages.map((stage) => {
              const isActive = stage.id === selected.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`vs-node-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => setSelectedId(stage.id)}
                >
                  <span className="vs-node-num">{stage.num}</span>
                  <span className="vs-node-title">{stage.title}</span>
                  <span className="vs-node-sub">{stage.shortDesc}</span>
                  <span className="vs-node-metric">{stage.tag}</span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            style={{ marginTop: 18 }}
          >
            <div className="vs-section-head" style={{ alignItems: 'flex-start' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <span className="vs-section-label">STAGE {selected.num} · {selected.tag}</span>
                  <span className="vs-badge is-slate">{selected.badge}</span>
                </div>
                <h2 className="vs-card-title" style={{ fontSize: '1.45rem' }}>{selected.fullTitle}</h2>
                <p className="vs-card-sub" style={{ maxWidth: '66ch' }}>{selected.summary}</p>
              </div>
              {selected.cutawayLink && (
                <Link to={selected.cutawayLink} className="vs-btn-primary">
                  <span>Inspect Transformer Cutaway</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              )}
            </div>

            <div className="vs-four-col" style={{ marginTop: 16 }}>
              <div className="vs-kpi-card">
                <span className="vs-kpi-label">1. SUPPLIERS</span>
                <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: '0.84rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                  {selected.suppliers.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="vs-kpi-card">
                <span className="vs-kpi-label">2. MANUFACTURERS &amp; PARTS</span>
                <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: '0.84rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                  {selected.manufacturers.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="vs-kpi-card">
                <span className="vs-kpi-label">3. KEY COMPANIES</span>
                <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: '0.84rem', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                  {selected.keyCompanies.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="vs-kpi-card is-highlight">
                <span className="vs-kpi-label">4. ECONOMICS &amp; MARGIN</span>
                <span className="vs-kpi-val" style={{ fontSize: '1.3rem' }}>{selected.marginRange}</span>
                <p className="vs-kpi-meta" style={{ margin: 0 }}>{selected.businessModel}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Ecosystem Value Pool */}
      <div className="vs-card" style={{ marginTop: 18 }}>
        <div className="vs-section-head">
          <div>
            <span className="vs-section-label">ECOSYSTEM VALUE POOL</span>
            <h2 className="vs-card-title" style={{ marginTop: 4 }}>Where ₹100 of Consumer Electricity Tariff Goes</h2>
          </div>
          <span className="vs-badge">ILLUSTRATIVE SPLIT</span>
        </div>

        <div style={{ display: 'flex', width: '100%', height: 18, borderRadius: 999, overflow: 'hidden', gap: 2, margin: '12px 0' }}>
          {TARIFF_SPLIT.map((seg) => (
            <div
              key={seg.label}
              title={`${seg.label}: ₹${seg.amount}`}
              style={{ width: `${seg.amount}%`, background: seg.color }}
            />
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
          {TARIFF_SPLIT.map((seg) => (
            <span key={seg.label} style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
              <span style={{ width: 9, height: 9, borderRadius: '50%', background: seg.color }} />
              <strong>{seg.label}:</strong> ₹{seg.amount}
            </span>
          ))}
        </div>
      </div>

      <div className="vs-section-head" style={{ marginTop: 18 }}>
        <Link to="/visuals/govt-capex" className="vs-link-cta">
          See Govt. Capex Flowing Into Power &amp; Grid <ArrowRight size={14} aria-hidden="true" />
        </Link>
        <Link to="/sectors/atlas" className="vs-link-cta">
          Zoom Out to Sector Segregation Atlas <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </motion.div>
  );
}
