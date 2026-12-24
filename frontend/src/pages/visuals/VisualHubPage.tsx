import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import {
  HUB_FEATURED_CARDS,
  HUB_JOURNEY_STAGES,
  type HubCardItem,
} from '../../data/visualStudioData';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

function MiniPreview({ type }: { type: HubCardItem['previewType'] }) {
  if (type === 'story') {
    return (
      <svg viewBox="0 0 320 84" className="vs-cutaway-svg" aria-hidden="true">
        <rect x="6" y="24" width="60" height="36" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" />
        <text x="36" y="45" textAnchor="middle" fill="var(--text-secondary)" fontSize="8" fontFamily="var(--font-mono)">STEEL &amp; AL</text>
        <line x1="66" y1="42" x2="90" y2="42" stroke="#22b573" strokeWidth="2" className="vs-flow-line" />
        <rect x="90" y="24" width="62" height="36" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" />
        <text x="121" y="45" textAnchor="middle" fill="var(--text-secondary)" fontSize="8" fontFamily="var(--font-mono)">ASSEMBLY</text>
        <line x1="152" y1="42" x2="176" y2="42" stroke="#22b573" strokeWidth="2" className="vs-flow-line" />
        <rect x="176" y="24" width="54" height="36" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" />
        <text x="203" y="45" textAnchor="middle" fill="var(--text-secondary)" fontSize="8" fontFamily="var(--font-mono)">DEALER</text>
        <line x1="230" y1="42" x2="250" y2="42" stroke="#22b573" strokeWidth="2" className="vs-flow-line" />
        <rect x="250" y="20" width="64" height="44" rx="6" fill="var(--bg-tinted)" stroke="#22b573" strokeWidth="1.8" />
        <text x="282" y="45" textAnchor="middle" fill="var(--status-positive-text)" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)">8.5% PROFIT</text>
      </svg>
    );
  }
  if (type === 'process') {
    return (
      <svg viewBox="0 0 320 84" className="vs-cutaway-svg" aria-hidden="true">
        {[
          { x: 32, l: 'PLANT', c: '#22b573' },
          { x: 96, l: '400 kV', c: '#4fd193' },
          { x: 160, l: 'TOWER', c: '#8ec1ec' },
          { x: 224, l: '33 kV', c: '#22b573' },
          { x: 288, l: '230 V', c: '#d9a04a' },
        ].map((n, idx) => (
          <g key={n.l}>
            {idx < 4 && (
              <line x1={n.x + 18} y1="42" x2={n.x + 46} y2="42" stroke={n.c} strokeWidth="2" className="vs-flow-line" />
            )}
            <circle cx={n.x} cy="42" r="18" fill="var(--bg-surface)" stroke={n.c} strokeWidth="1.8" />
            <text x={n.x} y="45" textAnchor="middle" fill="var(--text-primary)" fontSize="7.5" fontWeight="600" fontFamily="var(--font-mono)">{n.l}</text>
          </g>
        ))}
      </svg>
    );
  }
  if (type === 'simulator') {
    return (
      <svg viewBox="0 0 320 84" className="vs-cutaway-svg" aria-hidden="true">
        <line x1="28" y1="68" x2="296" y2="68" stroke="var(--border-strong)" strokeWidth="1.2" />
        <line x1="28" y1="64" x2="290" y2="18" stroke="#22b573" strokeWidth="2.4" />
        <line x1="28" y1="48" x2="290" y2="32" stroke="#d9a04a" strokeWidth="2.2" />
        <circle cx="152" cy="42" r="5" fill="#22b573" className="vs-pulse-node" />
        <rect x="162" y="22" width="66" height="18" rx="9" fill="var(--bg-tinted)" stroke="#22b573" strokeWidth="1" />
        <text x="195" y="34" textAnchor="middle" fill="var(--status-positive-text)" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)">BREAK-EVEN</text>
      </svg>
    );
  }
  if (type === 'cutaway') {
    return (
      <svg viewBox="0 0 320 84" className="vs-cutaway-svg" aria-hidden="true">
        <rect x="92" y="14" width="136" height="58" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.6" />
        <rect x="114" y="24" width="38" height="38" rx="4" fill="#d9a04a" fillOpacity="0.22" stroke="#d9a04a" strokeWidth="1.6" />
        <rect x="168" y="24" width="38" height="38" rx="4" fill="#22b573" fillOpacity="0.22" stroke="#22b573" strokeWidth="1.6" />
        <line x1="133" y1="6" x2="133" y2="14" stroke="var(--text-secondary)" strokeWidth="2" />
        <line x1="187" y1="6" x2="187" y2="14" stroke="var(--text-secondary)" strokeWidth="2" />
        <text x="50" y="46" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="var(--font-mono)">CRGO CORE</text>
        <text x="272" y="46" textAnchor="middle" fill="var(--text-muted)" fontSize="8" fontFamily="var(--font-mono)">CU COILS</text>
      </svg>
    );
  }
  if (type === 'capex') {
    return (
      <svg viewBox="0 0 320 84" className="vs-cutaway-svg" aria-hidden="true">
        <rect x="16" y="16" width="66" height="52" rx="6" fill="var(--bg-tinted)" stroke="#22b573" strokeWidth="1.5" />
        <text x="49" y="45" textAnchor="middle" fill="var(--status-positive-text)" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)">BUDGET</text>
        <path d="M82 30 C118 30, 118 22, 146 22" fill="none" stroke="#22b573" strokeWidth="5" strokeOpacity="0.65" />
        <path d="M82 44 C118 44, 118 44, 146 44" fill="none" stroke="#d9a04a" strokeWidth="4" strokeOpacity="0.7" />
        <path d="M82 56 C118 56, 118 66, 146 66" fill="none" stroke="#8ec1ec" strokeWidth="3.5" strokeOpacity="0.7" />
        <rect x="146" y="12" width="68" height="20" rx="5" fill="var(--bg-surface)" stroke="#22b573" />
        <rect x="146" y="34" width="68" height="20" rx="5" fill="var(--bg-surface)" stroke="#d9a04a" />
        <rect x="146" y="56" width="68" height="20" rx="5" fill="var(--bg-surface)" stroke="#8ec1ec" />
        <path d="M214 22 L244 42 M214 44 L244 42 M214 66 L244 42" stroke="var(--brand-primary)" strokeWidth="1.6" className="vs-flow-line" />
        <rect x="244" y="22" width="62" height="40" rx="6" fill="var(--bg-amber-soft)" stroke="#d9a04a" strokeWidth="1.5" />
        <text x="275" y="45" textAnchor="middle" fill="var(--status-warning-text)" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)">ORDERS</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 84" className="vs-cutaway-svg" aria-hidden="true">
      <rect x="14" y="26" width="70" height="32" rx="6" fill="var(--bg-tinted)" stroke="#22b573" strokeWidth="1.6" />
      <text x="49" y="45" textAnchor="middle" fill="var(--status-positive-text)" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)">6 MACRO</text>
      <path d="M84 42 L116 20 M84 42 L116 42 M84 42 L116 64" stroke="#8ec1ec" strokeWidth="1.8" className="vs-flow-line" />
      <rect x="116" y="10" width="84" height="18" rx="5" fill="var(--claim-interp-bg)" stroke="#8ec1ec" />
      <rect x="116" y="33" width="84" height="18" rx="5" fill="var(--claim-interp-bg)" stroke="#8ec1ec" />
      <rect x="116" y="56" width="84" height="18" rx="5" fill="var(--claim-interp-bg)" stroke="#8ec1ec" />
      <path d="M200 19 L228 19 M200 42 L228 42 M200 65 L228 65" stroke="#d9a04a" strokeWidth="1.8" className="vs-flow-line" />
      <rect x="228" y="10" width="78" height="18" rx="5" fill="var(--bg-amber-soft)" stroke="#d9a04a" />
      <rect x="228" y="33" width="78" height="18" rx="5" fill="var(--bg-amber-soft)" stroke="#d9a04a" />
      <rect x="228" y="56" width="78" height="18" rx="5" fill="var(--bg-amber-soft)" stroke="#d9a04a" />
    </svg>
  );
}

