import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ChevronRight, GitBranch, Layers } from 'lucide-react';
import { ResponsiveContainer, Tooltip, Treemap } from 'recharts';
import { SectorArtwork } from '../../components/visualStudio/SectorArtwork';
import { BUSINESS_LANDSCAPE } from '../../data/industryTaxonomy';
import {
  ATLAS_SECTOR_META,
  CROSS_SECTOR_LINKS,
  type SectorArtworkId,
} from '../../data/visualStudioData';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

type AtlasViewMode = 'tree' | 'circle' | 'flow';

interface TreemapContentProps {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  name?: string;
  growth?: string;
  index?: number;
}

function CustomTreemapNode(props: TreemapContentProps) {
  const { x = 0, y = 0, width = 0, height = 0, name, growth, index = 0 } = props;
  if (width < 46 || height < 36) return null;
  const palette = ['#22b573', '#1d8a59', '#4fd193', '#d9a04a', '#2c6f8a'];
  const fill = palette[index % palette.length];
  return (
    <g>
      <rect
        x={x + 2}
        y={y + 2}
        width={Math.max(0, width - 4)}
        height={Math.max(0, height - 4)}
        rx={8}
        fill={fill}
        fillOpacity={0.26}
        stroke={fill}
        strokeWidth={1.6}
      />
      <text
        x={x + 10}
        y={y + 22}
        fill="var(--text-primary)"
        fontSize={width > 120 ? 12 : 10}
        fontWeight={700}
        fontFamily="var(--font-display)"
      >
        {name}
      </text>
      {growth && height > 52 && (
        <text
          x={x + 10}
          y={y + 39}
          fill="var(--text-secondary)"
          fontSize={10.5}
          fontFamily="var(--font-mono)"
        >
          {growth} est. growth
        </text>
      )}
    </g>
  );
}

