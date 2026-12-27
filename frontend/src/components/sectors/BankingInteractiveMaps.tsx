import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownLeft, ArrowUpRight, ChevronRight } from 'lucide-react';
import {
  buildCurvedFlowPath,
  FLOW_TYPES,
  FlowArrowDefs,
  FlowLegend,
  useFlowMarkerIds,
  type FlowKind,
} from '../visualizations/DirectionalFlow';
import '../../styles/directionalFlow.css';

/** Crisp animated SVG visual for the Banking & Finance editorial hero. */
export function BankingHeroVisual() {
  const { markerId, markerUrl } = useFlowMarkerIds();
  const arcs: { d: string; kind: FlowKind; label: string; lx: number; ly: number }[] = [
    { ...buildCurvedFlowPath(122, 146, 184, 146, -26), kind: 'money', label: 'Deposits', lx: 153, ly: 118 },
    { ...buildCurvedFlowPath(184, 174, 122, 174, -26), kind: 'credit', label: 'Loans', lx: 153, ly: 204 },
    { ...buildCurvedFlowPath(296, 146, 358, 146, -26), kind: 'credit', label: 'Credit', lx: 327, ly: 118 },
    { ...buildCurvedFlowPath(358, 174, 296, 174, -26), kind: 'money', label: 'EMIs', lx: 327, ly: 204 },
    { ...buildCurvedFlowPath(240, 66, 240, 120, 0), kind: 'policy', label: 'Repo 6%', lx: 274, ly: 96 },
    { ...buildCurvedFlowPath(240, 200, 240, 254, 0), kind: 'support', label: 'CRR/SLR', lx: 274, ly: 230 },
  ];

  return (
    <div className="bk-hero-svg-wrap" aria-hidden="true">
      <svg viewBox="0 0 480 320" className="bk-hero-svg" role="presentation">
        <FlowArrowDefs markerId={markerId} />

        {arcs.map((a) => {
          const meta = FLOW_TYPES[a.kind];
          return (
            <g key={a.label}>
              <path
                d={a.d}
                stroke={meta.color}
                strokeDasharray={meta.dash === 'none' ? undefined : meta.dash}
                markerEnd={markerUrl(a.kind)}
                className="df-edge-path is-active"
              />
              <circle r="3" fill={meta.color} className="df-pulse-dot">
                <animateMotion dur="2.6s" repeatCount="indefinite" path={a.d} />
              </circle>
              <text x={a.lx} y={a.ly} textAnchor="middle" className="df-edge-text">
                {a.label}
              </text>
            </g>
          );
        })}

        {/* Center Bank Vault */}
        <rect x="184" y="122" width="112" height="76" rx="16" className="bk-svg-node is-center" />
        <text x="240" y="155" textAnchor="middle" className="bk-svg-title">BANKS</text>
        <text x="240" y="176" textAnchor="middle" className="bk-svg-sub">Spread Engine</text>

        {/* Top: RBI */}
        <rect x="188" y="18" width="104" height="46" rx="12" className="bk-svg-node" />
        <text x="240" y="38" textAnchor="middle" className="bk-svg-title is-sm">RBI</text>
        <text x="240" y="53" textAnchor="middle" className="bk-svg-sub">Policy Authority</text>

        {/* Left: Savers */}
        <rect x="14" y="132" width="108" height="56" rx="12" className="bk-svg-node" />
        <text x="68" y="157" textAnchor="middle" className="bk-svg-title is-sm">HOUSEHOLDS</text>
        <text x="68" y="174" textAnchor="middle" className="bk-svg-sub">Savers &amp; Retail</text>

        {/* Right: Borrowers */}
        <rect x="358" y="132" width="108" height="56" rx="12" className="bk-svg-node" />
        <text x="412" y="157" textAnchor="middle" className="bk-svg-title is-sm">BUSINESSES</text>
        <text x="412" y="174" textAnchor="middle" className="bk-svg-sub">MSME &amp; Corp.</text>

        {/* Bottom: Buffers */}
        <rect x="168" y="256" width="144" height="46" rx="12" className="bk-svg-node" />
        <text x="240" y="276" textAnchor="middle" className="bk-svg-title is-sm">CRR 3% · SLR 18%</text>
        <text x="240" y="292" textAnchor="middle" className="bk-svg-sub">RBI Cash · Govt. G-Sec</text>
      </svg>
    </div>
  );
}

