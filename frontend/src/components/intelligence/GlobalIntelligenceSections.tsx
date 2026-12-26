import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronRight,
  Globe2,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import '../../styles/globalIntel.css';

export interface TradeStatKpi {
  label: string;
  value: string;
  note: string;
  tone?: 'default' | 'risk' | 'positive';
}

export interface DependencyBarItem {
  name: string;
  importPct: number;
  topSources: string;
  riskLevel: 'critical' | 'high' | 'moderate';
}

export interface TradeCorridorItem {
  country: string;
  goods: string;
  direction: 'import' | 'export';
  shareNote: string;
}

export interface CommodityIntelItem {
  id: string;
  name: string;
  category: string;
  whyNeeded: string;
  globalProducers: string;
  indiaAvailability: string;
  importDependency: string;
  majorSources: string;
  concentration: 'Very High' | 'High' | 'Moderate';
  passThrough: 'High' | 'Partial' | 'Low';
  priceShockImpact: string;
  mostAffected: string;
}

export interface ShockChainItem {
  id: string;
  title: string;
  triggerType: string;
  steps: { label: string; detail: string }[];
  affectedSegments: string;
  mitigation: string;
}

export interface CompanyExposureRow {
  companyOrGroup: string;
  segment: string;
  commodityExposure: string;
  importDependency: string;
  exportExposure: string;
  pricingPower: 'High' | 'Moderate' | 'Low';
  note: string;
}