export function SectorAtlasPage() {
  useDocumentTitle('Visual Sector Segregation Atlas');
  const [viewMode, setViewMode] = useState<AtlasViewMode>('tree');
  const [selectedMacroId, setSelectedMacroId] = useState<SectorArtworkId>('energy-power');

  const selectedMacro = useMemo(
    () => BUSINESS_LANDSCAPE.find((m) => m.id === selectedMacroId) ?? BUSINESS_LANDSCAPE[0],
    [selectedMacroId],
  );
  const [selectedIndustryId, setSelectedIndustryId] = useState(
    selectedMacro.industries[0]?.id ?? '',
  );

  const selectedMeta =
    ATLAS_SECTOR_META.find((m) => m.id === selectedMacroId) ?? ATLAS_SECTOR_META[0];

  const activeIndustry =
    selectedMacro.industries.find((ind) => ind.id === selectedIndustryId) ??
    selectedMacro.industries[0];

  const handleSelectMacro = (id: SectorArtworkId) => {
    setSelectedMacroId(id);
    const macro = BUSINESS_LANDSCAPE.find((m) => m.id === id);
    if (macro?.industries[0]) {
      setSelectedIndustryId(macro.industries[0].id);
    }
  };

  return (
    <motion.div
      className="vs-page"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="vs-topbar-meta">
        <Link to="/sectors" className="vs-breadcrumb">
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Explore Industries</span>
        </Link>
        <span className="vs-badge is-emerald">3-TIER TAXONOMY · 6 MACRO SECTORS</span>
      </div>

      <div className="vs-hero-row">
        <div>
          <h1 className="vs-hero-title">How the Economy Splits Into Investable Sectors</h1>
          <p className="vs-hero-subtitle">
            Zoom visually from broad macro sectors down to niche sub-industries, supply-chain
            dependencies, and where profits concentrate.
          </p>
        </div>

        <div className="vs-pills" role="tablist" aria-label="Choose sector visualization mode">
          {[
            { id: 'tree', label: 'Interactive Tree Map' },
            { id: 'circle', label: 'Circular Ecosystem' },
            { id: 'flow', label: 'Value-Chain Flow' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={viewMode === tab.id}
              className={`vs-pill-btn ${viewMode === tab.id ? 'is-active' : ''}`}
              onClick={() => setViewMode(tab.id as AtlasViewMode)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tier 1–3 Legend */}
      <div className="vs-tier-row" style={{ marginBottom: 16 }}>
        <span className="vs-tier-chip is-macro">TIER 1 · MACRO SECTOR</span>
        <span className="vs-tier-chip is-sector">TIER 2 · INDUSTRY / SECTOR</span>
        <span className="vs-tier-chip is-sub">TIER 3 · SUB-INDUSTRY</span>
      </div>

      {/* Hero Interactive Segregation Visualizer */}
      <div className="vs-card" style={{ marginBottom: 24 }}>
        <div className="vs-section-head">
          <span className="vs-section-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <GitBranch size={14} aria-hidden="true" /> LIVE SEGREGATION MAP · {selectedMacro.name.toUpperCase()}
          </span>
          <span className="vs-section-label">Click any node to drill deeper</span>
        </div>

        <AnimatePresence mode="wait">
          {viewMode === 'tree' && (
            <motion.div
              key="tree"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="vs-tree-canvas"
            >
              <div className="vs-tree-col">
                <span className="vs-kpi-label">1. MACRO SECTORS</span>
                {BUSINESS_LANDSCAPE.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    className={`vs-tree-node ${m.id === selectedMacroId ? 'is-active' : ''}`}
                    onClick={() => handleSelectMacro(m.id as SectorArtworkId)}
                  >
                    {m.name}
                  </button>
                ))}
              </div>

              <div className="vs-tree-col">
                <span className="vs-kpi-label">2. INDUSTRIES IN {selectedMacro.name}</span>
                {selectedMacro.industries.map((ind) => (
                  <button
                    key={ind.id}
                    type="button"
                    className={`vs-tree-node ${activeIndustry?.id === ind.id ? 'is-active' : ''}`}
                    style={
                      activeIndustry?.id === ind.id
                        ? {
                            background: 'var(--claim-interp-bg)',
                            borderColor: 'var(--claim-interp-border)',
                            color: 'var(--claim-interp-text)',
                          }
                        : undefined
                    }
                    onClick={() => setSelectedIndustryId(ind.id)}
                  >
                    {ind.name}
                  </button>
                ))}
              </div>

              <div>
                <span className="vs-kpi-label" style={{ display: 'block', marginBottom: 8 }}>
                  3. SUB-INDUSTRIES · {activeIndustry?.name.toUpperCase()}
                </span>
                <div className="vs-sub-grid">
                  {(activeIndustry?.subIndustries ?? []).map((sub) => (
                    <div key={sub.id} className="vs-sub-node">
                      <strong style={{ fontSize: '0.86rem' }}>{sub.name}</strong>
                      <span style={{ fontSize: '0.76rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                        {sub.summary || 'Niche segment inside this industry.'}
                      </span>
                    </div>
                  ))}
                  {(activeIndustry?.subIndustries?.length ?? 0) === 0 && (
                    <div className="vs-sub-node">
                      <strong>Explore full guide</strong>
                      <span style={{ fontSize: '0.76rem', color: 'var(--text-secondary)' }}>
                        This industry is mapped directly to its parent sector guide.
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}

          {viewMode === 'circle' && (
            <motion.div
              key="circle"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              style={{ display: 'flex', justifyContent: 'center', padding: '12px 0' }}
            >
              <svg viewBox="0 0 640 340" style={{ width: '100%', maxWidth: 640, height: 'auto' }} role="img" aria-label="Circular sector ecosystem hub diagram">
                <circle cx="320" cy="170" r="118" fill="none" stroke="var(--border-strong)" strokeDasharray="5 6" />
                <circle cx="320" cy="170" r="54" fill="var(--bg-tinted)" stroke="#22b573" strokeWidth="2.4" />
                <text x="320" y="166" textAnchor="middle" fill="var(--status-positive-text)" fontSize="11" fontWeight="700" fontFamily="var(--font-display)">INDIAN</text>
                <text x="320" y="182" textAnchor="middle" fill="var(--status-positive-text)" fontSize="11" fontWeight="700" fontFamily="var(--font-display)">ECONOMY</text>

                {ATLAS_SECTOR_META.map((sec, idx) => {
                  const angle = (idx / 6) * Math.PI * 2 - Math.PI / 2;
                  const x = 320 + Math.cos(angle) * 185;
                  const y = 170 + Math.sin(angle) * 116;
                  const isAct = sec.id === selectedMacroId;
                  return (
                    <g key={sec.id} onClick={() => handleSelectMacro(sec.id)} style={{ cursor: 'pointer' }}>
                      <line
                        x1="320"
                        y1="170"
                        x2={x}
                        y2={y}
                        stroke={isAct ? sec.accentColor : 'var(--border-strong)'}
                        strokeWidth={isAct ? 2.6 : 1.3}
                        className={isAct ? 'vs-flow-line' : undefined}
                      />
                      <rect
                        x={x - 74}
                        y={y - 24}
                        width="148"
                        height="48"
                        rx="12"
                        fill={isAct ? 'var(--bg-surface)' : 'var(--bg-subtle)'}
                        stroke={isAct ? sec.accentColor : 'var(--border-strong)'}
                        strokeWidth={isAct ? 2.5 : 1.3}
                      />
                      <circle cx={x - 56} cy={y} r="5" fill={sec.accentColor} />
                      <text
                        x={x - 42}
                        y={y - 2}
                        fill="var(--text-primary)"
                        fontSize="11"
                        fontWeight="700"
                        fontFamily="var(--font-display)"
                      >
                        {sec.name}
                      </text>
                      <text
                        x={x - 42}
                        y={y + 13}
                        fill="var(--text-muted)"
                        fontSize="9"
                        fontFamily="var(--font-mono)"
                      >
                        {sec.ebitdaRange}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </motion.div>
          )}

          {viewMode === 'flow' && (
            <motion.div
              key="flow"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
            >
              <div className="vs-mini-flow" style={{ marginTop: 6 }}>
                {selectedMeta.moneyFlow.map((step, i) => (
                  <div key={step} className="vs-mini-flow-step" style={{ padding: '18px 12px', display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center' }}>
                    <span className="vs-tier-chip is-macro">STEP 0{i + 1}</span>
                    <span style={{ fontSize: '0.92rem' }}>{step}</span>
                  </div>
                ))}
              </div>
              <div className="vs-investor-strip">
                <Layers size={18} style={{ flexShrink: 0, color: 'var(--brand-accent)' }} aria-hidden="true" />
                <div>
                  <strong>Investor Lens ({selectedMeta.name}):</strong> {selectedMeta.investorLens} · Typical margins: <strong>{selectedMeta.ebitdaRange}</strong>.
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Illustrated 6-Macro-Sector Gallery */}
      <div className="vs-section-head">
        <div>
          <span className="vs-section-label">ILLUSTRATED SECTOR GALLERY</span>
          <h2 className="vs-card-title" style={{ marginTop: 4 }}>6 Macro Sectors at a Glance</h2>
        </div>
        <span className="vs-section-label">Click any card to focus</span>
      </div>

      <div className="vs-three-col" style={{ marginBottom: 24 }}>
        {ATLAS_SECTOR_META.map((meta) => {
          const landscapeObj = BUSINESS_LANDSCAPE.find((m) => m.id === meta.id);
          const indCount = landscapeObj?.industries.length ?? 0;
          const subCount =
            landscapeObj?.industries.reduce((acc, i) => acc + i.subIndustries.length, 0) ?? 0;
          const isSelected = meta.id === selectedMacroId;

          return (
            <button
              key={meta.id}
              type="button"
              onClick={() => handleSelectMacro(meta.id)}
              className={`vs-card is-interactive vs-atlas-card ${isSelected ? 'is-selected' : ''}`}
            >
              <SectorArtwork sectorId={meta.id} />

              <div>
                <div className="vs-section-head" style={{ marginBottom: 6 }}>
                  <h3 className="vs-card-title" style={{ margin: 0, fontSize: '1.12rem' }}>{meta.name}</h3>
                  <span className="vs-badge">{meta.capitalIntensity} Capex</span>
                </div>

                <div className="vs-tier-row">
                  <span className="vs-tier-chip is-sector">{indCount} Industries</span>
                  <span className="vs-tier-chip is-sub">{subCount} Sub-Industries</span>
                </div>
              </div>

              <div className="vs-share-row" style={{ marginBottom: 0 }}>
                <div className="vs-share-head" style={{ fontSize: '0.78rem' }}>
                  <span>Typical Margin / Return</span>
                  <strong style={{ fontFamily: 'var(--font-mono)' }}>{meta.ebitdaRange}</strong>
                </div>
                <div className="vs-share-track" style={{ height: 7 }}>
                  <div className="vs-share-fill" style={{ width: `${meta.marginBarPct}%`, background: meta.accentColor }} />
                </div>
              </div>

              <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                <strong style={{ color: 'var(--text-secondary)' }}>Investor Lens:</strong> {meta.investorLens}
              </p>
            </button>
          );
        })}
      </div>

      {/* Selected Sector Treemap + Money Flow */}
      <div className="vs-two-col">
        <div className="vs-card">
          <div className="vs-section-head">
            <div>
              <span className="vs-section-label">PROPORTIONAL OPPORTUNITY MAP</span>
              <h2 className="vs-card-title" style={{ marginTop: 4 }}>{selectedMeta.name} Sub-Segments</h2>
            </div>
            <span className="vs-badge">ILLUSTRATIVE</span>
          </div>

          <div style={{ width: '100%', height: 260 }}>
            <ResponsiveContainer width="100%" height="100%">
              <Treemap
                data={selectedMeta.subOpportunity}
                dataKey="size"
                nameKey="name"
                stroke="var(--bg-surface)"
                content={<CustomTreemapNode />}
              >
                <Tooltip
                  content={({ active, payload }) => {
                    if (!active || !payload?.length) return null;
                    const d = payload[0].payload;
                    return (
                      <div className="vs-chart-tooltip">
                        <strong>{d.name}</strong>
                        <div>Est. Growth: {d.growth}</div>
                        <div>Capital Intensity: {d.intensity}</div>
                      </div>
                    );
                  }}
                />
              </Treemap>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="vs-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
          <div>
            <span className="vs-section-label">4-STEP MONEY FLOW</span>
            <h2 className="vs-card-title" style={{ marginTop: 4 }}>How {selectedMeta.name} Earns</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 14 }}>
              {selectedMeta.moneyFlow.map((step, idx) => (
                <div
                  key={step}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '10px 12px',
                    borderRadius: 10,
                    background: 'var(--bg-subtle)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <span className="vs-tier-chip is-macro">0{idx + 1}</span>
                  <span style={{ fontWeight: 600, fontSize: '0.88rem', color: 'var(--text-primary)' }}>{step}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Link to={`/sectors?macro_sector=${selectedMeta.id}`} className="vs-btn-primary">
              <span>Open Full Guide</span>
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link to="/visuals/govt-capex" className="vs-btn-secondary">
              <span>Govt. Capex Flow</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Cross-Sector Connections */}
      <div className="vs-card" style={{ marginTop: 22 }}>
        <div className="vs-section-head">
          <div>
            <span className="vs-section-label">SECOND-ORDER EFFECTS</span>
            <h2 className="vs-card-title" style={{ marginTop: 4 }}>Cross-Sector Connections</h2>
          </div>
          <span className="vs-section-label">How one sector drives another</span>
        </div>

        <div className="vs-cross-grid">
          {CROSS_SECTOR_LINKS.map((link) => {
            const fromName = ATLAS_SECTOR_META.find((m) => m.id === link.from)?.name ?? link.from;
            const toName = ATLAS_SECTOR_META.find((m) => m.id === link.to)?.name ?? link.to;
            return (
              <div key={`${link.from}-${link.to}-${link.label}`} className="vs-cross-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  <span>{fromName}</span>
                  <ChevronRight size={14} color="var(--brand-primary)" aria-hidden="true" />
                  <span>{toName}</span>
                </div>
                <span className="vs-badge is-emerald" style={{ alignSelf: 'flex-start' }}>{link.label}</span>
                <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>{link.angle}</p>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
