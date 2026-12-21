import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface EcoNode {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  w: number;
  h: number;
  status: 'published' | 'planned';
  summary: string;
  to?: string;
}

const ECO_NODES: EcoNode[] = [
  {
    id: 'energy',
    label: 'Energy & Power',
    sub: 'Transformers · Grid EPC',
    x: 190,
    y: 26,
    w: 162,
    h: 52,
    status: 'published',
    summary: 'Flagship published guide covering power, distribution & instrument transformers plus Techno Electric.',
    to: '/sectors/indian-transformer',
  },
  {
    id: 'industrials',
    label: 'Industrials',
    sub: 'Machinery · Electrical',
    x: 22,
    y: 112,
    w: 146,
    h: 50,
    status: 'planned',
    summary: 'Official market-taxonomy home (GICS 20104020) for electrical equipment and factory machinery.',
  },
  {
    id: 'automotive',
    label: 'Automotive',
    sub: 'OEMs · EVs · Parts',
    x: 374,
    y: 112,
    w: 146,
    h: 50,
    status: 'planned',
    summary: 'Connects with power grids through EV charging, power electronics, and battery supply chains.',
  },
  {
    id: 'finance',
    label: 'Banking & Finance',
    sub: 'Credit · Infrastructure',
    x: 42,
    y: 214,
    w: 152,
    h: 50,
    status: 'planned',
    summary: 'Finances utility capex, manufacturing plants, and working capital cycles across sectors.',
  },
  {
    id: 'pharma',
    label: 'Pharmaceuticals',
    sub: 'APIs · Formulations',
    x: 206,
    y: 226,
    w: 132,
    h: 48,
    status: 'planned',
    summary: 'Regulated chemistry, cleanroom manufacturing, and global generic export businesses.',
  },
  {
    id: 'tech',
    label: 'Technology',
    sub: 'Cloud · Data Centres',
    x: 350,
    y: 214,
    w: 148,
    h: 50,
    status: 'planned',
    summary: 'Major new power demand driver via AI data centres, smart metering, and grid automation.',
  },
];

const ECO_LINKS: Array<[string, string, boolean]> = [
  ['energy', 'industrials', true],
  ['energy', 'automotive', false],
  ['energy', 'tech', true],
  ['energy', 'finance', false],
  ['industrials', 'finance', false],
  ['industrials', 'pharma', false],
  ['tech', 'automotive', false],
];

export function EcosystemHeroVisual() {
  const [selectedId, setSelectedId] = useState<string>('energy');
  const active = ECO_NODES.find((n) => n.id === selectedId) ?? ECO_NODES[0];
  const nodeMap = new Map(ECO_NODES.map((n) => [n.id, n]));

  return (
    <div className="ix-ecosystem-card" aria-label="Interactive business ecosystem map">
      <div className="ix-ecosystem-head">
        <span className="ix-ecosystem-label">Interconnected Business Ecosystem</span>
        <span className="claim-badge claim-fact">Interactive</span>
      </div>

      <svg
        viewBox="0 0 542 292"
        role="img"
        aria-label="Diagram showing how Energy and Power connects with Industrials, Automotive, Banking and Finance, Pharmaceuticals, and Technology"
        style={{ width: '100%', height: 'auto' }}
      >
        <defs>
          <radialGradient id="ecoGlow" cx="50%" cy="32%" r="55%">
            <stop offset="0%" stopColor="#d9ebe0" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#f7f7f4" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect x="0" y="0" width="542" height="292" rx="10" fill="url(#ecoGlow)" />

        {/* Connection lines */}
        {ECO_LINKS.map(([fromId, toId, primary]) => {
          const from = nodeMap.get(fromId);
          const to = nodeMap.get(toId);
          if (!from || !to) return null;
          const x1 = from.x + from.w / 2;
          const y1 = from.y + from.h / 2;
          const x2 = to.x + to.w / 2;
          const y2 = to.y + to.h / 2;
          const isHighlighted = selectedId === fromId || selectedId === toId;
          return (
            <line
              key={`${fromId}-${toId}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={isHighlighted ? '#133c2e' : primary ? '#6f9681' : '#cbd0c7'}
              strokeWidth={isHighlighted ? 2.2 : 1.4}
              className={isHighlighted ? 'flow-dash-animated' : undefined}
              opacity={isHighlighted ? 0.95 : 0.72}
            />
          );
        })}

        {/* Sector nodes */}
        {ECO_NODES.map((node) => {
          const isSelected = node.id === selectedId;
          const isLive = node.status === 'published';
          return (
            <g
              key={node.id}
              className="ix-eco-node"
              role="button"
              tabIndex={0}
              aria-label={`Inspect ${node.label}`}
              onClick={() => setSelectedId(node.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedId(node.id);
                }
              }}
            >
              <rect
                x={node.x}
                y={node.y}
                width={node.w}
                height={node.h}
                rx="10"
                fill={isLive ? (isSelected ? '#133c2e' : '#e6f1eb') : isSelected ? '#eef2ee' : '#ffffff'}
                stroke={isSelected ? '#133c2e' : isLive ? '#5e8e74' : '#c9cec5'}
                strokeWidth={isSelected ? 2 : 1.3}
              />
              <text
                x={node.x + node.w / 2}
                y={node.y + 22}
                textAnchor="middle"
                fontFamily="Plus Jakarta Sans, Inter, sans-serif"
                fontSize="12"
                fontWeight="700"
                fill={isLive && isSelected ? '#ffffff' : '#141c18'}
              >
                {node.label}
              </text>
              <text
                x={node.x + node.w / 2}
                y={node.y + 39}
                textAnchor="middle"
                fontFamily="IBM Plex Mono, monospace"
                fontSize="9.2"
                fill={isLive && isSelected ? '#d4e8dc' : '#55615b'}
              >
                {node.sub}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="ix-ecosystem-caption">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div>
            <strong>{active.label}:</strong> {active.summary}
          </div>
          {active.to && (
            <Link to={active.to} className="ix-sector-action">
              Open guide <ArrowRight size={13} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
