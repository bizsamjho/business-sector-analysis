import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, MapPin, Server, Zap } from 'lucide-react';
import '../../styles/dataCentreSection.css';

type LayerId = 'operators' | 'power-epc' | 'cooling-ups';

interface LayerInfo {
  id: LayerId;
  label: string;
  headline: string;
  whyItMatters: string;
  players: { name: string; note: string }[];
  watchFor: string;
  accent: string;
}

const DC_LAYERS: LayerInfo[] = [
  {
    id: 'operators',
    label: 'Data Centre Operators',
    headline: 'Landlords selling reliable space, power, and cooling',
    whyItMatters:
      'Think of them like high-tech hotels for cloud and AI servers — global giants (AWS, Microsoft, Google) sign multi-year leases so operators earn steady rent.',
    players: [
      { name: 'STT GDC India', note: 'One of India’s largest footprints (STT + Tata Comm)' },
      { name: 'AdaniConneX', note: 'Green hyperscale campuses tied to Adani power' },
      { name: 'CtrlS & Yotta', note: 'Tier-4 & ultra-large sovereign AI parks' },
      { name: 'Nxtra by Airtel', note: 'Backed by Airtel’s nationwide fibre network' },
    ],
    watchFor: 'Pre-leased capacity vs. speculative builds, plus long-term 24×7 clean power tie-ups.',
    accent: 'var(--chart-1)',
  },
  {
    id: 'power-epc',
    label: 'Power, Grid & EPC',
    headline: 'The picks & shovels wired up before a single server plugs in',
    whyItMatters:
      'AI racks need 30–80 kW+ each — far more than old servers. Every new campus instantly sparks orders for substations, transformers, cables, and backup generators.',
    players: [
      { name: 'Techno Electric', note: 'Builds substations + develops its own data centres' },
      { name: 'Apar Industries', note: 'Heavy-duty cables handling dense power loads' },
      { name: 'Kirloskar Oil Engines', note: 'Massive backup diesel gensets for uptime' },
      { name: 'Power Grid / OEMs', note: 'High-voltage lines feeding hyperscale campuses' },
    ],
    watchFor: 'Order-book visibility, working capital cycles, and transformer/substation delivery speed.',
    accent: 'var(--chart-2)',
  },
  {
    id: 'cooling-ups',
    label: 'UPS & Cooling',
    headline: 'Keeping AI chips alive through heat and micro-outages',
    whyItMatters:
      'Even a 1-second flicker crashes AI training. UPS units (~30% of DC power spend) bridge gaps instantaneously, while liquid cooling replaces fans for hot GPU clusters.',
    players: [
      { name: 'Vertiv & Global Leaders', note: 'Precision thermal management & rack cooling' },
      { name: 'Modular UPS Makers', note: 'Lithium-ion / flywheel zero-gap power backup' },
      { name: 'Liquid Cooling Vendors', note: 'Direct-to-chip & immersion cooling architectures' },
    ],
    watchFor: 'India’s DC UPS market is growing faster than global averages (toward ~$700M by 2030).',
    accent: 'var(--chart-3)',
  },
];

interface HubInfo {
  id: string;
  city: string;
  share: string;
  edge: string;
  constraint: string;
}

const INDIA_DC_HUBS: HubInfo[] = [
  {
    id: 'mumbai',
    city: 'Mumbai / Navi Mumbai',
    share: '>50% share',
    edge: 'Financial capital + primary international subsea cable landings.',
    constraint: 'Tight land & power availability pushing builds into outer corridors.',
  },
  {
    id: 'chennai',
    city: 'Chennai',
    share: 'Top-2 hub',
    edge: 'Subsea cables to SE Asia give low-latency global traffic routing.',
    constraint: 'Coastal weather resilience and cooling water efficiency.',
  },
  {
    id: 'hyderabad',
    city: 'Hyderabad',
    share: 'Fast-rising inland',
    edge: 'Aggressive state DC policies, strong fibre & steady grid power.',
    constraint: 'No direct subsea landing — relies on inland fibre backhaul.',
  },
  {
    id: 'emerging',
    city: 'Noida · Bengaluru · Pune · Vizag',
    share: 'Next wave',
    edge: 'Edge compute, enterprise cloud & coastal expansion nodes.',
    constraint: 'Multi-year grid substation upgrades needed to match AI loads.',
  },
];

