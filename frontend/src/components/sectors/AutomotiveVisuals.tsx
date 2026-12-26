import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BatteryCharging, Flame, Sparkles, Wrench } from 'lucide-react';
import { VEHICLE_ASSEMBLY_STAGES } from '../../data/automotiveData';

/** Animated 6-stage Vehicle Manufacturing & Lifecycle Flow. */
export function VehicleAssemblyFlow() {
  const [activeId, setActiveId] = useState(VEHICLE_ASSEMBLY_STAGES[2].id);
  const active =
    VEHICLE_ASSEMBLY_STAGES.find((s) => s.id === activeId) ?? VEHICLE_ASSEMBLY_STAGES[0];

  return (
    <div className="ep-journey-map-wrap">
      <div className="ep-ecosystem-canvas">
        <div className="ep-canvas-topbar">
          <span className="ep-canvas-badge">
            <Sparkles size={13} aria-hidden="true" />
            Interactive Assembly Line · Click any station to inspect
          </span>
          <span className="ep-canvas-live">
            <span className="ep-live-dot" aria-hidden="true" />
            Factory-to-road flow
          </span>
        </div>

        <svg
          viewBox="0 0 1000 220"
          className="ep-ecosystem-svg"
          role="img"
          aria-label="Interactive automotive assembly flow from raw materials to dealership and recycling"
        >
          <path
            d="M 85 110 L 915 110"
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="5"
          />
          <path
            d="M 85 110 L 915 110"
            fill="none"
            stroke="#4fd193"
            strokeWidth="3"
            className="ep-flow-wire"
          />
          {VEHICLE_ASSEMBLY_STAGES.map((stage, idx) => {
            const x = 85 + idx * 166;
            const isAct = stage.id === activeId;
            return (
              <g
                key={stage.id}
                role="button"
                tabIndex={0}
                aria-label={`Inspect stage ${stage.step}: ${stage.name}`}
                aria-pressed={isAct}
                onClick={() => setActiveId(stage.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveId(stage.id);
                  }
                }}
                style={{ cursor: 'pointer', outline: 'none' }}
              >
                {isAct && (
                  <circle
                    cx={x}
                    cy={110}
                    r="42"
                    fill={stage.color}
                    fillOpacity="0.16"
                    className="ep-node-pulse"
                  />
                )}
                <circle
                  cx={x}
                  cy={110}
                  r={isAct ? 31 : 25}
                  fill="var(--bg-surface)"
                  stroke={isAct ? stage.color : 'var(--border-strong)'}
                  strokeWidth={isAct ? 3 : 2}
                />
                <text
                  x={x}
                  y={115}
                  textAnchor="middle"
                  fill={isAct ? stage.color : 'var(--text-secondary)'}
                  fontSize="13"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                >
                  {stage.step}
                </text>
                <text
                  x={x}
                  y={166}
                  textAnchor="middle"
                  fill={isAct ? 'var(--text-primary)' : 'var(--text-secondary)'}
                  fontSize="12"
                  fontWeight={isAct ? '700' : '500'}
                  fontFamily="var(--font-sans)"
                >
                  {stage.name}
                </text>
                <text
                  x={x}
                  y={184}
                  textAnchor="middle"
                  fill="var(--text-muted)"
                  fontSize="10.5"
                  fontFamily="var(--font-mono)"
                >
                  {stage.shortRole}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="ep-node-strip" role="tablist" aria-label="Assembly stages">
          {VEHICLE_ASSEMBLY_STAGES.map((stage) => (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={stage.id === activeId}
              className={`ep-node-chip ${stage.id === activeId ? 'is-active' : ''}`}
              onClick={() => setActiveId(stage.id)}
            >
              <span className="ep-stage-step">{stage.step}</span>
              <span>{stage.name}</span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
          className="ep-story-v2"
          style={{ ['--stage-accent' as string]: active.color }}
          role="tabpanel"
          aria-label={`${active.name} stage details`}
        >
          <div className="ep-story-v2-head">
            <div className="ep-story-v2-intro">
              <span className="ep-eyebrow" style={{ color: active.color }}>
                Stage {active.step} · {active.shortRole}
              </span>
              <h3>{active.name}</h3>
              <p className="ep-story-v2-copy">{active.whatHappens}</p>
            </div>
            <div className="ep-story-v2-analogy">
              <span className="ep-mini-label">Why It Matters Financially</span>
              <p>{active.valueAdded}</p>
            </div>
          </div>

          <div className="ep-mini-box" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Wrench size={16} style={{ color: active.color, flexShrink: 0 }} aria-hidden="true" />
            <p style={{ margin: 0 }}>
              <strong>Key Inputs &amp; Sub-Assemblies:</strong> {active.keyInputs}
            </p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/** Interactive EV (Battery-to-Wheel) vs. ICE (Tank-to-Wheel) Architecture Comparison. */
export function EvVsIceDiagram() {
  const [mode, setMode] = useState<'ev' | 'ice'>('ev');

  const isEv = mode === 'ev';
  const steps = isEv
    ? [
        { label: 'Battery Pack', sub: 'LFP / NMC DC storage', x: 110, color: '#22b573' },
        { label: 'BMS & Inverter', sub: 'DC → AC + thermal safety', x: 320, color: '#4fd193' },
        { label: 'Electric Motor', sub: 'Compact instant torque', x: 530, color: '#58a6c9' },
        { label: 'Single-Speed Gear', sub: 'Far fewer moving parts', x: 740, color: '#8ec1ec' },
      ]
    : [
        { label: 'Fuel Tank', sub: 'Petrol / diesel storage', x: 110, color: '#d9a04a' },
        { label: 'IC Engine', sub: 'Combustion + pistons', x: 320, color: '#e0ae57' },
        { label: 'Multi-Gearbox', sub: 'Clutch + gear ratios', x: 530, color: '#c99738' },
        { label: 'Exhaust & Cooling', sub: 'Heat loss & emissions', x: 740, color: '#8b9991' },
      ];

  return (
    <div className="ep-ecosystem-canvas">
      <div className="ep-canvas-topbar">
        <div>
          <span className="ep-eyebrow">Architecture Comparison</span>
          <h3 style={{ margin: '4px 0 0', fontSize: '1.25rem' }}>
            {isEv ? 'EV: Battery-to-Wheel' : 'ICE: Tank-to-Wheel'}
          </h3>
        </div>
        <div className="ep-filter-pills" role="tablist" aria-label="Compare EV and ICE powertrain">
          <button
            type="button"
            role="tab"
            aria-selected={isEv}
            className={`ep-pill ${isEv ? 'is-active' : ''}`}
            onClick={() => setMode('ev')}
          >
            <BatteryCharging size={13} aria-hidden="true" /> Electric (EV)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isEv}
            className={`ep-pill ${!isEv ? 'is-active' : ''}`}
            onClick={() => setMode('ice')}
          >
            <Flame size={13} aria-hidden="true" /> Petrol / Diesel (ICE)
          </button>
        </div>
      </div>

      <svg
        viewBox="0 0 860 170"
        className="ep-ecosystem-svg"
        role="img"
        aria-label={isEv ? 'EV battery-to-wheel energy flow diagram' : 'ICE tank-to-wheel energy flow diagram'}
      >
        <line
          x1="110"
          y1="80"
          x2="740"
          y2="80"
          stroke={isEv ? '#22b573' : '#d9a04a'}
          strokeWidth="4"
          className="ep-flow-wire"
        />
        {steps.map((s) => (
          <g key={s.label}>
            <rect
              x={s.x - 84}
              y="44"
              width="168"
              height="72"
              rx="14"
              fill="var(--bg-surface)"
              stroke={s.color}
              strokeWidth="2.2"
            />
            <text
              x={s.x}
              y="76"
              textAnchor="middle"
              fill="var(--text-primary)"
              fontSize="13.5"
              fontWeight="700"
              fontFamily="var(--font-sans)"
            >
              {s.label}
            </text>
            <text
              x={s.x}
              y="98"
              textAnchor="middle"
              fill="var(--text-secondary)"
              fontSize="11"
              fontFamily="var(--font-mono)"
            >
              {s.sub}
            </text>
          </g>
        ))}
      </svg>

      <div className="ep-inspector-metrics" style={{ marginTop: 14 }}>
        <div>
          <span className="ep-mini-label">Moving Parts</span>
          <strong>{isEv ? 'Dramatically fewer' : 'Hundreds of precision parts'}</strong>
        </div>
        <div>
          <span className="ep-mini-label">Biggest Cost Driver</span>
          <strong>{isEv ? 'Battery pack & cells' : 'Engine, gearbox & metals'}</strong>
        </div>
        <div>
          <span className="ep-mini-label">Maintenance / Energy Edge</span>
          <strong>{isEv ? 'Lower service & zero tailpipe' : 'Fast refuel & long highway range'}</strong>
        </div>
      </div>
    </div>
  );
}
