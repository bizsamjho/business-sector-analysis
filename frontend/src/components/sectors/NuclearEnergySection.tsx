import { useState } from 'react';
import { motion } from 'framer-motion';
import { Atom, Globe2, ShieldAlert, Sparkles } from 'lucide-react';
import '../../styles/nuclearSection.css';

type ReactorId = 'phwr' | 'pwr' | 'smr';

interface ReactorSpec {
  id: ReactorId;
  shortName: string;
  fullName: string;
  fuel: string;
  buildTime: string;
  capex: string;
  bestFor: string;
  whyItMatters: string;
  tradeOff: string;
  accent: string;
}

const REACTORS: ReactorSpec[] = [
  {
    id: 'phwr',
    shortName: 'PHWR',
    fullName: 'Pressurized Heavy Water Reactor (India’s Backbone)',
    fuel: 'Natural uranium + heavy water',
    buildTime: '7–10+ years',
    capex: 'Very High',
    bestFor: 'Steady 24×7 national baseload power',
    whyItMatters:
      'Built indigenously after global sanctions cut India off from enriched fuel. Runs on unenriched uranium — letting India stay more self-reliant.',
    tradeOff: 'Heavy water is expensive to make and sites still take nearly a decade to finish.',
    accent: 'var(--chart-2)',
  },
  {
    id: 'pwr',
    shortName: 'PWR / LWR',
    fullName: 'Pressurized Water Reactor (Global Workhorse)',
    fuel: 'Enriched uranium (U-235) + normal water',
    buildTime: '8–12+ years',
    capex: 'Very High',
    bestFor: 'Giant multi-GW coastal power stations',
    whyItMatters:
      'The world’s most widely used reactor design — uses ordinary water as both coolant and moderator.',
    tradeOff: 'Needs enriched uranium, controlled globally by only a handful of countries and firms.',
    accent: 'var(--chart-3)',
  },
  {
    id: 'smr',
    shortName: 'SMR',
    fullName: 'Small Modular Reactor (The Big Bet)',
    fuel: 'Low-enriched uranium (factory-sealed modules)',
    buildTime: '3–5 years (targeted)',
    capex: 'Lower per unit',
    bestFor: 'Old coal sites, factories & AI data centres',
    whyItMatters:
      'Built like LEGO blocks inside a factory and shipped to site — cutting delays and upfront shock. India aims for 5+ homegrown SMRs by the early 2030s.',
    tradeOff: 'Still early globally — commercial scale and licensing rules are being tested right now.',
    accent: 'var(--chart-1)',
  },
];

const ENRICHMENT_PLAYERS = [
  { name: 'Rosatom', country: 'Russia', note: 'Largest global uranium enrichment supplier' },
  { name: 'CNNC', country: 'China', note: 'Fast-scaling state-backed nuclear fuel giant' },
  { name: 'Urenco', country: 'Europe', note: 'UK–Germany–Netherlands centrifuge consortium' },
  { name: 'Orano', country: 'France', note: 'Major Western enrichment & recycling leader' },
];

const INTERESTED_GROUPS = [
  { name: 'NPCIL', role: 'Current Operator', note: 'Runs India’s existing 8.78 GW fleet' },
  { name: 'NTPC', role: 'PSU Expansion', note: 'Pushing nuclear JVs to replace aging coal' },
  { name: 'Tata Power / Adani / Reliance / JSW', role: 'Private Interest', note: 'Eyeing SMRs & captive clean baseload for industry' },
];

