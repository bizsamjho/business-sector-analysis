import { useState } from 'react';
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

const tooltipStyle = { background: 'var(--tooltip-bg)', borderColor: 'var(--tooltip-border)', color: 'var(--text-primary)', borderRadius: 10 };
const inr = (amount: number) => `${amount < 0 ? '−' : ''}₹${Math.abs(amount).toLocaleString('en-IN')}`;
const formatCrore = (value: unknown) => typeof value === 'number' ? `${inr(value)} crore` : '—';
const croreAxis = { value: '₹ crore', angle: -90, position: 'insideLeft' as const, fill: 'var(--text-secondary)' };

/* ── 03. Business Models Visual Showcase ────────────────────────────────── */
type ModelItem = {
  id: string;
  name: string;
  whoPays: string;
  whatSold: string;
  howEarned: string;
  example: string;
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
          </button>
        ))}
      </div>

      <div className="lv-trio-strip" role="status">
        <div><span>Who Pays</span><strong>{active.whoPays}</strong></div>
        <div><span>What They Pay For</span><strong>{active.whatSold}</strong></div>
        <div><span>How Money Is Earned</span><strong>{active.howEarned}</strong></div>
      </div>
      <p className="lv-sub-note">Order value is the customer’s total purchase. For example, if a marketplace acts as an agent and takes a ₹10 fee on a ₹100 order, it recognizes ₹10 of revenue, not ₹100.</p>
    </div>
  );
}

