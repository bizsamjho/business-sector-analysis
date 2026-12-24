import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { TRANSFORMER_PARTS } from '../../data/visualStudioData';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function TechnicalCutawayPage() {
  useDocumentTitle('Inside a Power Transformer — Cutaway');
  const [activeId, setActiveId] = useState(TRANSFORMER_PARTS[0].id);
  const part = TRANSFORMER_PARTS.find((p) => p.id === activeId) ?? TRANSFORMER_PARTS[0];

  const isSelected = (id: string) => id === activeId;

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
        <span className="vs-badge is-emerald">TECHNICAL CUTAWAY · POWER TRANSFORMER</span>
      </div>

      <div className="vs-hero-row">
        <div>
          <h1 className="vs-hero-title">Inside a Power Transformer</h1>
          <p className="vs-hero-subtitle">
            Click any labelled component on the cutaway blueprint to see what it does, why it is
            needed, which raw material it consumes, and how it drives manufacturing cost.
          </p>
        </div>
      </div>

      {/* Component Quick Selector Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
        {TRANSFORMER_PARTS.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`vs-pill-btn ${p.id === activeId ? 'is-active' : ''}`}
            style={{ border: '1px solid var(--border-subtle)', background: p.id === activeId ? 'var(--bg-tinted)' : 'var(--bg-surface)' }}
            onClick={() => setActiveId(p.id)}
          >
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem' }}>{p.num}</span>
            {p.name}
          </button>
        ))}
      </div>

      <div className="vs-two-col">
        {/* Left: Interactive Glowing SVG Cutaway Blueprint */}
        <div className="vs-cutaway-wrap">
          <div className="vs-section-head" style={{ marginBottom: 0 }}>
            <span className="vs-section-label">INTERACTIVE CUTAWAY BLUEPRINT</span>
            <span className="vs-section-label">Click any highlighted part</span>
          </div>

          <svg viewBox="0 0 560 360" className="vs-cutaway-svg" role="img" aria-label="Interactive power transformer cutaway diagram">
            {/* Blueprint grid background */}
            <defs>
              <pattern id="bp-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="var(--border-hairline)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect x="0" y="0" width="560" height="360" rx="12" fill="url(#bp-grid)" />

            {/* 03 Conservator Tank */}
            <g onClick={() => setActiveId('conservator-tank')} className="vs-cutaway-part-rect">
              <rect
                x="285"
                y="42"
                width="145"
                height="48"
                rx="24"
                fill={isSelected('conservator-tank') ? '#22b573' : 'var(--bg-surface)'}
                fillOpacity={isSelected('conservator-tank') ? 0.25 : 0.9}
                stroke={isSelected('conservator-tank') ? '#22b573' : 'var(--border-strong)'}
                strokeWidth={isSelected('conservator-tank') ? 2.5 : 1.6}
              />
              <line x1="330" y1="90" x2="330" y2="128" stroke="var(--text-muted)" strokeWidth="4" />
              <text x="357" y="70" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="600" fontFamily="var(--font-mono)">
                03 CONSERVATOR
              </text>
            </g>

            {/* 04 HV / LV Bushings */}
            <g onClick={() => setActiveId('bushings')} className="vs-cutaway-part-rect">
              <rect
                x="184"
                y="58"
                width="16"
                height="70"
                rx="4"
                fill={isSelected('bushings') ? '#22b573' : 'var(--bg-surface)'}
                fillOpacity={isSelected('bushings') ? 0.35 : 0.9}
                stroke={isSelected('bushings') ? '#22b573' : '#d9a04a'}
                strokeWidth={isSelected('bushings') ? 2.4 : 1.6}
              />
              <path d="M178 72 H206 M178 86 H206 M178 100 H206 M178 114 H206" stroke="var(--text-secondary)" strokeWidth="2" />
              <circle cx="192" cy="54" r="5" fill="#d9a04a" className="vs-pulse-node" />
              <text x="192" y="40" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">
                04 HV BUSHING
              </text>
            </g>

            {/* 05 Cooling Radiators */}
            <g onClick={() => setActiveId('radiators')} className="vs-cutaway-part-rect">
              {[48, 66, 84, 102].map((x) => (
                <rect
                  key={x}
                  x={x}
                  y="148"
                  width="12"
                  height="152"
                  rx="4"
                  fill={isSelected('radiators') ? '#22b573' : 'var(--bg-surface)'}
                  fillOpacity={isSelected('radiators') ? 0.32 : 0.85}
                  stroke={isSelected('radiators') ? '#22b573' : 'var(--border-strong)'}
                  strokeWidth={isSelected('radiators') ? 2.2 : 1.4}
                />
              ))}
              <line x1="114" y1="168" x2="136" y2="168" stroke="var(--text-muted)" strokeWidth="4" />
              <line x1="114" y1="280" x2="136" y2="280" stroke="var(--text-muted)" strokeWidth="4" />
              <text x="80" y="136" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">
                05 RADIATORS
              </text>
            </g>

            {/* Main Steel Tank */}
            <rect
              x="136"
              y="128"
              width="292"
              height="196"
              rx="10"
              fill="var(--bg-surface)"
              fillOpacity="0.92"
              stroke="var(--border-strong)"
              strokeWidth="2.2"
            />

            {/* 01 CRGO Silicon Steel Core */}
            <g onClick={() => setActiveId('crgo-core')} className="vs-cutaway-part-rect">
              <rect
                x="184"
                y="164"
                width="196"
                height="128"
                rx="6"
                fill={isSelected('crgo-core') ? '#22b573' : 'var(--bg-tinted)'}
                fillOpacity={isSelected('crgo-core') ? 0.28 : 0.5}
                stroke={isSelected('crgo-core') ? '#22b573' : 'var(--brand-primary)'}
                strokeWidth={isSelected('crgo-core') ? 3 : 2}
              />
              {/* Animated magnetic flux loop */}
              <rect
                x="198"
                y="178"
                width="168"
                height="100"
                rx="4"
                fill="none"
                stroke="#22b573"
                strokeWidth="1.6"
                className="vs-flow-line"
              />
              <text x="282" y="156" textAnchor="middle" fill="var(--status-positive-text)" fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)">
                01 CRGO STEEL CORE
              </text>
            </g>

            {/* 02 Copper Windings */}
            <g onClick={() => setActiveId('copper-windings')} className="vs-cutaway-part-rect">
              <rect
                x="208"
                y="186"
                width="54"
                height="84"
                rx="5"
                fill="#d9a04a"
                fillOpacity={isSelected('copper-windings') ? 0.42 : 0.2}
                stroke="#d9a04a"
                strokeWidth={isSelected('copper-windings') ? 2.8 : 1.6}
              />
              <rect
                x="302"
                y="186"
                width="54"
                height="84"
                rx="5"
                fill="#d9a04a"
                fillOpacity={isSelected('copper-windings') ? 0.42 : 0.2}
                stroke="#d9a04a"
                strokeWidth={isSelected('copper-windings') ? 2.8 : 1.6}
              />
              {[198, 212, 226, 240, 254].map((y) => (
                <g key={y} stroke="#d9a04a" strokeWidth="1.4" strokeOpacity="0.8">
                  <line x1="212" y1={y} x2="258" y2={y} />
                  <line x1="306" y1={y} x2="352" y2={y} />
                </g>
              ))}
              <text x="282" y="308" textAnchor="middle" fill="var(--brand-accent)" fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">
                02 COPPER WINDINGS
              </text>
            </g>

            {/* 06 On-Load Tap Changer */}
            <g onClick={() => setActiveId('tap-changer')} className="vs-cutaway-part-rect">
              <line x1="428" y1="216" x2="452" y2="216" stroke="var(--text-muted)" strokeWidth="4" />
              <rect
                x="452"
                y="174"
                width="70"
                height="98"
                rx="8"
                fill={isSelected('tap-changer') ? '#22b573' : 'var(--bg-surface)'}
                fillOpacity={isSelected('tap-changer') ? 0.28 : 0.92}
                stroke={isSelected('tap-changer') ? '#22b573' : 'var(--border-strong)'}
                strokeWidth={isSelected('tap-changer') ? 2.5 : 1.6}
              />
              <circle cx="487" cy="218" r="16" fill="none" stroke="#22b573" strokeWidth="2" />
              <line x1="487" y1="218" x2="496" y2="206" stroke="#22b573" strokeWidth="2" />
              <text x="487" y="162" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">
                06 TAP CHANGER
              </text>
            </g>
          </svg>

          <p className="vs-slider-hint" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
            <span>Highlight: Emerald = Selected Part · Bronze = Copper Coils</span>
            <span>6 Major Sub-Assemblies</span>
          </p>
        </div>

        {/* Right: Component Inspector Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={part.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="vs-card"
            style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
          >
            <div className="vs-section-head" style={{ marginBottom: 0 }}>
              <span className="vs-section-label">{part.category}</span>
              <span className="vs-badge is-slate">{part.badge}</span>
            </div>

            <h2 className="vs-card-title" style={{ fontSize: '1.5rem' }}>{part.name}</h2>

            <div>
              <span className="vs-kpi-label">1. WHAT IT IS</span>
              <p className="vs-card-sub" style={{ marginTop: 4 }}>{part.whatItIs}</p>
            </div>

            <div>
              <span className="vs-kpi-label">2. WHAT IT DOES</span>
              <p className="vs-card-sub" style={{ marginTop: 4 }}>{part.whatItDoes}</p>
            </div>

            <div>
              <span className="vs-kpi-label">3. WHY IT IS NEEDED</span>
              <p className="vs-card-sub" style={{ marginTop: 4 }}>{part.whyNeeded}</p>
            </div>

            <div>
              <span className="vs-kpi-label">4. RAW MATERIAL USED</span>
              <p style={{ margin: '4px 0 0', fontSize: '0.9rem', fontWeight: 600, color: 'var(--brand-accent)' }}>
                {part.rawMaterial}
              </p>
            </div>

            <div className="vs-impact-box" style={{ marginTop: 'auto' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 10 }}>
                <span className="vs-kpi-label">5. MANUFACTURING COST IMPACT</span>
                <span className="vs-impact-value" style={{ fontSize: '1.35rem' }}>{part.costShare}</span>
              </div>
              <div className="vs-share-track">
                <div className="vs-share-fill" style={{ width: `${Math.min(100, part.costPct * 2.2)}%`, background: '#22b573' }} />
              </div>
              <p className="vs-card-sub" style={{ fontSize: '0.82rem' }}>{part.costNote}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="vs-section-head" style={{ marginTop: 20 }}>
        <Link to="/visuals/ecosystems" className="vs-link-cta">
          <ArrowLeft size={14} aria-hidden="true" /> Back to Energy &amp; Power Ecosystem
        </Link>
        <Link to="/visuals/govt-capex" className="vs-link-cta">
          See Govt. Grid Capex &amp; Policy Flows <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>
    </motion.div>
  );
}
