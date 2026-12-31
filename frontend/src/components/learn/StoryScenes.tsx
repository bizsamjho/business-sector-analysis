import { useEffect, useState, useSyncExternalStore } from 'react';
import { Play, Pause, ArrowRight, ArrowLeft } from 'lucide-react';
import { FlowArrowDefs, useFlowMarkerIds } from '../visualizations/DirectionalFlow';
import { LearningCourseArtwork } from './LearningCourseArtwork';

type StageRow = { id: string; label: string; amount: string; note: string };
type NodeRow = { id: string; title: string; sub: string; share: string; role: string };
type CorridorRow = { id: string; label: string; type: 'import' | 'export'; goods: string; x: number; y: number };
type TradeScenario = 'normal' | 'fx' | 'tariff';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';
const reducedMotionPreference = () => globalThis.matchMedia?.(reducedMotionQuery);

function subscribeToMotionPreference(callback: () => void) {
  const preference = reducedMotionPreference();
  preference?.addEventListener('change', callback);
  return () => preference?.removeEventListener('change', callback);
}

function useReducedMotion() {
  return useSyncExternalStore(subscribeToMotionPreference, () => reducedMotionPreference()?.matches ?? false, () => true);
}

function corridorImpact(corridor: CorridorRow, scenario: TradeScenario) {
  if (scenario === 'fx') {
    const example = corridor.id === 'gulf' ? 'Fuel buyers pay more rupees for the same dollar-priced shipment.'
      : corridor.id === 'china' ? 'Pharma and electronics importers pay more rupees for the same dollar-priced inputs.'
        : corridor.type === 'import' ? 'Buyers pay more rupees for the same dollar-priced shipment.'
          : `Dollar receipts from ${corridor.label} convert to more rupees; imported input costs can offset that gain.`;
    return { label: corridor.type === 'import' ? 'Higher rupee cost' : 'Higher rupee receipts', detail: example, affected: true };
  }
  if (scenario === 'tariff') {
    return corridor.id === 'china' && corridor.type === 'import'
      ? { label: 'Higher landed cost', detail: 'In this scenario, India raises a duty on selected Chinese components. Affected buyers pay more at the border or look for substitutes.', affected: true }
      : { label: 'No direct duty change', detail: `This illustrative duty targets selected Chinese components, not ${corridor.label}. Downstream costs could still change.`, affected: false };
  }
  return { label: corridor.type === 'import' ? 'Import to India' : 'Export from India', detail: `${corridor.label} trades with India in ${corridor.goods.toLowerCase()}.`, affected: false };
}

function formatInr(n: number): string {
  const abs = Math.abs(Math.round(n));
  return `${n < 0 ? '−' : ''}₹${abs.toLocaleString('en-IN')}`;
}

function GroceryFrameArt({ stage }: { stage: string }) {
  return (
    <svg className="lv-story-illustration" viewBox="0 0 96 58" aria-hidden="true" focusable="false">
      <rect width="96" height="58" rx="7" fill="var(--bg-amber-soft)" />
      <circle cx="70" cy="19" r="11" fill="var(--brand-gold)" opacity=".3" />
      <path d="M10 48h76" stroke="var(--brand-gold)" opacity=".55" />
      <g stroke="var(--text-primary)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
        {stage === 'order' && <>
          <rect x="31" y="8" width="32" height="42" rx="6" fill="var(--bg-surface)" />
          <path d="M33 40V14q0-4 4-4h19l-17 30Z" fill="var(--bg-tinted)" stroke="none" />
          <path d="M38 23h18l-3 8H41l-3-8Zm4 0 2-5m8 5-2-5m-7 20h9" fill="var(--brand-gold)" />
        </>}
        {stage === 'sell' && <>
          <path d="M32 20h32l4 29H27z" fill="var(--brand-gold)" />
          <path d="M58 21h6l4 28H54z" fill="var(--brand-accent)" stroke="none" />
          <path d="M40 22v-5a8 8 0 0 1 16 0v5m-14 14 4 4 9-10" fill="none" />
        </>}
        {stage === 'pay' && <>
          <rect x="22" y="16" width="51" height="30" rx="5" fill="var(--brand-primary)" />
          <path d="M23 23h49v6H23z" fill="var(--bg-tinted)" />
          <path d="M30 37h13" fill="none" />
          <circle cx="64" cy="41" r="11" fill="var(--brand-gold)" />
          <path d="m60 41 3 3 5-6" fill="none" />
        </>}
        {stage === 'profit' && <>
          <path d="M27 13h35v37l-5-3-6 3-6-3-6 3-6-3-6 3z" fill="var(--bg-surface)" />
          <path d="M34 25h17m-17 6h17m-17 6h10" fill="none" />
          <circle cx="64" cy="38" r="13" fill="var(--brand-gold)" />
          <path d="m59 38 4 4 7-8" fill="none" />
        </>}
      </g>
    </svg>
  );
}

