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
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowRight } from 'lucide-react';
import { FlowArrowDefs, useFlowMarkerIds } from '../visualizations/DirectionalFlow';

/* 1. Interactive Balance Sheet Visualizer (Assets = Liabilities + Equity) */
const BALANCE_PRESETS = {
  supermarket: {
    label: 'Supermarket',
    desc: 'Stores earn fast cash, owe suppliers short-term credit, and own store fixtures & stock.',
    assets: { cash: 18, inventory: 42, plants: 40 },
    funding: { payablesDebt: 55, equity: 45 },
  },
  factory: {
    label: 'Auto Plant',
    desc: 'Heavy machinery and factories dominate assets; funded by a mix of bank loans and shareholder equity.',
    assets: { cash: 12, inventory: 26, plants: 62 },
    funding: { payablesDebt: 52, equity: 48 },
  },
  bank: {
    label: 'Commercial Bank',
    desc: 'Customer loans are a bank’s biggest asset — funded primarily by customer deposits (liabilities).',
    assets: { cash: 14, inventory: 80, plants: 6 },
    funding: { payablesDebt: 88, equity: 12 },
  },
  software: {
    label: 'Software Firm',
    desc: 'Minimal factories or inventory — cash and digital IP drive most value, with very low debt.',
    assets: { cash: 62, inventory: 8, plants: 30 },
    funding: { payablesDebt: 22, equity: 78 },
  },
} as const;

type PresetKey = keyof typeof BALANCE_PRESETS;

export function BalanceSheetExplorer() {
  const [preset, setPreset] = useState<PresetKey>('factory');
  const current = BALANCE_PRESETS[preset];

  const data = [
    {
      side: 'Assets (What It Owns)',
      partA: current.assets.cash,
      partB: current.assets.inventory,
      partC: current.assets.plants,
    },
    {
      side: 'Liabilities + Equity (How It’s Funded)',
      partA: current.funding.payablesDebt,
      partB: current.funding.equity,
      partC: 0,
    },
  ];

  const inventoryLabel = preset === 'bank' ? 'Customer Loans' : preset === 'software' ? 'Receivables' : 'Inventory';
  const plantsLabel = preset === 'software' ? 'Tech & IP' : 'Plants & Equipment';

  return (
    <figure className="lk-visual-card" aria-label="Interactive Balance Sheet Visualizer">
      <div className="lk-visual-head">
        <span className="eyebrow">Assets = Liabilities + Equity · Compare Business Types</span>
        <span className="claim-badge claim-assumption">Illustrative ₹100</span>
      </div>

      <div className="lk-pill-row" role="tablist" aria-label="Choose business type">
        {(Object.keys(BALANCE_PRESETS) as PresetKey[]).map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={preset === key}
            className={`lk-pill-btn ${preset === key ? 'is-active' : ''}`}
            onClick={() => setPreset(key)}
          >
            {BALANCE_PRESETS[key].label}
          </button>
        ))}
      </div>

      <p className="lk-vis-desc">{current.desc}</p>

      <div className="lk-chart-wrap">
        <ResponsiveContainer width="100%" height={235}>
          <BarChart data={data} margin={{ top: 10, right: 16, left: 0, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
            <XAxis dataKey="side" tick={{ fill: 'var(--text-primary)', fontSize: 11.5 }} />
            <YAxis unit="₹" domain={[0, 100]} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                background: 'var(--tooltip-bg)',
                borderColor: 'var(--tooltip-border)',
                borderRadius: 10,
              }}
            />
            <Bar dataKey="partA" stackId="bs" name={`Cash / Debt & Deposits`} radius={[0, 0, 0, 0]}>
              <Cell fill="var(--chart-2)" />
              <Cell fill="var(--chart-4)" />
            </Bar>
            <Bar dataKey="partB" stackId="bs" name={`${inventoryLabel} / Equity`} radius={[0, 0, 0, 0]}>
              <Cell fill="var(--chart-3)" />
              <Cell fill="var(--chart-1)" />
            </Bar>
            <Bar dataKey="partC" stackId="bs" name={plantsLabel} fill="var(--chart-5)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="lk-bs-legend">
        <span><i style={{ background: 'var(--chart-2)' }} /> Cash: ₹{current.assets.cash}</span>
        <span><i style={{ background: 'var(--chart-3)' }} /> {inventoryLabel}: ₹{current.assets.inventory}</span>
        <span><i style={{ background: 'var(--chart-5)' }} /> {plantsLabel}: ₹{current.assets.plants}</span>
        <span><i style={{ background: 'var(--chart-4)' }} /> Liabilities: ₹{current.funding.payablesDebt}</span>
        <span><i style={{ background: 'var(--chart-1)' }} /> Equity: ₹{current.funding.equity}</span>
      </div>
    </figure>
  );
}

