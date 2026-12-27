import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';

/** Crisp animated SVG visual for the Banking & Finance editorial hero. */
export function BankingHeroVisual() {
  return (
    <div className="bk-hero-svg-wrap" aria-hidden="true">
      <svg viewBox="0 0 480 320" className="bk-hero-svg" role="presentation">
        <defs>
          <radialGradient id="bkGlow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="var(--brand-primary)" stopOpacity="0.22" />
            <stop offset="100%" stopColor="var(--brand-primary)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="240" cy="160" r="145" fill="url(#bkGlow)" />

        {/* Animated flow arcs */}
        <path d="M90 160 Q165 70 240 160" className="bk-flow-line" />
        <path d="M240 160 Q315 70 390 160" className="bk-flow-line is-gold" />
        <path d="M240 60 L240 120" className="bk-flow-line is-blue" />
        <path d="M90 160 Q165 250 240 160" className="bk-flow-line is-rev" />
        <path d="M240 160 Q315 250 390 160" className="bk-flow-line is-gold is-rev" />
        <path d="M240 200 L240 262" className="bk-flow-line is-blue" />

        {/* Center Bank Vault */}
        <rect x="182" y="122" width="116" height="76" rx="16" className="bk-svg-node is-center" />
        <text x="240" y="155" textAnchor="middle" className="bk-svg-title">BANKS</text>
        <text x="240" y="176" textAnchor="middle" className="bk-svg-sub">Spread Engine</text>

        {/* Top: RBI */}
        <rect x="188" y="18" width="104" height="44" rx="12" className="bk-svg-node" />
        <text x="240" y="38" textAnchor="middle" className="bk-svg-title is-sm">RBI</text>
        <text x="240" y="53" textAnchor="middle" className="bk-svg-sub">Repo 6.00%</text>

        {/* Left: Depositors */}
        <rect x="20" y="132" width="112" height="56" rx="12" className="bk-svg-node" />
        <text x="76" y="157" textAnchor="middle" className="bk-svg-title is-sm">SAVERS</text>
        <text x="76" y="174" textAnchor="middle" className="bk-svg-sub">CASA &amp; FDs</text>

        {/* Right: Borrowers */}
        <rect x="348" y="132" width="112" height="56" rx="12" className="bk-svg-node" />
        <text x="404" y="157" textAnchor="middle" className="bk-svg-title is-sm">BORROWERS</text>
        <text x="404" y="174" textAnchor="middle" className="bk-svg-sub">Loans &amp; Capex</text>

        {/* Bottom: Buffers */}
        <rect x="172" y="256" width="136" height="44" rx="12" className="bk-svg-node" />
        <text x="240" y="276" textAnchor="middle" className="bk-svg-title is-sm">CRR 3% · SLR 18%</text>
        <text x="240" y="291" textAnchor="middle" className="bk-svg-sub">G-Sec &amp; Liquidity</text>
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
  moneyIn: string;
  moneyOut: string;
  role: string;
}

const ECO_NODES: EcoNode[] = [
  {
    id: 'rbi',
    label: 'RBI',
    sub: 'Central Bank',
    x: 320,
    y: 52,
    color: '#c99738',
    moneyIn: 'CRR (3% zero-interest reserves) & policy rate control',
    moneyOut: 'Repo liquidity, banking licenses & Basel III safety rules',
    role: 'Sets the cost of money (6.00% Repo, Dec 2026) and supervises bank health.',
  },
  {
    id: 'banks',
    label: 'Commercial Banks',
    sub: 'PSB · Private · SFB',
    x: 320,
    y: 175,
    color: '#22b573',
    moneyIn: 'Deposits (CASA/FDs), loan interest & card/FX fees',
    moneyOut: 'Loans (79% pool), depositor interest & SLR govt. bonds (18%)',
    role: 'Core intermediaries earning the net interest spread between savers and borrowers.',
  },
  {
    id: 'households',
    label: 'Households',
    sub: 'Savers & Retail',
    x: 96,
    y: 175,
    color: '#58a6c9',
    moneyIn: 'Savings interest, FD payouts, home/car/personal loans',
    moneyOut: 'Deposits (~60%+ of bank funding) & monthly loan EMIs',
    role: 'Primary source of sticky low-cost deposits and steady retail mortgage demand.',
  },
  {
    id: 'nbfcs',
    label: 'NBFCs',
    sub: 'Shadow Lenders',
    x: 544,
    y: 112,
    color: '#d9a04a',
    moneyIn: 'Bank term loans, corporate bonds & co-lending lines',
    moneyOut: 'Fast-turnaround auto, gold, consumer & infra loans',
    role: 'Cannot accept CASA deposits; extend credit where banks move slower.',
  },
  {
    id: 'businesses',
    label: 'Businesses & Infra',
    sub: 'MSME · Corporate',
    x: 544,
    y: 238,
    color: '#d96b52',
    moneyIn: 'Working capital, project finance, trade LCs & FX hedges',
    moneyOut: 'Current-account cash, interest payments & fee income',
    role: 'Drive corporate credit cycles — and large-ticket NPA risk in downturns.',
  },
  {
    id: 'regulators',
    label: 'Govt. & Rails',
    sub: 'MoF · NPCI · DICGC',
    x: 320,
    y: 298,
    color: '#7f8ea3',
    moneyIn: 'SLR bond funding (govt. borrowing) & tax revenues',
    moneyOut: '₹5L deposit insurance (DICGC), payment rails (NPCI) & agri refinance',
    role: 'Backstop trust, deposit safety, and instant nationwide settlement infrastructure.',
  },
];

const ECO_EDGES: { from: string; to: string; label: string }[] = [
  { from: 'rbi', to: 'banks', label: 'Repo · CRR/SLR' },
  { from: 'households', to: 'banks', label: 'Deposits ⇄ EMIs' },
  { from: 'banks', to: 'nbfcs', label: 'Wholesale Credit' },
  { from: 'banks', to: 'businesses', label: 'Capex · WC Loans' },
  { from: 'banks', to: 'regulators', label: 'SLR G-Secs · DICGC' },
];

/** Interactive Animated Banking Ecosystem Relationship Map. */
export function BankingEcosystemMap() {
  const [selectedId, setSelectedId] = useState<string>('banks');
  const active = ECO_NODES.find((n) => n.id === selectedId) ?? ECO_NODES[1];
  const nodeMap = new Map(ECO_NODES.map((n) => [n.id, n]));

  return (
    <div className="gi-two-col bk-eco-layout">
      <div className="gi-panel bk-svg-stage">
        <span className="gi-mini-label">Click any participant to trace live money &amp; policy flows</span>
        <svg viewBox="0 0 640 350" className="bk-eco-svg" role="img" aria-label="Interactive Indian banking ecosystem map">
          {ECO_EDGES.map((edge) => {
            const a = nodeMap.get(edge.from);
            const b = nodeMap.get(edge.to);
            if (!a || !b) return null;
            const isLit = edge.from === selectedId || edge.to === selectedId;
            return (
              <g key={`${edge.from}-${edge.to}`}>
                <line
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  className={`bk-eco-edge ${isLit ? 'is-lit' : ''}`}
                />
                <text
                  x={(a.x + b.x) / 2}
                  y={(a.y + b.y) / 2 - 6}
                  textAnchor="middle"
                  className="bk-eco-edge-label"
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
                  x={-72}
                  y={-28}
                  width={144}
                  height={56}
                  rx={12}
                  style={{
                    fill: isAct ? 'var(--bg-tinted)' : 'var(--bg-surface)',
                    stroke: isAct ? node.color : 'var(--border-subtle)',
                    strokeWidth: isAct ? 2.5 : 1.25,
                  }}
                />
                <circle cx={-52} cy={0} r={5} fill={node.color} />
                <text x={8} y={-4} textAnchor="middle" className="bk-svg-title is-sm">
                  {node.label}
                </text>
                <text x={8} y={13} textAnchor="middle" className="bk-svg-sub">
                  {node.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <motion.div
        key={active.id}
        initial={{ opacity: 0.4, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="gi-panel"
        style={{ justifyContent: 'space-between' }}
      >
        <div>
          <span className="gi-mini-label" style={{ color: active.color }}>
            Active Participant · {active.sub}
          </span>
          <h3 style={{ margin: '2px 0 8px', fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>
            {active.label}
          </h3>
          <p className="gi-sub" style={{ marginBottom: 16 }}>{active.role}</p>

          <div className="bk-eco-detail-stack">
            <div className="bk-eco-detail-box">
              <span className="ep-kpi-label">Money / Signal In</span>
              <strong>{active.moneyIn}</strong>
            </div>
            <div className="bk-eco-detail-box">
              <span className="ep-kpi-label">Money / Credit Out</span>
              <strong>{active.moneyOut}</strong>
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
      { id: 'casa', label: 'CASA Deposits', pct: 34, color: '#22b573', explain: 'Sticky low-cost rural & salary savings — the cheapest funding engine.' },
      { id: 'td', label: 'Term Deposits (FDs)', pct: 48, color: '#58a6c9', explain: 'Fixed-maturity deposits paying higher rates; reprice slower than loans.' },
      { id: 'borrow', label: 'Borrowings & Bonds', pct: 10, color: '#c99738', explain: 'Wholesale bonds, refinance & overseas borrowings.' },
      { id: 'equity', label: 'Equity / Net Worth', pct: 8, color: '#7f8ea3', explain: 'Shareholders’ cushion absorbing unexpected loan losses (CRAR basis).' },
    ],
    assets: [
      { id: 'loans', label: 'Advances (Loans)', pct: 64, color: '#22b573', explain: 'Core earning engine: mortgages, corporates, agri & MSME loans.' },
      { id: 'slr', label: 'SLR Govt. Bonds', pct: 23, color: '#c99738', explain: 'Mandatory liquid G-Secs earning ~6.5%–7.3% coupons + MTM swings.' },
      { id: 'crr', label: 'CRR & Cash', pct: 6, color: '#58a6c9', explain: 'Zero-interest cash reserves parked at RBI + ATM/vault cash.' },
      { id: 'other', label: 'Fixed & Other Assets', pct: 7, color: '#7f8ea3', explain: 'Branches, ATMs, deferred tax assets & accrued receivables.' },
    ],
  },
  private: {
    title: 'Large Private Bank (Illustrative)',
    note: 'Higher CASA & loan share drive stronger NIM and ROA, but tighter CD ratios spark deposit races.',
    liabilities: [
      { id: 'casa', label: 'CASA Deposits', pct: 37, color: '#22b573', explain: 'Affluent salaried & current accounts lowering blended funding cost.' },
      { id: 'td', label: 'Term Deposits (FDs)', pct: 42, color: '#58a6c9', explain: 'Competitive retail FDs funding fast retail loan growth.' },
      { id: 'borrow', label: 'Borrowings & Bonds', pct: 11, color: '#c99738', explain: 'Post-merger bonds, infra bonds & Tier-2 capital.' },
      { id: 'equity', label: 'Equity / Net Worth', pct: 10, color: '#7f8ea3', explain: 'Stronger CET-1 buffer supporting higher growth & valuation multiples.' },
    ],
    assets: [
      { id: 'loans', label: 'Advances (Loans)', pct: 70, color: '#22b573', explain: 'Higher share in mortgages, cards, SME & retail — drives superior NIM.' },
      { id: 'slr', label: 'SLR Govt. Bonds', pct: 18, color: '#c99738', explain: 'Held close to the 18% regulatory floor to maximize lending assets.' },
      { id: 'crr', label: 'CRR & Cash', pct: 5, color: '#58a6c9', explain: 'Mandatory RBI reserves & interbank liquidity.' },
      { id: 'other', label: 'Fixed & Other Assets', pct: 7, color: '#7f8ea3', explain: 'Digital platforms, branches & subsidiary investments.' },
    ],
  },
  sfb: {
    title: 'Small Finance Bank (Illustrative)',
    note: 'Term-deposit heavy funding pushes up cost of funds, offset by high-yield semi-urban lending.',
    liabilities: [
      { id: 'casa', label: 'CASA Deposits', pct: 25, color: '#22b573', explain: 'Growing retail savings base, still smaller than mature universal banks.' },
      { id: 'td', label: 'Term Deposits (FDs)', pct: 53, color: '#58a6c9', explain: 'Pays higher FD interest rates to attract depositors — raises funding cost.' },
      { id: 'borrow', label: 'Refinance / Bonds', pct: 11, color: '#c99738', explain: 'SIDBI/NABARD refinance lines & securitization pools.' },
      { id: 'equity', label: 'Equity / Net Worth', pct: 11, color: '#7f8ea3', explain: 'Extra capital buffer for higher-yield microfinance & MSME risk.' },
    ],
    assets: [
      { id: 'loans', label: 'High-Yield Advances', pct: 71, color: '#22b573', explain: 'Used vehicles, small MSMEs & affordable housing driving ~5.9% NIM.' },
      { id: 'slr', label: 'SLR Govt. Bonds', pct: 17, color: '#c99738', explain: 'Regulatory liquidity buffer earning safe sovereign yields.' },
      { id: 'crr', label: 'CRR & Cash', pct: 5, color: '#58a6c9', explain: 'RBI cash reserves & branch cash.' },
      { id: 'other', label: 'Fixed & Other Assets', pct: 7, color: '#7f8ea3', explain: 'Branches, collection network & tech.' },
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
  color: string;
  channel: string;
  domino: [string, string, string, string];
  affected: string;
}

const GLOBAL_NODES: GlobalLinkNode[] = [
  {
    id: 'us-fed',
    region: 'US Fed & Wall St.',
    x: 98,
    y: 92,
    color: '#d96b52',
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
    x: 295,
    y: 66,
    color: '#58a6c9',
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
    x: 365,
    y: 196,
    color: '#c99738',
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
    x: 138,
    y: 238,
    color: '#22b573',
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

/** Interactive SVG Global-to-India Financial Dependency Map. */
export function GlobalFinancialLinkMap() {
  const [selectedId, setSelectedId] = useState<string>(GLOBAL_NODES[0].id);
  const active = GLOBAL_NODES.find((g) => g.id === selectedId) ?? GLOBAL_NODES[0];
  const india = { x: 525, y: 158 };

  return (
    <div className="gi-panel">
      <div className="gi-head" style={{ alignItems: 'center' }}>
        <div>
          <span className="gi-mini-label">Interactive Global Connection Map · Click a corridor</span>
          <h3 style={{ margin: '2px 0 0', fontFamily: 'var(--font-serif)', fontSize: '1.35rem' }}>
            How Global Shocks Travel to Indian Banks
          </h3>
        </div>
        <span className="vs-badge">{active.channel}</span>
      </div>

      <svg viewBox="0 0 640 285" className="bk-eco-svg" role="img" aria-label="Global financial dependency map connecting to Indian banking">
        {GLOBAL_NODES.map((n) => {
          const isLit = n.id === selectedId;
          const midX = (n.x + india.x) / 2;
          const midY = Math.min(n.y, india.y) - 36;
          return (
            <path
              key={n.id}
              d={`M ${n.x} ${n.y} Q ${midX} ${midY} ${india.x} ${india.y}`}
              className={`bk-eco-edge ${isLit ? 'is-lit' : ''}`}
              style={isLit ? { stroke: n.color } : undefined}
            />
          );
        })}

        {/* India Hub */}
        <g transform={`translate(${india.x}, ${india.y})`}>
          <circle r={48} className="bk-svg-node is-center" />
          <text y={-4} textAnchor="middle" className="bk-svg-title is-sm">INDIA</text>
          <text y={13} textAnchor="middle" className="bk-svg-sub">SCB System</text>
        </g>

        {GLOBAL_NODES.map((n) => {
          const isAct = n.id === selectedId;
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
                x={-72}
                y={-24}
                width={144}
                height={48}
                rx={12}
                style={{
                  fill: isAct ? 'var(--bg-tinted)' : 'var(--bg-surface)',
                  stroke: isAct ? n.color : 'var(--border-subtle)',
                  strokeWidth: isAct ? 2.5 : 1.25,
                }}
              />
              <text y={-3} textAnchor="middle" className="bk-svg-title is-sm">{n.region}</text>
              <text y={13} textAnchor="middle" className="bk-svg-sub">{n.channel}</text>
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