export function OnlineGroceryJourney({ config }: { config: Record<string, unknown> }) {
  const defaultSteps = Array.isArray(config.steps) ? (config.steps as StageRow[]) : [];
  const [salesLakh, setSalesLakh] = useState(Number(config.defaultSalesLakh ?? 30));
  const [goodsLakh, setGoodsLakh] = useState(Number(config.defaultGoodsCostLakh ?? 24));
  const [opexLakh, setOpexLakh] = useState(Number(config.defaultOpexLakh ?? 4));
  const [playing, setPlaying] = useState(false);
  const [focusStep, setFocusStep] = useState(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!playing || reducedMotion) return undefined;
    const timer = window.setInterval(() => setFocusStep((s) => (s + 1) % 4), 2200);
    return () => window.clearInterval(timer);
  }, [playing, reducedMotion]);

  const grossLakh = Number((salesLakh - goodsLakh).toFixed(2));
  const profitLakh = Number((grossLakh - opexLakh).toFixed(2));
  const marginPct = salesLakh > 0 ? ((profitLakh / salesLakh) * 100).toFixed(2) : '0.00';

  const stages: StageRow[] = [
    {
      id: 'order',
      label: 'Order',
      amount: 'Customer requests goods',
      note: 'A customer requests groceries. An order is not yet a recognized sale.',
    },
    {
      id: 'sell',
      label: 'Sale',
      amount: `₹${salesLakh}L`,
      note: `The store recognizes ₹${salesLakh} lakh in monthly sales when it delivers groceries to customers.`,
    },
    {
      id: 'pay',
      label: 'Payment',
      amount: 'UPI / Card',
      note: defaultSteps.find(({ id }) => id === 'pay')?.note ?? 'Customers pay for their orders — online settlements can arrive a day or two later.',
    },
    {
      id: 'profit',
      label: 'Profit · Keep the Profit',
      amount: `₹${profitLakh}L`,
      note: profitLakh >= 0
        ? `₹${profitLakh} lakh stays as operating profit after grocery costs and operating expenses — a ${marginPct}% margin.`
        : `Grocery costs and operating expenses exceed sales by ₹${Math.abs(profitLakh)} lakh, an operating loss.`,
    },
  ];

  const active = stages[focusStep] ?? stages[0];

  return (
    <div className="lv-scene-card">
      <div className="lv-scene-head">
        <span className="eyebrow">Online Grocery Journey · Illustrative Monthly Numbers (₹ Lakh)</span>
        {!reducedMotion && <button
          type="button"
          className="lv-play-btn"
          onClick={() => setPlaying((p) => !p)}
          aria-pressed={playing}
        >
          {playing ? <Pause size={13} aria-hidden="true" /> : <Play size={13} aria-hidden="true" />}
          {playing ? 'Pause' : 'Play Journey'}
        </button>}
      </div>

      <div className="lv-storyboard">
        <LearningCourseArtwork />
        <ol className="lv-story-rail" aria-label="Grocery storyboard flowchart">
          {stages.map((stage, index) => (
            <li key={stage.id}>
              <button type="button" className="lv-story-frame" aria-pressed={index === focusStep}
                onClick={() => { setPlaying(false); setFocusStep(index); }}>
                <GroceryFrameArt stage={stage.id} />
                <span className="lv-story-number">Frame {String(index + 1).padStart(2, '0')}</span>
                <strong>{stage.label}</strong>
                <span>{stage.amount}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>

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

      <div className="lv-spotlight" role="status">
        <div className="lv-spotlight-meta">
          <span className="lv-badge-pill">Step 0{focusStep + 1} · {active.label}</span>
        </div>
        <p>{active.note}</p>
      </div>
    </div>
  );
}

/* ── 02. Dual-Flow Supply Chain Ecosystem (Goods → vs. Money ←) ────────── */
export function SupplyChainEcosystemScene({ config }: { config: Record<string, unknown> }) {
  const nodes = Array.isArray(config.nodes) ? (config.nodes as NodeRow[]) : [];
  const [selectedId, setSelectedId] = useState(nodes[1]?.id ?? nodes[0]?.id ?? '');
  const [showGoods, setShowGoods] = useState(true);
  const [showMoney, setShowMoney] = useState(true);
  const [delayed, setDelayed] = useState(false);
  const reducedMotion = useReducedMotion();
  const { markerId, markerUrl } = useFlowMarkerIds();
  if (!nodes.length) return null;

  const active = nodes.find((n) => n.id === selectedId) ?? nodes[0];
  const delayStages: Record<string, string> = {
    supplier: 'Flour shipment late',
    factory: 'Production slows',
    warehouse: 'Dispatch delayed',
    retail: 'Stock runs low',
    customer: 'Orders may wait',
  };

  return (
    <div className="lv-scene-card">
      <div className="lv-scene-head">
        <span className="eyebrow">Two Opposite Flows · Click any participant</span>
        <div className="lv-toggle-row">
          <button type="button" className={`lv-chip ${delayed ? 'is-active' : ''}`}
            aria-pressed={delayed} onClick={() => setDelayed((value) => !value)}>
            Supplier Delay
          </button>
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
        role="group"
        aria-label="Supply chain showing physical goods moving right and payments moving left"
      >
        <FlowArrowDefs markerId={markerId} />

        {/* Upper stream: Physical Goods → */}
        {showGoods && (
          <g>
            <path d="M 72 52 L 608 52" fill="none" stroke={delayed ? 'var(--chart-4)' : 'var(--chart-1)'} strokeDasharray={delayed ? '5 4' : undefined} strokeWidth={2.4} markerEnd={markerUrl(delayed ? 'risk' : 'money')} />
            <text x="340" y="38" textAnchor="middle" className="lv-stream-lbl is-goods">PHYSICAL PRODUCTS &amp; MATERIALS →</text>
            {!reducedMotion && !delayed && <circle r="4" fill="var(--chart-1)">
              <animateMotion dur="4.2s" repeatCount="indefinite" path="M 72 52 L 608 52" />
            </circle>}
          </g>
        )}

        {/* Lower stream: Money / Payments ← */}
        {showMoney && (
          <g>
            <path d="M 608 162 L 72 162" fill="none" stroke="var(--chart-2)" strokeWidth={2.4} strokeDasharray="6 4" markerEnd={markerUrl('credit')} />
            <text x="340" y="182" textAnchor="middle" className="lv-stream-lbl is-money">← PAYMENTS (ILLUSTRATIVE ₹100 SPLIT)</text>
            {!reducedMotion && !delayed && <circle r="4" fill="var(--chart-2)">
              <animateMotion dur="4.2s" repeatCount="indefinite" path="M 608 162 L 72 162" />
            </circle>}
          </g>
        )}

        {nodes.map((node, i) => {
          const isAct = node.id === active.id;
          return (
            <g
              key={node.id}
              transform={`translate(${72 + i * 536 / Math.max(1, nodes.length - 1)}, 107)`}
              onClick={() => setSelectedId(node.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedId(node.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`${node.title}: ${node.share}`}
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
              <text y={6} textAnchor="middle" className="lv-eco-sub">{delayed ? delayStages[node.id] ?? node.sub : node.sub}</text>
              <text y={22} textAnchor="middle" className="lv-node-amt">{node.share}</text>
            </g>
          );
        })}
      </svg>

      <div className="lv-spotlight" role="status">
        <div className="lv-spotlight-meta">
          <span className="lv-badge-pill">{active.share}</span>
          <h3>{active.title}</h3>
        </div>
        <p>{active.role}</p>
        <p>Allocations cover costs and any profit; they are not separate profit margins.</p>
        {delayed && <p><strong>Supplier delay:</strong> Late flour slows production, delays dispatch, and can leave the store short of stock. A buffer or backup supplier can limit lost sales.</p>}
      </div>
    </div>
  );
}

/* ── 08. Animated Cash Conversion Cycle Clock ───────────────────────────── */
export function CashConversionCycleScene({ config }: { config: Record<string, unknown> }) {
  const [invDays, setInvDays] = useState(Number(config.defaultInvDays ?? 40));
  const [recDays, setRecDays] = useState(Number(config.defaultRecDays ?? 55));
  const [payDays, setPayDays] = useState(Number(config.defaultPayDays ?? 30));
  const reducedMotion = useReducedMotion();

  const monthlySales = Number(config.monthlySales ?? 2000000);
  const dailySales = monthlySales / 30;
  const ccc = invDays + recDays - payDays;
  const salesEstimate = Math.round(dailySales * ccc);

  return (
    <div className="lv-scene-card">
      <div className="lv-scene-head">
        <span className="eyebrow">Animated Cash Conversion Cycle · Stretch the waits below</span>
        <span className="lv-badge-pill">{ccc} Net Cash Days</span>
      </div>

      <div className="lv-cycle-layout">
        <svg viewBox="0 0 280 240" className="lv-cycle-svg" role="img" aria-label="Circular cash conversion cycle diagram">
          <circle cx="140" cy="120" r="82" fill="none" stroke="var(--border-strong)" strokeWidth="2.5" strokeDasharray="6 5" />
          <circle cx={reducedMotion ? 140 : 0} cy={reducedMotion ? 38 : 0} r="6" fill={ccc > 65 ? 'var(--chart-4)' : 'var(--chart-1)'}>
            {!reducedMotion && <animateMotion
              dur={ccc <= 15 ? '3s' : ccc <= 65 ? '5s' : '8s'}
              repeatCount="indefinite"
              path="M 140 38 A 82 82 0 1 1 139.9 38"
            />}
          </circle>
          <text x="140" y="114" textAnchor="middle" className="lv-cycle-big">{ccc}</text>
          <text x="140" y="132" textAnchor="middle" className="lv-eco-sub">net cash days</text>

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
            <strong>Net operating working capital = inventory + receivables − payables.</strong>
            <span>{ccc < 0
              ? `Timing advantage: collect cash about ${Math.abs(ccc)} days before paying suppliers in this example.`
              : `Sales-based estimate: ${ccc} days × ${formatInr(dailySales)}/day ≈ ${formatInr(salesEstimate)} in net operating working capital.`}</span>
            <span>For a more accurate estimate, use daily sales for receivables, daily cost of goods sold for inventory, and daily credit purchases (or COGS as a proxy) for payables.</span>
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
  const [scenario, setScenario] = useState<TradeScenario>('normal');
  const { markerId, markerUrl } = useFlowMarkerIds();
  if (!corridors.length) return null;

  const active = corridors.find((c) => c.id === selectedId) ?? corridors[0];
  const impact = corridorImpact(active, scenario);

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

      <svg viewBox="0 0 660 296" className="lv-svg lv-world-svg" role="group" aria-label="Interactive world trade map linking India to global suppliers and export markets">
        <FlowArrowDefs markerId={markerId} />

        {/* Stylized subtle continents silhouette */}
        <g fill="var(--bg-tinted)" stroke="var(--border-subtle)" strokeWidth={1}>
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
          const routeImpact = corridorImpact(c, scenario);
          const sx = isImp ? c.x : hub.x;
          const sy = isImp ? c.y : hub.y;
          const ex = isImp ? hub.x : c.x;
          const ey = isImp ? hub.y : c.y;
          const cx = (sx + ex) / 2;
          const cy = Math.min(sy, ey) - 34;
          const marker = routeImpact.affected ? (isImp ? 'risk' : 'money') : (isImp ? 'policy' : 'credit');
          const strokeColor = routeImpact.affected ? (isImp ? 'var(--chart-4)' : 'var(--chart-1)')
            : isImp ? 'var(--chart-3)' : 'var(--chart-2)';
          return (
            <path
              key={c.id}
              d={`M ${sx} ${sy} Q ${cx} ${cy} ${ex} ${ey}`}
              fill="none"
              stroke={strokeColor}
              strokeWidth={routeImpact.affected ? (isSel ? 4.5 : 3.2) : (isSel ? 3 : 1.9)}
              strokeDasharray={isImp ? '5 4' : undefined}
              markerEnd={markerUrl(marker)}
              opacity={isSel || routeImpact.affected ? 1 : 0.45}
            >
              <title>{c.label}: {routeImpact.label}</title>
            </path>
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
              aria-label={`${c.label}: ${corridorImpact(c, scenario).label}`}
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

      <div className="lv-spotlight" role="status">
        <div className="lv-spotlight-meta">
          <span className="lv-badge-pill">{active.type === 'import' ? 'Import Source → India' : 'India → Export Market'}</span>
          <h3>{active.label}: {active.goods}</h3>
        </div>
        <p><strong>{impact.label}:</strong> {impact.detail}</p>
        {scenario === 'fx' && <p>Assumes fixed dollar prices before hedging or repricing.</p>}
      </div>
    </div>
  );
}