/* 2. Interactive Supply & Demand Equilibrium Curve (Recharts) */
export function SupplyDemandChart() {
  const [demandShift, setDemandShift] = useState(0);
  const [supplyShift, setSupplyShift] = useState(0);

  const quantities = [10, 25, 40, 55, 70, 85, 100];
  const data = quantities.map((q) => ({
    qty: q,
    demand: Math.max(10, Math.round(110 - 0.85 * q + demandShift)),
    supply: Math.max(10, Math.round(20 + 0.8 * q - supplyShift)),
  }));

  const eqQty = Math.max(10, Math.min(100, Math.round((90 + demandShift + supplyShift) / 1.65)));
  const eqPrice = Math.max(15, Math.round(110 - 0.85 * eqQty + demandShift));

  return (
    <figure className="lk-visual-card" aria-label="Interactive Supply and Demand Equilibrium">
      <div className="lk-visual-head">
        <span className="eyebrow">Shift Demand &amp; Supply to Watch Market Price Move</span>
        <span className="claim-badge claim-assumption">Interactive Model</span>
      </div>

      <div className="lk-two-sliders">
        <label className="lk-slider-row">
          <span>
            Buyer Demand Shift:{' '}
            <strong className="mono-figure">{demandShift >= 0 ? `+${demandShift}` : demandShift}</strong>
          </span>
          <input
            type="range"
            min={-25}
            max={30}
            step={5}
            value={demandShift}
            onChange={(e) => setDemandShift(Number(e.target.value))}
          />
        </label>
        <label className="lk-slider-row">
          <span>
            Seller Supply Shift:{' '}
            <strong className="mono-figure">{supplyShift >= 0 ? `+${supplyShift}` : supplyShift}</strong>
          </span>
          <input
            type="range"
            min={-25}
            max={30}
            step={5}
            value={supplyShift}
            onChange={(e) => setSupplyShift(Number(e.target.value))}
          />
        </label>
      </div>

      <div className="lk-chart-wrap">
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
            <XAxis
              dataKey="qty"
              type="number"
              domain={[10, 100]}
              tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
              label={{ value: 'Quantity', position: 'insideBottom', offset: -2, fill: 'var(--text-muted)', fontSize: 11 }}
            />
            <YAxis
              domain={[0, 140]}
              unit="₹"
              tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
            />
            <Tooltip
              contentStyle={{
                background: 'var(--tooltip-bg)',
                borderColor: 'var(--tooltip-border)',
                borderRadius: 10,
              }}
            />
            <Legend wrapperStyle={{ fontSize: '0.78rem' }} />
            <Line type="monotone" dataKey="demand" name="Demand" stroke="var(--chart-1)" strokeWidth={2.5} dot={false} />
            <Line type="monotone" dataKey="supply" name="Supply" stroke="var(--chart-3)" strokeWidth={2.5} dot={false} />
            <ReferenceDot x={eqQty} y={eqPrice} r={6} fill="var(--chart-2)" stroke="var(--bg-surface)" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="lk-eq-strip">
        <div>
          <span>Estimated Market Price</span>
          <strong className="mono-figure">₹{eqPrice}</strong>
        </div>
        <div>
          <span>Estimated Volume</span>
          <strong className="mono-figure">{eqQty} units</strong>
        </div>
        <div>
          <span>What It Signals</span>
          <strong>
            {demandShift > supplyShift + 5
              ? 'Scarcity lifts prices & margins'
              : supplyShift > demandShift + 5
                ? 'Oversupply triggers discounts'
                : 'Balanced market conditions'}
          </strong>
        </div>
      </div>
    </figure>
  );
}

