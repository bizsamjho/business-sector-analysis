import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Landmark, Lightbulb } from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  GOVT_CAPEX_SECTORS,
  PLI_SCHEME_BARS,
  POLICY_PLAYBOOKS,
  type CapexViewMode,
} from '../../data/visualStudioData';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function GovtCapexPage() {
  useDocumentTitle('Govt. Capex & Policy Flows');
  const [viewMode, setViewMode] = useState<CapexViewMode>('fy');
  const [selectedSectorId, setSelectedSectorId] = useState('power-grid');

  const selected =
    GOVT_CAPEX_SECTORS.find((s) => s.id === selectedSectorId) ?? GOVT_CAPEX_SECTORS[0];

  const totalCapex = GOVT_CAPEX_SECTORS.reduce((acc, s) => acc + s.fyOutlay, 0);

  return (
    <motion.div
      className="vs-page"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="vs-topbar-meta">
        <Link to="/visuals" className="vs-breadcrumb">
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Visual Learning Hub</span>
        </Link>
        <span className="vs-badge is-amber">ILLUSTRATIVE DATA · INDIA CAPEX &amp; PLI</span>
      </div>

      <div className="vs-hero-row">
        <div>
          <h1 className="vs-hero-title">Follow the Government Money.</h1>
          <p className="vs-hero-subtitle">
            See which sectors receive public capital expenditure and policy incentives—and trace
            where that spending turns into corporate order books and revenue.
          </p>
        </div>

        <div className="vs-pills" role="tablist" aria-label="Choose government capex chart mode">
          {[
            { id: 'fy', label: 'Total FY Allocation' },
            { id: 'trend', label: '5-Year Trend' },
            { id: 'pli', label: 'PLI Schemes' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={viewMode === tab.id}
              className={`vs-pill-btn ${viewMode === tab.id ? 'is-active' : ''}`}
              onClick={() => setViewMode(tab.id as CapexViewMode)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Top KPI Strip */}
      <div className="vs-four-col" style={{ marginBottom: 20 }}>
        <div className="vs-kpi-card is-highlight">
          <span className="vs-kpi-label">TOTAL TRACKED CAPEX</span>
          <span className="vs-kpi-val">₹{totalCapex.toFixed(2)}L Cr</span>
          <span className="vs-kpi-meta">Illustrative FY outlay (+16% YoY)</span>
        </div>
        <div className="vs-kpi-card">
          <span className="vs-kpi-label">TOP FUNDED SECTOR</span>
          <span className="vs-kpi-val" style={{ fontSize: '1.2rem' }}>Roads &amp; Rail</span>
          <span className="vs-kpi-meta">₹5.45L Cr core logistics build</span>
        </div>
        <div className="vs-kpi-card">
          <span className="vs-kpi-label">ACTIVE PLI INCENTIVE POOL</span>
          <span className="vs-kpi-val" style={{ color: 'var(--brand-accent)' }}>₹2.12L Cr</span>
          <span className="vs-kpi-meta">Semis, EV, Solar &amp; Electronics</span>
        </div>
        <div className="vs-kpi-card">
          <span className="vs-kpi-label">ORDER-BOOK HORIZON</span>
          <span className="vs-kpi-val">2.5 – 5 Yrs</span>
          <span className="vs-kpi-meta">Avg. execution visibility</span>
        </div>
      </div>

      {/* Hero Visual: Interactive Money Flow Sankey Architecture */}
      <div className="vs-card" style={{ marginBottom: 20 }}>
        <div className="vs-section-head">
          <div>
            <span className="vs-section-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Landmark size={13} aria-hidden="true" /> MONEY FLOW ARCHITECTURE
            </span>
            <h2 className="vs-card-title" style={{ marginTop: 4 }}>
              How Public Money Turns Into Business Revenue
            </h2>
          </div>
          <span className="vs-section-label">Click any sector band to inspect</span>
        </div>

        <div className="vs-sankey-wrap">
          <svg viewBox="0 0 860 320" className="vs-cutaway-svg" role="img" aria-label="Interactive Sankey money flow from government funding sources to sectors to business beneficiaries">
            {/* Column Headers */}
            <text x="90" y="22" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">1. FUNDING SOURCES</text>
            <text x="430" y="22" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">2. TARGET SECTORS (CLICKABLE)</text>
            <text x="760" y="22" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontWeight="600" fontFamily="var(--font-mono)">3. WHO EARNS REVENUE</text>

            {/* Left column source boxes */}
            <rect x="18" y="42" width="144" height="86" rx="8" fill="var(--bg-tinted)" stroke="#22b573" strokeWidth="1.6" />
            <text x="90" y="80" textAnchor="middle" fill="var(--status-positive-text)" fontSize="11" fontWeight="700" fontFamily="var(--font-display)">Union Budget Capex</text>
            <text x="90" y="98" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">₹11.1L Cr Base</text>

            <rect x="18" y="144" width="144" height="72" rx="8" fill="var(--bg-amber-soft)" stroke="#d9a04a" strokeWidth="1.6" />
            <text x="90" y="176" textAnchor="middle" fill="var(--status-warning-text)" fontSize="11" fontWeight="700" fontFamily="var(--font-display)">PLI &amp; Subsidies</text>
            <text x="90" y="194" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">Multi-Yr Incentives</text>

            <rect x="18" y="232" width="144" height="68" rx="8" fill="var(--claim-interp-bg)" stroke="#8ec1ec" strokeWidth="1.6" />
            <text x="90" y="262" textAnchor="middle" fill="var(--claim-interp-text)" fontSize="11" fontWeight="700" fontFamily="var(--font-display)">PSU &amp; State Spending</text>
            <text x="90" y="280" textAnchor="middle" fill="var(--text-secondary)" fontSize="10" fontFamily="var(--font-mono)">Grid, Rail &amp; Water</text>

            {/* Flow paths Left -> Middle */}
            {GOVT_CAPEX_SECTORS.map((sec, idx) => {
              const yMid = 56 + idx * 42;
              const isAct = sec.id === selectedSectorId;
              const sourceY = idx < 2 ? 85 : idx === 3 ? 180 : idx === 2 ? 172 : 265;
              return (
                <path
                  key={`l-${sec.id}`}
                  d={`M162 ${sourceY} C250 ${sourceY}, 250 ${yMid}, 340 ${yMid}`}
                  fill="none"
                  stroke={sec.color}
                  strokeWidth={isAct ? 7 : 3.2}
                  strokeOpacity={isAct ? 0.92 : 0.3}
                  className={isAct ? 'vs-flow-line' : undefined}
                  style={{ cursor: 'pointer', transition: 'all 220ms ease' }}
                  onClick={() => setSelectedSectorId(sec.id)}
                />
              );
            })}

            {/* Flow paths Middle -> Right */}
            {GOVT_CAPEX_SECTORS.map((sec, idx) => {
              const yMid = 56 + idx * 42;
              const isAct = sec.id === selectedSectorId;
              const targetY = idx === 1 || idx === 4 ? 76 : idx === 0 || idx === 2 ? 158 : 246;
              return (
                <path
                  key={`r-${sec.id}`}
                  d={`M520 ${yMid} C600 ${yMid}, 600 ${targetY}, 678 ${targetY}`}
                  fill="none"
                  stroke={sec.color}
                  strokeWidth={isAct ? 7 : 3.2}
                  strokeOpacity={isAct ? 0.92 : 0.3}
                  className={isAct ? 'vs-flow-line' : undefined}
                  style={{ cursor: 'pointer', transition: 'all 220ms ease' }}
                  onClick={() => setSelectedSectorId(sec.id)}
                />
              );
            })}

            {/* Middle Sector Nodes */}
            {GOVT_CAPEX_SECTORS.map((sec, idx) => {
              const y = 39 + idx * 42;
              const isAct = sec.id === selectedSectorId;
              return (
                <g
                  key={sec.id}
                  onClick={() => setSelectedSectorId(sec.id)}
                  style={{ cursor: 'pointer' }}
                >
                  <rect
                    x="340"
                    y={y}
                    width="180"
                    height="34"
                    rx="7"
                    fill={isAct ? 'var(--bg-surface)' : 'var(--bg-canvas)'}
                    stroke={isAct ? sec.color : 'var(--border-strong)'}
                    strokeWidth={isAct ? 2.4 : 1.2}
                  />
                  <circle cx="354" cy={y + 17} r="4.5" fill={sec.color} />
                  <text
                    x="366"
                    y={y + 21}
                    fill="var(--text-primary)"
                    fontSize="11"
                    fontWeight={isAct ? '700' : '500'}
                    fontFamily="var(--font-sans)"
                  >
                    {sec.shortName}
                  </text>
                  <text
                    x="510"
                    y={y + 21}
                    textAnchor="end"
                    fill="var(--text-secondary)"
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="var(--font-mono)"
                  >
                    ₹{sec.fyOutlay}L Cr
                  </text>
                </g>
              );
            })}

            {/* Right Beneficiary Layers */}
            <rect x="678" y="44" width="164" height="64" rx="8" fill="var(--bg-surface)" stroke="#4fd193" strokeWidth="1.6" />
            <text x="760" y="72" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="700" fontFamily="var(--font-display)">EPC &amp; Infra Builders</text>
            <text x="760" y="89" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-mono)">Highways, Metro, Pipes</text>

            <rect x="678" y="126" width="164" height="64" rx="8" fill="var(--bg-surface)" stroke="#22b573" strokeWidth="1.6" />
            <text x="760" y="154" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="700" fontFamily="var(--font-display)">Capital Goods &amp; OEMs</text>
            <text x="760" y="171" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-mono)">Transformers, Defence</text>

            <rect x="678" y="208" width="164" height="76" rx="8" fill="var(--bg-surface)" stroke="#8ec1ec" strokeWidth="1.6" />
            <text x="760" y="241" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontWeight="700" fontFamily="var(--font-display)">Components &amp; EMS</text>
            <text x="760" y="258" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontFamily="var(--font-mono)">PCBs, Meters, Optics</text>
          </svg>
        </div>
      </div>

      {/* Middle Split: Dynamic Recharts Chart + Selected Sector Investor Takeaways */}
      <div className="vs-two-col-even">
        <div className="vs-card">
          <div className="vs-section-head">
            <div>
              <span className="vs-section-label">
                {viewMode === 'fy'
                  ? 'SECTOR COMPARISON'
                  : viewMode === 'trend'
                    ? `${selected.shortName.toUpperCase()} TRAJECTORY`
                    : 'INCENTIVE POOLS (₹ CR)'}
              </span>
              <h2 className="vs-card-title" style={{ marginTop: 4 }}>
                {viewMode === 'fy'
                  ? 'Annual Outlay (₹ Lakh Cr)'
                  : viewMode === 'trend'
                    ? `5-Year Spend: ${selected.shortName}`
                    : 'Top PLI Scheme Allocations'}
              </h2>
            </div>
            <span className="vs-badge">ILLUSTRATIVE</span>
          </div>

          <div style={{ width: '100%', height: 270, marginTop: 8 }}>
            {viewMode === 'fy' && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={GOVT_CAPEX_SECTORS} layout="vertical" margin={{ left: 10, right: 20, top: 6, bottom: 6 }}>
                  <CartesianGrid stroke="var(--border-subtle)" strokeDasharray="3 4" horizontal={false} />
                  <XAxis type="number" stroke="var(--text-muted)" fontSize={11} tickFormatter={(v) => `₹${v}L`} />
                  <YAxis type="category" dataKey="shortName" stroke="var(--text-secondary)" fontSize={11} width={96} />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const d = payload[0].payload;
                      return (
                        <div className="vs-chart-tooltip">
                          <strong>{d.name}</strong>
                          <div>FY Outlay: ₹{d.fyOutlay}L Cr</div>
                          <div>YoY Growth: {d.yoyGrowth}</div>
                        </div>
                      );
                    }}
                  />
                  <Bar dataKey="fyOutlay" radius={[0, 6, 6, 0]} onClick={(d) => d?.id && setSelectedSectorId(String(d.id))} style={{ cursor: 'pointer' }}>
                    {GOVT_CAPEX_SECTORS.map((entry) => (
                      <Cell
                        key={entry.id}
                        fill={entry.color}
                        fillOpacity={entry.id === selectedSectorId ? 1 : 0.45}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            )}

            {viewMode === 'trend' && (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={selected.trend} margin={{ left: 0, right: 16, top: 10, bottom: 6 }}>
                  <CartesianGrid stroke="var(--border-subtle)" strokeDasharray="3 4" />
                  <XAxis dataKey="year" stroke="var(--text-muted)" fontSize={11} />
                  <YAxis stroke="var(--text-muted)" fontSize={11} tickFormatter={(v) => `₹${v}L`} />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (!active || !payload?.length) return null;
                      return (
                        <div className="vs-chart-tooltip">
                          <strong>{selected.shortName} · {label}</strong>
                          <div>Capex: ₹{payload[0].value}L Cr</div>
                        </div>
                      );
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="amount"
                    stroke={selected.color}
                    fill={selected.color}
                    fillOpacity={0.22}
                    strokeWidth={2.6}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}

            {viewMode === 'pli' && (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={PLI_SCHEME_BARS} layout="vertical" margin={{ left: 10, right: 20, top: 6, bottom: 6 }}>
                  <CartesianGrid stroke="var(--border-subtle)" strokeDasharray="3 4" horizontal={false} />
                  <XAxis type="number" stroke="var(--text-muted)" fontSize={11} tickFormatter={(v) => `₹${Math.round(v / 1000)}k`} />
                  <YAxis type="category" dataKey="scheme" stroke="var(--text-secondary)" fontSize={11} width={132} />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (!active || !payload?.length) return null;
                      const d = payload[0].payload;
                      return (
                        <div className="vs-chart-tooltip">
                          <strong>{d.scheme}</strong>
                          <div>Pool: ₹{d.pool.toLocaleString('en-IN')} Cr</div>
                          <div>Focus: {d.status}</div>
                        </div>
                      );
                    }}
                  />
                  <Bar dataKey="pool" fill="#d9a04a" radius={[0, 6, 6, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="vs-card"
            style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
          >
            <div className="vs-section-head" style={{ marginBottom: 0 }}>
              <span className="vs-badge is-emerald">SELECTED SECTOR · {selected.yoyGrowth} YoY</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                ₹{selected.fyOutlay}L Cr
              </span>
            </div>
            <h2 className="vs-card-title" style={{ fontSize: '1.45rem' }}>{selected.name}</h2>

            <div>
              <span className="vs-kpi-label">WHY GOVT. IS SPENDING HERE</span>
              <p className="vs-card-sub" style={{ marginTop: 4 }}>{selected.whySpending}</p>
            </div>

            <div className="vs-investor-strip" style={{ marginTop: 0 }}>
              <Lightbulb size={18} style={{ flexShrink: 0, marginTop: 2, color: 'var(--brand-accent)' }} aria-hidden="true" />
              <div>
                <strong>Bottlenecks &amp; Risks:</strong> {selected.bottlenecks}
              </div>
            </div>

            <div>
              <span className="vs-kpi-label">KEY BENEFICIARY LAYERS</span>
              <div className="vs-tier-row" style={{ marginTop: 8 }}>
                {selected.beneficiaries.map((b) => (
                  <span key={b} className="vs-tier-chip is-macro">{b}</span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 'auto' }}>
              <Link to={selected.ecosystemLink} className="vs-btn-primary">
                <span>Explore Ecosystem</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              {selected.cutawayLink && (
                <Link to={selected.cutawayLink} className="vs-btn-secondary">
                  <span>Transformer Cutaway</span>
                </Link>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Policy-to-Profit Playbooks */}
      <div style={{ marginTop: 28 }}>
        <div className="vs-section-head">
          <div>
            <span className="vs-section-label">WHERE CAPEX BECOMES ORDERS</span>
            <h2 className="vs-card-title" style={{ marginTop: 4 }}>Policy-to-Profit Playbooks</h2>
          </div>
          <span className="vs-section-label">3-STEP VISUAL CHAINS</span>
        </div>

        <div className="vs-three-col">
          {POLICY_PLAYBOOKS.map((pb) => (
            <div key={pb.id} className="vs-card is-interactive" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div className="vs-section-head" style={{ marginBottom: 0 }}>
                <h3 className="vs-card-title" style={{ fontSize: '1.08rem', margin: 0 }}>{pb.title}</h3>
                <span className="vs-badge is-amber">{pb.budgetBadge}</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {pb.steps.map((s, idx) => (
                  <div
                    key={s}
                    style={{
                      padding: '8px 10px',
                      borderRadius: 8,
                      background: 'var(--bg-subtle)',
                      borderLeft: `3px solid ${pb.color}`,
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {idx + 1}. {s}
                  </div>
                ))}
              </div>

              <p className="vs-card-sub" style={{ fontSize: '0.84rem' }}>{pb.note}</p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
