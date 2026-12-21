import { useState } from 'react';

/** Interactive 7-stage Electricity Ecosystem schematic:
 * Power Generation → Step-up Transformer → High-voltage Transmission → Substation →
 * Step-down Transformer → Distribution → End Users
 */

interface EcosystemStage {
  id: string;
  step: number;
  shortTitle: string;
  title: string;
  badge: string;
  voltageBand: string;
  x: number;
  y: number;
  w: number;
  h: number;
  whatHappens: string;
  whyTransformerNeeded: string;
  voltageEffect: string;
  participants: string;
}

const STAGES: EcosystemStage[] = [
  {
    id: 'generation',
    step: 1,
    shortTitle: 'Generation',
    title: 'Power Generation Plants',
    badge: 'Source',
    voltageBand: '11–25 kV',
    x: 12,
    y: 52,
    w: 96,
    h: 72,
    whatHappens:
      'Thermal, hydro, nuclear, solar, or wind stations generate electricity at medium plant voltages.',
    whyTransformerNeeded:
      'Raw generator voltage is too low to travel hundreds of kilometres without losing large amounts of energy as heat.',
    voltageEffect: 'Prepares electricity to enter a Step-Up Transformer immediately outside the plant.',
    participants: 'Power generators (Gencos), solar/wind IPPs, captive plants.',
  },
  {
    id: 'step-up',
    step: 2,
    shortTitle: 'Step-Up',
    title: 'Step-Up Power Transformer',
    badge: 'Transformer',
    voltageBand: '↑ 132–765 kV',
    x: 132,
    y: 42,
    w: 102,
    h: 92,
    whatHappens:
      'Generator Step-Up (GSU) or Inverter-Duty Transformers boost voltage sharply using electromagnetic induction.',
    whyTransformerNeeded:
      'Higher voltage lets the same power flow with much lower electrical current, slashing heat loss in overhead lines.',
    voltageEffect: 'Voltage rises sharply (e.g., into 132 kV–765 kV transmission range).',
    participants: 'Power transformer OEMs, solar IDT makers, testing labs.',
  },
  {
    id: 'transmission',
    step: 3,
    shortTitle: 'HV Lines',
    title: 'High-Voltage Transmission Lines',
    badge: 'Corridor',
    voltageBand: '132–765 kV',
    x: 258,
    y: 52,
    w: 96,
    h: 72,
    whatHappens:
      'Electricity travels across states and regions on tall steel towers or HVDC bulk corridors.',
    whyTransformerNeeded:
      'Without step-up transformers at the start and step-down units ahead, long-distance transmission would be uneconomical.',
    voltageEffect: 'Maintains extra-high voltage across long distances to keep losses low.',
    participants: 'Central & state transmission utilities (PGCIL, STUs), EPC contractors.',
  },
  {
    id: 'substation',
    step: 4,
    shortTitle: 'Substation',
    title: 'Regional Grid Substation',
    badge: 'Hub',
    voltageBand: '66–220 kV',
    x: 378,
    y: 48,
    w: 98,
    h: 80,
    whatHappens:
      'Auto-transformers, switchgear, and instrument transformers (CT/PT) interconnect corridors and monitor faults.',
    whyTransformerNeeded:
      'Bridges different transmission voltage tiers and safely measures current/voltage for protection relays.',
    voltageEffect: 'Interconnects and begins stepping transmission voltages down toward regional levels.',
    participants: 'Grid OEMs, switchgear & CT/PT makers, substation EPCs.',
  },
  {
    id: 'step-down',
    step: 5,
    shortTitle: 'Step-Down',
    title: 'Step-Down Distribution Transformer',
    badge: 'Transformer',
    voltageBand: '↓ 415 V / 230 V',
    x: 500,
    y: 42,
    w: 102,
    h: 92,
    whatHappens:
      'Pole-mounted, pad-mounted, or indoor dry-type units drop medium voltage down to safe everyday levels.',
    whyTransformerNeeded:
      'High-voltage lines would destroy household appliances and create severe safety hazards inside buildings.',
    voltageEffect: 'Voltage drops cleanly to usable local levels (e.g., 11 kV / 33 kV → 415 V / 230 V).',
    participants: 'Distribution & dry-type transformer manufacturers, DISCOMs.',
  },
  {
    id: 'distribution',
    step: 6,
    shortTitle: 'Distribution',
    title: 'Local Distribution Network',
    badge: 'Last Mile',
    voltageBand: '11 kV / 415 V',
    x: 626,
    y: 52,
    w: 96,
    h: 72,
    whatHappens:
      'Overhead feeders and underground cables carry safe stepped-down power across neighbourhoods and industrial parks.',
    whyTransformerNeeded:
      'Distribution transformers sit along every feeder; BEE star ratings help utilities cut continuous no-load losses.',
    voltageEffect: 'Delivers regulated low-voltage power stabilized by tap changers (OCTC/OLTC).',
    participants: 'State DISCOMs, private utilities, electrical contractors.',
  },
  {
    id: 'end-users',
    step: 7,
    shortTitle: 'End Users',
    title: 'Homes, Data Centres, Rail & Industry',
    badge: 'Demand',
    voltageBand: '230 V – 33 kV',
    x: 746,
    y: 52,
    w: 96,
    h: 72,
    whatHappens:
      'Electricity powers household sockets, hospital equipment, AI data halls, steel furnaces, and electric trains.',
    whyTransformerNeeded:
      'Different end users require specialized transformers — fire-safe dry-type indoors, traction units for rail, furnace units for steel.',
    voltageEffect: 'Consumed safely at exact application-specific voltage and current.',
    participants: 'Consumers, data-centre operators, Indian Railways, factories.',
  },
];