/* 3. Interactive 6-Model Business & Revenue Matrix */
const BUSINESS_MODELS = [
  {
    id: 'direct',
    name: 'Direct Product Sale',
    flow: ['Factory Builds', 'Buyer Pays Once', 'Margin per Unit'],
    example: 'Cars, furniture, smartphones',
    predictability: 'Medium (repeat cycles)',
  },
  {
    id: 'subscription',
    name: 'Subscription / Repeat',
    flow: ['Service / Refill', 'Monthly / Annual Fee', 'High Retention'],
    example: 'Cloud software, chronic medicines, telecom',
    predictability: 'High (predictable cash)',
  },
  {
    id: 'razor',
    name: 'Razor & Blade',
    flow: ['Low-Cost Device', 'Repeat Consumables', 'High Lifetime Margin'],
    example: 'Printers + ink, diagnostic machines + kits',
    predictability: 'High (locked-in usage)',
  },
  {
    id: 'marketplace',
    name: 'Marketplace / Platform',
    flow: ['Connects Buyers', 'Sellers Fulfill', 'Small Fee per Order'],
    example: 'Online retail, stock exchanges, ride apps',
    predictability: 'Medium–High (network scale)',
  },
  {
    id: 'spread',
    name: 'Interest Spread',
    flow: ['Accept Deposits', 'Lend to Borrowers', 'Keep Rate Difference'],
    example: 'Commercial banks, housing finance lenders',
    predictability: 'Steady (watch bad loans)',
  },
  {
    id: 'contract',
    name: 'B2B Contract / CDMO',
    flow: ['Multi-Year Deal', 'Custom Production', 'Guaranteed Volume'],
    example: 'Pharma CDMOs, power EPCs, IT outsourcing',
    predictability: 'High (order-book backed)',
  },
];