export function VisualHubPage() {
  useDocumentTitle('Visual Learning Hub');

  return (
    <motion.div
      className="vs-page"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="vs-eyebrow">
        <span className="vs-eyebrow-dot" aria-hidden="true" />
        CONNECTED VISUAL LEARNING · EXPLORE FREELY
      </div>

      <div className="vs-hero-row">
        <div>
          <h1 className="vs-hero-title">See How Businesses Actually Work.</h1>
          <p className="vs-hero-subtitle">
            No textbooks or theory walls. Click into animated supply chains, cutaway product
            diagrams, live profit simulators, government capex flows, and the visual sector atlas.
          </p>
        </div>
        <Link to="/visuals/stories" className="vs-btn-primary">
          <Sparkles size={16} aria-hidden="true" />
          <span>Start With a Visual Story</span>
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>

      <div className="vs-section-head">
        <span className="vs-section-label">HOW CONCEPTS CONNECT · JUMP IN ANYWHERE</span>
        <span className="vs-section-label">CLICK ANY STAGE TO LAUNCH</span>
      </div>

      <div className="vs-journey-grid">
        {HUB_JOURNEY_STAGES.map((stage) => (
          <Link
            key={stage.step}
            to={stage.to}
            className={`vs-journey-step is-${stage.accent}`}
          >
            <span className="vs-journey-num">{stage.step}</span>
            <span className="vs-journey-title">{stage.title}</span>
            <p className="vs-journey-desc">{stage.description}</p>
          </Link>
        ))}
      </div>

      <div className="vs-section-head">
        <span className="vs-section-label">FEATURED VISUAL EXPLORATIONS</span>
        <span className="vs-section-label">INTERACTIVE · ZERO THEORY WALLS</span>
      </div>

      <div className="vs-hub-grid">
        {HUB_FEATURED_CARDS.map((card, i) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: i * 0.05 }}
          >
            <Link to={card.to} className="vs-card is-interactive vs-hub-card">
              <div>
                <div className="vs-section-head" style={{ marginBottom: 8 }}>
                  <span className="vs-section-label">{card.eyebrow}</span>
                  <span
                    className={`vs-badge ${
                      card.accent === 'emerald' || card.accent === 'teal'
                        ? 'is-emerald'
                        : card.accent === 'amber'
                          ? 'is-amber'
                          : 'is-slate'
                    }`}
                  >
                    {card.badge}
                  </span>
                </div>
                <h2 className="vs-card-title">{card.title}</h2>
              </div>

              <div className="vs-hub-preview">
                <MiniPreview type={card.previewType} />
              </div>

              <div className="vs-hub-footer">
                <p className="vs-card-sub" style={{ fontSize: '0.84rem' }}>
                  {card.description}
                </p>
                <span className="vs-link-cta" style={{ flexShrink: 0 }}>
                  {card.cta} <ArrowRight size={14} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