/** Animated, visual-first Data Centre & AI Power Demand section for Energy & Power. */
export function DataCentrePowerSection() {
  const [layerId, setLayerId] = useState<LayerId>('power-epc');
  const [hubId, setHubId] = useState<string>('mumbai');

  const activeLayer = DC_LAYERS.find((l) => l.id === layerId) ?? DC_LAYERS[1];
  const activeHub = INDIA_DC_HUBS.find((h) => h.id === hubId) ?? INDIA_DC_HUBS[0];

  return (
    <motion.section
      id="ep-data-centres"
      className="ep-section dc-section"
      aria-labelledby="dc-title"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.42 }}
    >
      <div className="dc-shell">
        <div className="dc-hero-grid">
          <div className="dc-copy">
            <span className="ep-eyebrow">
              <Cpu size={13} aria-hidden="true" />
              New Demand Engine · Data Centres &amp; AI Power
            </span>
            <h2 id="dc-title">Every AI Query Runs on Electricity — Not Just Chips</h2>
            <p className="dc-lead">
              India’s data centres are scaling from roughly <strong>1.5–1.8 GW</strong> today toward{' '}
              <strong>8–12 GW by 2030</strong> (backed by $70B–$100B+ in commitments). That turns
              server parks into one of the fastest-growing new customers for India’s power grid,
              transformers, clean PPAs, and future SMRs.
            </p>

            {/* 3-stat milestone strip */}
            <div className="dc-kpi-row">
              <div className="dc-kpi">
                <span className="ep-kpi-label">Operational Today</span>
                <strong>~1.5–1.8 GW</strong>
                <small>Up from ~375 MW in 2020</small>
              </div>
              <div className="dc-kpi is-accent">
                <span className="ep-kpi-label">2030 Projection</span>
                <strong>8–12 GW</strong>
                <small>~40–45 TWh power draw</small>
              </div>
              <div className="dc-kpi">
                <span className="ep-kpi-label">CEA FY32 Grid Plan</span>
                <strong>13.5–26+ GW</strong>
                <small>Incremental AI/DC load</small>
              </div>
            </div>
          </div>

          {/* Animated Power-to-AI-Rack SVG */}
          <div className="dc-visual-box" aria-hidden="true">
            <svg viewBox="0 0 320 220" className="dc-svg" role="presentation">
              <line x1="60" y1="60" x2="260" y2="60" className="dc-flow-wire" />
              <line x1="260" y1="60" x2="260" y2="160" className="dc-flow-wire is-gold" />
              <line x1="260" y1="160" x2="60" y2="160" className="dc-flow-wire is-blue" />

              <rect x="18" y="34" width="96" height="52" rx="10" className="dc-node" />
              <text x="66" y="57" textAnchor="middle" className="dc-node-title">24×7 GRID</text>
              <text x="66" y="72" textAnchor="middle" className="dc-node-sub">RE + BESS + SMR</text>

              <rect x="206" y="34" width="96" height="52" rx="10" className="dc-node" />
              <text x="254" y="57" textAnchor="middle" className="dc-node-title">SUBSTATION</text>
              <text x="254" y="72" textAnchor="middle" className="dc-node-sub">Transformers</text>

              <rect x="206" y="134" width="96" height="52" rx="10" className="dc-node" />
              <text x="254" y="157" textAnchor="middle" className="dc-node-title">UPS / BACKUP</text>
              <text x="254" y="172" textAnchor="middle" className="dc-node-sub">Zero-gap power</text>

              <rect x="18" y="134" width="96" height="52" rx="10" className="dc-node is-rack" />
              <text x="66" y="157" textAnchor="middle" className="dc-node-title">AI RACKS</text>
              <text x="66" y="172" textAnchor="middle" className="dc-node-sub">30–80 kW/rack</text>

              {/* Animated power pulse dot */}
              <circle r="4" fill="var(--chart-1)" className="dc-orb">
                <animateMotion dur="3.2s" repeatCount="indefinite" path="M 60 60 L 260 60 L 260 160 L 60 160" />
              </circle>
            </svg>
          </div>
        </div>

        {/* Interactive Value-Chain Layer Switcher */}
        <div className="dc-panel">
          <div className="gi-head" style={{ alignItems: 'center' }}>
            <div>
              <span className="gi-mini-label">
                <Server size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} aria-hidden="true" />
                Who Makes Money From Data Centres
              </span>
              <h3 style={{ margin: '2px 0 0', fontFamily: 'var(--font-serif)', fontSize: '1.22rem' }}>
                Three Layers Turning AI Compute Into Power Revenue
              </h3>
            </div>
            <div className="gi-pill-row" role="tablist" aria-label="Data centre ecosystem layer">
              {DC_LAYERS.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  role="tab"
                  aria-selected={layerId === l.id}
                  className={`gi-pill ${layerId === l.id ? 'is-active' : ''}`}
                  onClick={() => setLayerId(l.id)}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            key={activeLayer.id}
            initial={{ opacity: 0.45, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="dc-layer-card"
            style={{ borderLeftColor: activeLayer.accent }}
          >
            <strong>{activeLayer.headline}</strong>
            <p className="dc-small">{activeLayer.whyItMatters}</p>
            <div className="dc-player-grid">
              {activeLayer.players.map((p) => (
                <div key={p.name} className="dc-player-chip">
                  <strong>{p.name}</strong>
                  <small>{p.note}</small>
                </div>
              ))}
            </div>
            <p className="dc-watch">
              <Zap size={13} aria-hidden="true" /> <strong>What to watch:</strong> {activeLayer.watchFor}
            </p>
          </motion.div>
        </div>

        {/* Interactive India Data Centre Hubs */}
        <div className="dc-panel">
          <div className="gi-head" style={{ alignItems: 'center' }}>
            <span className="gi-mini-label">
              <MapPin size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} aria-hidden="true" />
              Where India’s Capacity Sits · Click a hub
            </span>
            <div className="gi-pill-row" role="tablist" aria-label="India data centre hubs">
              {INDIA_DC_HUBS.map((h) => (
                <button
                  key={h.id}
                  type="button"
                  role="tab"
                  aria-selected={hubId === h.id}
                  className={`gi-pill ${hubId === h.id ? 'is-active' : ''}`}
                  onClick={() => setHubId(h.id)}
                >
                  {h.city.split(' / ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="dc-hub-strip">
            <div>
              <span className="ep-kpi-label">{activeHub.share}</span>
              <strong style={{ display: 'block', fontSize: '1.05rem', marginTop: 2 }}>{activeHub.city}</strong>
            </div>
            <div>
              <span className="ep-kpi-label">Why It Wins</span>
              <p className="dc-small" style={{ marginTop: 2 }}>{activeHub.edge}</p>
            </div>
            <div>
              <span className="ep-kpi-label">Main Bottleneck</span>
              <p className="dc-small" style={{ marginTop: 2 }}>{activeHub.constraint}</p>
            </div>
          </div>
        </div>

        <p className="gi-source-line">
          Sources: PIB / CEA transmission planning, Wood Mackenzie, CRISIL, Mordor Intelligence &amp;
          MarketsandMarkets (2025–2026 estimates). Projections are industry forecasts, not guarantees.
        </p>
      </div>
    </motion.section>
  );
}