/** Animated, visual-first deep dive on India's Nuclear Energy sector (reference: Markets by Zerodha Hindi). */
export function NuclearEnergySection() {
  const [reactorId, setReactorId] = useState<ReactorId>('smr');
  const active = REACTORS.find((r) => r.id === reactorId) ?? REACTORS[2];

  return (
    <motion.section
      id="ep-nuclear"
      className="ep-section nuc-section"
      aria-labelledby="nuc-title"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.42 }}
    >
      <div className="nuc-shell">
        {/* Top editorial row + animated orbital SVG */}
        <div className="nuc-hero-grid">
          <div className="nuc-copy">
            <span className="ep-eyebrow">
              <Atom size={13} aria-hidden="true" />
              Deep Dive · India’s Nuclear Comeback
            </span>
            <h2 id="nuc-title">8.78 GW Today → 100 GW by 2047: Why Nuclear Is Back in the Spotlight</h2>
            <p className="nuc-lead">
              Solar is cheap by day, coal burns every night. Nuclear sits quietly in the middle:
              massive zero-carbon power running 24×7 from a tiny patch of land. The catch? Building
              a reactor is one of the toughest, slowest, and most geopolitical businesses on Earth.
            </p>

            {/* Animated 3-milestone target track */}
            <div className="nuc-track" aria-label="India nuclear capacity roadmap">
              <div className="nuc-milestone">
                <span className="ep-kpi-label">Today (Nov 2026)</span>
                <strong>8.78 GW</strong>
                <small>~1.5% of total grid</small>
              </div>
              <div className="nuc-rail" aria-hidden="true">
                <span className="nuc-pulse-orb" />
              </div>
              <div className="nuc-milestone">
                <span className="ep-kpi-label">Early 2030s Goal</span>
                <strong>5+ SMRs</strong>
                <small>Factory-built modules</small>
              </div>
              <div className="nuc-rail" aria-hidden="true">
                <span className="nuc-pulse-orb is-delay" />
              </div>
              <div className="nuc-milestone is-goal">
                <span className="ep-kpi-label">2047 Mission</span>
                <strong>100 GW</strong>
                <small>11× scale-up target</small>
              </div>
            </div>
          </div>

          {/* Crisp Animated Atom-to-Grid SVG */}
          <div className="nuc-visual-box" aria-hidden="true">
            <svg viewBox="0 0 280 220" className="nuc-svg" role="presentation">
              <defs>
                <radialGradient id="nucCoreGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="var(--chart-1)" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="var(--chart-1)" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="140" cy="110" r="95" fill="url(#nucCoreGlow)" />
              <g className="nuc-orbit-group">
                <ellipse cx="140" cy="110" rx="86" ry="30" className="nuc-orbit" />
                <ellipse cx="140" cy="110" rx="86" ry="30" className="nuc-orbit is-tilt-a" />
                <ellipse cx="140" cy="110" rx="86" ry="30" className="nuc-orbit is-tilt-b" />
              </g>
              <circle cx="140" cy="110" r="22" className="nuc-core" />
              <text x="140" y="114" textAnchor="middle" className="nuc-core-label">U-235</text>
              <text x="140" y="204" textAnchor="middle" className="nuc-caption">
                24×7 Clean Baseload · Tiny Land Footprint
              </text>
            </svg>
          </div>
        </div>

        {/* Interactive Reactor Switcher: PHWR vs PWR vs SMR */}
        <div className="nuc-panel">
          <div className="gi-head" style={{ alignItems: 'center' }}>
            <div>
              <span className="gi-mini-label">Interactive Reactor Guide · Pick a technology</span>
              <h3 style={{ margin: '2px 0 0', fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>
                Why Everyone Is Talking About Small Modular Reactors (SMRs)
              </h3>
            </div>
            <div className="gi-pill-row" role="tablist" aria-label="Nuclear reactor type">
              {REACTORS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  role="tab"
                  aria-selected={reactorId === r.id}
                  className={`gi-pill ${reactorId === r.id ? 'is-active' : ''}`}
                  onClick={() => setReactorId(r.id)}
                >
                  {r.shortName}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            key={active.id}
            initial={{ opacity: 0.45, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="nuc-reactor-card"
            style={{ borderLeftColor: active.accent }}
          >
            <div className="nuc-reactor-meta">
              <strong>{active.fullName}</strong>
              <div className="nuc-stat-chips">
                <span>Fuel: <strong>{active.fuel}</strong></span>
                <span>Build: <strong>{active.buildTime}</strong></span>
                <span>CAPEX: <strong>{active.capex}</strong></span>
                <span>Best for: <strong>{active.bestFor}</strong></span>
              </div>
            </div>
            <p className="nuc-reactor-body">{active.whyItMatters}</p>
            <p className="nuc-reactor-tradeoff">
              <ShieldAlert size={14} aria-hidden="true" /> <strong>The catch:</strong> {active.tradeOff}
            </p>
          </motion.div>
        </div>

        {/* Two crisp business cards: Fuel Chokepoint + Corporate Lineup */}
        <div className="nuc-two-col">
          <div className="nuc-panel">
            <span className="gi-mini-label">
              <Globe2 size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} aria-hidden="true" />
              Fuel &amp; Geopolitics Bottleneck
            </span>
            <h3 style={{ margin: '2px 0 8px', fontFamily: 'var(--font-serif)', fontSize: '1.16rem' }}>
              Why Can’t India Just Mine Its Own Fuel?
            </h3>
            <p className="nuc-small">
              India’s domestic uranium ore (such as Jharkhand) has much lower purity than rich mines
              in Kazakhstan or Canada — making it costlier to extract. Even trickier, <strong>uranium
              enrichment</strong> is tightly guarded by just four global players:
            </p>
            <div className="nuc-chip-grid">
              {ENRICHMENT_PLAYERS.map((p) => (
                <div key={p.name} className="nuc-mini-card">
                  <strong>{p.name}</strong>
                  <span>{p.country}</span>
                  <small>{p.note}</small>
                </div>
              ))}
            </div>
            <p className="nuc-small" style={{ marginTop: 10 }}>
              <strong>Long-term wildcard:</strong> After facing decades of post-1968 NPT embargoes,
              India built a multi-stage plan aimed at eventually unlocking its huge <strong>thorium</strong> reserves.
            </p>
          </div>

          <div className="nuc-panel">
            <span className="gi-mini-label">
              <Sparkles size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} aria-hidden="true" />
              Who’s Building &amp; Watching
            </span>
            <h3 style={{ margin: '2px 0 8px', fontFamily: 'var(--font-serif)', fontSize: '1.16rem' }}>
              From State Monopoly Toward Private Partnerships
            </h3>
            <p className="nuc-small">
              For decades, only the government ran reactors. With India’s 2047 clean-baseload push,
              major industrial groups are actively exploring JVs and SMRs:
            </p>
            <div className="nuc-list">
              {INTERESTED_GROUPS.map((g) => (
                <div key={g.name} className="nuc-list-row">
                  <div>
                    <strong>{g.name}</strong>
                    <small>{g.note}</small>
                  </div>
                  <span className="vs-badge">{g.role}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="gi-source-line">
          Sources: CEA / DAE official installed capacity (`8.78 GW`, Nov 30, 2026); conceptual &amp;
          policy context informed by{' '}
          <a
            href="https://youtu.be/4ncpztyCnQw"
            target="_blank"
            rel="noreferrer"
            className="ep-source-link"
          >
            Markets by Zerodha Hindi — India’s Nuclear Energy Sector
          </a>
          . Targets are announced policy goals, not guaranteed outcomes.
        </p>
      </div>
    </motion.section>
  );
}
