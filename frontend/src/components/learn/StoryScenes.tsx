import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, ArrowRight, ArrowLeft } from 'lucide-react';
import { FlowArrowDefs, useFlowMarkerIds } from '../visualizations/DirectionalFlow';

type StageRow = { id: string; label: string; amount: string; note: string };
type NodeRow = { id: string; title: string; sub: string; share: string; role: string };
type CorridorRow = { id: string; label: string; type: 'import' | 'export'; goods: string; x: number; y: number };

/* ── 01. Realistic Interactive Bakery P&L + CAPEX Separator ─────────────── */
function formatInr(n: number): string {
  const abs = Math.abs(Math.round(n));
  return `${n < 0 ? '−' : ''}₹${abs.toLocaleString('en-IN')}`;
}

export function BakeryValueJourney({ config }: { config: Record<string, unknown> }) {
  const daysPerMonth = Number(config.daysPerMonth ?? 26);
  const wastePct = Number(config.wastePct ?? 3);
  const salaries = Number(config.salaries ?? 165000);
  const rent = Number(config.rent ?? 85000);
  const utilitiesDelivery = Number(config.utilitiesDelivery ?? 95000);
  const miscUpkeep = Number(config.miscUpkeep ?? 25000);
  const capexTotal = Number(config.capexTotal ?? 2400000);
  const usefulMonths = Number(config.usefulMonths ?? 60);
  const workingCapitalNeed = Number(config.workingCapitalNeed ?? 350000);

  const [ordersPerDay, setOrdersPerDay] = useState(Number(config.defaultOrdersPerDay ?? 180));
  const [avgBill, setAvgBill] = useState(Number(config.defaultAvgBill ?? 220));
  const [ingredientPct, setIngredientPct] = useState(Number(config.defaultIngredientPct ?? 42));
  const [playing, setPlaying] = useState(false);
  const [focusStep, setFocusStep] = useState(0);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setInterval(() => setFocusStep((s) => (s + 1) % 6), 2100);
    return () => window.clearInterval(timer);
  }, [playing]);

  const monthlyRev = ordersPerDay * avgBill * daysPerMonth;
  const ingredientsCost = Math.round((monthlyRev * ingredientPct) / 100);
  const wasteCost = Math.round((monthlyRev * wastePct) / 100);
  const grossProfit = monthlyRev - ingredientsCost - wasteCost;
  const fixedOpex = salaries + rent + utilitiesDelivery + miscUpkeep;
  const ebitda = grossProfit - fixedOpex;
  const monthlyDep = Math.round(capexTotal / Math.max(1, usefulMonths));
  const ebit = ebitda - monthlyDep;
  const ebitMarginPct = monthlyRev > 0 ? ((ebit / monthlyRev) * 100).toFixed(1) : '0.0';
  const annualEbit = ebit * 12;

  const stages: StageRow[] = [
    { id: 'orders', label: 'Daily Sales', amount: `${ordersPerDay}/day`, note: `${ordersPerDay} orders × ₹${avgBill} avg bill × ${daysPerMonth} days = ${formatInr(monthlyRev)}/month.` },
    { id: 'cogs', label: 'Ingredients', amount: `−${ingredientPct + wastePct}%`, note: `Flour/butter/packaging ${formatInr(ingredientsCost)} + ${wastePct}% wastage ${formatInr(wasteCost)}.` },
    { id: 'gross', label: 'Gross Profit', amount: formatInr(grossProfit), note: `Left after direct food costs — funds staff, rent, power, and profits.` },
    { id: 'opex', label: 'Monthly OPEX', amount: `−${formatInr(fixedOpex)}`, note: `Staff ${formatInr(salaries)} + Rent ${formatInr(rent)} + Power/Apps ${formatInr(utilitiesDelivery)} + Misc ${formatInr(miscUpkeep)}.` },
    { id: 'dep', label: 'Equip. Wear', amount: `−${formatInr(monthlyDep)}`, note: `₹${(capexTotal / 100000).toFixed(0)}L ovens/interiors CAPEX spread over ${usefulMonths} months (NOT expensed day 1!).` },
    { id: 'ebit', label: 'EBIT Profit', amount: formatInr(ebit), note: `₹${ebitMarginPct} earned per ₹100 sold (${formatInr(annualEbit)} annualized before interest/tax).` },
  ];

  const active = stages[focusStep] ?? stages[0];
  const { markerId, markerUrl } = useFlowMarkerIds();
  const xs = [68, 178, 288, 398, 508, 618];

  return (
    <div className="lv-scene-card">
      <div className="lv-scene-head">
        <span className="eyebrow">Realistic Neighbourhood Bakery · Monthly P&amp;L (Illustrative)</span>
        <button
          type="button"
          className="lv-play-btn"
          onClick={() => setPlaying((p) => !p)}
          aria-pressed={playing}
        >
          {playing ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
          {playing ? 'Pause' : 'Play Journey'}
        </button>
      </div>

      <div className="lv-three-sliders">
        <label className="lk-slider-row">
          <span>Orders / Day: <strong className="mono-figure">{ordersPerDay}</strong></span>
          <input type="range" min={100} max={280} step={10} value={ordersPerDay} onChange={(e) => setOrdersPerDay(Number(e.target.value))} />
        </label>
        <label className="lk-slider-row">
          <span>Avg Bill: <strong className="mono-figure">₹{avgBill}</strong></span>
          <input type="range" min={150} max={320} step={10} value={avgBill} onChange={(e) => setAvgBill(Number(e.target.value))} />
        </label>
        <label className="lk-slider-row">
          <span>Ingredients %: <strong className="mono-figure">{ingredientPct}%</strong></span>
          <input type="range" min={34} max={54} step={1} value={ingredientPct} onChange={(e) => setIngredientPct(Number(e.target.value))} />
        </label>
      </div>

      <svg viewBox="0 0 686 132" className="lv-svg" role="img" aria-label="Monthly bakery economics flow from daily orders to operating profit">
        <FlowArrowDefs markerId={markerId} />
        <path d={`M ${xs[0]} 52 L ${xs[xs.length - 1]} 52`} fill="none" stroke="var(--border-strong)" strokeWidth={2.2} strokeDasharray="6 4" markerEnd={markerUrl('money')} />
        <circle r="4" fill="var(--chart-1)" className="df-pulse-dot">
          <animateMotion dur="5s" repeatCount="indefinite" path={`M ${xs[0]} 52 L ${xs[xs.length - 1]} 52`} />
        </circle>
        {stages.map((st, i) => {
          const isAct = i === focusStep;
          return (
            <g
              key={st.id}
              transform={`translate(${xs[i]}, 52)`}
              onClick={() => { setPlaying(false); setFocusStep(i); }}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setPlaying(false); setFocusStep(i); } }}
              role="button"
              tabIndex={0}
              aria-pressed={isAct}
              className="lv-click-node"
            >
              <circle r={isAct ? 32 : 27} className={`lv-stage-halo ${isAct ? 'is-active' : ''}`} />
              <text y={4} textAnchor="middle" className="lv-node-amt">{i + 1 < 10 ? `0${i + 1}` : i + 1}</text>
              <text y={49} textAnchor="middle" className={`lv-node-title ${isAct ? 'is-active' : ''}`}>{st.label}</text>
              <text y={65} textAnchor="middle" className="lv-node-amt">{st.amount}</text>
            </g>
          );
        })}
      </svg>

      <div className="lv-trio-strip">
        <div><span>Monthly Revenue</span><strong className="mono-figure">{formatInr(monthlyRev)}</strong></div>
        <div><span>Operating Profit (EBIT)</span><strong className="mono-figure">{formatInr(ebit)} ({ebitMarginPct}%)</strong></div>
        <div><span>Separate CAPEX &amp; WC</span><strong className="mono-figure">{formatInr(capexTotal)} / {formatInr(workingCapitalNeed)}</strong></div>
      </div>

      <motion.div key={active.id} initial={{ opacity: 0.45, y: 4 }} animate={{ opacity: 1, y: 0 }} className="lv-spotlight">
        <div className="lv-spotlight-meta">
          <span className="lv-badge-pill">{active.label} · {active.amount}</span>
        </div>
        <p>{active.note}</p>
      </motion.div>
    </div>
  );
}

