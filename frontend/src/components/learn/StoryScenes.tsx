import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, ArrowRight, ArrowLeft } from 'lucide-react';
import { FlowArrowDefs, useFlowMarkerIds } from '../visualizations/DirectionalFlow';

type StageRow = { id: string; label: string; amount: string; note: string };
type NodeRow = { id: string; title: string; sub: string; share: string; role: string };
type CorridorRow = { id: string; label: string; type: 'import' | 'export'; goods: string; x: number; y: number };

/* ── 01. Online Grocery Journey (6 Simple Visual Stages · ₹30L/mo) ──────── */
function formatInr(n: number): string {
  const abs = Math.abs(Math.round(n));
  return `${n < 0 ? '−' : ''}₹${abs.toLocaleString('en-IN')}`;
}

export function OnlineGroceryJourney({ config }: { config: Record<string, unknown> }) {
  const defaultSteps = Array.isArray(config.steps) ? (config.steps as StageRow[]) : [];
  const [salesLakh, setSalesLakh] = useState(Number(config.defaultSalesLakh ?? 30));
  const [goodsLakh, setGoodsLakh] = useState(Number(config.defaultGoodsCostLakh ?? 24));
  const [opexLakh, setOpexLakh] = useState(Number(config.defaultOpexLakh ?? 4));
  const [playing, setPlaying] = useState(false);
  const [focusStep, setFocusStep] = useState(0);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setInterval(() => setFocusStep((s) => (s + 1) % 6), 2200);
    return () => window.clearInterval(timer);
  }, [playing]);

  const grossLakh = Number((salesLakh - goodsLakh).toFixed(2));
  const profitLakh = Number((grossLakh - opexLakh).toFixed(2));
  const marginPct = salesLakh > 0 ? ((profitLakh / salesLakh) * 100).toFixed(2) : '0.00';

  const stages: StageRow[] = [
    {
      id: 'buy',
      label: 'Buy Products',
      amount: 'Stock In',
      note: defaultSteps[0]?.note ?? 'The business buys groceries from suppliers. Unsold stock stays available for future orders.',
    },
    {
      id: 'store',
      label: 'Store & Prepare',
      amount: 'Warehouse',
      note: defaultSteps[1]?.note ?? 'Products are stored and packed quickly when customers place orders.',
    },
    {
      id: 'sell',
      label: 'Sell Products',
      amount: `₹${salesLakh}L`,
      note: `Customers select groceries on the app and place ₹${salesLakh} lakh worth of orders this month.`,
    },
    {
      id: 'pay',
      label: 'Receive Payment',
      amount: 'UPI / Card',
      note: defaultSteps[3]?.note ?? 'Customers pay for their orders — online settlements can arrive a day or two later.',
    },
    {
      id: 'costs',
      label: 'Pay Costs',
      amount: `−₹${(goodsLakh + opexLakh).toFixed(1).replace(/\.0$/, '')}L`,
      note: `₹${goodsLakh} lakh pays for the groceries sold, plus ₹${opexLakh} lakh pays staff, warehouse rent, and deliveries.`,
    },
    {
      id: 'profit',
      label: 'Keep the Profit',
      amount: `₹${profitLakh}L`,
      note: `₹${profitLakh} lakh stays as operating profit — a ${marginPct}% margin (₹${marginPct} kept per ₹100 sold).`,
    },
  ];

  const active = stages[focusStep] ?? stages[0];
  const { markerId, markerUrl } = useFlowMarkerIds();
  const xs = [68, 178, 288, 398, 508, 618];

  const renderGlyph = (i: number) => {
    switch (i) {
      case 0: // Grocery crate from supplier
        return (
          <g>
            <rect x={-16} y={-8} width={32} height={22} rx={4} fill="var(--bg-surface)" stroke="var(--chart-3)" strokeWidth={1.8} />
            <circle cx={-6} cy={0} r={4} fill="var(--chart-1)" fillOpacity={0.65} />
            <circle cx={5} cy={1} r={4} fill="var(--chart-3)" fillOpacity={0.8} />
          </g>
        );
      case 1: // Warehouse box being packed
        return (
          <g>
            <path d="M-16 0 L0 -12 L16 0 L16 14 L-16 14 Z" fill="var(--bg-surface)" stroke="var(--chart-2)" strokeWidth={1.7} />
            <rect x={-6} y={4} width={12} height={10} fill="var(--chart-2)" fillOpacity={0.3} />
          </g>
        );
      case 2: // Shopping phone app
        return (
          <g>
            <rect x={-10} y={-15} width={20} height={30} rx={4} fill="var(--bg-surface)" stroke="var(--chart-1)" strokeWidth={1.8} />
            <rect x={-6} y={-9} width={12} height={14} rx={2} fill="var(--chart-1)" fillOpacity={0.28} />
            <circle cx={0} cy={10} r={1.8} fill="var(--chart-1)" />
          </g>
        );
      case 3: // Payment rupee coin
        return (
          <g>
            <circle cx={0} cy={0} r={14} fill="var(--bg-tinted)" stroke="var(--chart-1)" strokeWidth={1.9} />
            <text y={5} textAnchor="middle" fill="var(--brand-primary)" fontSize="14" fontWeight="700">₹</text>
          </g>
        );
      case 4: // Bills / Costs
        return (
          <g>
            <rect x={-14} y={-12} width={28} height={24} rx={4} fill="var(--bg-surface)" stroke="var(--chart-4)" strokeWidth={1.8} />
            <line x1={-8} y1={-3} x2={8} y2={-3} stroke="var(--chart-4)" strokeWidth={1.7} />
            <line x1={-8} y1={4} x2={4} y2={4} stroke="var(--chart-4)" strokeWidth={1.7} />
          </g>
        );
      default: // Profit kept
        return (
          <g>
            <rect x={-14} y={-11} width={28} height={24} rx={7} fill="var(--bg-tinted)" stroke="var(--chart-1)" strokeWidth={2} />
            <path d="M-7 1 L-2 6 L8 -5" fill="none" stroke="var(--chart-1)" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
    }
  };

  return (
    <div className="lv-scene-card">
      <div className="lv-scene-head">
        <span className="eyebrow">Online Grocery Journey · Illustrative Monthly Numbers (₹ Lakh)</span>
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

      <svg viewBox="0 0 686 154" className="lv-svg" role="img" aria-label="Online grocery journey from buying stock to keeping profit">
        <FlowArrowDefs markerId={markerId} />
        <path d={`M ${xs[0]} 64 L ${xs[xs.length - 1]} 64`} fill="none" stroke="var(--border-strong)" strokeWidth={2.2} strokeDasharray="6 4" markerEnd={markerUrl('money')} />
        <circle r="4" fill="var(--chart-1)" className="df-pulse-dot">
          <animateMotion dur="5.2s" repeatCount="indefinite" path={`M ${xs[0]} 64 L ${xs[xs.length - 1]} 64`} />
        </circle>
        {stages.map((st, i) => {
          const isAct = i === focusStep;
          return (
            <g
              key={st.id}
              transform={`translate(${xs[i]}, 64)`}
              onClick={() => { setPlaying(false); setFocusStep(i); }}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setPlaying(false); setFocusStep(i); } }}
              role="button"
              tabIndex={0}
              aria-pressed={isAct}
              className="lv-click-node"
            >
              <circle r={isAct ? 35 : 29} className={`lv-stage-halo ${isAct ? 'is-active' : ''}`} />
              {renderGlyph(i)}
              <text y={52} textAnchor="middle" className={`lv-node-title ${isAct ? 'is-active' : ''}`}>{st.label}</text>
              <text y={68} textAnchor="middle" className="lv-node-amt">{st.amount}</text>
            </g>
          );
        })}
      </svg>

      <div className="lv-three-sliders">
        <label className="lk-slider-row">
          <span>Monthly Sales: <strong className="mono-figure">₹{salesLakh}L</strong></span>
          <input type="range" min={15} max={60} step={1} value={salesLakh} onChange={(e) => setSalesLakh(Number(e.target.value))} />
        </label>
        <label className="lk-slider-row">
          <span>Cost of Groceries Sold: <strong className="mono-figure">₹{goodsLakh}L</strong></span>
          <input type="range" min={10} max={50} step={0.5} value={goodsLakh} onChange={(e) => setGoodsLakh(Number(e.target.value))} />
        </label>
        <label className="lk-slider-row">
          <span>Staff, Hub &amp; Delivery: <strong className="mono-figure">₹{opexLakh}L</strong></span>
          <input type="range" min={2} max={12} step={0.5} value={opexLakh} onChange={(e) => setOpexLakh(Number(e.target.value))} />
        </label>
      </div>

      <div className="lv-trio-strip">
        <div><span>Gross Profit (Before Bills)</span><strong className="mono-figure">₹{grossLakh} lakh</strong></div>
        <div><span>Operating Profit</span><strong className="mono-figure" style={{ color: profitLakh >= 0 ? 'var(--brand-secondary)' : 'var(--status-danger-text)' }}>₹{profitLakh} lakh</strong></div>
        <div><span>Operating Margin</span><strong className="mono-figure">{marginPct}%</strong></div>
      </div>

      <motion.div key={active.id} initial={{ opacity: 0.45, y: 4 }} animate={{ opacity: 1, y: 0 }} className="lv-spotlight">
        <div className="lv-spotlight-meta">
          <span className="lv-badge-pill">Step 0{focusStep + 1} · {active.label}</span>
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