export function BusinessModelsVisual() {
  const [selectedId, setSelectedId] = useState(BUSINESS_MODELS[0].id);
  const active = BUSINESS_MODELS.find((m) => m.id === selectedId) ?? BUSINESS_MODELS[0];

  return (
    <figure className="lk-visual-card" aria-label="Interactive Business Models Comparison">
      <div className="lk-visual-head">
        <span className="eyebrow">6 Universal Ways Companies Make Money · Click any model</span>
        <span className="claim-badge claim-fact">Interactive Map</span>
      </div>

      <div className="lk-model-grid" role="tablist" aria-label="Select business model">
        {BUSINESS_MODELS.map((m) => (
          <button
            key={m.id}
            type="button"
            role="tab"
            aria-selected={m.id === active.id}
            className={`lk-model-chip ${m.id === active.id ? 'is-active' : ''}`}
            onClick={() => setSelectedId(m.id)}
          >
            <strong>{m.name}</strong>
            <span>{m.example}</span>
          </button>
        ))}
      </div>

      <motion.div
        key={active.id}
        initial={{ opacity: 0.4, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="lk-model-flow-box"
      >
        <div className="lk-flow-inline">
          {active.flow.map((step, i) => (
            <div key={step} className="lk-flow-inline-step">
              <div className="lk-flow-pill">
                <small>0{i + 1}</small>
                <strong>{step}</strong>
              </div>
              {i < active.flow.length - 1 && <ArrowRight size={15} className="lk-flow-arrow" aria-hidden="true" />}
            </div>
          ))}
        </div>
        <div className="lk-eq-strip" style={{ marginTop: 12 }}>
          <div><span>Typical Examples</span><strong>{active.example}</strong></div>
          <div><span>Revenue Stability</span><strong>{active.predictability}</strong></div>
        </div>
      </motion.div>
    </figure>
  );
}

/* 4. Interactive Economies of Scale Visualizer */
export function CompetitionScaleVisual() {
  const [scale, setScale] = useState(2);
  const scales = [
    { label: 'Small (1×)', unitCost: 92, price: 100 },
    { label: 'Regional (2×)', unitCost: 82, price: 100 },
    { label: 'National (4×)', unitCost: 72, price: 100 },
    { label: 'Leader (8×)', unitCost: 64, price: 100 },
  ];
  const current = scales[scale - 1] ?? scales[0];
  const margin = current.price - current.unitCost;

  return (
    <figure className="lk-visual-card" aria-label="Economies of Scale Visualizer">
      <div className="lk-visual-head">
        <span className="eyebrow">How Scale Cuts Cost per Unit &amp; Widens Profit</span>
        <span className="claim-badge claim-assumption">Illustrative ₹100 Item</span>
      </div>

      <label className="lk-slider-row">
        <span>
          Company Scale: <strong>{current.label}</strong>
        </span>
        <input
          type="range"
          min={1}
          max={4}
          step={1}
          value={scale}
          onChange={(e) => setScale(Number(e.target.value))}
        />
      </label>

      <div className="lk-chart-wrap">
        <ResponsiveContainer width="100%" height={210}>
          <BarChart
            data={scales.map((s) => ({
              name: s.label,
              cost: s.unitCost,
              profit: s.price - s.unitCost,
            }))}
            margin={{ top: 10, right: 16, left: 0, bottom: 4 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
            <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
            <YAxis unit="₹" domain={[0, 105]} tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                background: 'var(--tooltip-bg)',
                borderColor: 'var(--tooltip-border)',
                borderRadius: 10,
              }}
            />
            <Bar dataKey="cost" stackId="a" name="Cost per Unit" fill="var(--chart-4)" />
            <Bar dataKey="profit" stackId="a" name="Profit Kept" fill="var(--chart-1)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="lk-eq-strip">
        <div><span>Selling Price</span><strong className="mono-figure">₹100</strong></div>
        <div><span>Unit Cost at {current.label}</span><strong className="mono-figure">₹{current.unitCost}</strong></div>
        <div><span>Profit Margin</span><strong className="mono-figure">₹{margin} ({margin}%)</strong></div>
      </div>
    </figure>
  );
}

/* 5. Self-Contained Animated Global Trade Flow SVG */
export function GlobalTradeFlowVisual() {
  const { markerId, markerUrl } = useFlowMarkerIds();
  const [fxMode, setFxMode] = useState<'neutral' | 'weak_inr' | 'tariff'>('neutral');

  const notes = {
    neutral: 'Balanced trade: raw inputs arrive from abroad, local plants add engineering value, and finished goods export globally.',
    weak_inr: 'Weaker local currency (₹ falls vs. USD): exporters earn more ₹ per dollar sold, while imported inputs become costlier.',
    tariff: 'New import tariff or port delay: incoming raw-material costs jump, squeezing firms that lack local alternatives.',
  };

  return (
    <figure className="lk-visual-card" aria-label="Global Trade Flow Diagram">
      <div className="lk-visual-head">
        <span className="eyebrow">Imports → Domestic Value Add → Exports</span>
        <span className="claim-badge claim-fact">Interactive Flow</span>
      </div>

      <div className="lk-pill-row" role="tablist" aria-label="Trade scenario">
        {([
          ['neutral', 'Normal Trade'],
          ['weak_inr', 'Currency Falls (₹ ↓)'],
          ['tariff', 'Tariff / Shock'],
        ] as const).map(([key, lbl]) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={fxMode === key}
            className={`lk-pill-btn ${fxMode === key ? 'is-active' : ''}`}
            onClick={() => setFxMode(key)}
          >
            {lbl}
          </button>
        ))}
      </div>

      <svg
        viewBox="0 0 680 180"
        className="lk-trade-svg"
        role="img"
        aria-label="Global trade flow from imports to domestic factory to domestic and export markets"
      >
        <FlowArrowDefs markerId={markerId} />

        <path
          d="M 164 90 L 256 90"
          fill="none"
          stroke={fxMode === 'tariff' ? 'var(--chart-4)' : 'var(--chart-3)'}
          strokeWidth={fxMode === 'tariff' ? '3' : '2.2'}
          strokeDasharray="5 4"
          markerEnd={markerUrl(fxMode === 'tariff' ? 'risk' : 'policy')}
        />
        <path
          d="M 424 76 C 464 76, 474 48, 510 48"
          fill="none"
          stroke="var(--chart-1)"
          strokeWidth={fxMode === 'weak_inr' ? '3' : '2.2'}
          markerEnd={markerUrl('money')}
        />
        <path
          d="M 424 104 C 464 104, 474 132, 510 132"
          fill="none"
          stroke="var(--chart-2)"
          strokeWidth="2.1"
          markerEnd={markerUrl('credit')}
        />

        <g transform="translate(88, 90)">
          <rect x={-76} y={-30} width={152} height={60} rx={12} className="lk-svg-node" />
          <text y={-4} textAnchor="middle" className="lk-svg-title">IMPORTS</text>
          <text y={14} textAnchor="middle" className="lk-svg-sub">Fuel, APIs, Chips, Steel</text>
        </g>

        <g transform="translate(340, 90)">
          <rect x={-84} y={-36} width={168} height={72} rx={14} className="lk-svg-node is-center" />
          <text y={-5} textAnchor="middle" className="lk-svg-title">DOMESTIC HUB</text>
          <text y={14} textAnchor="middle" className="lk-svg-sub">Manufacture &amp; Add Value</text>
        </g>

        <g transform="translate(592, 48)">
          <rect x={-80} y={-24} width={160} height={48} rx={10} className="lk-svg-node" />
          <text y={-2} textAnchor="middle" className="lk-svg-title is-sm">EXPORT MARKETS</text>
          <text y={13} textAnchor="middle" className="lk-svg-sub">Earn USD / EUR</text>
        </g>

        <g transform="translate(592, 132)">
          <rect x={-80} y={-24} width={160} height={48} rx={10} className="lk-svg-node" />
          <text y={-2} textAnchor="middle" className="lk-svg-title is-sm">LOCAL CUSTOMERS</text>
          <text y={13} textAnchor="middle" className="lk-svg-sub">Domestic Sales</text>
        </g>
      </svg>

      <div className="lk-pf-finance-note">{notes[fxMode]}</div>
    </figure>
  );
}

/* 6. Interactive 5-Year CAPEX vs. OPEX Chart */
export function CapexOpexVisual() {
  const data = [
    { year: 'Year 1', capex: 120, opex: 28 },
    { year: 'Year 2', capex: 15, opex: 32 },
    { year: 'Year 3', capex: 12, opex: 35 },
    { year: 'Year 4', capex: 18, opex: 38 },
    { year: 'Year 5', capex: 14, opex: 41 },
  ];

  return (
    <figure className="lk-visual-card" aria-label="CAPEX vs OPEX 5-year cash profile">
      <div className="lk-visual-head">
        <span className="eyebrow">5-Year Spending Pattern: Build Once (CAPEX) vs. Run Daily (OPEX)</span>
        <span className="claim-badge claim-assumption">Illustrative ₹ Cr</span>
      </div>

      <div className="lk-chart-wrap">
        <ResponsiveContainer width="100%" height={235}>
          <BarChart data={data} margin={{ top: 10, right: 16, left: 0, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
            <XAxis dataKey="year" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
            <YAxis unit="₹" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
            <Tooltip
              contentStyle={{
                background: 'var(--tooltip-bg)',
                borderColor: 'var(--tooltip-border)',
                borderRadius: 10,
              }}
            />
            <Legend wrapperStyle={{ fontSize: '0.78rem' }} />
            <Bar dataKey="capex" name="CAPEX (Factories & Assets)" fill="var(--chart-3)" radius={[6, 6, 0, 0]} />
            <Bar dataKey="opex" name="OPEX (Salaries, Fuel, Rent)" fill="var(--chart-1)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <figcaption className="lk-visual-caption">
        Notice the huge Year 1 CAPEX spike to build the plant, followed by smaller maintenance CAPEX and steady OPEX every year it operates.
      </figcaption>
    </figure>
  );
}

/* 7. Interactive Margins × Asset Turnover = ROI / ROCE Explorer */
export function MarginsRoiVisual() {
  const [margin, setMargin] = useState(12);
  const [turnover, setTurnover] = useState(1.6);
  const roi = (margin * turnover).toFixed(1);

  return (
    <figure className="lk-visual-card" aria-label="Interactive Margin and ROI calculator">
      <div className="lk-visual-head">
        <span className="eyebrow">Return on Capital ≈ Profit Margin × Asset Turnover</span>
        <span className="claim-badge claim-assumption">Interactive Formula</span>
      </div>

      <div className="lk-two-sliders">
        <label className="lk-slider-row">
          <span>
            Operating Profit Margin: <strong className="mono-figure">{margin}%</strong>
          </span>
          <input
            type="range"
            min={2}
            max={40}
            step={1}
            value={margin}
            onChange={(e) => setMargin(Number(e.target.value))}
          />
        </label>
        <label className="lk-slider-row">
          <span>
            Asset Turnover (Sales ÷ Capital): <strong className="mono-figure">{turnover.toFixed(1)}×</strong>
          </span>
          <input
            type="range"
            min={0.4}
            max={4.5}
            step={0.1}
            value={turnover}
            onChange={(e) => setTurnover(Number(e.target.value))}
          />
        </label>
      </div>

      <div className="lk-eq-strip">
        <div>
          <span>Profit Kept per ₹100 Sale</span>
          <strong className="mono-figure">₹{margin}</strong>
        </div>
        <div>
          <span>Sales per ₹100 Capital</span>
          <strong className="mono-figure">₹{Math.round(turnover * 100)}</strong>
        </div>
        <div>
          <span>Estimated Return (ROI)</span>
          <strong className="mono-figure" style={{ color: Number(roi) >= 15 ? 'var(--brand-secondary)' : 'var(--text-primary)' }}>
            {roi}%
          </strong>
        </div>
      </div>

      <figcaption className="lk-visual-caption">
        Try a Supermarket preset (4% margin × 4.2× turnover = 16.8% ROI) vs. a Specialty Factory (22% margin × 0.8× turnover = 17.6% ROI).
      </figcaption>
    </figure>
  );
}