interface EcoNode {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  color: string;
  role: string;
}

interface DirectionalEcoEdge {
  id: string;
  from: string;
  to: string;
  label: string;
  kind: FlowKind;
  curve: number;
  detail: string;
}

const ECO_NODES: EcoNode[] = [
  { id: 'rbi', label: 'RBI', sub: 'Central Bank', x: 350, y: 50, color: 'var(--chart-3)', role: 'Sets the cost of money (6.00% Repo, Dec 2026) and supervises bank health.' },
  { id: 'banks', label: 'Commercial Banks', sub: 'PSB · Private · SFB', x: 350, y: 185, color: 'var(--chart-1)', role: 'Intermediaries earning the net interest spread between savers and borrowers.' },
  { id: 'households', label: 'Households', sub: 'Savers & Retail', x: 88, y: 185, color: 'var(--chart-2)', role: 'Primary source of sticky low-cost deposits and steady retail mortgage demand.' },
  { id: 'nbfcs', label: 'NBFCs', sub: 'Shadow Lenders', x: 608, y: 100, color: 'var(--chart-3)', role: 'Cannot accept CASA deposits; extend specialized loans where banks move slower.' },
  { id: 'businesses', label: 'Businesses', sub: 'MSME · Corporate', x: 608, y: 264, color: 'var(--chart-4)', role: 'Drive working-capital & capex credit — and large-ticket NPA risk in downturns.' },
  { id: 'govt', label: 'Govt. & Rails', sub: 'MoF · DICGC · NPCI', x: 350, y: 326, color: 'var(--chart-5)', role: 'Borrows via SLR G-Secs and provides ₹5L deposit insurance & payment rails.' },
];

/**
 * Distinct one-way edges — every two-way relationship uses two separate curved
 * arrows so users never have to guess what moves in each direction.
 */
const ECO_EDGES: DirectionalEcoEdge[] = [
  { id: 'rbi-to-banks', from: 'rbi', to: 'banks', label: 'Repo · Rules', kind: 'policy', curve: -34, detail: 'Policy-rate signals, regulation, and liquidity framework.' },
  { id: 'banks-to-rbi', from: 'banks', to: 'rbi', label: 'CRR 3% · Reports', kind: 'support', curve: -34, detail: 'Zero-interest CRR reserves and regulatory compliance filings.' },
  { id: 'hh-to-banks', from: 'households', to: 'banks', label: 'Deposits (CASA/FD)', kind: 'money', curve: -36, detail: 'Household savings, current accounts, and fixed deposits.' },
  { id: 'banks-to-hh', from: 'banks', to: 'households', label: 'Retail Loans · Int.', kind: 'credit', curve: -36, detail: 'Home/auto/personal loans, deposit interest, and banking services.' },
  { id: 'banks-to-biz', from: 'banks', to: 'businesses', label: 'WC & Capex Loans', kind: 'credit', curve: -32, detail: 'Working-capital loans, project financing, and trade LCs.' },
  { id: 'biz-to-banks', from: 'businesses', to: 'banks', label: 'EMIs · Interest · Fees', kind: 'money', curve: -32, detail: 'Loan repayments, interest payouts, and treasury/FX fees.' },
  { id: 'banks-to-nbfc', from: 'banks', to: 'nbfcs', label: 'Wholesale Funding', kind: 'credit', curve: -18, detail: 'Term loans, corporate bonds, and co-lending lines to NBFCs.' },
  { id: 'nbfc-to-hh', from: 'nbfcs', to: 'households', label: 'Auto/Gold Loans', kind: 'credit', curve: -88, detail: 'Specialized retail, vehicle, gold, and small-ticket loans.' },
  { id: 'banks-to-govt', from: 'banks', to: 'govt', label: 'SLR G-Secs (18%)', kind: 'money', curve: -34, detail: 'Investment in eligible government securities earning coupon yields.' },
  { id: 'govt-to-banks', from: 'govt', to: 'banks', label: 'Bonds · DICGC · NPCI', kind: 'policy', curve: -34, detail: 'Sovereign debt issuance, ₹5L deposit insurance, and payment rails.' },
];

