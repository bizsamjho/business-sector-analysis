import { useState } from 'react';
import { CalendarClock, DollarSign, GitFork, SlidersHorizontal } from 'lucide-react';
import {
  Bar,
  BarChart,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export interface CurrencyFinancingItem {
  label: string;
  exposureLevel: 'High' | 'Moderate' | 'Low';
  detail: string;
  whoFeelsIt: string;
}

export interface TimelineEvent {
  date: string;
  category: 'Policy' | 'Trade' | 'Commodity' | 'Milestone';
  title: string;
  summary: string;
  affected: string;
  source: string;
}

export interface DependencyNodeCompany {
  id: string;
  name: string;
  segment: string;
  commodities: string[];
  countries: string[];
  riskEvents: string[];
  note: string;
}

export interface ScenarioArchetype {
  name: string;
  baseMarginPct: number;
  /** Illustrative sensitivity: margin bps change per +10% commodity price. */
  commoditySensBps: number;
  /** Illustrative sensitivity: margin bps change per +5% USD/INR depreciation. */
  fxSensBps: number;
  /** Illustrative sensitivity: margin bps change per +10% volume change. */
  demandSensBps: number;
  /** Illustrative sensitivity: margin/PAT bps change per +100 bps interest rate rise. */
  rateSensBps: number;
}

/* 1. Currency & Financing Exposure Grid */
export function CurrencyFinancingSection({
  id,
  eyebrow,
  title,
  subtitle,
  items,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  items: CurrencyFinancingItem[];
}) {
  return (
    <section id={id} className="gi-section" aria-labelledby={`${id}-heading`}>
      <div className="gi-head">
        <div>
          <span className="gi-eyebrow">
            <DollarSign size={13} aria-hidden="true" /> {eyebrow}
          </span>
          <h2 id={`${id}-heading`}>{title}</h2>
          <p className="gi-sub">{subtitle}</p>
        </div>
        <span className="claim-badge claim-interpretation">Macro Lens</span>
      </div>

      <div className="gi-comm-grid">
        {items.map((item) => (
          <div key={item.label} className="gi-panel" style={{ gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <strong style={{ color: 'var(--text-primary)', fontSize: '0.96rem' }}>
                {item.label}
              </strong>
              <span
                className={`gi-tag is-${
                  item.exposureLevel === 'High'
                    ? 'risk'
                    : item.exposureLevel === 'Moderate'
                      ? 'warn'
                      : 'good'
                }`}
              >
                {item.exposureLevel}
              </span>
            </div>
            <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
              {item.detail}
            </p>
            <p className="gi-source-line">
              <strong>Most affected:</strong> {item.whoFeelsIt}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

/* 2. Interactive Company → Commodity → Country → Risk Dependency Map */
export function CompanyDependencyMap({
  id,
  eyebrow,
  title,
  subtitle,
  companies,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  companies: DependencyNodeCompany[];
}) {
  const [selectedId, setSelectedId] = useState(companies[0].id);
  const active = companies.find((c) => c.id === selectedId) ?? companies[0];

  return (
    <section id={id} className="gi-section" aria-labelledby={`${id}-heading`}>
      <div className="gi-head">
        <div>
          <span className="gi-eyebrow">
            <GitFork size={13} aria-hidden="true" /> {eyebrow}
          </span>
          <h2 id={`${id}-heading`}>{title}</h2>
          <p className="gi-sub">{subtitle}</p>
        </div>
        <span className="claim-badge claim-interpretation">Interactive Map</span>
      </div>

      <div className="gi-pill-row" role="tablist" aria-label="Select company dependency profile">
        {companies.map((c) => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={c.id === selectedId}
            className={`gi-pill ${c.id === selectedId ? 'is-active' : ''}`}
            onClick={() => setSelectedId(c.id)}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="gi-dep-map" role="tabpanel" aria-label={`${active.name} dependency network`}>
        <div className="gi-dep-col">
          <span className="gi-mini-label">Key Countries</span>
          {active.countries.map((country) => (
            <div key={country} className="gi-dep-node is-country">
              {country}
            </div>
          ))}
        </div>

        <div className="gi-dep-col">
          <span className="gi-mini-label">Commodities / Inputs</span>
          {active.commodities.map((comm) => (
            <div key={comm} className="gi-dep-node is-comm">
              {comm}
            </div>
          ))}
        </div>

        <div className="gi-dep-center">
          <span className="gi-mini-label">{active.segment}</span>
          <strong>{active.name}</strong>
          <small>{active.note}</small>
        </div>

        <div className="gi-dep-col">
          <span className="gi-mini-label">Global / Policy Triggers</span>
          {active.riskEvents.map((ev) => (
            <div key={ev} className="gi-dep-node is-event">
              {ev}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 3. Interactive What-If Scenario Simulator (Illustrative Assumptions Only) */
export function WhatIfScenarioSimulator({
  id,
  eyebrow,
  title,
  subtitle,
  archetypes,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  archetypes: ScenarioArchetype[];
}) {
  const [commDelta, setCommDelta] = useState(10); // %
  const [fxDelta, setFxDelta] = useState(5); // % USD/INR depreciation
  const [demandDelta, setDemandDelta] = useState(0); // %
  const [rateDeltaBps, setRateDeltaBps] = useState(0); // bps

  const chartData = archetypes.map((arch) => {
    const netBps =
      (commDelta / 10) * arch.commoditySensBps +
      (fxDelta / 5) * arch.fxSensBps +
      (demandDelta / 10) * arch.demandSensBps +
      (rateDeltaBps / 100) * arch.rateSensBps;
    const projectedMargin = Number((arch.baseMarginPct + netBps / 100).toFixed(1));
    return {
      name: arch.name,
      impactBps: Math.round(netBps),
      projectedMargin,
      baseMargin: arch.baseMarginPct,
    };
  });

  return (
    <section id={id} className="gi-section" aria-labelledby={`${id}-heading`}>
      <div className="gi-head">
        <div>
          <span className="gi-eyebrow">
            <SlidersHorizontal size={13} aria-hidden="true" /> {eyebrow}
          </span>
          <h2 id={`${id}-heading`}>{title}</h2>
          <p className="gi-sub">{subtitle}</p>
        </div>
        <span className="claim-badge claim-assumption">Illustrative Stress Test</span>
      </div>

      <div className="gi-two-col">
        <div className="gi-panel">
          <div className="ep-sliders">
            <label className="ep-slider-row">
              <span>
                Commodity Price Move <strong>{commDelta > 0 ? `+${commDelta}%` : `${commDelta}%`}</strong>
              </span>
              <input
                type="range"
                min={-20}
                max={40}
                step={5}
                value={commDelta}
                onChange={(e) => setCommDelta(Number(e.target.value))}
              />
            </label>

            <label className="ep-slider-row">
              <span>
                USD/INR Depreciation <strong>+{fxDelta}%</strong>
              </span>
              <input
                type="range"
                min={0}
                max={15}
                step={1}
                value={fxDelta}
                onChange={(e) => setFxDelta(Number(e.target.value))}
              />
            </label>

            <label className="ep-slider-row">
              <span>
                Demand / Volume Change <strong>{demandDelta > 0 ? `+${demandDelta}%` : `${demandDelta}%`}</strong>
              </span>
              <input
                type="range"
                min={-15}
                max={20}
                step={5}
                value={demandDelta}
                onChange={(e) => setDemandDelta(Number(e.target.value))}
              />
            </label>

            <label className="ep-slider-row">
              <span>
                Interest Rate Move <strong>{rateDeltaBps > 0 ? `+${rateDeltaBps}` : rateDeltaBps} bps</strong>
              </span>
              <input
                type="range"
                min={-100}
                max={200}
                step={25}
                value={rateDeltaBps}
                onChange={(e) => setRateDeltaBps(Number(e.target.value))}
              />
            </label>
          </div>

          <button
            type="button"
            className="gi-pill"
            style={{ width: 'fit-content' }}
            onClick={() => {
              setCommDelta(0);
              setFxDelta(0);
              setDemandDelta(0);
              setRateDeltaBps(0);
            }}
          >
            Reset to baseline
          </button>
        </div>

        <div className="gi-panel">
          <span className="gi-mini-label">Illustrative Margin Impact (basis points, 100 bps = 1%)</span>
          <div className="gi-chart-box" role="img" aria-label="Illustrative what-if margin impact bar chart">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData} margin={{ top: 10, right: 16, left: -8, bottom: 4 }}>
                <XAxis
                  dataKey="name"
                  tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                  axisLine={{ stroke: 'var(--border-subtle)' }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <ReferenceLine y={0} stroke="var(--border-strong)" />
                <Tooltip
                  formatter={(val, _n, item) => [
                    `${Number(val) > 0 ? '+' : ''}${val} bps (est. ${item.payload.projectedMargin}% vs ${item.payload.baseMargin}% base)`,
                    'Impact',
                  ]}
                  contentStyle={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-strong)',
                    borderRadius: 10,
                    color: 'var(--text-primary)',
                  }}
                />
                <Bar dataKey="impactBps" radius={[6, 6, 0, 0]}>
                  {chartData.map((row) => (
                    <Cell key={row.name} fill={row.impactBps >= 0 ? '#22b573' : '#f28b82'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="gi-source-line">
            Strictly illustrative linear sensitivity — not an actual company earnings forecast.
          </p>
        </div>
      </div>
    </section>
  );
}

/* 4. Chronological Policy, Trade & Commodity Shock Timeline */
export function IndustryTimelineSection({
  id,
  eyebrow,
  title,
  subtitle,
  events,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  events: TimelineEvent[];
}) {
  return (
    <section id={id} className="gi-section" aria-labelledby={`${id}-heading`}>
      <div className="gi-head">
        <div>
          <span className="gi-eyebrow">
            <CalendarClock size={13} aria-hidden="true" /> {eyebrow}
          </span>
          <h2 id={`${id}-heading`}>{title}</h2>
          <p className="gi-sub">{subtitle}</p>
        </div>
      </div>

      <div className="gi-timeline">
        {events.map((ev) => (
          <article key={`${ev.date}-${ev.title}`} className="gi-timeline-item">
            <div className="gi-timeline-dot" aria-hidden="true" />
            <div className="gi-timeline-meta">
              <span className="gi-timeline-date">{ev.date}</span>
              <span className="gi-tag is-warn">{ev.category}</span>
            </div>
            <h3>{ev.title}</h3>
            <p>{ev.summary}</p>
            <div className="gi-timeline-foot">
              <span><strong>Affects:</strong> {ev.affected}</span>
              <span className="gi-source-line">Source: {ev.source}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