function StageIcon({ id, active }: { id: string; active: boolean }) {
  const stroke = active ? '#ffffff' : '#133c2e';
  if (id === 'generation') {
    return (
      <path d="M-8 6 L-8 -4 L-2 0 L-2 -6 L6 0 L6 6 Z" fill="none" stroke={stroke} strokeWidth="1.6" strokeLinejoin="round" />
    );
  }
  if (id === 'step-up' || id === 'step-down') {
    return (
      <g>
        <circle cx="-5" cy="0" r="6.5" fill="none" stroke={stroke} strokeWidth="1.7" />
        <circle cx="5" cy="0" r="6.5" fill="none" stroke={stroke} strokeWidth="1.7" />
      </g>
    );
  }
  if (id === 'transmission') {
    return (
      <path d="M0 -8 L-7 8 M0 -8 L7 8 M-5 -1 L5 -1 M-4 3 L4 3" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
    );
  }
  if (id === 'substation') {
    return (
      <path d="M-7 6 L-7 -6 L7 -6 L7 6 M-3 0 L3 0 M0 -3 L0 3" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
    );
  }
  if (id === 'distribution') {
    return (
      <path d="M-8 0 L8 0 M-4 -6 L-4 6 M4 -6 L4 6" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
    );
  }
  return (
    <path d="M-7 6 L-7 -1 L0 -7 L7 -1 L7 6 Z" fill="none" stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
  );
}