/** Compute edge endpoint pulled back to node boundary so arrowheads never overlap boxes. */
function edgeEndpoints(a: EcoNode, b: EcoNode) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.hypot(dx, dy) || 1;
  const padStart = Math.abs(dx) > Math.abs(dy) ? 68 : 30;
  const padEnd = Math.abs(dx) > Math.abs(dy) ? 72 : 34;
  return {
    x1: a.x + (dx / dist) * padStart,
    y1: a.y + (dy / dist) * padStart,
    x2: b.x - (dx / dist) * padEnd,
    y2: b.y - (dy / dist) * padEnd,
  };
}

/** Interactive Directional Banking Ecosystem Relationship Map. */
export function BankingEcosystemMap() {
  const [selectedId, setSelectedId] = useState<string>('banks');
  const { markerId, markerUrl } = useFlowMarkerIds();
  const active = ECO_NODES.find((n) => n.id === selectedId) ?? ECO_NODES[1];
  const nodeMap = new Map(ECO_NODES.map((n) => [n.id, n]));

  const incoming = ECO_EDGES.filter((e) => e.to === selectedId);
  const outgoing = ECO_EDGES.filter((e) => e.from === selectedId);

  return (
    <div className="gi-two-col bk-eco-layout">
      <div className="gi-panel bk-svg-stage">
        <div className="gi-head" style={{ alignItems: 'center' }}>
          <span className="gi-mini-label">Click any participant to separate incoming vs. outgoing flows</span>
          <FlowLegend kinds={['money', 'credit', 'policy', 'support']} />
        </div>

        <svg
          viewBox="0 0 700 378"
          className="bk-eco-svg"
          role="img"
          aria-label="Interactive directional Indian banking ecosystem map"
        >
          <FlowArrowDefs markerId={markerId} />

          {ECO_EDGES.map((edge) => {
            const a = nodeMap.get(edge.from);
            const b = nodeMap.get(edge.to);
            if (!a || !b) return null;
            const pts = edgeEndpoints(a, b);
            const { d, labelX, labelY } = buildCurvedFlowPath(pts.x1, pts.y1, pts.x2, pts.y2, edge.curve);
            const isLit = edge.from === selectedId || edge.to === selectedId;
            const meta = FLOW_TYPES[edge.kind];
            const pillW = Math.max(76, edge.label.length * 5.2 + 10);

            return (
              <g
                key={edge.id}
                data-edge-id={edge.id}
                data-from={edge.from}
                data-to={edge.to}
                data-flow-kind={edge.kind}
              >
                <path
                  d={d}
                  stroke={meta.color}
                  strokeDasharray={meta.dash === 'none' ? undefined : meta.dash}
                  markerEnd={markerUrl(edge.kind)}
                  className={`df-edge-path ${isLit ? 'is-active' : 'is-dim'}`}
                />
                {isLit && (
                  <circle r="3" fill={meta.color} className="df-pulse-dot">
                    <animateMotion dur="2.8s" repeatCount="indefinite" path={d} />
                  </circle>
                )}
                <rect
                  x={labelX - pillW / 2}
                  y={labelY - 8}
                  width={pillW}
                  height={16}
                  rx={5}
                  className="df-edge-pill"
                  style={{ opacity: isLit ? 0.96 : 0.45 }}
                />
                <text
                  x={labelX}
                  y={labelY + 3}
                  textAnchor="middle"
                  className={`df-edge-text ${isLit ? '' : 'is-dim'}`}
                >
                  {edge.label}
                </text>
              </g>
            );
          })}

          {ECO_NODES.map((node) => {
            const isAct = node.id === selectedId;
            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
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
                className="bk-eco-node-group"
              >
                <rect
                  x={-68}
                  y={-26}
                  width={136}
                  height={52}
                  rx={12}
                  style={{
                    fill: isAct ? 'var(--bg-tinted)' : 'var(--bg-surface)',
                    stroke: isAct ? node.color : 'var(--border-subtle)',
                    strokeWidth: isAct ? 2.5 : 1.25,
                  }}
                />
                <circle cx={-50} cy={0} r={4.5} fill={node.color} />
                <text x={8} y={-4} textAnchor="middle" className="bk-svg-title is-sm">
                  {node.label}
                </text>
                <text x={8} y={12} textAnchor="middle" className="bk-svg-sub">
                  {node.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <motion.div
        key={active.id}
        initial={{ opacity: 0.45, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22 }}
        className="gi-panel"
        style={{ justifyContent: 'space-between' }}
      >
        <div>
          <span className="gi-mini-label" style={{ color: active.color }}>
            Active Participant · {active.sub}
          </span>
          <h3 style={{ margin: '2px 0 8px', fontFamily: 'var(--font-serif)', fontSize: '1.45rem' }}>
            {active.label}
          </h3>
          <p className="gi-sub" style={{ marginBottom: 14 }}>{active.role}</p>

          <div className="df-flow-lists">
            <div className="df-flow-list-box" aria-label={`Incoming flows to ${active.label}`}>
              <span className="ep-kpi-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <ArrowDownLeft size={12} aria-hidden="true" /> Incoming ({incoming.length})
              </span>
              <ul>
                {incoming.map((e) => (
                  <li key={e.id}>
                    <strong>{nodeMap.get(e.from)?.label} → {active.label}:</strong> {e.detail}
                  </li>
                ))}
              </ul>
            </div>

            <div className="df-flow-list-box" aria-label={`Outgoing flows from ${active.label}`}>
              <span className="ep-kpi-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                <ArrowUpRight size={12} aria-hidden="true" /> Outgoing ({outgoing.length})
              </span>
              <ul>
                {outgoing.map((e) => (
                  <li key={e.id}>
                    <strong>{active.label} → {nodeMap.get(e.to)?.label}:</strong> {e.detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="bk-sector-pills" style={{ marginTop: 14, marginBottom: 0 }}>
          {ECO_NODES.map((n) => (
            <button
              key={n.id}
              type="button"
              className={`gi-pill ${n.id === selectedId ? 'is-active' : ''}`}
              onClick={() => setSelectedId(n.id)}
            >
              {n.label}
            </button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

type ArchetypeKey = 'psb' | 'private' | 'sfb';

interface BalanceBlock {
  id: string;
  label: string;
  pct: number;
  color: string;
  explain: string;
}

const BALANCE_SHEET_MODELS: Record<
  ArchetypeKey,
  { title: string; note: string; liabilities: BalanceBlock[]; assets: BalanceBlock[] }
> = {
  psb: {
    title: 'Public Sector Bank (Illustrative)',
    note: 'Lower CD ratio & large SLR bond book give PSBs surplus liquidity and strong treasury sensitivity.',
    liabilities: [
      { id: 'casa', label: 'CASA Deposits', pct: 34, color: 'var(--chart-1)', explain: 'Sticky low-cost rural & salary savings — the cheapest funding engine.' },
      { id: 'td', label: 'Term Deposits (FDs)', pct: 48, color: 'var(--chart-2)', explain: 'Fixed-maturity deposits paying higher rates; reprice slower than loans.' },
      { id: 'borrow', label: 'Borrowings & Bonds', pct: 10, color: 'var(--chart-3)', explain: 'Wholesale bonds, refinance & overseas borrowings.' },
      { id: 'equity', label: 'Equity / Net Worth', pct: 8, color: 'var(--chart-5)', explain: 'Shareholders’ cushion absorbing unexpected loan losses (CRAR basis).' },
    ],
    assets: [
      { id: 'loans', label: 'Advances (Loans)', pct: 64, color: 'var(--chart-1)', explain: 'Core earning engine: mortgages, corporates, agri & MSME loans.' },
      { id: 'slr', label: 'SLR Govt. Bonds', pct: 23, color: 'var(--chart-3)', explain: 'Mandatory liquid G-Secs earning ~6.5%–7.3% coupons + MTM swings.' },
      { id: 'crr', label: 'CRR & Cash', pct: 6, color: 'var(--chart-2)', explain: 'Zero-interest cash reserves parked at RBI + ATM/vault cash.' },
      { id: 'other', label: 'Fixed & Other Assets', pct: 7, color: 'var(--chart-5)', explain: 'Branches, ATMs, deferred tax assets & accrued receivables.' },
    ],
  },
  private: {
    title: 'Large Private Bank (Illustrative)',
    note: 'Higher CASA & loan share drive stronger NIM and ROA, but tighter CD ratios spark deposit races.',
    liabilities: [
      { id: 'casa', label: 'CASA Deposits', pct: 37, color: 'var(--chart-1)', explain: 'Affluent salaried & current accounts lowering blended funding cost.' },
      { id: 'td', label: 'Term Deposits (FDs)', pct: 42, color: 'var(--chart-2)', explain: 'Competitive retail FDs funding fast retail loan growth.' },
      { id: 'borrow', label: 'Borrowings & Bonds', pct: 11, color: 'var(--chart-3)', explain: 'Post-merger bonds, infra bonds & Tier-2 capital.' },
      { id: 'equity', label: 'Equity / Net Worth', pct: 10, color: 'var(--chart-5)', explain: 'Stronger CET-1 buffer supporting higher growth & valuation multiples.' },
    ],
    assets: [
      { id: 'loans', label: 'Advances (Loans)', pct: 70, color: 'var(--chart-1)', explain: 'Higher share in mortgages, cards, SME & retail — drives superior NIM.' },
      { id: 'slr', label: 'SLR Govt. Bonds', pct: 18, color: 'var(--chart-3)', explain: 'Held close to the 18% regulatory floor to maximize lending assets.' },
      { id: 'crr', label: 'CRR & Cash', pct: 5, color: 'var(--chart-2)', explain: 'Mandatory RBI reserves & interbank liquidity.' },
      { id: 'other', label: 'Fixed & Other Assets', pct: 7, color: 'var(--chart-5)', explain: 'Digital platforms, branches & subsidiary investments.' },
    ],
  },
  sfb: {
    title: 'Small Finance Bank (Illustrative)',
    note: 'Term-deposit heavy funding pushes up cost of funds, offset by high-yield semi-urban lending.',
    liabilities: [
      { id: 'casa', label: 'CASA Deposits', pct: 25, color: 'var(--chart-1)', explain: 'Growing retail savings base, still smaller than mature universal banks.' },
      { id: 'td', label: 'Term Deposits (FDs)', pct: 53, color: 'var(--chart-2)', explain: 'Pays higher FD interest rates to attract depositors — raises funding cost.' },
      { id: 'borrow', label: 'Refinance / Bonds', pct: 11, color: 'var(--chart-3)', explain: 'SIDBI/NABARD refinance lines & securitization pools.' },
      { id: 'equity', label: 'Equity / Net Worth', pct: 11, color: 'var(--chart-5)', explain: 'Extra capital buffer for higher-yield microfinance & MSME risk.' },
    ],
    assets: [
      { id: 'loans', label: 'High-Yield Advances', pct: 71, color: 'var(--chart-1)', explain: 'Used vehicles, small MSMEs & affordable housing driving ~5.9% NIM.' },
      { id: 'slr', label: 'SLR Govt. Bonds', pct: 17, color: 'var(--chart-3)', explain: 'Regulatory liquidity buffer earning safe sovereign yields.' },
      { id: 'crr', label: 'CRR & Cash', pct: 5, color: 'var(--chart-2)', explain: 'RBI cash reserves & branch cash.' },
      { id: 'other', label: 'Fixed & Other Assets', pct: 7, color: 'var(--chart-5)', explain: 'Branches, collection network & tech.' },
    ],
  },
};

/** Interactive Animated Bank Balance Sheet X-Ray (Assets = Liabilities + Equity). */
export function BankBalanceSheetVisual() {
  const [arch, setArch] = useState<ArchetypeKey>('private');
  const [selectedBlock, setSelectedBlock] = useState<BalanceBlock>(
    BALANCE_SHEET_MODELS.private.assets[0],
  );
  const model = BALANCE_SHEET_MODELS[arch];

  const handleArch = (next: ArchetypeKey) => {
    setArch(next);
    setSelectedBlock(BALANCE_SHEET_MODELS[next].assets[0]);
  };

  return (
    <div className="gi-panel">
      <div className="gi-head" style={{ alignItems: 'center' }}>
        <div>
          <span className="gi-mini-label">Interactive Balance Sheet X-Ray · Illustrative Mix</span>
          <h3 style={{ margin: '2px 0 0', fontFamily: 'var(--font-serif)', fontSize: '1.35rem' }}>
            {model.title}: Sources of Funds = Uses of Funds
          </h3>
        </div>
        <div className="gi-pill-row" role="tablist" aria-label="Balance sheet archetype">
          {([['psb', 'PSB'], ['private', 'Large Private'], ['sfb', 'SFB']] as const).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={arch === k}
              className={`gi-pill ${arch === k ? 'is-active' : ''}`}
              onClick={() => handleArch(k)}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      <div className="bk-bs-grid">
        <div className="bk-bs-col">
          <span className="bk-bs-head">LIABILITIES + EQUITY (Sources · 100%)</span>
          <div className="bk-bs-stack">
            {model.liabilities.map((b) => (
              <motion.button
                key={b.id}
                type="button"
                layout
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedBlock(b)}
                className={`bk-bs-block ${selectedBlock.id === b.id && selectedBlock.label === b.label ? 'is-active' : ''}`}
                style={{ flexGrow: b.pct, borderLeftColor: b.color }}
              >
                <span>{b.label}</span>
                <strong>{b.pct}%</strong>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="bk-bs-eq" aria-hidden="true">=</div>

        <div className="bk-bs-col">
          <span className="bk-bs-head">ASSETS (Uses · 100%)</span>
          <div className="bk-bs-stack">
            {model.assets.map((b) => (
              <motion.button
                key={b.id}
                type="button"
                layout
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedBlock(b)}
                className={`bk-bs-block ${selectedBlock.id === b.id && selectedBlock.label === b.label ? 'is-active' : ''}`}
                style={{ flexGrow: b.pct, borderLeftColor: b.color }}
              >
                <span>{b.label}</span>
                <strong>{b.pct}%</strong>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      <div className="bk-ripple-box" style={{ marginTop: 6 }}>
        <div>
          <strong>
            {selectedBlock.label} ({selectedBlock.pct}% illustrative share)
          </strong>
          <p>{selectedBlock.explain} — {model.note}</p>
        </div>
      </div>
    </div>
  );
}

interface GlobalLinkNode {
  id: string;
  region: string;
  x: number;
  y: number;
  kind: FlowKind;
  channel: string;
  domino: [string, string, string, string];
  affected: string;
}

const GLOBAL_NODES: GlobalLinkNode[] = [
  {
    id: 'us-fed',
    region: 'US Fed & Wall St.',
    x: 102,
    y: 84,
    kind: 'risk',
    channel: 'USD Rates & FII Flows',
    domino: [
      'US Fed holds rates high',
      'FII outflows & stronger USD',
      'RBI has less room to cut',
      'Private bank P/B valuations swing',
    ],
    affected: 'HDFC Bank, ICICI, Kotak, Axis (high FII ownership)',
  },
  {
    id: 'europe',
    region: 'ECB / Europe',
    x: 300,
    y: 60,
    kind: 'credit',
    channel: 'Trade & Bank Contagion',
    domino: [
      'EU slowdown or bank stress',
      'Tighter global dollar liquidity',
      'Higher compliance & FX spreads',
      'Slower exporter loan growth',
    ],
    affected: 'Foreign banks, SBI & BoB international desks',
  },
  {
    id: 'gulf',
    region: 'Gulf & Energy',
    x: 315,
    y: 215,
    kind: 'policy',
    channel: 'Crude Oil & Remittances',
    domino: [
      'Crude spike or shipping shock',
      'Higher Indian inflation & CAD',
      'RBI tightens repo (e.g. 6.00%)',
      'Loan EMIs rise; bond MTM dips',
    ],
    affected: 'All SCBs (rates) + Gulf-linked NRI deposit banks',
  },
  {
    id: 'global-bonds',
    region: 'Global Bond Funds',
    x: 112,
    y: 230,
    kind: 'money',
    channel: 'G-Sec Index Inflows',
    domino: [
      'India included in bond indices',
      'Passive USD flows buy G-Secs',
      '10Y yields cushioned over time',
      'PSB treasury books benefit',
    ],
    affected: 'SBI, BoB, Canara, Union (large G-Sec holdings)',
  },
];

/** Interactive Directional Global-to-India Financial Dependency Map. */
export function GlobalFinancialLinkMap() {
  const [selectedId, setSelectedId] = useState<string>(GLOBAL_NODES[0].id);
  const { markerId, markerUrl } = useFlowMarkerIds();
  const active = GLOBAL_NODES.find((g) => g.id === selectedId) ?? GLOBAL_NODES[0];
  const india = { x: 545, y: 148 };

  return (
    <div className="gi-panel">
      <div className="gi-head" style={{ alignItems: 'center' }}>
        <div>
          <span className="gi-mini-label">Interactive Global Connection Map · Click a corridor</span>
          <h3 style={{ margin: '2px 0 0', fontFamily: 'var(--font-serif)', fontSize: '1.35rem' }}>
            How Global Shocks Travel to Indian Banks
          </h3>
        </div>
        <FlowLegend kinds={['money', 'credit', 'policy', 'risk']} />
      </div>

      <svg viewBox="0 0 650 285" className="bk-eco-svg" role="img" aria-label="Directional global financial dependency map connecting to Indian banking">
        <FlowArrowDefs markerId={markerId} />

        {GLOBAL_NODES.map((n) => {
          const isLit = n.id === selectedId;
          const meta = FLOW_TYPES[n.kind];
          const { d, labelX, labelY } = buildCurvedFlowPath(n.x + 70, n.y, india.x - 48, india.y, -28);
          const pillW = Math.max(88, n.channel.length * 4.8 + 12);
          return (
            <g key={n.id} data-edge-id={`${n.id}-to-india`} data-from={n.id} data-to="india" data-flow-kind={n.kind}>
              <path
                d={d}
                stroke={meta.color}
                strokeDasharray={meta.dash === 'none' ? undefined : meta.dash}
                markerEnd={markerUrl(n.kind)}
                className={`df-edge-path ${isLit ? 'is-active' : 'is-dim'}`}
              />
              {isLit && (
                <circle r="3.2" fill={meta.color} className="df-pulse-dot">
                  <animateMotion dur="2.6s" repeatCount="indefinite" path={d} />
                </circle>
              )}
              <rect x={labelX - pillW / 2} y={labelY - 8} width={pillW} height={15} rx={5} className="df-edge-pill" style={{ opacity: isLit ? 0.96 : 0.4 }} />
              <text x={labelX} y={labelY + 3} textAnchor="middle" className={`df-edge-text ${isLit ? '' : 'is-dim'}`}>
                {n.channel}
              </text>
            </g>
          );
        })}

        {/* India Hub */}
        <g transform={`translate(${india.x}, ${india.y})`}>
          <circle r={46} className="bk-svg-node is-center" />
          <text y={-4} textAnchor="middle" className="bk-svg-title is-sm">INDIA</text>
          <text y={12} textAnchor="middle" className="bk-svg-sub">SCB System</text>
        </g>

        {GLOBAL_NODES.map((n) => {
          const isAct = n.id === selectedId;
          const meta = FLOW_TYPES[n.kind];
          return (
            <g
              key={n.id}
              transform={`translate(${n.x}, ${n.y})`}
              onClick={() => setSelectedId(n.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedId(n.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-pressed={isAct}
              className="bk-eco-node-group"
            >
              <rect
                x={-70}
                y={-23}
                width={140}
                height={46}
                rx={12}
                style={{
                  fill: isAct ? 'var(--bg-tinted)' : 'var(--bg-surface)',
                  stroke: isAct ? meta.color : 'var(--border-subtle)',
                  strokeWidth: isAct ? 2.5 : 1.25,
                }}
              />
              <text y={-3} textAnchor="middle" className="bk-svg-title is-sm">{n.region}</text>
              <text y={12} textAnchor="middle" className="bk-svg-sub">{n.channel}</text>
            </g>
          );
        })}
      </svg>

      <div className="gi-domino-row">
        {active.domino.map((step, idx) => (
          <div key={step} className="gi-domino-wrap">
            <div className={`gi-domino ${idx === active.domino.length - 1 ? 'is-final' : ''}`}>
              <span className="gi-domino-num">0{idx + 1}</span>
              <strong>{step}</strong>
            </div>
            {idx < active.domino.length - 1 && (
              <ChevronRight className="gi-domino-arrow" size={16} aria-hidden="true" />
            )}
          </div>
        ))}
      </div>
      <p className="gi-source-line">
        <strong>Most exposed:</strong> {active.affected} · Illustrative macro transmission pathways.
      </p>
    </div>
  );
}