/* ── 02. Dual-Flow Supply Chain Ecosystem (Goods → vs. Money ←) ────────── */
export function SupplyChainEcosystemScene({ config }: { config: Record<string, unknown> }) {
  const nodes = Array.isArray(config.nodes) ? (config.nodes as NodeRow[]) : [];
  const [selectedId, setSelectedId] = useState(nodes[1]?.id ?? nodes[0]?.id ?? '');
  const [showGoods, setShowGoods] = useState(true);
  const [showMoney, setShowMoney] = useState(true);
  const { markerId, markerUrl } = useFlowMarkerIds();
  if (!nodes.length) return null;

  const active = nodes.find((n) => n.id === selectedId) ?? nodes[0];
  const xs = [72, 206, 340, 474, 608];

  return (
    <div className="lv-scene-card">
      <div className="lv-scene-head">
        <span className="eyebrow">Two Opposite Flows · Click any participant</span>
        <div className="lv-toggle-row">
          <button
            type="button"
            className={`lv-chip ${showGoods ? 'is-goods' : ''}`}
            onClick={() => setShowGoods((v) => !v)}
            aria-pressed={showGoods}
          >
            <ArrowRight size={12} aria-hidden="true" /> Goods
          </button>
          <button
            type="button"
            className={`lv-chip ${showMoney ? 'is-money' : ''}`}
            onClick={() => setShowMoney((v) => !v)}
            aria-pressed={showMoney}
          >
            <ArrowLeft size={12} aria-hidden="true" /> Payments
          </button>
        </div>
      </div>

      <svg
        viewBox="0 0 680 198"
        className="lv-svg"
        role="img"
        aria-label="Supply chain showing physical goods moving right and payments moving left"
      >
        <FlowArrowDefs markerId={markerId} />

        {/* Upper stream: Physical Goods → */}
        {showGoods && (
          <g>
            <path d="M 72 52 L 608 52" fill="none" stroke="var(--chart-1)" strokeWidth={2.4} markerEnd={markerUrl('money')} />
            <text x="340" y="38" textAnchor="middle" className="lv-stream-lbl is-goods">PHYSICAL PRODUCTS &amp; MATERIALS →</text>
            <circle r="4" fill="var(--chart-1)">
              <animateMotion dur="4.2s" repeatCount="indefinite" path="M 72 52 L 608 52" />
            </circle>
          </g>
        )}

        {/* Lower stream: Money / Payments ← */}
        {showMoney && (
          <g>
            <path d="M 608 162 L 72 162" fill="none" stroke="var(--chart-2)" strokeWidth={2.4} strokeDasharray="6 4" markerEnd={markerUrl('credit')} />
            <text x="340" y="182" textAnchor="middle" className="lv-stream-lbl is-money">← PAYMENTS FLOWING BACK (₹100 SPLIT)</text>
            <circle r="4" fill="var(--chart-2)">
              <animateMotion dur="4.2s" repeatCount="indefinite" path="M 608 162 L 72 162" />
            </circle>
          </g>
        )}

        {nodes.map((node, i) => {
          const isAct = node.id === active.id;
          return (
            <g
              key={node.id}
              transform={`translate(${xs[i]}, 107)`}
              onClick={() => setSelectedId(node.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedId(node.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-pressed={isAct}
              className="lv-click-node"
            >
              <rect
                x={-54}
                y={-34}
                width={108}
                height={68}
                rx={12}
                className={`lv-eco-rect ${isAct ? 'is-active' : ''}`}
              />
              <text y={-10} textAnchor="middle" className="lv-eco-title">{node.title}</text>
              <text y={6} textAnchor="middle" className="lv-eco-sub">{node.sub}</text>
              <text y={22} textAnchor="middle" className="lv-node-amt">{node.share}</text>
            </g>
          );
        })}
      </svg>

      <motion.div
        key={active.id}
        initial={{ opacity: 0.4, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="lv-spotlight"
      >
        <div className="lv-spotlight-meta">
          <span className="lv-badge-pill">{active.share} slice</span>
          <h3>{active.title}</h3>
        </div>
        <p>{active.role}</p>
      </motion.div>
    </div>
  );
}

/* ── 08. Animated Cash Conversion Cycle Clock ───────────────────────────── */
export function CashConversionCycleScene({ config }: { config: Record<string, unknown> }) {
  const [invDays, setInvDays] = useState(Number(config.defaultInvDays ?? 40));
  const [recDays, setRecDays] = useState(Number(config.defaultRecDays ?? 55));
  const [payDays, setPayDays] = useState(Number(config.defaultPayDays ?? 30));

  const monthlySales = Number(config.monthlySales ?? 2000000);
  const dailySales = monthlySales / 30;
  const ccc = invDays + recDays - payDays;
  const cashTrapped = Math.round(dailySales * ccc);
  const riskTone =
    ccc <= 15
      ? 'Excellent — cash returns fast (or ahead of supplier bills!)'
      : ccc <= 60
        ? 'Manageable working capital requirement'
        : `Cash Squeeze! ~${formatInr(cashTrapped)} permanently locked inside operations`;

  return (
    <div className="lv-scene-card">
      <div className="lv-scene-head">
        <span className="eyebrow">Animated Cash Conversion Cycle · Stretch the waits below</span>
        <span className="lv-badge-pill">{ccc} Net Cash Days</span>
      </div>

      <div className="lv-cycle-layout">
        <svg viewBox="0 0 280 240" className="lv-cycle-svg" role="img" aria-label="Circular cash conversion cycle diagram">
          <circle cx="140" cy="120" r="82" fill="none" stroke="var(--border-strong)" strokeWidth="2.5" strokeDasharray="6 5" />
          <circle r="6" fill={ccc > 65 ? 'var(--chart-4)' : 'var(--chart-1)'}>
            <animateMotion
              dur={ccc <= 15 ? '3s' : ccc <= 65 ? '5s' : '8s'}
              repeatCount="indefinite"
              path="M 140 38 A 82 82 0 1 1 139.9 38"
            />
          </circle>
          <text x="140" y="114" textAnchor="middle" className="lv-cycle-big">{ccc}</text>
          <text x="140" y="132" textAnchor="middle" className="lv-eco-sub">days trapped</text>

          {[
            { x: 140, y: 26, label: 'Cash Out' },
            { x: 232, y: 120, label: `Stock ${invDays}d` },
            { x: 140, y: 214, label: `Wait ${recDays}d` },
            { x: 48, y: 120, label: `Credit ${payDays}d` },
          ].map((pt) => (
            <g key={pt.label} transform={`translate(${pt.x}, ${pt.y})`}>
              <rect x={-34} y={-12} width={68} height={24} rx={12} fill="var(--bg-surface)" stroke="var(--border-strong)" />
              <text y={4} textAnchor="middle" className="lv-eco-sub" style={{ fill: 'var(--text-primary)', fontWeight: 600 }}>{pt.label}</text>
            </g>
          ))}
        </svg>

        <div className="lv-cycle-controls">
          <label className="lk-slider-row">
            <span>Days Sitting in Inventory: <strong className="mono-figure">{invDays} days</strong></span>
            <input type="range" min={5} max={120} value={invDays} onChange={(e) => setInvDays(Number(e.target.value))} />
          </label>
          <label className="lk-slider-row">
            <span>Customer Payment Wait: <strong className="mono-figure">{recDays} days</strong></span>
            <input type="range" min={0} max={150} value={recDays} onChange={(e) => setRecDays(Number(e.target.value))} />
          </label>
          <label className="lk-slider-row">
            <span>Supplier Grace Days (Credit): <strong className="mono-figure">{payDays} days</strong></span>
            <input type="range" min={0} max={90} value={payDays} onChange={(e) => setPayDays(Number(e.target.value))} />
          </label>

          <div className={`lv-status-box ${ccc > 60 ? 'is-warn' : ''}`}>
            <strong>Formula:</strong> ({invDays} + {recDays} − {payDays}) × {formatInr(dailySales)}/day = <strong>{formatInr(cashTrapped)} locked</strong>
            <span>{riskTone}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── 11. Interactive Stylized World Trade Map ───────────────────────────── */
export function GlobalTradeWorldMap({ config }: { config: Record<string, unknown> }) {
  const corridors = Array.isArray(config.corridors) ? (config.corridors as CorridorRow[]) : [];
  const hub = (config.hub as { label: string; x: number; y: number } | undefined) ?? { label: 'India Hub', x: 452, y: 182 };
  const [selectedId, setSelectedId] = useState(corridors[0]?.id ?? 'china');
  const [scenario, setScenario] = useState<'normal' | 'fx' | 'tariff'>('normal');
  const { markerId, markerUrl } = useFlowMarkerIds();
  if (!corridors.length) return null;

  const active = corridors.find((c) => c.id === selectedId) ?? corridors[0];
  const scenarioMsg = {
    normal: 'Raw inputs flow into domestic factories; finished goods export to earn foreign currency.',
    fx: 'Weaker ₹ helps exporters earn more rupees per dollar, while imported oil/APIs cost more.',
    tariff: 'Higher tariffs or port disruptions hit import-heavy industries first and spur local alternatives.',
  }[scenario];

  return (
    <div className="lv-scene-card">
      <div className="lv-scene-head">
        <span className="eyebrow">World Trade Corridors · Click any region</span>
        <div className="lv-toggle-row">
          {([['normal', 'Normal'], ['fx', '₹ Weakens'], ['tariff', 'Tariff Shock']] as const).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              className={`lv-chip ${scenario === k ? 'is-active' : ''}`}
              onClick={() => setScenario(k)}
              aria-pressed={scenario === k}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 660 296" className="lv-svg lv-world-svg" role="img" aria-label="Interactive world trade map linking India to global suppliers and export markets">
        <FlowArrowDefs markerId={markerId} />

        {/* Stylized subtle continents silhouette */}
        <g fill="var(--bg-subtle)" stroke="var(--border-subtle)" strokeWidth={1}>
          <path d="M58 68 Q120 48 188 76 Q210 112 182 146 Q128 164 82 128 Z" />
          <path d="M168 178 Q210 176 226 218 Q208 268 178 262 Q156 224 168 178 Z" />
          <path d="M276 64 Q366 48 410 86 Q396 122 332 128 Q284 114 276 64 Z" />
          <path d="M294 138 Q364 138 394 184 Q380 254 334 264 Q296 224 294 138 Z" />
          <path d="M402 84 Q530 62 590 120 Q568 186 486 196 Q430 166 402 84 Z" />
          <path d="M518 214 Q572 208 588 242 Q562 264 522 252 Z" />
        </g>

        {/* Trade corridors */}
        {corridors.map((c) => {
          const isImp = c.type === 'import';
          const isSel = c.id === active.id;
          const sx = isImp ? c.x : hub.x;
          const sy = isImp ? c.y : hub.y;
          const ex = isImp ? hub.x : c.x;
          const ey = isImp ? hub.y : c.y;
          const cx = (sx + ex) / 2;
          const cy = Math.min(sy, ey) - 34;
          const strokeColor =
            isImp
              ? scenario === 'tariff' ? 'var(--chart-4)' : 'var(--chart-3)'
              : scenario === 'fx' ? 'var(--chart-1)' : 'var(--chart-2)';
          return (
            <path
              key={c.id}
              d={`M ${sx} ${sy} Q ${cx} ${cy} ${ex} ${ey}`}
              fill="none"
              stroke={strokeColor}
              strokeWidth={isSel ? 3 : 1.9}
              strokeDasharray={isImp ? '5 4' : undefined}
              markerEnd={markerUrl(isImp ? (scenario === 'tariff' ? 'risk' : 'policy') : scenario === 'fx' ? 'money' : 'credit')}
              opacity={isSel ? 1 : 0.65}
            />
          );
        })}

        {/* India Hub */}
        <g transform={`translate(${hub.x}, ${hub.y})`}>
          <circle r={11} fill="var(--chart-1)" stroke="var(--bg-surface)" strokeWidth={2.5} />
          <text y={25} textAnchor="middle" className="lv-eco-title" style={{ fill: 'var(--brand-secondary)' }}>INDIA HUB</text>
        </g>

        {/* Partner markers */}
        {corridors.map((c) => {
          const isAct = c.id === active.id;
          return (
            <g
              key={c.id}
              transform={`translate(${c.x}, ${c.y})`}
              onClick={() => setSelectedId(c.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedId(c.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-pressed={isAct}
              className="lv-click-node"
            >
              <circle r={isAct ? 9 : 6.5} fill={c.type === 'import' ? 'var(--chart-3)' : 'var(--chart-2)'} stroke="var(--bg-surface)" strokeWidth={2} />
              <text y={-13} textAnchor="middle" className={`lv-eco-title ${isAct ? 'is-active' : ''}`}>
                {c.label}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="lv-spotlight">
        <div className="lv-spotlight-meta">
          <span className="lv-badge-pill">{active.type === 'import' ? 'Import Source → India' : 'India → Export Market'}</span>
          <h3>{active.label}: {active.goods}</h3>
        </div>
        <p>{scenarioMsg}</p>
      </div>
    </div>
  );
}