/* 1. Global Trade & Country Dependency Map */
export function GlobalTradeDependencySection({
  id,
  eyebrow,
  title,
  subtitle,
  sourceNote,
  kpis,
  dependencies,
  corridors,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  sourceNote: string;
  kpis: TradeStatKpi[];
  dependencies: DependencyBarItem[];
  corridors: TradeCorridorItem[];
}) {
  const imports = corridors.filter((c) => c.direction === 'import');
  const exports = corridors.filter((c) => c.direction === 'export');

  const barColor = (level: DependencyBarItem['riskLevel']) =>
    level === 'critical' ? '#f28b82' : level === 'high' ? '#d9a04a' : '#22b573';

  return (
    <section id={id} className="gi-section" aria-labelledby={`${id}-heading`}>
      <div className="gi-head">
        <div>
          <span className="gi-eyebrow">
            <Globe2 size={13} aria-hidden="true" /> {eyebrow}
          </span>
          <h2 id={`${id}-heading`}>{title}</h2>
          <p className="gi-sub">{subtitle}</p>
        </div>
        <span className="claim-badge claim-fact">Verified Trade Context</span>
      </div>

      {/* KPI Strip */}
      <div className="gi-kpi-strip">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className={`gi-kpi ${kpi.tone ? `is-${kpi.tone}` : ''}`}
          >
            <span className="gi-mini-label">{kpi.label}</span>
            <strong>{kpi.value}</strong>
            <small>{kpi.note}</small>
          </div>
        ))}
      </div>

      <div className="gi-two-col">
        {/* Import Dependency % Bar Chart */}
        <div className="gi-panel">
          <div className="gi-panel-head">
            <span className="gi-mini-label">Import Dependency by Input / Material (%)</span>
            <p className="gi-panel-note">
              Red: Critical (&gt;75%) · Amber: High (35–75%) · Green: Moderate (&lt;35%)
            </p>
          </div>
          <div
            className="gi-chart-box"
            role="img"
            aria-label="Import dependency percentage bar chart"
          >
            <ResponsiveContainer width="100%" height={Math.max(240, dependencies.length * 42)}>
              <BarChart
                data={dependencies}
                layout="vertical"
                margin={{ top: 4, right: 20, left: 10, bottom: 4 }}
              >
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  unit="%"
                  tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
                  axisLine={{ stroke: 'var(--border-subtle)' }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={132}
                  tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(val, _name, item) => [
                    `${val}% imported (${item.payload.topSources})`,
                    'Dependency',
                  ]}
                  contentStyle={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-strong)',
                    borderRadius: 10,
                    color: 'var(--text-primary)',
                  }}
                />
                <Bar dataKey="importPct" radius={[0, 6, 6, 0]}>
                  {dependencies.map((d) => (
                    <Cell key={d.name} fill={barColor(d.riskLevel)} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Visual India Trade Hub Diagram */}
        <div className="gi-panel">
          <div className="gi-panel-head">
            <span className="gi-mini-label">Global Trade Corridors · Imports &amp; Exports</span>
            <p className="gi-panel-note">Where India sources key inputs vs. where it sells</p>
          </div>

          <div className="gi-corridor-hub">
            <div className="gi-corridor-col">
              <span className="gi-dir-label is-import">← Imports Into India</span>
              {imports.map((item) => (
                <div key={`in-${item.country}`} className="gi-corridor-node is-import">
                  <div className="gi-corridor-top">
                    <strong>{item.country}</strong>
                    <span>{item.shareNote}</span>
                  </div>
                  <small>{item.goods}</small>
                </div>
              ))}
            </div>

            <div className="gi-india-core" aria-hidden="true">
              <span>INDIA</span>
              <small>Trade Hub</small>
            </div>

            <div className="gi-corridor-col">
              <span className="gi-dir-label is-export">Exports From India →</span>
              {exports.map((item) => (
                <div key={`out-${item.country}`} className="gi-corridor-node is-export">
                  <div className="gi-corridor-top">
                    <strong>{item.country}</strong>
                    <span>{item.shareNote}</span>
                  </div>
                  <small>{item.goods}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <p className="gi-source-line">{sourceNote}</p>
    </section>
  );
}

/* 2. Commodity & Raw-Material Profitability Impact Explorer */
export function CommodityImpactSection({
  id,
  eyebrow,
  title,
  subtitle,
  commodities,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  commodities: CommodityIntelItem[];
}) {
  const [selectedId, setSelectedId] = useState(commodities[0].id);
  const active = commodities.find((c) => c.id === selectedId) ?? commodities[0];

  const passPct =
    active.passThrough === 'High' ? 88 : active.passThrough === 'Partial' ? 54 : 24;

  return (
    <section id={id} className="gi-section" aria-labelledby={`${id}-heading`}>
      <div className="gi-head">
        <div>
          <span className="gi-eyebrow">
            <TrendingUp size={13} aria-hidden="true" /> {eyebrow}
          </span>
          <h2 id={`${id}-heading`}>{title}</h2>
          <p className="gi-sub">{subtitle}</p>
        </div>
      </div>

      <div className="gi-pill-row" role="tablist" aria-label="Select commodity">
        {commodities.map((c) => (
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

      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
          className="gi-commodity-board"
          role="tabpanel"
          aria-label={`${active.name} impact analysis`}
        >
          <div className="gi-comm-head">
            <div>
              <span className="gi-mini-label">{active.category}</span>
              <h3>{active.name}</h3>
              <p>{active.whyNeeded}</p>
            </div>

            <div className="gi-comm-badges">
              <div>
                <span className="gi-mini-label">Supply Concentration</span>
                <strong className={`gi-tag is-${active.concentration === 'Very High' ? 'risk' : 'warn'}`}>
                  {active.concentration}
                </strong>
              </div>
              <div>
                <span className="gi-mini-label">Cost Pass-Through Power</span>
                <strong className={`gi-tag is-${active.passThrough === 'High' ? 'good' : active.passThrough === 'Partial' ? 'warn' : 'risk'}`}>
                  {active.passThrough}
                </strong>
                <div className="gi-meter" aria-hidden="true">
                  <div style={{ width: `${passPct}%` }} />
                </div>
              </div>
            </div>
          </div>

          <div className="gi-comm-grid">
            <div>
              <span className="gi-mini-label">Global Producers</span>
              <p>{active.globalProducers}</p>
            </div>
            <div>
              <span className="gi-mini-label">India Domestic Availability</span>
              <p>{active.indiaAvailability}</p>
            </div>
            <div>
              <span className="gi-mini-label">Import Dependency &amp; Sources</span>
              <p>
                <strong>{active.importDependency}</strong> — {active.majorSources}
              </p>
            </div>
            <div>
              <span className="gi-mini-label">Most Exposed Businesses</span>
              <p>{active.mostAffected}</p>
            </div>
          </div>

          <div className="gi-shock-callout">
            <span className="gi-mini-label">When Prices Spike or Supply Tightens</span>
            <p>{active.priceShockImpact}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

/* 3. Interactive Geopolitical & Trade Shock Cause-Effect Chain */
export function GeopoliticalCauseEffectSection({
  id,
  eyebrow,
  title,
  subtitle,
  shocks,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  shocks: ShockChainItem[];
}) {
  const [selectedId, setSelectedId] = useState(shocks[0].id);
  const active = shocks.find((s) => s.id === selectedId) ?? shocks[0];

  return (
    <section id={id} className="gi-section" aria-labelledby={`${id}-heading`}>
      <div className="gi-head">
        <div>
          <span className="gi-eyebrow">
            <ShieldAlert size={13} aria-hidden="true" /> {eyebrow}
          </span>
          <h2 id={`${id}-heading`}>{title}</h2>
          <p className="gi-sub">{subtitle}</p>
        </div>
        <span className="claim-badge claim-assumption">Analyst Interpretation</span>
      </div>

      <div className="gi-pill-row" role="tablist" aria-label="Select global or trade shock">
        {shocks.map((shock) => (
          <button
            key={shock.id}
            type="button"
            role="tab"
            aria-selected={shock.id === selectedId}
            className={`gi-pill ${shock.id === selectedId ? 'is-active' : ''}`}
            onClick={() => setSelectedId(shock.id)}
          >
            {shock.title}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.2 }}
          className="gi-chain-panel"
          role="tabpanel"
          aria-label={`${active.title} cause and effect chain`}
        >
          <div className="gi-chain-meta">
            <span className="gi-mini-label">{active.triggerType}</span>
            <h3>{active.title}</h3>
          </div>

          <div className="gi-domino-row">
            {active.steps.map((step, idx) => (
              <div key={step.label} className="gi-domino-wrap">
                <div className={`gi-domino ${idx === active.steps.length - 1 ? 'is-final' : ''}`}>
                  <span className="gi-domino-num">0{idx + 1}</span>
                  <strong>{step.label}</strong>
                  <p>{step.detail}</p>
                </div>
                {idx < active.steps.length - 1 && (
                  <ChevronRight className="gi-domino-arrow" size={18} aria-hidden="true" />
                )}
              </div>
            ))}
          </div>

          <div className="gi-chain-foot">
            <div>
              <span className="gi-mini-label">Most Affected Segments</span>
              <p>{active.affectedSegments}</p>
            </div>
            <div>
              <span className="gi-mini-label">How Strong Companies Mitigate It</span>
              <p>{active.mitigation}</p>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

/* 4. Company-Level Exposure & Pricing Power Matrix */
export function CompanyExposureMatrix({
  id,
  eyebrow,
  title,
  subtitle,
  rows,
  footerNote,
}: {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  rows: CompanyExposureRow[];
  footerNote: string;
}) {
  return (
    <section id={id} className="gi-section" aria-labelledby={`${id}-heading`}>
      <div className="gi-head">
        <div>
          <span className="gi-eyebrow">{eyebrow}</span>
          <h2 id={`${id}-heading`}>{title}</h2>
          <p className="gi-sub">{subtitle}</p>
        </div>
        <span className="claim-badge claim-interpretation">Qualitative Positioning</span>
      </div>

      <div className="gi-table-scroll">
        <table className="gi-table">
          <thead>
            <tr>
              <th>Company / Group</th>
              <th>Segment</th>
              <th>Commodity Exposure</th>
              <th>Import Dependency</th>
              <th>Export Exposure</th>
              <th>Pricing Power</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.companyOrGroup}>
                <td>
                  <strong>{row.companyOrGroup}</strong>
                  <div className="gi-cell-note">{row.note}</div>
                </td>
                <td>{row.segment}</td>
                <td>{row.commodityExposure}</td>
                <td>{row.importDependency}</td>
                <td>{row.exportExposure}</td>
                <td>
                  <span
                    className={`gi-tag is-${
                      row.pricingPower === 'High'
                        ? 'good'
                        : row.pricingPower === 'Moderate'
                          ? 'warn'
                          : 'risk'
                    }`}
                  >
                    {row.pricingPower}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="gi-source-line">
        <ArrowRight size={12} aria-hidden="true" style={{ display: 'inline', marginRight: 4 }} />
        {footerNote}
      </p>
    </section>
  );
}
