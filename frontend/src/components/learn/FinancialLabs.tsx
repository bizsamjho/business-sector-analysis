import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ReferenceDot,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

/* ── 03. Business Models Visual Showcase ────────────────────────────────── */
type ModelItem = {
  id: string;
  name: string;
  whoPays: string;
  whatSold: string;
  howEarned: string;
  example: string;
  stability: number;
};

export function BusinessModelsShowcase({ config }: { config: Record<string, unknown> }) {
  const models = Array.isArray(config.models) ? (config.models as ModelItem[]) : [];
  const [activeId, setActiveId] = useState(models[0]?.id ?? '');
  if (!models.length) return null;
  const active = models.find((m) => m.id === activeId) ?? models[0];

  return (
    <div className="lv-scene-card">
      <div className="lv-scene-head">
        <span className="eyebrow">6 Universal Revenue Blueprints · Click to inspect</span>
      </div>
      <div className="lv-models-grid" role="tablist" aria-label="Business models">
        {models.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={m.id === active.id}
            className={`lv-model-tile ${m.id === active.id ? 'is-active' : ''}`}
            onClick={() => setActiveId(m.id)}
          >
            <strong>{m.name}</strong>
            <span>{m.example}</span>
            <div className="lv-meter-track" aria-hidden="true">
              <div className="lv-meter-fill" style={{ width: `${m.stability}%` }} />
            </div>
            <small>Cash Predictability: {m.stability}%</small>
          </button>
        ))}
      </div>

      <motion.div
        key={active.id}
        initial={{ opacity: 0.4, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        className="lv-trio-strip"
      >
        <div><span>Who Pays</span><strong>{active.whoPays}</strong></div>
        <div><span>What’s Sold</span><strong>{active.whatSold}</strong></div>
        <div><span>How Money Is Earned</span><strong>{active.howEarned}</strong></div>
      </motion.div>
    </div>
  );
}

