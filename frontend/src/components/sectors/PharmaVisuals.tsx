import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Building2, ChevronRight, Globe2, SlidersHorizontal } from 'lucide-react';
import type { SectorEntityDto } from '../../services/bankingApi';
import type { SectorSegmentDto } from '../../services/pharmaceuticalsApi';
import {
  FlowArrowDefs,
  useFlowMarkerIds,
} from '../visualizations/DirectionalFlow';
import '../../styles/directionalFlow.css';

/** 1. Animated Connected 7-Stage Pharmaceutical Value-Chain SVG. */
export function PharmaValueChainDiagram({ stages }: { stages: SectorSegmentDto[] }) {
  const [activeKey, setActiveKey] = useState(stages[0]?.item_key ?? '');
  const active = stages.find((s) => s.item_key === activeKey) ?? stages[0];
  const { markerId, markerUrl } = useFlowMarkerIds();
  if (!stages.length) return null;

  const xs = stages.map((_, i) => 56 + i * (588 / Math.max(1, stages.length - 1)));

  return (
    <div className="gi-panel ph-visual-panel">
      <div className="gi-head" style={{ alignItems: 'center' }}>
        <span className="gi-mini-label">Click any stage to follow a medicine from raw chemical to patient</span>
        <span className="vs-badge">7 Stages · Connected Flow</span>
      </div>

      <svg
        viewBox="0 0 700 124"
        className="ph-chain-svg"
        role="img"
        aria-label="Interactive animated pharmaceutical value chain"
      >
        <FlowArrowDefs markerId={markerId} />

        {/* Base connecting track */}
        <line
          x1={xs[0]}
          y1={46}
          x2={xs[xs.length - 1]}
          y2={46}
          stroke="var(--border-strong)"
          strokeWidth="2.5"
          markerEnd={markerUrl('money')}
        />

        {/* Animated flow pulse along the pipeline */}
        <circle r="4.5" fill="var(--chart-1)" className="df-pulse-dot">
          <animateMotion dur="5s" repeatCount="indefinite" path={`M ${xs[0]} 46 L ${xs[xs.length - 1]} 46`} />
        </circle>

        {stages.map((st, idx) => {
          const x = xs[idx];
          const isAct = st.item_key === active?.item_key;
          const shortTitle = st.title.split(' ')[0];
          return (
            <g
              key={st.item_key}
              transform={`translate(${x}, 46)`}
              onClick={() => setActiveKey(st.item_key)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveKey(st.item_key);
                }
              }}
              role="button"
              tabIndex={0}
              aria-pressed={isAct}
              className="ph-svg-node-group"
            >
              <circle
                r={isAct ? 22 : 17}
                style={{
                  fill: isAct ? 'var(--bg-tinted)' : 'var(--bg-surface)',
                  stroke: isAct ? 'var(--chart-1)' : 'var(--border-strong)',
                  strokeWidth: isAct ? 2.6 : 1.5,
                  transition: 'all 180ms ease',
                }}
              />
              <text
                y={4}
                textAnchor="middle"
                style={{
                  fill: isAct ? 'var(--brand-primary)' : 'var(--text-primary)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '10px',
                  fontWeight: 700,
                }}
              >
                0{idx + 1}
              </text>
              <text
                y={44}
                textAnchor="middle"
                style={{
                  fill: isAct ? 'var(--text-primary)' : 'var(--text-muted)',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '9.5px',
                  fontWeight: isAct ? 700 : 500,
                }}
              >
                {shortTitle}
              </text>
            </g>
          );
        })}
      </svg>

      {active && (
        <motion.div
          key={active.item_key}
          initial={{ opacity: 0.45, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="ph-detail-inner"
        >
          <div className="gi-head" style={{ alignItems: 'center' }}>
            <div>
              <span className="gi-mini-label">{active.subtitle} · Source: {active.source_label}</span>
              <h3>{active.title}</h3>
            </div>
            <div className="gi-pill-row">
              {stages.map((s) => (
                <button
                  key={s.item_key}
                  type="button"
                  role="tab"
                  aria-selected={s.item_key === active.item_key}
                  className={`gi-pill ${s.item_key === active.item_key ? 'is-active' : ''}`}
                  onClick={() => setActiveKey(s.item_key)}
                >
                  {s.title}
                </button>
              ))}
            </div>
          </div>
          <p className="ph-body">{active.summary}</p>
          <div className="ph-meta-grid">
            <div><span className="ep-kpi-label">Key Players</span><strong>{String(active.details_payload.players ?? '—')}</strong></div>
            <div><span className="ep-kpi-label">How They Earn</span><strong>{String(active.details_payload.revenue ?? '—')}</strong></div>
            <div><span className="ep-kpi-label">Main Risk</span><strong>{String(active.details_payload.risk ?? '—')}</strong></div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

/** 2. Interactive Visual R&D & Clinical Trial Risk Funnel. */
export function PharmaRdFunnel({ stages }: { stages: SectorSegmentDto[] }) {
  const [activeKey, setActiveKey] = useState(stages[2]?.item_key ?? stages[0]?.item_key ?? '');
  const active = stages.find((s) => s.item_key === activeKey) ?? stages[0];
  if (!stages.length) return null;

  const riskBarPct = (idx: number) => [100, 82, 62, 46, 36, 100][idx] ?? 50;
  const stageColor = (idx: number) =>
    idx <= 2 ? 'var(--chart-4)' : idx === 3 ? 'var(--chart-3)' : idx === 4 ? 'var(--chart-1)' : 'var(--chart-2)';

  return (
    <div className="gi-panel ph-visual-panel">
      <div className="ph-funnel-grid" role="tablist" aria-label="R&D and clinical trial stages">
        {stages.map((st, idx) => {
          const isAct = st.item_key === active?.item_key;
          return (
            <button
              key={st.item_key}
              type="button"
              role="tab"
              aria-selected={isAct}
              onClick={() => setActiveKey(st.item_key)}
              className={`ph-funnel-step ${isAct ? 'is-active' : ''}`}
            >
              <span className="ph-stage-num">0{idx + 1} · {String(st.details_payload.duration ?? '')}</span>
              <strong>{st.title}</strong>
              <div className="ph-funnel-track" aria-hidden="true">
                <div
                  className="ph-funnel-fill"
                  style={{ width: `${riskBarPct(idx)}%`, background: stageColor(idx) }}
                />
              </div>
              <small>Risk: {String(st.details_payload.risk ?? '—')}</small>
            </button>
          );
        })}
      </div>

      {active && (
        <motion.div
          key={active.item_key}
          initial={{ opacity: 0.45, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="ph-detail-inner"
        >
          <span className="gi-mini-label">{active.subtitle} · Source: {active.source_label}</span>
          <h3>{active.title}</h3>
          <p className="ph-body">{active.summary}</p>
          <div className="ph-meta-grid">
            <div><span className="ep-kpi-label">Who Leads Here</span><strong>{String(active.details_payload.who ?? '—')}</strong></div>
            <div><span className="ep-kpi-label">Typical Timeline</span><strong>{String(active.details_payload.duration ?? '—')}</strong></div>
            <div><span className="ep-kpi-label">Business Risk</span><strong>{String(active.details_payload.risk ?? '—')}</strong></div>
          </div>
        </motion.div>
      )}
    </div>
  );
}

/** 3. Clean Horizontal Global Pharma Supply-Chain & Export Map (zero overlaps). */
export function PharmaGlobalSupplyMap({ markets }: { markets: SectorSegmentDto[] }) {
  const [selected, setSelected] = useState(markets[1]?.item_key ?? markets[0]?.item_key ?? 'us');
  const { markerId, markerUrl } = useFlowMarkerIds();
  const active = markets.find((m) => m.item_key === selected) ?? markets[0];
  if (!markets.length) return null;

  return (
    <div className="gi-panel ph-visual-panel">
      <div className="gi-head" style={{ alignItems: 'center' }}>
        <div>
          <span className="gi-mini-label">
            <Globe2 size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} aria-hidden="true" />
            Global Supply-Chain Corridors · Click any market
          </span>
        </div>
        <div className="ph-map-legend" aria-label="Supply-chain corridor legend">
          <span className="ph-map-legend-item">
            <span className="ph-legend-line is-import" aria-hidden="true" />
            API / KSM Imports
          </span>
          <span className="ph-map-legend-item">
            <span className="ph-legend-line is-us" aria-hidden="true" />
            US Exports
          </span>
          <span className="ph-map-legend-item">
            <span className="ph-legend-line is-other" aria-hidden="true" />
            EU / EM Exports
          </span>
        </div>
      </div>

      <svg
        viewBox="0 0 680 220"
        className="ph-chain-svg"
        role="img"
        aria-label="Global pharmaceutical supply chain linking China inputs to India and global export markets"
      >
        <FlowArrowDefs markerId={markerId} />

        {/* China -> India Import Dependency */}
        <path
          d="M 152 110 L 256 110"
          fill="none"
          stroke="var(--chart-4)"
          strokeWidth="2.2"
          strokeDasharray="4 4"
          markerEnd={markerUrl('risk')}
        />
        <rect x="165" y="84" width="80" height="18" rx="5" className="ph-map-pill" />
        <text x="205" y="96" textAnchor="middle" className="ph-map-pill-text">~73.7% APIs</text>

        {/* India -> Global Export Markets (3 clean horizontal S-curves) */}
        <path
          d="M 414 96 C 462 96, 472 48, 512 48"
          fill="none"
          stroke="var(--chart-1)"
          strokeWidth="2.2"
          markerEnd={markerUrl('money')}
        />
        <path
          d="M 414 110 L 512 110"
          fill="none"
          stroke="var(--chart-2)"
          strokeWidth="2"
          strokeDasharray="6 3"
          markerEnd={markerUrl('credit')}
        />
        <path
          d="M 414 124 C 462 124, 472 172, 512 172"
          fill="none"
          stroke="var(--chart-2)"
          strokeWidth="1.9"
          strokeDasharray="6 3"
          markerEnd={markerUrl('credit')}
        />

        {/* China Node */}
        <g transform="translate(82, 110)">
          <rect x={-68} y={-28} width={136} height={56} rx={12} className="ph-map-node" />
          <text y={-4} textAnchor="middle" className="ph-map-title is-sm">CHINA (Inputs)</text>
          <text y={13} textAnchor="middle" className="ph-map-sub">KSMs &amp; Bulk APIs</text>
        </g>

        {/* India Hub */}
        <g transform="translate(336, 110)">
          <rect x={-76} y={-36} width={152} height={72} rx={14} className="ph-map-node is-center" />
          <text y={-6} textAnchor="middle" className="ph-map-title">INDIA HUB</text>
          <text y={13} textAnchor="middle" className="ph-map-sub">$31.12B Exports · FY26</text>
        </g>

        {/* Export Nodes */}
        {[
          { key: 'us', y: 48, label: 'UNITED STATES', sub: '34–35% of exports' },
          { key: 'eu', y: 110, label: 'EUROPE (EU)', sub: 'EMA regulated' },
          { key: 'em', y: 172, label: 'EMERGING MKTS', sub: 'Africa & LatAm' },
        ].map((node) => {
          const isAct = selected === node.key;
          return (
            <g
              key={node.key}
              transform={`translate(592, ${node.y})`}
              onClick={() => setSelected(node.key)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelected(node.key);
                }
              }}
              role="button"
              tabIndex={0}
              aria-pressed={isAct}
              className="ph-svg-node-group"
            >
              <rect
                x={-76}
                y={-22}
                width={152}
                height={44}
                rx={10}
                className={`ph-map-node ${isAct ? 'is-selected' : ''}`}
              />
              <text y={-2} textAnchor="middle" className="ph-map-title is-sm">{node.label}</text>
              <text y={13} textAnchor="middle" className="ph-map-sub">{node.sub}</text>
            </g>
          );
        })}
      </svg>

      <div className="gi-pill-row" role="tablist" aria-label="Select pharmaceutical market">
        {markets.map((m) => (
          <button
            key={m.item_key}
            type="button"
            role="tab"
            aria-selected={m.item_key === active?.item_key}
            className={`gi-pill ${m.item_key === active?.item_key ? 'is-active' : ''}`}
            onClick={() => setSelected(m.item_key)}
          >
            {m.title}
          </button>
        ))}
      </div>

      {active && (
        <div className="ph-detail-inner">
          <strong>{active.title}</strong> <span className="ph-subtag">{active.subtitle}</span>
          <p className="ph-body" style={{ marginTop: 4, marginBottom: 0 }}>{active.summary}</p>
        </div>
      )}
    </div>
  );
}

/** 4. Interactive ₹100 Revenue Breakdown & Margin Sensitivity Simulator (Illustrative). */
export function PharmaEconomicsLab() {
  const [model, setModel] = useState<'generic' | 'branded' | 'cdmo'>('generic');
  const [apiCostShift, setApiCostShift] = useState(0);
  const [rdShift, setRdShift] = useState(0);

  const presets = {
    generic: { label: 'Unbranded Generic', cogs: 42, rd: 7, sga: 29, tax: 7 },
    branded: { label: 'Branded / Specialty', cogs: 22, rd: 16, sga: 30, tax: 8 },
    cdmo: { label: 'CDMO / CRAMS', cogs: 36, rd: 6, sga: 20, tax: 9 },
  }[model];

  const cogs = Math.max(10, presets.cogs + apiCostShift);
  const rd = Math.max(2, presets.rd + rdShift);
  const profit = Math.max(-5, 100 - cogs - rd - presets.sga - presets.tax);

  const chartData = [
    { name: 'COGS / API', val: cogs, fill: 'var(--chart-3)' },
    { name: 'R&D Spend', val: rd, fill: 'var(--chart-2)' },
    { name: 'Staff / Mktg', val: presets.sga, fill: 'var(--chart-5)' },
    { name: 'Tax', val: presets.tax, fill: 'var(--chart-4)' },
    { name: 'Net Profit', val: profit, fill: profit >= 15 ? 'var(--chart-1)' : 'var(--chart-4)' },
  ];

  return (
    <div className="gi-two-col">
      <div className="gi-panel">
        <div className="ep-calc-head">
          <SlidersHorizontal size={17} aria-hidden="true" />
          <div>
            <strong>Interactive ₹100 Pharma Profit Lab</strong>
            <span>Switch business model &amp; stress API/R&amp;D costs</span>
          </div>
        </div>

        <div className="gi-pill-row" role="tablist" aria-label="Pharma business model archetype">
          {([['generic', 'Generic'], ['branded', 'Branded / Specialty'], ['cdmo', 'CDMO']] as const).map(([k, lbl]) => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={model === k}
              className={`gi-pill ${model === k ? 'is-active' : ''}`}
              onClick={() => setModel(k)}
            >
              {lbl}
            </button>
          ))}
        </div>

        <div className="ep-sliders">
          <label className="ep-slider-row">
            <span>API / Raw-Material Cost Change <strong>{apiCostShift >= 0 ? `+${apiCostShift}` : apiCostShift} pts</strong></span>
            <input type="range" min={-10} max={15} step={1} value={apiCostShift} onChange={(e) => setApiCostShift(Number(e.target.value))} />
          </label>
          <label className="ep-slider-row">
            <span>R&amp;D Spend Change <strong>{rdShift >= 0 ? `+${rdShift}` : rdShift} pts</strong></span>
            <input type="range" min={-4} max={10} step={1} value={rdShift} onChange={(e) => setRdShift(Number(e.target.value))} />
          </label>
        </div>

        <p className="gi-source-line">
          Illustrative ₹100 simulation for <strong>{presets.label}</strong> — not actual company results.
        </p>
      </div>

      <div className="gi-panel">
        <span className="gi-mini-label">Where Every ₹100 Goes (Net Profit: ₹{profit})</span>
        <ResponsiveContainer width="100%" height={235}>
          <BarChart data={chartData} margin={{ top: 8, right: 12, left: 0, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
            <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
            <YAxis unit="₹" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
            <Tooltip contentStyle={{ background: 'var(--tooltip-bg)', borderColor: 'var(--tooltip-border)', borderRadius: 10 }} />
            <Bar dataKey="val" name="Share of ₹100" radius={[6, 6, 0, 0]}>
              {chartData.map((d) => (
                <Cell key={d.name} fill={d.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/** 5. Filterable 12-Company Indian Pharma Explorer (100% API-driven). */
export function PharmaCompanyStudio({ companies }: { companies: SectorEntityDto[] }) {
  const [catFilter, setCatFilter] = useState<string>('All');
  const [activeSlug, setActiveSlug] = useState<string>(companies[0]?.entity_slug ?? '');

  const categories = ['All', ...Array.from(new Set(companies.map((c) => c.category)))];
  const visible =
    catFilter === 'All' ? companies : companies.filter((c) => c.category === catFilter);
  const active = visible.find((c) => c.entity_slug === activeSlug) ?? visible[0];

  return (
    <div className="gi-panel ph-visual-panel">
      <div className="gi-head" style={{ alignItems: 'center' }}>
        <span className="gi-mini-label">
          <Building2 size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} aria-hidden="true" />
          Filter by business model · {visible.length} of {companies.length} companies
        </span>
        <div className="gi-pill-row" role="tablist" aria-label="Filter pharma companies">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={catFilter === cat}
              className={`gi-pill ${catFilter === cat ? 'is-active' : ''}`}
              onClick={() => setCatFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="ph-company-grid" aria-label="Select a pharmaceutical company">
        {visible.map((c) => (
          <button
            key={c.entity_slug}
            type="button"
            className={`ph-comp-chip ${active?.entity_slug === c.entity_slug ? 'is-active' : ''}`}
            aria-pressed={active?.entity_slug === c.entity_slug}
            onClick={() => setActiveSlug(c.entity_slug)}
          >
            <strong>{c.name}</strong>
            <span>{c.category}</span>
          </button>
        ))}
      </div>

      {active && (
        <motion.article
          key={active.entity_slug}
          initial={{ opacity: 0.45, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="ph-detail-inner"
        >
          <div className="gi-head" style={{ alignItems: 'center' }}>
            <div>
              <span className="gi-mini-label">
                {active.ticker} · {active.reporting_basis} · {active.reporting_period}
              </span>
              <h3>{active.name}</h3>
            </div>
            <span className="vs-badge">{active.category}</span>
          </div>
          <p className="ph-body">{String(active.profile_payload.model ?? '')}</p>
          <div className="ph-meta-grid">
            <div><span className="ep-kpi-label">Competitive Edge</span><strong>{String(active.profile_payload.edge ?? '—')}</strong></div>
            <div><span className="ep-kpi-label">Key Risk to Watch</span><strong>{String(active.profile_payload.risk ?? '—')}</strong></div>
            <div><span className="ep-kpi-label">Source</span><strong>{active.source_label}</strong></div>
          </div>
        </motion.article>
      )}
    </div>
  );
}

/** 6. Interactive Animated Cause-and-Effect Shock Chain Visualizer. */
export function PharmaShockVisualizer({ shocks }: { shocks: SectorSegmentDto[] }) {
  const [shockKey, setShockKey] = useState(shocks[0]?.item_key ?? '');
  const active = shocks.find((s) => s.item_key === shockKey) ?? shocks[0];
  const steps = Array.isArray(active?.details_payload?.steps)
    ? (active.details_payload.steps as string[])
    : [];

  return (
    <div className="gi-panel ph-visual-panel">
      <div className="gi-pill-row" role="tablist" aria-label="Pharmaceutical shock scenario">
        {shocks.map((sh) => (
          <button
            key={sh.item_key}
            type="button"
            role="tab"
            aria-selected={active?.item_key === sh.item_key}
            className={`gi-pill ${active?.item_key === sh.item_key ? 'is-active' : ''}`}
            onClick={() => setShockKey(sh.item_key)}
          >
            {sh.title}
          </button>
        ))}
      </div>

      {active && (
        <motion.div
          key={active.item_key}
          initial={{ opacity: 0.45, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          <span className="gi-mini-label">{active.subtitle} · Source: {active.source_label}</span>
          <p className="ph-body">{active.summary}</p>
          <div className="gi-domino-row">
            {steps.map((step, i) => (
              <div key={step} className="gi-domino-wrap">
                <div className={`gi-domino ${i === steps.length - 1 ? 'is-final' : ''}`}>
                  <span className="gi-domino-num">0{i + 1}</span>
                  <strong>{step}</strong>
                </div>
                {i < steps.length - 1 && (
                  <ChevronRight className="gi-domino-arrow" size={16} aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
