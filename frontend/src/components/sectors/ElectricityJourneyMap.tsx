import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Building2, Coins, Cpu, Sparkles } from 'lucide-react';
import { ELECTRICITY_JOURNEY_6, type JourneyStageId } from '../../data/energyPowerData';

const FLOW_PATH =
  'M 86 162 C 150 162, 190 120, 254 120 C 318 120, 358 168, 422 168 C 486 168, 526 120, 590 120 C 654 120, 694 168, 758 168 C 822 168, 858 132, 916 132';

/** Large connected interactive SVG electricity ecosystem with animated current flow. */
export function ElectricityJourneyMap() {
  const [activeId, setActiveId] = useState<JourneyStageId>('generation');
  const activeStage =
    ELECTRICITY_JOURNEY_6.find((stage) => stage.id === activeId) ?? ELECTRICITY_JOURNEY_6[0];

  return (
    <div className="ep-journey-map-wrap">
      {/* Interactive Ecosystem Canvas */}
      <div className="ep-ecosystem-canvas">
        <div className="ep-canvas-topbar">
          <span className="ep-canvas-badge">
            <Sparkles size={13} aria-hidden="true" />
            Interactive Grid Map · Click any node to trace electricity &amp; money
          </span>
          <span className="ep-canvas-live">
            <span className="ep-live-dot" aria-hidden="true" />
            Live flow simulation
          </span>
        </div>

        <svg
          viewBox="0 0 1000 280"
          className="ep-ecosystem-svg"
          role="img"
          aria-label="Interactive electricity journey from Energy Sources through Generation, Transmission, Substations, Distribution, to End Consumers"
        >
          <defs>
            <linearGradient id="epWireGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#d9a04a" />
              <stop offset="28%" stopColor="#22b573" />
              <stop offset="55%" stopColor="#4fd193" />
              <stop offset="78%" stopColor="#e0ae57" />
              <stop offset="100%" stopColor="#8ec1ec" />
            </linearGradient>
            <filter id="epGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle architectural blueprint grid */}
          <g className="ep-grid-lines" strokeOpacity="0.1">
            {[60, 120, 180, 240].map((y) => (
              <line key={y} x1="20" y1={y} x2="980" y2={y} stroke="currentColor" strokeDasharray="3 7" />
            ))}
            {[160, 330, 500, 670, 840].map((x) => (
              <line key={x} x1={x} y1="20" x2={x} y2="255" stroke="currentColor" strokeDasharray="3 7" />
            ))}
          </g>

          {/* Ambient ground line */}
          <line x1="28" y1="224" x2="972" y2="224" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.5" />

          {/* Base transmission cable */}
          <path d={FLOW_PATH} fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="5" strokeLinecap="round" />

          {/* Animated glowing electricity pulse */}
          <path
            d={FLOW_PATH}
            fill="none"
            stroke="url(#epWireGrad)"
            strokeWidth="3.2"
            strokeLinecap="round"
            className="ep-flow-wire"
            filter="url(#epGlow)"
          />

          {/* Interactive stage nodes */}
          {ELECTRICITY_JOURNEY_6.map((stage) => {
            const isActive = stage.id === activeId;
            return (
              <g
                key={stage.id}
                role="button"
                tabIndex={0}
                aria-label={`Inspect stage ${stage.step}: ${stage.title}`}
                aria-pressed={isActive}
                onClick={() => setActiveId(stage.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setActiveId(stage.id);
                  }
                }}
                className={`ep-svg-node ${isActive ? 'is-active' : ''}`}
                style={{ cursor: 'pointer', outline: 'none' }}
              >
                {isActive && (
                  <circle
                    cx={stage.x}
                    cy={stage.y}
                    r="42"
                    fill={stage.color}
                    fillOpacity="0.14"
                    className="ep-node-pulse"
                  />
                )}
                <circle
                  cx={stage.x}
                  cy={stage.y}
                  r={isActive ? 32 : 26}
                  fill="var(--bg-surface)"
                  stroke={isActive ? stage.color : 'var(--border-strong)'}
                  strokeWidth={isActive ? 3 : 2}
                />

                {/* Minimal bespoke icon inside each node */}
                {stage.id === 'sources' && (
                  <g transform={`translate(${stage.x - 10}, ${stage.y - 10})`} stroke={stage.color} fill="none" strokeWidth="2">
                    <circle cx="10" cy="10" r="4" />
                    <path d="M10 1v3M10 16v3M1 10h3M16 10h3" strokeLinecap="round" />
                  </g>
                )}
                {stage.id === 'generation' && (
                  <path
                    d={`M ${stage.x + 2} ${stage.y - 12} L ${stage.x - 8} ${stage.y + 1} H ${stage.x} L ${stage.x - 2} ${stage.y + 12} L ${stage.x + 8} ${stage.y - 1} H ${stage.x} Z`}
                    fill={stage.color}
                    fillOpacity="0.22"
                    stroke={stage.color}
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                )}
                {stage.id === 'transmission' && (
                  <g transform={`translate(${stage.x - 10}, ${stage.y - 12})`} stroke={stage.color} fill="none" strokeWidth="1.9">
                    <path d="M4 22 L10 2 L16 22 M3 10 H17 M5 16 H15" strokeLinecap="round" />
                  </g>
                )}
                {stage.id === 'substations' && (
                  <g transform={`translate(${stage.x - 12}, ${stage.y - 11})`} stroke={stage.color} fill="none" strokeWidth="1.9">
                    <rect x="2" y="8" width="20" height="12" rx="2" />
                    <path d="M7 3v5M12 1v7M17 3v5" strokeLinecap="round" />
                  </g>
                )}
                {stage.id === 'distribution' && (
                  <g transform={`translate(${stage.x - 11}, ${stage.y - 10})`} stroke={stage.color} fill="none" strokeWidth="1.9">
                    <path d="M2 18 V7 L11 2 L20 7 V18" strokeLinejoin="round" />
                    <path d="M7 18 V11 H15 V18" />
                  </g>
                )}
                {stage.id === 'consumers' && (
                  <g transform={`translate(${stage.x - 11}, ${stage.y - 11})`} stroke={stage.color} fill="none" strokeWidth="1.9">
                    <rect x="3" y="4" width="16" height="12" rx="2" />
                    <path d="M7 20 H15 M11 16 V20" strokeLinecap="round" />
                  </g>
                )}

                {/* Stage labels below ground */}
                <text
                  x={stage.x}
                  y="246"
                  textAnchor="middle"
                  fill={isActive ? 'var(--text-primary)' : 'var(--text-secondary)'}
                  fontSize="12.5"
                  fontWeight={isActive ? '700' : '500'}
                  fontFamily="var(--font-sans)"
                >
                  {stage.title}
                </text>
                <text
                  x={stage.x}
                  y="264"
                  textAnchor="middle"
                  fill={isActive ? stage.color : 'var(--text-muted)'}
                  fontSize="10.5"
                  fontFamily="var(--font-mono)"
                >
                  {stage.voltage}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Compact stage switcher pills for quick mobile & keyboard stepping */}
        <div className="ep-node-strip" role="tablist" aria-label="Electricity journey stages">
          {ELECTRICITY_JOURNEY_6.map((stage) => (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={stage.id === activeId}
              className={`ep-node-chip ${stage.id === activeId ? 'is-active' : ''}`}
              onClick={() => setActiveId(stage.id)}
            >
              <span className="ep-stage-step">{stage.step}</span>
              <span>{stage.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Polished Connected Editorial Story Panel (replaces stacked boxes) */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStage.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
          className="ep-story-v2"
          style={{ ['--stage-accent' as string]: activeStage.color }}
          role="tabpanel"
          aria-label={`${activeStage.title} stage details`}
        >
          <div className="ep-story-v2-head">
            <div className="ep-story-v2-intro">
              <span className="ep-eyebrow" style={{ color: activeStage.color }}>
                Stage {activeStage.step} · {activeStage.shortTag} · {activeStage.voltage}
              </span>
              <h3>{activeStage.title}</h3>
              <p className="ep-story-v2-copy">{activeStage.whatHappens}</p>
            </div>
            <div className="ep-story-v2-analogy">
              <span className="ep-mini-label">Everyday Analogy</span>
              <p>{activeStage.analogy}</p>
            </div>
          </div>

          <div className="ep-story-v2-flow">
            <div className="ep-flow-col">
              <div className="ep-story-item-head">
                <Cpu size={15} style={{ color: activeStage.color }} aria-hidden="true" />
                <span>01 · Infrastructure Involved</span>
              </div>
              <ul className="ep-clean-bullets">
                {activeStage.infrastructure.map((infra) => (
                  <li key={infra}>{infra}</li>
                ))}
              </ul>
            </div>

            <div className="ep-flow-col">
              <div className="ep-story-item-head">
                <Building2 size={15} style={{ color: activeStage.color }} aria-hidden="true" />
                <span>02 · Businesses Operating Here</span>
              </div>
              <ul className="ep-clean-bullets">
                {activeStage.businesses.map((biz) => (
                  <li key={biz}>{biz}</li>
                ))}
              </ul>
            </div>

            <div className="ep-flow-col is-revenue">
              <div className="ep-story-item-head">
                <Coins size={15} style={{ color: activeStage.color }} aria-hidden="true" />
                <span>03 · How Companies Make Money</span>
              </div>
              <p className="ep-revenue-copy">{activeStage.howTheyEarn}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