/* ── 04. Exact Reconciled Monthly P&L Waterfall (Price × Units → PAT) ───── */
export function RevenueWaterfallLab({ config }: { config: Record<string, unknown> }) {
  const [price, setPrice] = useState(Number(config.defaultPrice ?? 250));
  const [units, setUnits] = useState(Number(config.defaultUnits ?? 4000));
  const [cogsPct, setCogsPct] = useState(Number(config.defaultCogsPct ?? 45));
  const [fixedOpex, setFixedOpex] = useState(Number(config.defaultFixedOpex ?? 300000));
  const monthlyDep = Number(config.monthlyDep ?? 40000);
  const monthlyInterest = Number(config.monthlyInterest ?? 15000);
  const taxRatePct = Number(config.taxRatePct ?? 25);

  const revenue = price * units;
  const cogs = Math.round((revenue * cogsPct) / 100);
  const gross = revenue - cogs;
  const ebitda = gross - fixedOpex;
  const ebit = ebitda - monthlyDep;
  const pbt = ebit - monthlyInterest;
  const tax = pbt > 0 ? Math.round((pbt * taxRatePct) / 100) : 0;
  const net = pbt - tax;
  const netMarginPct = revenue > 0 ? ((net / revenue) * 100).toFixed(1) : '0.0';

  const toLakhs = (v: number) => Number((v / 100000).toFixed(2));
  const data = [
    { name: 'Revenue', base: 0, val: toLakhs(revenue), fill: 'var(--chart-2)' },
    { name: '− COGS', base: toLakhs(Math.max(0, gross)), val: toLakhs(cogs), fill: 'var(--chart-4)' },
    { name: 'Gross', base: 0, val: toLakhs(Math.max(0, gross)), fill: 'var(--chart-3)' },
    { name: '− OpEx', base: toLakhs(Math.max(0, ebitda)), val: toLakhs(fixedOpex), fill: 'var(--chart-4)' },
    { name: 'EBITDA', base: 0, val: toLakhs(Math.max(0, ebitda)), fill: 'var(--chart-5)' },
    { name: '− Dep/Int/Tax', base: toLakhs(Math.max(0, net)), val: toLakhs(monthlyDep + monthlyInterest + tax), fill: 'var(--chart-4)' },
    { name: 'Net Profit', base: 0, val: toLakhs(Math.max(0, net)), fill: net >= 0 ? 'var(--chart-1)' : 'var(--chart-4)' },
  ];

  return (
    <div className="lv-scene-card">
      <div className="lv-scene-head">
        <span className="eyebrow">Exact Monthly P&amp;L (₹ Lakhs) · Price × Units → Tax ({taxRatePct}%) → Net</span>
        <span className="lv-badge-pill">Net: ₹{(net / 100000).toFixed(2)}L ({netMarginPct}%)</span>
      </div>

      <div className="lv-three-sliders">
        <label className="lk-slider-row">
          <span>Selling Price: <strong className="mono-figure">₹{price}</strong></span>
          <input type="range" min={180} max={320} step={5} value={price} onChange={(e) => setPrice(Number(e.target.value))} />
        </label>
        <label className="lk-slider-row">
          <span>Monthly Units: <strong className="mono-figure">{units.toLocaleString('en-IN')}</strong></span>
          <input type="range" min={2500} max={7000} step={250} value={units} onChange={(e) => setUnits(Number(e.target.value))} />
        </label>
        <label className="lk-slider-row">
          <span>Direct COGS %: <strong className="mono-figure">{cogsPct}%</strong></span>
          <input type="range" min={30} max={65} step={1} value={cogsPct} onChange={(e) => setCogsPct(Number(e.target.value))} />
        </label>
      </div>
      <label className="lk-slider-row" style={{ marginBottom: 10 }}>
        <span>Monthly Fixed OpEx (Staff/Rent/Mktg): <strong className="mono-figure">₹{(fixedOpex / 100000).toFixed(2)}L</strong></span>
        <input type="range" min={200000} max={550000} step={25000} value={fixedOpex} onChange={(e) => setFixedOpex(Number(e.target.value))} />
      </label>

      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={data} margin={{ top: 10, right: 12, left: 0, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
          <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 10.5 }} />
          <YAxis unit="L" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
          <Tooltip contentStyle={{ background: 'var(--tooltip-bg)', borderColor: 'var(--tooltip-border)', borderRadius: 10 }} />
          <Bar dataKey="base" stackId="wf" fill="transparent" isAnimationActive={false} />
          <Bar dataKey="val" stackId="wf" name="₹ Lakhs" radius={[5, 5, 0, 0]}>
            {data.map((d) => <Cell key={d.name} fill={d.fill} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ── 05. Grocery Dark-Store Order Volume & Break-Even Simulator ─────────── */
export function OrderVolumeLab({ config }: { config: Record<string, unknown> }) {
  const fixedMonthly = Number(config.fixedMonthly ?? 400000);
  const variablePerUnit = Number(config.variablePerUnit ?? 400);
  const pricePerUnit = Number(config.pricePerUnit ?? 500);
  const [units, setUnits] = useState(Number(config.defaultUnits ?? 6000));

  const totalCost = fixedMonthly + units * variablePerUnit;
  const totalRev = units * pricePerUnit;
  const profit = totalRev - totalCost;
  const unitCost = Math.round(totalCost / Math.max(1, units));
  const fixedPerUnit = Math.round(fixedMonthly / Math.max(1, units));
  const breakEvenUnits = Math.ceil(fixedMonthly / Math.max(1, pricePerUnit - variablePerUnit));

  const curve = [2000, 3000, breakEvenUnits, 5000, 6000, 7500, 9000].map((u) => ({
    units: u,
    revenue: Math.round((u * pricePerUnit) / 100000),
    cost: Math.round((fixedMonthly + u * variablePerUnit) / 100000),
  }));

  return (
    <div className="lv-scene-card">
      <div className="lv-scene-head">
        <span className="eyebrow">Break-Even: {breakEvenUnits.toLocaleString('en-IN')} orders/mo (~{Math.ceil(breakEvenUnits / 30)}/day)</span>
        <span className="lv-badge-pill">{profit >= 0 ? `Profit ₹${Math.round(profit).toLocaleString('en-IN')}` : `Loss −₹${Math.abs(Math.round(profit)).toLocaleString('en-IN')}`}</span>
      </div>

      <label className="lk-slider-row" style={{ marginBottom: 10 }}>
        <span>Orders / Month: <strong className="mono-figure">{units.toLocaleString('en-IN')}</strong> (Fixed/order: ₹{fixedPerUnit} + Stock &amp; Delivery: ₹{variablePerUnit} = Total/order: ₹{unitCost})</span>
        <input type="range" min={2000} max={9000} step={250} value={units} onChange={(e) => setUnits(Number(e.target.value))} />
      </label>

      <ResponsiveContainer width="100%" height={235}>
        <LineChart data={curve} margin={{ top: 10, right: 16, left: 4, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
          <XAxis dataKey="units" tick={{ fill: 'var(--text-muted)', fontSize: 10.5 }} />
          <YAxis unit="L" tick={{ fill: 'var(--text-muted)', fontSize: 10.5 }} />
          <Tooltip contentStyle={{ background: 'var(--tooltip-bg)', borderColor: 'var(--tooltip-border)', borderRadius: 10 }} />
          <Legend wrapperStyle={{ fontSize: '0.78rem' }} />
          <ReferenceLine x={breakEvenUnits} stroke="var(--chart-3)" strokeDasharray="4 4" label={{ value: 'Break-Even', fill: 'var(--text-muted)', fontSize: 10 }} />
          <Line type="monotone" dataKey="revenue" name="Monthly Sales (₹L)" stroke="var(--chart-1)" strokeWidth={2.5} dot={false} />
          <Line type="monotone" dataKey="cost" name="Total Costs (₹L)" stroke="var(--chart-4)" strokeWidth={2.5} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ── 06. Interactive 9-Step Profit Layers Waterfall ─────────────────────── */
type ProfitStep = { id: string; label: string; base: number; val: number; kind: string; explain: string };

export function ProfitLayersWaterfall({ config }: { config: Record<string, unknown> }) {
  const steps = Array.isArray(config.steps) ? (config.steps as ProfitStep[]) : [];
  const [selectedId, setSelectedId] = useState(steps[4]?.id ?? steps[0]?.id ?? '');
  if (!steps.length) return null;
  const active = steps.find((s) => s.id === selectedId) ?? steps[0];

  const colorOf = (kind: string) =>
    kind === 'cost' ? 'var(--chart-4)' : kind === 'total' ? 'var(--chart-1)' : 'var(--chart-2)';

  return (
    <div className="lv-scene-card">
      <div className="lv-scene-head">
        <span className="eyebrow">Full 9-Step Profit Ladder · Click any step below</span>
      </div>

      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={steps} margin={{ top: 10, right: 12, left: 0, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
          <XAxis dataKey="label" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} />
          <YAxis unit="₹" domain={[0, 105]} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
          <Tooltip contentStyle={{ background: 'var(--tooltip-bg)', borderColor: 'var(--tooltip-border)', borderRadius: 10 }} />
          <Bar dataKey="base" stackId="pl" fill="transparent" isAnimationActive={false} />
          <Bar dataKey="val" stackId="pl" name="₹ Slice" radius={[5, 5, 0, 0]}>
            {steps.map((s) => (
              <Cell
                key={s.id}
                fill={colorOf(s.kind)}
                opacity={s.id === active.id ? 1 : 0.72}
                cursor="pointer"
                onClick={() => setSelectedId(s.id)}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="lv-toggle-row" style={{ marginTop: 8 }}>
        {steps.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`lv-chip ${s.id === active.id ? 'is-active' : ''}`}
            onClick={() => setSelectedId(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="lv-spotlight">
        <div className="lv-spotlight-meta">
          <span className="lv-badge-pill">{active.kind === 'cost' ? `−₹${active.val}` : `₹${active.val}`}</span>
          <h3>{active.label}</h3>
        </div>
        <p>{active.explain}</p>
      </div>
    </div>
  );
}

/* ── 07. Visual Balance Sheet Builder (Assets = Liabilities + Equity) ───── */
type BsPart = { label: string; val: number; color: string };
type BsPreset = { label: string; summary: string; assets: BsPart[]; funding: BsPart[] };

export function BalanceSheetBuilder({ config }: { config: Record<string, unknown> }) {
  const presets = (config.presets ?? {}) as Record<string, BsPreset>;
  const keys = Object.keys(presets);
  const [key, setKey] = useState(keys[0] ?? '');
  if (!keys.length) return null;
  const active = presets[key] ?? presets[keys[0]];

  return (
    <div className="lv-scene-card">
      <div className="lv-scene-head">
        <span className="eyebrow">Connected Balance Sheet · Both Sides Always Equal ₹100</span>
        <div className="lv-toggle-row">
          {keys.map((k) => (
            <button
              key={k}
              type="button"
              className={`lv-chip ${k === key ? 'is-active' : ''}`}
              onClick={() => setKey(k)}
            >
              {presets[k].label}
            </button>
          ))}
        </div>
      </div>

      <p className="lv-sub-note">{active.summary}</p>

      <div className="lv-bs-scale">
        <div className="lv-bs-col">
          <h4>Assets (What It Owns)</h4>
          <div className="lv-bs-tower">
            {active.assets.map((part) => (
              <motion.div
                key={part.label}
                layout
                transition={{ duration: 0.3 }}
                className="lv-bs-block"
                style={{ flexGrow: part.val, borderLeftColor: part.color }}
              >
                <span>{part.label}</span>
                <strong className="mono-figure">₹{part.val}</strong>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="lv-bs-eq" aria-hidden="true">=</div>

        <div className="lv-bs-col">
          <h4>Liabilities + Equity (Funding)</h4>
          <div className="lv-bs-tower">
            {active.funding.map((part) => (
              <motion.div
                key={part.label}
                layout
                transition={{ duration: 0.3 }}
                className="lv-bs-block"
                style={{ flexGrow: part.val, borderLeftColor: part.color }}
              >
                <span>{part.label}</span>
                <strong className="mono-figure">₹{part.val}</strong>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── 09. Demand & Supply Scenario Lab ───────────────────────────────────── */
type MarketScenario = { id: string; label: string; demand: number; supply: number; story: string };

export function DemandSupplyLab({ config }: { config: Record<string, unknown> }) {
  const scenarios = Array.isArray(config.scenarios) ? (config.scenarios as MarketScenario[]) : [];
  const [demand, setDemand] = useState(0);
  const [supply, setSupply] = useState(0);
  const [story, setStory] = useState(scenarios[0]?.story ?? '');

  const data = [10, 25, 40, 55, 70, 85, 100].map((q) => ({
    qty: q,
    demand: Math.max(10, Math.round(110 - 0.85 * q + demand)),
    supply: Math.max(10, Math.round(20 + 0.8 * q - supply)),
  }));
  const eqQty = Math.max(10, Math.min(100, Math.round((90 + demand + supply) / 1.65)));
  const eqPrice = Math.max(15, Math.round(110 - 0.85 * eqQty + demand));

  return (
    <div className="lv-scene-card">
      <div className="lv-scene-head">
        <span className="eyebrow">Pick a Real-World Shock or Drag Sliders</span>
        <span className="lv-badge-pill">Price ₹{eqPrice} · Qty {eqQty}</span>
      </div>

      <div className="lv-toggle-row" style={{ marginBottom: 10 }}>
        {scenarios.map((sc) => (
          <button
            key={sc.id}
            type="button"
            className="lv-chip"
            onClick={() => {
              setDemand(sc.demand);
              setSupply(sc.supply);
              setStory(sc.story);
            }}
          >
            {sc.label}
          </button>
        ))}
      </div>

      <div className="lk-two-sliders">
        <label className="lk-slider-row">
          <span>Demand Shift: <strong className="mono-figure">{demand >= 0 ? `+${demand}` : demand}</strong></span>
          <input type="range" min={-25} max={35} value={demand} onChange={(e) => setDemand(Number(e.target.value))} />
        </label>
        <label className="lk-slider-row">
          <span>Supply Shift: <strong className="mono-figure">{supply >= 0 ? `+${supply}` : supply}</strong></span>
          <input type="range" min={-25} max={35} value={supply} onChange={(e) => setSupply(Number(e.target.value))} />
        </label>
      </div>

      <ResponsiveContainer width="100%" height={230}>
        <LineChart data={data} margin={{ top: 8, right: 18, left: 0, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
          <XAxis dataKey="qty" type="number" domain={[10, 100]} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
          <YAxis domain={[0, 145]} unit="₹" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
          <Tooltip contentStyle={{ background: 'var(--tooltip-bg)', borderColor: 'var(--tooltip-border)', borderRadius: 10 }} />
          <Legend wrapperStyle={{ fontSize: '0.78rem' }} />
          <Line type="monotone" dataKey="demand" name="Demand" stroke="var(--chart-1)" strokeWidth={2.5} dot={false} />
          <Line type="monotone" dataKey="supply" name="Supply" stroke="var(--chart-3)" strokeWidth={2.5} dot={false} />
          <ReferenceDot x={eqQty} y={eqPrice} r={6} fill="var(--chart-2)" stroke="var(--bg-surface)" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>

      {story && <p className="lv-sub-note" style={{ marginTop: 8 }}>{story}</p>}
    </div>
  );
}

/* ── 10. Small Business vs. National Giant Duel ─────────────────────────── */
type ScaleBar = { factor: string; small: number; large: number; note: string };

export function SmallVsLargeScaleLab({ config }: { config: Record<string, unknown> }) {
  const bars = Array.isArray(config.bars) ? (config.bars as ScaleBar[]) : [];
  if (!bars.length) return null;

  return (
    <div className="lv-scene-card">
      <div className="lv-scene-head">
        <span className="eyebrow">Where Every ₹100 Goes · Small Shop vs. National Leader</span>
      </div>

      <ResponsiveContainer width="100%" height={245}>
        <BarChart data={bars} layout="vertical" margin={{ top: 8, right: 20, left: 10, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
          <XAxis type="number" unit="₹" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
          <YAxis type="category" dataKey="factor" width={125} tick={{ fill: 'var(--text-primary)', fontSize: 11 }} />
          <Tooltip contentStyle={{ background: 'var(--tooltip-bg)', borderColor: 'var(--tooltip-border)', borderRadius: 10 }} />
          <Legend wrapperStyle={{ fontSize: '0.78rem' }} />
          <Bar dataKey="small" name="Small Shop" fill="var(--chart-4)" radius={[0, 4, 4, 0]} />
          <Bar dataKey="large" name="Large Leader" fill="var(--chart-1)" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ── 12. CAPEX vs. OPEX 5-Year Factory Timeline ─────────────────────────── */
type CapexYear = { year: string; capex: number; opex: number; depreciation: number };

export function CapexVsOpexLab({ config }: { config: Record<string, unknown> }) {
  const years = Array.isArray(config.years) ? (config.years as CapexYear[]) : [];
  const [showDep, setShowDep] = useState(true);
  if (!years.length) return null;

  return (
    <div className="lv-scene-card">
      <div className="lv-scene-head">
        <span className="eyebrow">Build Once (CAPEX) vs. Run Daily (OPEX)</span>
        <button
          type="button"
          className={`lv-chip ${showDep ? 'is-active' : ''}`}
          onClick={() => setShowDep((v) => !v)}
          aria-pressed={showDep}
        >
          {showDep ? 'Hide Depreciation' : 'Show Depreciation'}
        </button>
      </div>

      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={years} margin={{ top: 10, right: 16, left: 0, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
          <XAxis dataKey="year" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
          <YAxis unit="₹" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
          <Tooltip contentStyle={{ background: 'var(--tooltip-bg)', borderColor: 'var(--tooltip-border)', borderRadius: 10 }} />
          <Legend wrapperStyle={{ fontSize: '0.78rem' }} />
          <Bar dataKey="capex" name="CAPEX (Build Plant)" fill="var(--chart-3)" radius={[5, 5, 0, 0]} />
          <Bar dataKey="opex" name="OPEX (Daily Bills)" fill="var(--chart-1)" radius={[5, 5, 0, 0]} />
          {showDep && <Bar dataKey="depreciation" name="Depreciation (Non-Cash)" fill="var(--chart-2)" radius={[5, 5, 0, 0]} />}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

/* ── 13. Margins × Asset Turnover = ROI Duel ────────────────────────────── */
type RoiBench = { id: string; name: string; margin: number; turnover: number };

export function MarginsVsRoiLab({ config }: { config: Record<string, unknown> }) {
  const benchmarks = Array.isArray(config.benchmarks) ? (config.benchmarks as RoiBench[]) : [];
  const [margin, setMargin] = useState(12);
  const [turnover, setTurnover] = useState(1.5);
  const roi = Number((margin * turnover).toFixed(1));

  const chartData = [
    ...benchmarks.map((b) => ({ name: b.name, roi: Number((b.margin * b.turnover).toFixed(1)), fill: 'var(--chart-2)' })),
    { name: 'Your Business', roi, fill: roi >= 16 ? 'var(--chart-1)' : 'var(--chart-3)' },
  ];

  return (
    <div className="lv-scene-card">
      <div className="lv-scene-head">
        <span className="eyebrow">Margins × Asset Turnover ≈ Return on Capital (ROI)</span>
        <span className="lv-badge-pill">Your ROI: {roi}%</span>
      </div>

      <div className="lv-toggle-row" style={{ marginBottom: 10 }}>
        {benchmarks.map((b) => (
          <button
            key={b.id}
            type="button"
            className="lv-chip"
            onClick={() => {
              setMargin(b.margin);
              setTurnover(b.turnover);
            }}
          >
            Load {b.name} ({b.margin}% × {b.turnover}×)
          </button>
        ))}
      </div>

      <div className="lk-two-sliders">
        <label className="lk-slider-row">
          <span>Profit Margin: <strong className="mono-figure">{margin}%</strong></span>
          <input type="range" min={2} max={40} value={margin} onChange={(e) => setMargin(Number(e.target.value))} />
        </label>
        <label className="lk-slider-row">
          <span>Asset Turnover: <strong className="mono-figure">{turnover.toFixed(1)}×</strong></span>
          <input type="range" min={0.4} max={4.8} step={0.1} value={turnover} onChange={(e) => setTurnover(Number(e.target.value))} />
        </label>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
          <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
          <YAxis unit="%" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
          <Tooltip contentStyle={{ background: 'var(--tooltip-bg)', borderColor: 'var(--tooltip-border)', borderRadius: 10 }} />
          <Bar dataKey="roi" name="Estimated ROCE %" radius={[6, 6, 0, 0]}>
            {chartData.map((d) => <Cell key={d.name} fill={d.fill} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {typeof config.bankNote === 'string' && (
        <p className="lv-sub-note" style={{ marginTop: 4 }}>
          <strong>Important note for lenders:</strong> {config.bankNote}
        </p>
      )}
    </div>
  );
}