/* ── 04. Exact Reconciled Monthly P&L Waterfall (Price × Units → PAT) ───── */
export function RevenueWaterfallLab({ config }: { config: Record<string, unknown> }) {
  const [price, setPrice] = useState(Number(config.defaultPrice ?? 250));
  const [units, setUnits] = useState(Number(config.defaultUnits ?? 6000));
  const [cogsPct, setCogsPct] = useState(Number(config.defaultCogsPct ?? 60));
  const [fixedOpex, setFixedOpex] = useState(Number(config.defaultFixedOpex ?? 400000));
  const [collectedPct, setCollectedPct] = useState(80);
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

  const toLakhs = (v: number) => v / 100000;
  function waterfallStep(name: string, from: number, to: number, fill: string) {
    return { name, range: [toLakhs(Math.min(from, to)), toLakhs(Math.max(from, to))], amount: to - from, fill };
  }
  const data = [
    waterfallStep('Revenue', 0, revenue, 'var(--chart-2)'),
    waterfallStep('− COGS', revenue, gross, 'var(--chart-4)'),
    waterfallStep('Gross Profit', 0, gross, 'var(--chart-3)'),
    waterfallStep('− OpEx', gross, ebitda, 'var(--chart-4)'),
    waterfallStep('EBITDA', 0, ebitda, ebitda >= 0 ? 'var(--chart-5)' : 'var(--chart-4)'),
    waterfallStep('− Dep / Int / Tax', ebitda, net, 'var(--chart-4)'),
    waterfallStep('Net Profit', 0, net, net >= 0 ? 'var(--chart-1)' : 'var(--chart-4)'),
  ];
  const cashCollected = Math.round(revenue * collectedPct / 100);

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
          <Tooltip contentStyle={tooltipStyle} itemStyle={{ color: 'var(--text-primary)' }}
            formatter={(range) => Array.isArray(range) && typeof range[0] === 'number' && typeof range[1] === 'number'
              ? `${inr(Math.round(range[0] * 100000))} to ${inr(Math.round(range[1] * 100000))}` : '—'} />
          <ReferenceLine y={0} stroke="var(--text-secondary)" />
          <Bar dataKey="range" name="P&L change or subtotal" isAnimationActive={false}>
            {data.map((d) => <Cell key={d.name} fill={d.fill} className={`lv-pnl-${d.name.toLowerCase().replace(/[^a-z]+/g, '-')}`} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="lv-trio-strip" aria-label="Revenue and cash reconciliation">
        <div><span>Recognized Revenue</span><strong>{inr(revenue)}</strong></div>
        <div><span>Cash Received on This Month’s Sales</span><strong>{inr(cashCollected)}</strong></div>
        <div><span>Still Due From Customers</span><strong>{inr(revenue - cashCollected)}</strong></div>
      </div>
      <label className="lk-slider-row">
        <span>Share of Sales Collected This Month: <strong>{collectedPct}%</strong></span>
        <input type="range" min={0} max={100} step={5} value={collectedPct} onChange={(e) => setCollectedPct(Number(e.target.value))} />
      </label>
      <p className="lv-sub-note">Collections change cash, not this month’s recognized sales or profit. Cash received here excludes payment on prior sales.</p>
      <details className="lv-tabular-values">
        <summary>Read waterfall values in rupees</summary>
        <dl>{data.map((step) => <div key={step.name}><dt>{step.name}</dt><dd>{inr(step.amount)}</dd></div>)}</dl>
      </details>
    </div>
  );
}

/* ── 05. Grocery Dark-Store Order Volume & Break-Even Simulator ─────────── */
export function OrderVolumeLab({ config }: { config: Record<string, unknown> }) {
  const fixedMonthly = Number(config.fixedMonthly ?? 400000);
  const variablePerUnit = Number(config.variablePerUnit ?? 400);
  const pricePerUnit = Number(config.pricePerUnit ?? 500);
  const stepThreshold = 7500;
  const extraFixedCost = 400000;
  const [units, setUnits] = useState(Number(config.defaultUnits ?? 6000));

  const fixedAt = (orders: number) => fixedMonthly + (orders >= stepThreshold ? extraFixedCost : 0);
  const totalCost = fixedAt(units) + units * variablePerUnit;
  const totalRev = units * pricePerUnit;
  const profit = totalRev - totalCost;
  const unitCost = Math.round(totalCost / Math.max(1, units));
  const fixedPerUnit = Math.round(fixedAt(units) / Math.max(1, units));
  const contribution = pricePerUnit - variablePerUnit;
  const baseBreakEven = contribution > 0 ? Math.ceil(fixedMonthly / contribution) : Infinity;
  const nextBreakEven = contribution > 0 ? Math.ceil((fixedMonthly + extraFixedCost) / contribution) : Infinity;
  const breakEvenUnits = baseBreakEven < stepThreshold ? baseBreakEven : Math.max(stepThreshold, nextBreakEven);

  const curve = [...new Set([2000, 3000, breakEvenUnits, 5000, units, stepThreshold - 1, stepThreshold, nextBreakEven, 9000])]
    .filter((u) => u >= 2000 && u <= 9000).sort((a, b) => a - b).map((u) => ({
    units: u,
    revenue: u * pricePerUnit / 100000,
    cost: (fixedAt(u) + u * variablePerUnit) / 100000,
  }));

  return (
    <div className="lv-scene-card">
      <div className="lv-scene-head">
        <span className="eyebrow">{Number.isFinite(breakEvenUnits) ? `First break-even: ${breakEvenUnits.toLocaleString('en-IN')} orders/month` : 'No break-even at this contribution'}</span>
        <span className="lv-badge-pill">{profit >= 0 ? `Profit ₹${Math.round(profit).toLocaleString('en-IN')}` : `Loss −₹${Math.abs(Math.round(profit)).toLocaleString('en-IN')}`}</span>
      </div>

      <label className="lk-slider-row" style={{ marginBottom: 10 }}>
        <span>Orders / Month: <strong className="mono-figure">{units.toLocaleString('en-IN')}</strong> (Fixed/order: ₹{fixedPerUnit} + Stock &amp; Delivery: ₹{variablePerUnit} = Total/order: ₹{unitCost})</span>
        <input type="range" min={2000} max={9000} step={250} value={units} onChange={(e) => setUnits(Number(e.target.value))} />
      </label>
      <p className="lv-sub-note">Contribution per order: {inr(pricePerUnit)} − {inr(variablePerUnit)} = <strong>{inr(contribution)}</strong>. From {stepThreshold.toLocaleString('en-IN')} orders/month, an illustrative extra shift adds {inr(extraFixedCost)} to monthly fixed costs.</p>

      <ResponsiveContainer width="100%" height={235}>
        <LineChart data={curve} margin={{ top: 10, right: 16, left: 4, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
          <XAxis dataKey="units" type="number" domain={[2000, 9000]} tick={{ fill: 'var(--text-muted)', fontSize: 10.5 }} />
          <YAxis unit="L" tick={{ fill: 'var(--text-muted)', fontSize: 10.5 }} />
          <Tooltip contentStyle={{ background: 'var(--tooltip-bg)', borderColor: 'var(--tooltip-border)', borderRadius: 10 }} />
          <Legend wrapperStyle={{ fontSize: '0.78rem' }} />
          {breakEvenUnits >= 2000 && breakEvenUnits <= 9000 && <ReferenceLine x={breakEvenUnits} stroke="var(--chart-3)" strokeDasharray="4 4" />}
          <ReferenceLine x={stepThreshold} stroke="var(--chart-4)" strokeDasharray="4 4" />
          <ReferenceLine x={units} stroke="var(--text-primary)" label={{ value: 'Your Orders', position: 'insideTopLeft', fill: 'var(--text-primary)', fontSize: 10 }} />
          <Line dataKey="revenue" name="Monthly Sales (₹L)" stroke="var(--chart-1)" strokeWidth={2.5} dot={false} isAnimationActive={false} />
          <Line dataKey="cost" name="Total Costs (₹L)" stroke="var(--chart-4)" strokeWidth={2.5} dot={false} isAnimationActive={false} />
          <ReferenceDot x={units} y={totalRev / 100000} r={4} fill="var(--chart-1)" />
          <ReferenceDot x={units} y={totalCost / 100000} r={4} fill="var(--chart-4)" />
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
  const bridge = [
    { id: 'gp', deduction: 'Less direct product costs' },
    { id: 'ebitda', deduction: 'Less operating costs before D&A' },
    { id: 'ebit', deduction: 'Less depreciation & amortization' },
    { id: 'net', deduction: 'Less interest & income tax' },
  ].flatMap(({ id, deduction }) => {
    const step = steps.find((item) => item.id === id);
    return step ? [{ ...step, deduction }] : [];
  });

  const colorOf = (kind: string) =>
    kind === 'cost' ? 'var(--chart-4)' : kind === 'total' ? 'var(--chart-1)' : 'var(--chart-2)';

  return (
    <div className="lv-scene-card">
      <div className="lv-scene-head">
        <span className="eyebrow">Profit Bridge · Follow Each Layer From ₹100 of Sales</span>
      </div>
      {bridge.length > 0 && (
        <ol className="lv-story-rail" aria-label="Gross profit to net profit bridge">
          {bridge.map((step) => (
            <li key={step.id}>
              <button type="button" className="lv-story-frame" aria-pressed={step.id === active.id} onClick={() => setSelectedId(step.id)}>
                <span>{step.deduction}</span><strong>{step.label}: {inr(step.val)}</strong>
              </button>
            </li>
          ))}
        </ol>
      )}

      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={steps} margin={{ top: 10, right: 12, left: 0, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
          <XAxis dataKey="label" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} />
          <YAxis unit="₹" domain={[0, 105]} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
          <Tooltip contentStyle={{ background: 'var(--tooltip-bg)', borderColor: 'var(--tooltip-border)', borderRadius: 10 }} />
          <Bar dataKey="base" stackId="pl" fill="transparent" isAnimationActive={false} />
          <Bar dataKey="val" stackId="pl" name="₹ Slice" radius={[5, 5, 0, 0]} isAnimationActive={false}>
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
            aria-pressed={s.id === active.id}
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
const balanceTransactions = [
  { id: 'inventory', name: 'Buy inventory on credit', asset: 'Inventory', funding: 'Supplier payables', detail: 'Inventory and supplier payables both rise.' },
  { id: 'loan', name: 'Take a loan', asset: 'Cash', funding: 'Loan payable', detail: 'Cash and loan liabilities both rise.' },
  { id: 'profit', name: 'Earn cash profit', asset: 'Cash', funding: 'Retained earnings', detail: 'Cash and equity both rise.' },
];

function postBalanceAmount(parts: BsPart[], label: string, color: string): BsPart[] {
  const existing = parts.findIndex((part) => part.label === label);
  return existing < 0
    ? [...parts, { label, val: 10, color }]
    : parts.map((part, idx) => idx === existing ? { ...part, val: part.val + 10 } : part);
}

export function BalanceSheetBuilder({ config }: { config: Record<string, unknown> }) {
  const presets = (config.presets ?? {}) as Record<string, BsPreset>;
  const keys = Object.keys(presets);
  const [key, setKey] = useState(keys[0] ?? '');
  const [pendingId, setPendingId] = useState(balanceTransactions[0].id);
  const [entries, setEntries] = useState<typeof balanceTransactions>([]);
  if (!keys.length) return null;
  const active = presets[key] ?? presets[keys[0]];
  const assets = entries.reduce((parts, entry) => postBalanceAmount(parts, entry.asset, 'var(--chart-1)'), active.assets);
  const funding = entries.reduce((parts, entry) => postBalanceAmount(parts, entry.funding, 'var(--chart-2)'), active.funding);
  const total = (parts: BsPart[]) => parts.reduce((sum, item) => sum + item.val, 0);

  return (
    <div className="lv-scene-card">
      <div className="lv-scene-head">
        <span className="eyebrow">Balance Sheet · Normalized ₹100 Starting Examples</span>
        <div className="lv-toggle-row">
          {keys.map((k) => (
            <button
              key={k}
              type="button"
              className={`lv-chip ${k === key ? 'is-active' : ''}`}
              aria-pressed={k === key}
              onClick={() => { if (k !== key) setEntries([]); setKey(k); }}
            >
              {presets[k].label}
            </button>
          ))}
        </div>
      </div>

      <p className="lv-sub-note">{active.summary}</p>
      <div className="lv-toggle-row">
        <label className="lv-transaction-choice">
          Transaction
          <select value={pendingId} onChange={(e) => setPendingId(e.target.value)}>
            {balanceTransactions.map((entry) => <option key={entry.id} value={entry.id}>{entry.name} (₹10)</option>)}
          </select>
        </label>
        <button type="button" className="btn btn-primary" onClick={() => {
          const entry = balanceTransactions.find(({ id }) => id === pendingId);
          if (entry) setEntries((posted) => [...posted, entry]);
        }}>Post a Transaction</button>
        {entries.length > 0 && <button type="button" className="lv-chip" onClick={() => setEntries([])}>Reset Transactions</button>}
      </div>
      <p className="lv-status-box" role="status">
        <strong>Assets {inr(total(assets))} = Liabilities + Equity {inr(total(funding))}</strong>
        {entries.length > 0 && <span>{entries.at(-1)?.detail} (₹10 on each side.)</span>}
      </p>

      <div className="lv-bs-scale">
        <div className="lv-bs-col">
          <h4>Assets (What It Owns)</h4>
          <div className="lv-bs-tower">
            {assets.map((part) => (
              <div
                key={part.label}
                className="lv-bs-block"
                style={{ flexGrow: part.val, borderLeftColor: part.color }}
              >
                <span>{part.label}</span>
                <strong className="mono-figure">₹{part.val}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="lv-bs-eq" aria-hidden="true">=</div>

        <div className="lv-bs-col">
          <h4>Liabilities + Equity (Funding)</h4>
          <div className="lv-bs-tower">
            {funding.map((part) => (
              <div
                key={part.label}
                className="lv-bs-block"
                style={{ flexGrow: part.val, borderLeftColor: part.color }}
              >
                <span>{part.label}</span>
                <strong className="mono-figure">₹{part.val}</strong>
              </div>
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
  const [demand, setDemand] = useState(scenarios[0]?.demand ?? 0);
  const [supply, setSupply] = useState(scenarios[0]?.supply ?? 0);
  const [story, setStory] = useState(scenarios[0]?.story ?? '');
  const [probeQty, setProbeQty] = useState(40);

  const data = [20, 25, 40, 55, 70, 85, 100].map((q) => ({
    qty: q,
    baseDemand: 110 - 0.85 * q,
    baseSupply: 20 + 0.8 * q,
    demand: 110 - 0.85 * q + demand,
    supply: 20 + 0.8 * q - supply,
  }));
  const eqQty = (90 + demand + supply) / 1.65;
  const eqPrice = 110 - 0.85 * eqQty + demand;
  const probePrice = 110 - 0.85 * probeQty + demand;

  return (
    <div className="lv-scene-card">
      <div className="lv-scene-head">
        <span className="eyebrow">Pick a Real-World Shock or Drag Sliders</span>
        <span className="lv-badge-pill">Equilibrium: ₹{eqPrice.toFixed(1)} / unit · {eqQty.toFixed(1)} units</span>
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
          <input type="range" min={-25} max={35} value={demand} onChange={(e) => { setDemand(Number(e.target.value)); setStory(''); }} />
        </label>
        <label className="lk-slider-row">
          <span>Supply Shift: <strong className="mono-figure">{supply >= 0 ? `+${supply}` : supply}</strong></span>
          <input type="range" min={-25} max={35} value={supply} onChange={(e) => { setSupply(Number(e.target.value)); setStory(''); }} />
        </label>
      </div>

      <ResponsiveContainer width="100%" height={230}>
        <LineChart data={data} margin={{ top: 8, right: 18, left: 8, bottom: 16 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
          <XAxis dataKey="qty" type="number" domain={[20, 100]} label={{ value: 'Quantity (units)', position: 'insideBottom', offset: -10, fill: 'var(--text-secondary)' }} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
          <YAxis domain={[0, 145]} width={65} label={{ value: 'Price (₹ per unit)', angle: -90, position: 'insideLeft', fill: 'var(--text-secondary)' }} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
          <Tooltip contentStyle={tooltipStyle} formatter={(value) => typeof value === 'number' ? `₹${value.toFixed(2)} / unit` : '—'} labelFormatter={(qty) => `${qty} units`} />
          <Legend wrapperStyle={{ fontSize: '0.78rem' }} />
          {demand !== 0 && <Line dataKey="baseDemand" name="Original Demand" stroke="var(--chart-1)" strokeDasharray="4 4" dot={false} isAnimationActive={false} />}
          {supply !== 0 && <Line dataKey="baseSupply" name="Original Supply" stroke="var(--chart-3)" strokeDasharray="4 4" dot={false} isAnimationActive={false} />}
          <Line dataKey="demand" name="Current Demand" stroke="var(--chart-1)" strokeWidth={2.5} dot={false} isAnimationActive={false} />
          <Line dataKey="supply" name="Current Supply" stroke="var(--chart-3)" strokeWidth={2.5} dot={false} isAnimationActive={false} />
          <ReferenceDot x={eqQty} y={eqPrice} r={6} fill="var(--chart-2)" stroke="var(--bg-surface)" strokeWidth={2} />
          <ReferenceDot x={probeQty} y={probePrice} r={5} fill="var(--bg-surface)" stroke="var(--chart-1)" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>

      <label className="lk-slider-row">
        <span>Move Along Current Demand: <strong>{probeQty} units at ₹{probePrice.toFixed(1)} / unit</strong></span>
        <input type="range" min={20} max={100} value={probeQty} onChange={(e) => setProbeQty(Number(e.target.value))} />
      </label>
      <p className="lv-sub-note">The hollow dot moves along the same curve. The shift sliders move entire curves; dashed lines show the original positions. The filled dot marks equilibrium.</p>
      <p className="lv-sub-note">{story || 'Custom scenario: the chart reflects your current demand and supply settings.'}</p>
    </div>
  );
}

/* ── 10. Small Business vs. National Giant Duel ─────────────────────────── */
type ScaleBar = { factor: string; small: number; large: number; note: string };

export function SmallVsLargeScaleLab({ config }: { config: Record<string, unknown> }) {
  const bars = Array.isArray(config.bars) ? (config.bars as ScaleBar[]) : [];
  const [lowUtilization, setLowUtilization] = useState(false);
  if (!bars.length) return null;
  const profitIndex = bars.findIndex((item) => item.factor === 'Operating Profit');
  const runningIndex = bars.findIndex((item) => item.factor === 'Running Ops');
  const canToggle = profitIndex >= 0 && runningIndex >= 0;
  const extraOps = lowUtilization && canToggle ? Math.min(27, bars[profitIndex].large) : 0;
  const colors = ['var(--chart-2)', 'var(--chart-4)', 'var(--chart-3)', 'var(--chart-5)', 'var(--chart-1)'];
  const values = bars.map((bar, index) => ({
    ...bar,
    large: bar.large + (index === runningIndex ? extraOps : index === profitIndex ? -extraOps : 0),
  }));

  return (
    <div className="lv-scene-card">
      <div className="lv-scene-head">
        <span className="eyebrow">Where Every ₹100 Goes · Small Shop vs. National Leader</span>
        {canToggle && <button className="lv-chip" type="button" aria-pressed={lowUtilization} onClick={() => setLowUtilization((on) => !on)}>Low Utilization</button>}
      </div>

      {(['small', 'large'] as const).map((size) => (
        <div key={size}>
          <strong>{size === 'small' ? 'Small Shop' : 'Large Chain'} · ₹100 of sales</strong>
          <svg className="lv-scale-stack" viewBox="0 0 100 6" role="img" aria-label={values.map((bar) => `${bar.factor}: ${inr(bar[size])}`).join(', ')}>
            {values.map((bar, index) => (
              <rect key={bar.factor} x={values.slice(0, index).reduce((sum, part) => sum + part[size], 0)} y="0" width={bar[size]} height="6" fill={colors[index % colors.length]}>
                <title>{bar.factor}: {inr(bar[size])}</title>
              </rect>
            ))}
          </svg>
        </div>
      ))}
      <div className="lv-tabular-values">
        <table>
          <thead><tr><th scope="col">Per ₹100 of sales</th><th scope="col">Small shop</th><th scope="col">Large chain</th></tr></thead>
          <tbody>{values.map((bar, index) => (
            <tr key={bar.factor}><th scope="row"><span className="lv-swatch" style={{ background: colors[index % colors.length] }} />{bar.factor}</th><td>{inr(bar.small)}</td><td>{inr(bar.large)}</td></tr>
          ))}</tbody>
        </table>
      </div>
      <p className="lv-sub-note" role="status">{lowUtilization
        ? `Illustrative low utilization: the chain shifts ${inr(extraOps)} per ₹100 of sales from profit to operating costs as fewer orders cover its fixed bills.`
        : 'At normal utilization, bulk purchasing and fuller trucks can reduce costs per sale.'}</p>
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

      <p className="lv-sub-note"><strong>Cash outflows (₹ crore)</strong> · Assumes operating bills are paid in the year shown.</p>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={years} margin={{ top: 10, right: 16, left: 12, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
          <XAxis dataKey="year" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
          <YAxis label={croreAxis} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
          <Tooltip contentStyle={tooltipStyle} formatter={formatCrore} />
          <Legend wrapperStyle={{ fontSize: '0.78rem' }} />
          <Bar dataKey="capex" name="CAPEX (Build Plant)" fill="var(--chart-3)" radius={[5, 5, 0, 0]} isAnimationActive={false} />
          <Bar dataKey="opex" name="OPEX (Daily Bills)" fill="var(--chart-1)" radius={[5, 5, 0, 0]} isAnimationActive={false} />
        </BarChart>
      </ResponsiveContainer>
      {showDep && (
        <section aria-label="Non-cash depreciation">
          <p className="lv-sub-note"><strong>Non-cash P&amp;L depreciation (₹ crore)</strong> · A charge against profit, not another payment.</p>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={years} margin={{ top: 10, right: 16, left: 12, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
              <XAxis dataKey="year" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
              <YAxis label={croreAxis} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
              <Tooltip contentStyle={tooltipStyle} formatter={formatCrore} />
              <Bar dataKey="depreciation" name="Non-Cash Depreciation" fill="var(--chart-2)" radius={[5, 5, 0, 0]} isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </section>
      )}
    </div>
  );
}

/* ── 13. ROCE: EBIT Margin × Capital Employed Turnover ───────────────────── */
type RoiBench = { id: string; name: string; margin: number; turnover: number };

export function MarginsVsRoiLab({ config }: { config: Record<string, unknown> }) {
  const benchmarks = Array.isArray(config.benchmarks) ? (config.benchmarks as RoiBench[]) : [];
  const [margin, setMargin] = useState(12);
  const [turnover, setTurnover] = useState(1.5);
  const roce = Number((margin * turnover).toFixed(1));

  const chartData = [
    ...benchmarks.map((b) => ({ name: b.name, roce: Number((b.margin * b.turnover).toFixed(1)), fill: 'var(--chart-2)' })),
    { name: 'Your Business', roce, fill: 'var(--chart-1)' },
  ];

  return (
    <div className="lv-scene-card">
      <div className="lv-scene-head">
        <span className="eyebrow">Return on Capital Employed (ROCE) · Illustrative Businesses</span>
        <span className="lv-badge-pill">Your ROCE: {roce}%</span>
      </div>
      <p className="lv-sub-note">EBIT margin (EBIT ÷ sales) × capital employed turnover (sales ÷ average capital employed) = ROCE (EBIT ÷ average capital employed). ROI is a broader term; check which gain and investment it uses.</p>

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
          <span>EBIT Margin (EBIT ÷ Sales): <strong className="mono-figure">{margin}%</strong></span>
          <input type="range" min={2} max={40} value={margin} onChange={(e) => setMargin(Number(e.target.value))} />
        </label>
        <label className="lk-slider-row">
          <span>Capital Employed Turnover (Sales ÷ Average Capital Employed): <strong className="mono-figure">{turnover.toFixed(1)}×</strong></span>
          <input type="range" min={0.4} max={4.8} step={0.1} value={turnover} onChange={(e) => setTurnover(Number(e.target.value))} />
        </label>
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
          <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
          <YAxis unit="%" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
          <Tooltip contentStyle={{ background: 'var(--tooltip-bg)', borderColor: 'var(--tooltip-border)', borderRadius: 10 }} />
          <Bar dataKey="roce" name="Illustrative ROCE %" radius={[6, 6, 0, 0]} isAnimationActive={false}>
            {chartData.map((d) => <Cell key={d.name} fill={d.fill} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <aside className="lv-status-box" aria-label="Separate bank return measures">
        <strong>Bank returns (not plotted on the ROCE chart)</strong>
        <span>ROA = net income ÷ average total assets.</span>
        <span>ROE = net income ÷ average equity.</span>
      </aside>
    </div>
  );
}