export function GridVoltageDiagram() {
  const [selectedId, setSelectedId] = useState<string>('step-up');
  const active = STAGES.find((s) => s.id === selectedId) ?? STAGES[1];

  return (
    <div className="visual-frame" style={{ margin: 0 }}>
      <div className="card-top-row" style={{ flexWrap: 'wrap', marginBottom: '0.85rem' }}>
        <div className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Interactive Grid Voltage Flow · Click any node to inspect
        </div>
        <span className="claim-badge claim-fact">Interactive Schematic</span>
      </div>

      {/* Interactive SVG Schematic */}
      <div className="ix-grid-svg-wrap">
        <svg
          className="ix-grid-svg"
          viewBox="0 0 856 176"
          role="img"
          aria-label="Schematic of power generation, step-up transformer, high-voltage transmission, substation, step-down transformer, distribution network, and end consumers."
        >
          <rect x="0" y="0" width="856" height="176" rx="10" fill="#f7f7f4" stroke="#e2e3dc" />

          {/* Voltage profile baseline wave */}
          <path
            d="M 60 156 L 180 156 L 230 144 L 380 144 L 460 150 L 550 158 L 796 158"
            fill="none"
            stroke="#c6d5cc"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <text x="16" y="160" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#55615b">
            LOW V
          </text>
          <text x="278" y="140" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#133c2e" fontWeight="600">
            HIGH-VOLTAGE BULK CORRIDOR
          </text>
          <text x="772" y="169" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill="#55615b">
            SAFE V
          </text>

          {/* Animated flow connectors between nodes */}
          {STAGES.slice(0, -1).map((stage, i) => {
            const next = STAGES[i + 1];
            const x1 = stage.x + stage.w;
            const y1 = stage.y + stage.h / 2;
            const x2 = next.x;
            const y2 = next.y + next.h / 2;
            const activeLink = stage.id === selectedId || next.id === selectedId;
            return (
              <line
                key={`${stage.id}-${next.id}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={activeLink ? '#133c2e' : '#7b9987'}
                strokeWidth={activeLink ? 2.6 : 2}
                className="flow-dash-animated"
              />
            );
          })}

          {/* Clickable stage nodes */}
          {STAGES.map((stage) => {
            const isSelected = stage.id === active.id;
            const isTransformer = stage.badge === 'Transformer';
            const fill = isSelected
              ? '#133c2e'
              : isTransformer
                ? '#e6f1eb'
                : '#ffffff';
            const stroke = isSelected
              ? '#133c2e'
              : isTransformer
                ? '#4c7c63'
                : '#c8cdc4';
            const textColor = isSelected ? '#ffffff' : '#141c18';
            const subColor = isSelected ? '#d4e8dc' : isTransformer ? '#1f5440' : '#55615b';
            const cx = stage.x + stage.w / 2;

            return (
              <g
                key={stage.id}
                className="ix-grid-node"
                role="button"
                tabIndex={0}
                aria-pressed={isSelected}
                aria-label={`Inspect stage ${stage.step}: ${stage.title}`}
                onClick={() => setSelectedId(stage.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(stage.id);
                  }
                }}
              >
                <rect
                  x={stage.x}
                  y={stage.y}
                  width={stage.w}
                  height={stage.h}
                  rx="10"
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={isSelected ? 2.2 : isTransformer ? 1.8 : 1.2}
                />
                <text
                  x={stage.x + 10}
                  y={stage.y + 15}
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="8.5"
                  fontWeight="600"
                  fill={subColor}
                >
                  0{stage.step}
                </text>
                {isTransformer && (
                  <text
                    x={stage.x + stage.w - 8}
                    y={stage.y + 15}
                    textAnchor="end"
                    fontFamily="IBM Plex Mono, monospace"
                    fontSize="7"
                    fontWeight="700"
                    fill={isSelected ? '#f2d08b' : '#8c5a18'}
                  >
                    KEY
                  </text>
                )}
                <g transform={`translate(${cx}, ${stage.y + 34})`}>
                  <StageIcon id={stage.id} active={isSelected} />
                </g>
                <text
                  x={cx}
                  y={stage.y + stage.h - 21}
                  textAnchor="middle"
                  fontFamily="Plus Jakarta Sans, Inter, sans-serif"
                  fontSize="10.5"
                  fontWeight="700"
                  fill={textColor}
                >
                  {stage.shortTitle}
                </text>
                <text
                  x={cx}
                  y={stage.y + stage.h - 8}
                  textAnchor="middle"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="7.8"
                  fill={subColor}
                >
                  {stage.voltageBand}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Quick accessible stage selector pills */}
      <div className="ix-grid-step-strip" role="tablist" aria-label="Electricity ecosystem stages">
        {STAGES.map((stage) => {
          const isSelected = stage.id === active.id;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`filter-chip ${isSelected ? 'active' : ''}`}
              onClick={() => setSelectedId(stage.id)}
            >
              0{stage.step} · {stage.shortTitle}
            </button>
          );
        })}
      </div>

      {/* Selected Stage Explanation */}
      <div className="vc-detail-box explorer-panel-in" key={active.id} role="tabpanel" aria-label={active.title}>
        <div className="card-top-row" style={{ flexWrap: 'wrap', marginBottom: '0.6rem' }}>
          <h3 style={{ margin: 0, fontSize: '1.1rem' }}>
            0{active.step}. {active.title}
          </h3>
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            <span className="hierarchy-path-pill mono-figure">{active.voltageBand}</span>
            <span className="tag-chip">{active.badge}</span>
          </div>
        </div>

        <div className="two-col-grid" style={{ gap: 'var(--space-3)' }}>
          <div className="barrier-qa-card">
            <h4>What happens here</h4>
            <p>{active.whatHappens}</p>
          </div>
          <div className="barrier-qa-card">
            <h4>Why the transformer is needed</h4>
            <p>{active.whyTransformerNeeded}</p>
          </div>
          <div className="barrier-qa-card">
            <h4>What voltage change achieves</h4>
            <p>{active.voltageEffect}</p>
          </div>
          <div className="barrier-qa-card">
            <h4>Who participates</h4>
            <p>{active.participants}</p>
          </div>
        </div>
      </div>

      <p className="visual-caption">
        <strong>Beginner takeaway:</strong> Transformers do not create electricity — they act as
        essential voltage gateways at multiple points between power plants and your wall socket.
      </p>
    </div>
  );
}
