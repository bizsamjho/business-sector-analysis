import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownLeft, ArrowUpRight, ChevronRight } from 'lucide-react';
import {
  FLOW_TYPES,
  FlowArrowDefs,
  FlowLegend,
  useFlowMarkerIds,
  type FlowKind,
} from '../visualizations/DirectionalFlow';
import '../../styles/directionalFlow.css';

/** Clean editorial SVG visual for the Banking & Finance hero (zero overlapping text). */
export function BankingHeroVisual() {
  const { markerId, markerUrl } = useFlowMarkerIds();
  return (
    <div className="bk-hero-svg-wrap" aria-hidden="true">
      <svg viewBox="0 0 500 280" className="bk-hero-svg" role="presentation">
        <FlowArrowDefs markerId={markerId} />

        {/* RBI → Banks (vertical policy link, solid) */}
        <line x1="250" y1="68" x2="250" y2="106" stroke="var(--chart-3)" strokeWidth="1.6" strokeDasharray="6 4" />
        <rect x="210" y="79" width="80" height="15" rx="4" className="df-edge-pill" />
        <text x="250" y="89.5" textAnchor="middle" className="df-edge-text">Repo 6.00%</text>

        {/* Banks → Buffers (vertical dotted reserve link) */}
        <line x1="250" y1="174" x2="250" y2="212" stroke="var(--chart-5)" strokeWidth="1.5" strokeDasharray="3 4" />
        <rect x="200" y="185" width="100" height="15" rx="4" className="df-edge-pill" />
        <text x="250" y="195.5" textAnchor="middle" className="df-edge-text">CRR 3% · SLR 18%</text>

        {/* Households ↔ Banks (2 clean parallel horizontal lines) */}
        <line x1="126" y1="128" x2="188" y2="128" stroke="var(--chart-1)" strokeWidth="1.8" markerEnd={markerUrl('money')} />
        <text x="157" y="121" textAnchor="middle" className="df-edge-text">Deposits</text>
        <line x1="188" y1="154" x2="126" y2="154" stroke="var(--chart-2)" strokeWidth="1.6" strokeDasharray="6 3" markerEnd={markerUrl('credit')} />
        <text x="157" y="168" textAnchor="middle" className="df-edge-text">Loans</text>

        {/* Banks ↔ Businesses (2 clean parallel horizontal lines) */}
        <line x1="312" y1="128" x2="374" y2="128" stroke="var(--chart-2)" strokeWidth="1.8" strokeDasharray="6 3" markerEnd={markerUrl('credit')} />
        <text x="343" y="121" textAnchor="middle" className="df-edge-text">Credit</text>
        <line x1="374" y1="154" x2="312" y2="154" stroke="var(--chart-1)" strokeWidth="1.6" markerEnd={markerUrl('money')} />
        <text x="343" y="168" textAnchor="middle" className="df-edge-text">EMIs</text>

        {/* Center */}
        <rect x="190" y="108" width="120" height="64" rx="14" className="bk-svg-node is-center" />
        <text x="250" y="137" textAnchor="middle" className="bk-svg-title">BANKS</text>
        <text x="250" y="155" textAnchor="middle" className="bk-svg-sub">Spread Engine</text>

        {/* Top */}
        <rect x="194" y="20" width="112" height="46" rx="11" className="bk-svg-node" />
        <text x="250" y="40" textAnchor="middle" className="bk-svg-title is-sm">RBI</text>
        <text x="250" y="55" textAnchor="middle" className="bk-svg-sub">Central Bank</text>

        {/* Left */}
        <rect x="14" y="112" width="110" height="58" rx="11" className="bk-svg-node" />
        <text x="69" y="138" textAnchor="middle" className="bk-svg-title is-sm">HOUSEHOLDS</text>
        <text x="69" y="154" textAnchor="middle" className="bk-svg-sub">Savers &amp; Retail</text>

        {/* Right */}
        <rect x="376" y="112" width="110" height="58" rx="11" className="bk-svg-node" />
        <text x="431" y="138" textAnchor="middle" className="bk-svg-title is-sm">BUSINESSES</text>
        <text x="431" y="154" textAnchor="middle" className="bk-svg-sub">MSME &amp; Corp.</text>

        {/* Bottom */}
        <rect x="176" y="214" width="148" height="46" rx="11" className="bk-svg-node" />
        <text x="250" y="234" textAnchor="middle" className="bk-svg-title is-sm">Reserves &amp; G-Secs</text>
        <text x="250" y="249" textAnchor="middle" className="bk-svg-sub">RBI Cash · Govt. Bonds</text>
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
  w: number;
  h: number;
  color: string;
  role: string;
}

interface CleanEcoEdge {
  id: string;
  from: string;
  to: string;
  label: string;
  kind: FlowKind;
  hasArrow: boolean;
  path: string;
  lx: number;
  ly: number;
  detail: string;
}

const ECO_NODES: EcoNode[] = [
  { id: 'rbi', label: 'RBI', sub: 'Central Bank', x: 350, y: 42, w: 150, h: 50, color: 'var(--chart-3)', role: 'Sets the cost of money (6.00% Repo, Dec 2026) and supervises bank health.' },
  { id: 'households', label: 'Households', sub: 'Savers & Retail', x: 96, y: 184, w: 148, h: 54, color: 'var(--chart-2)', role: 'Primary source of sticky low-cost deposits and retail mortgage demand.' },
  { id: 'banks', label: 'Commercial Banks', sub: 'PSB · Private · SFB', x: 350, y: 184, w: 162, h: 60, color: 'var(--chart-1)', role: 'Core intermediaries earning the net interest spread between savers and borrowers.' },
  { id: 'businesses', label: 'Businesses', sub: 'MSME & Corp.', x: 604, y: 184, w: 148, h: 54, color: 'var(--chart-4)', role: 'Drive working-capital & capex credit — and large-ticket NPA risk in downturns.' },
  { id: 'nbfcs', label: 'NBFCs', sub: 'Shadow Lenders', x: 604, y: 318, w: 148, h: 50, color: 'var(--chart-3)', role: 'Cannot accept CASA deposits; extend auto, gold & niche loans using wholesale funding.' },
  { id: 'govt', label: 'Govt. & Rails', sub: 'MoF · DICGC · NPCI', x: 350, y: 318, w: 158, h: 50, color: 'var(--chart-5)', role: 'Borrows via SLR G-Secs and provides ₹5L deposit insurance & payment rails.' },
];

/**
 * Hand-routed orthogonal & parallel edges placed strictly in open whitespace —
 * zero crossing through nodes, zero spider-web clutter, minimal arrowheads.
 */
const ECO_EDGES: CleanEcoEdge[] = [
  // Top: RBI <-> Banks (2 clean vertical lines)
  { id: 'rbi-to-banks', from: 'rbi', to: 'banks', label: 'Repo · Rules', kind: 'policy', hasArrow: true, path: 'M 332 68 L 332 152', lx: 286, ly: 110, detail: 'Policy-rate signals, regulation, and liquidity framework.' },
  { id: 'banks-to-rbi', from: 'banks', to: 'rbi', label: 'CRR 3%', kind: 'support', hasArrow: false, path: 'M 368 152 L 368 68', lx: 404, ly: 110, detail: 'Zero-interest CRR reserves and regulatory compliance filings.' },

  // Left: Households <-> Banks (2 parallel horizontal lines)
  { id: 'hh-to-banks', from: 'households', to: 'banks', label: 'Deposits', kind: 'money', hasArrow: true, path: 'M 171 170 L 267 170', lx: 219, ly: 156, detail: 'Household savings, current accounts, and fixed deposits.' },
  { id: 'banks-to-hh', from: 'banks', to: 'households', label: 'Loans', kind: 'credit', hasArrow: true, path: 'M 267 198 L 171 198', lx: 219, ly: 214, detail: 'Home/auto/personal loans, deposit interest, and banking services.' },

  // Right: Banks <-> Businesses (2 parallel horizontal lines)
  { id: 'banks-to-biz', from: 'banks', to: 'businesses', label: 'Credit', kind: 'credit', hasArrow: true, path: 'M 433 170 L 528 170', lx: 480, ly: 156, detail: 'Working-capital loans, project financing, and trade LCs.' },
  { id: 'biz-to-banks', from: 'businesses', to: 'banks', label: 'EMIs · Fees', kind: 'money', hasArrow: true, path: 'M 528 198 L 433 198', lx: 480, ly: 214, detail: 'Loan repayments, interest payouts, and treasury/FX fees.' },

  // Bottom: Banks <-> Govt. (2 clean vertical lines)
  { id: 'banks-to-govt', from: 'banks', to: 'govt', label: 'SLR 18%', kind: 'money', hasArrow: true, path: 'M 330 215 L 330 291', lx: 288, ly: 253, detail: 'Investment in eligible government securities earning coupon yields.' },
  { id: 'govt-to-banks', from: 'govt', to: 'banks', label: 'DICGC · NPCI', kind: 'support', hasArrow: false, path: 'M 366 291 L 366 215', lx: 366, ly: 242, detail: 'Sovereign debt issuance, ₹5L deposit insurance, and payment rails.' },

  // Banks -> NBFCs (clean L-elbow shifted right to clear DICGC label cleanly)
  { id: 'banks-to-nbfc', from: 'banks', to: 'nbfcs', label: 'Wholesale Funding', kind: 'credit', hasArrow: true, path: 'M 418 215 L 418 274 Q 418 284 428 284 L 528 284', lx: 486, ly: 284, detail: 'Term loans, corporate bonds, and co-lending lines to NBFCs.' },

  // NBFCs -> Households (clean bottom corridor routing, zero overlap)
  { id: 'nbfc-to-hh', from: 'nbfcs', to: 'households', label: 'Auto & Gold Loans', kind: 'credit', hasArrow: true, path: 'M 530 330 L 106 330 Q 96 330 96 320 L 96 213', lx: 194, ly: 330, detail: 'Specialized retail, vehicle, gold, and small-ticket loans.' },
];

/** Interactive Editorial Banking Ecosystem Map (clean grid, zero text overlaps). */
export function BankingEcosystemMap() {
  const [selectedId, setSelectedId] = useState<string>('banks');
  const { markerId, markerUrl } = useFlowMarkerIds();
  const active = ECO_NODES.find((n) => n.id === selectedId) ?? ECO_NODES[2];
  const nodeMap = new Map(ECO_NODES.map((n) => [n.id, n]));

  const incoming = ECO_EDGES.filter((e) => e.to === selectedId);
  const outgoing = ECO_EDGES.filter((e) => e.from === selectedId);

  return (
    <div className="gi-two-col bk-eco-layout">
      <div className="gi-panel bk-svg-stage">
        <div className="gi-head" style={{ alignItems: 'center' }}>
          <span className="gi-mini-label">Click any participant to highlight its direct links</span>
          <FlowLegend kinds={['money', 'credit', 'policy', 'support']} />
        </div>

        <svg
          viewBox="0 0 700 362"
          className="bk-eco-svg"
          role="img"
          aria-label="Clean editorial Indian banking ecosystem diagram"
        >
          <FlowArrowDefs markerId={markerId} />

          {ECO_EDGES.map((edge) => {
            const isLit = edge.from === selectedId || edge.to === selectedId;
            const meta = FLOW_TYPES[edge.kind];
            const pillW = Math.max(54, edge.label.length * 5.2 + 12);

            return (
              <g
                key={edge.id}
                data-edge-id={edge.id}
                data-from={edge.from}
                data-to={edge.to}
                data-flow-kind={edge.kind}
              >
                <path
                  d={edge.path}
                  stroke={meta.color}
                  strokeDasharray={meta.dash === 'none' ? undefined : meta.dash}
                  markerEnd={edge.hasArrow ? markerUrl(edge.kind) : undefined}
                  className={`df-edge-path ${isLit ? 'is-active' : 'is-dim'}`}
                />
                <rect
                  x={edge.lx - pillW / 2}
                  y={edge.ly - 8}
                  width={pillW}
                  height={16}
                  rx={4}
                  className="df-edge-pill"
                  style={{ opacity: isLit ? 1 : 0.55 }}
                />
                <text
                  x={edge.lx}
                  y={edge.ly + 3}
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
                  x={-node.w / 2}
                  y={-node.h / 2}
                  width={node.w}
                  height={node.h}
                  rx={12}
                  style={{
                    fill: isAct ? 'var(--bg-tinted)' : 'var(--bg-surface)',
                    stroke: isAct ? node.color : 'var(--border-subtle)',
                    strokeWidth: isAct ? 2.2 : 1.2,
                  }}
                />
                <circle cx={-node.w / 2 + 16} cy={0} r={4} fill={node.color} />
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
        initial={{ opacity: 0.5, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="gi-panel bk-eco-detail-panel"
      >
        <div>
          <div className="bk-eco-panel-head">
            <span className="bk-eco-cat-badge" style={{ color: active.color, borderColor: active.color }}>
              {active.sub}
            </span>
            <h3 className="bk-eco-panel-title">{active.label}</h3>
            <p className="bk-eco-panel-desc">{active.role}</p>
          </div>

          <div className="df-flow-sections">
            <section className="df-flow-group" aria-label={`Incoming flows to ${active.label}`}>
              <h4 className="df-flow-group-head">
                <ArrowDownLeft size={13} aria-hidden="true" />
                <span>Incoming</span>
                <span className="df-flow-count">{incoming.length}</span>
              </h4>
              <div className="df-rel-list">
                {incoming.map((e) => {
                  const cp = nodeMap.get(e.from);
                  const meta = FLOW_TYPES[e.kind];
                  return (
                    <button
                      key={e.id}
                      type="button"
                      className="df-rel-row"
                      onClick={() => setSelectedId(e.from)}
                      title={`Inspect ${cp?.label ?? e.from}`}
                    >
                      <div className="df-rel-top">
                        <span className="df-rel-name">{cp?.label}</span>
                        <span className="df-rel-tag" style={{ color: meta.color }}>
                          {e.label}
                        </span>
                      </div>
                      <p className="df-rel-desc">{e.detail}</p>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="df-flow-group" aria-label={`Outgoing flows from ${active.label}`}>
              <h4 className="df-flow-group-head">
                <ArrowUpRight size={13} aria-hidden="true" />
                <span>Outgoing</span>
                <span className="df-flow-count">{outgoing.length}</span>
              </h4>
              <div className="df-rel-list">
                {outgoing.map((e) => {
                  const cp = nodeMap.get(e.to);
                  const meta = FLOW_TYPES[e.kind];
                  return (
                    <button
                      key={e.id}
                      type="button"
                      className="df-rel-row"
                      onClick={() => setSelectedId(e.to)}
                      title={`Inspect ${cp?.label ?? e.to}`}
                    >
                      <div className="df-rel-top">
                        <span className="df-rel-name">{cp?.label}</span>
                        <span className="df-rel-tag" style={{ color: meta.color }}>
                          {e.label}
                        </span>
                      </div>
                      <p className="df-rel-desc">{e.detail}</p>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        </div>

        <div className="bk-sector-pills bk-eco-switcher" aria-label="Switch participant">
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
    y: 44,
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
    y: 112,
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
    y: 180,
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
    y: 248,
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

/** Clean Horizontal Global-to-India Corridor Map (zero crossing lines or overlap). */
export function GlobalFinancialLinkMap() {
  const [selectedId, setSelectedId] = useState<string>(GLOBAL_NODES[0].id);
  const { markerId, markerUrl } = useFlowMarkerIds();
  const active = GLOBAL_NODES.find((g) => g.id === selectedId) ?? GLOBAL_NODES[0];
  const indiaTargetYs = [110, 134, 158, 182];

  return (
    <div className="gi-panel">
      <div className="gi-head" style={{ alignItems: 'center' }}>
        <div>
          <span className="gi-mini-label">Global Financial Corridors · Click any source</span>
          <h3 style={{ margin: '2px 0 0', fontFamily: 'var(--font-serif)', fontSize: '1.35rem' }}>
            How Global Shocks Travel to Indian Banks
          </h3>
        </div>
        <FlowLegend kinds={['money', 'credit', 'policy', 'risk']} />
      </div>

      <svg
        viewBox="0 0 650 292"
        className="bk-eco-svg"
        role="img"
        aria-label="Clean horizontal global financial dependency map connecting to Indian banking"
      >
        <FlowArrowDefs markerId={markerId} />

        {GLOBAL_NODES.map((n, i) => {
          const isLit = n.id === selectedId;
          const meta = FLOW_TYPES[n.kind];
          const ty = indiaTargetYs[i];
          // Smooth horizontal S-curve entering distinct vertical slots on India hub
          const d = `M 186 ${n.y} C 310 ${n.y}, 370 ${ty}, 488 ${ty}`;
          const pillW = Math.max(96, n.channel.length * 5.2 + 12);
          return (
            <g key={n.id} data-edge-id={`${n.id}-to-india`} data-from={n.id} data-to="india" data-flow-kind={n.kind}>
              <path
                d={d}
                stroke={meta.color}
                strokeDasharray={meta.dash === 'none' ? undefined : meta.dash}
                markerEnd={markerUrl(n.kind)}
                className={`df-edge-path ${isLit ? 'is-active' : 'is-dim'}`}
              />
              <rect
                x={306 - pillW / 2}
                y={n.y - 8}
                width={pillW}
                height={16}
                rx={4}
                className="df-edge-pill"
                style={{ opacity: isLit ? 1 : 0.6 }}
              />
              <text
                x={306}
                y={n.y + 3}
                textAnchor="middle"
                className={`df-edge-text ${isLit ? '' : 'is-dim'}`}
              >
                {n.channel}
              </text>
            </g>
          );
        })}

        {/* India Hub */}
        <g transform="translate(558, 146)">
          <rect x={-66} y={-52} width={132} height={104} rx={16} className="bk-svg-node is-center" />
          <text y={-4} textAnchor="middle" className="bk-svg-title">INDIA</text>
          <text y={14} textAnchor="middle" className="bk-svg-sub">SCB System</text>
        </g>

        {GLOBAL_NODES.map((n) => {
          const isAct = n.id === selectedId;
          const meta = FLOW_TYPES[n.kind];
          return (
            <g
              key={n.id}
              transform={`translate(100, ${n.y})`}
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
                x={-84}
                y={-22}
                width={168}
                height={44}
                rx={10}
                style={{
                  fill: isAct ? 'var(--bg-tinted)' : 'var(--bg-surface)',
                  stroke: isAct ? meta.color : 'var(--border-subtle)',
                  strokeWidth: isAct ? 2.2 : 1.2,
                }}
              />
              <text y={3} textAnchor="middle" className="bk-svg-title is-sm">{n.region}</text>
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
