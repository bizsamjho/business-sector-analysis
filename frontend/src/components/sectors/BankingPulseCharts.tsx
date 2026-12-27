import { useEffect, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Activity, AlertTriangle, Building2, RefreshCw } from 'lucide-react';
import {
  INDIAN_BANKS_DEEP_PROFILES,
  REPO_AND_GSEC_HISTORY,
  SCB_HISTORICAL_TREND,
  SECTOR_CREDIT_EXPOSURE,
  type BankDeepProfile,
} from '../../data/bankingIntelData';

interface LiveMetricPoint {
  id: string;
  label: string;
  value: number | null;
  unit: string;
  data_period: string;
  source_name: string;
  status: 'live' | 'curated_fallback' | 'unavailable';
}

interface BankingLivePayload {
  fetch_status: 'live' | 'partial' | 'fallback';
  cached: boolean;
  metrics: LiveMetricPoint[];
}

type PulseTab = 'asset-quality' | 'credit-deposit' | 'rates' | 'profitability';

const PULSE_TABS: { id: PulseTab; label: string }[] = [
  { id: 'asset-quality', label: 'Asset Quality (FY18–26)' },
  { id: 'credit-deposit', label: 'Credit vs. Deposit Growth' },
  { id: 'rates', label: 'Repo vs. 10Y G-Sec (2022–26)' },
  { id: 'profitability', label: 'ROA & ROE Recovery' },
];

/** Historical Banking Pulse dashboard + live cached World Bank macro strip. */
export function BankingPulseDashboard() {
  const [tab, setTab] = useState<PulseTab>('asset-quality');
  const [liveData, setLiveData] = useState<BankingLivePayload | null>(null);
  const [liveLoading, setLiveLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch('/api/sectors/banking-finance/live-metrics')
      .then((res) => (res.ok ? res.json() : null))
      .then((json: BankingLivePayload | null) => {
        if (active) setLiveData(json);
      })
      .catch(() => {
        if (active) setLiveData(null);
      })
      .finally(() => {
        if (active) setLiveLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="bk-pulse-wrap">
      <div className="gi-panel">
        <div className="gi-head" style={{ alignItems: 'center' }}>
          <div>
            <span className="gi-mini-label">Banking Pulse · Verified Historical Benchmarks</span>
            <h3 style={{ margin: '2px 0 0', fontFamily: 'var(--font-serif)', fontSize: '1.35rem' }}>
              India Scheduled Commercial Banks (SCB) Multi-Year Cycle
            </h3>
          </div>
          <div className="gi-pill-row" role="tablist" aria-label="Banking Pulse chart selector">
            {PULSE_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                className={`gi-pill ${tab === t.id ? 'is-active' : ''}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bk-chart-frame" aria-live="polite">
          <ResponsiveContainer width="100%" height={290}>
            {tab === 'asset-quality' ? (
              <AreaChart data={SCB_HISTORICAL_TREND} margin={{ top: 10, right: 18, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                <XAxis dataKey="period" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                <YAxis unit="%" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                <Tooltip contentStyle={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', borderRadius: 10 }} />
                <Legend />
                <Area type="monotone" dataKey="gnpa" name="GNPA (%)" stroke="#d96b52" fill="#d96b52" fillOpacity={0.2} strokeWidth={2.5} />
                <Area type="monotone" dataKey="nnpa" name="NNPA (%)" stroke="#22b573" fill="#22b573" fillOpacity={0.18} strokeWidth={2.5} />
              </AreaChart>
            ) : tab === 'credit-deposit' ? (
              <BarChart data={SCB_HISTORICAL_TREND} margin={{ top: 10, right: 18, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                <XAxis dataKey="period" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                <YAxis unit="%" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                <Tooltip contentStyle={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', borderRadius: 10 }} />
                <Legend />
                <Bar dataKey="creditGrowth" name="Credit Growth YoY (%)" fill="var(--brand-primary)" radius={[5, 5, 0, 0]} />
                <Bar dataKey="depositGrowth" name="Deposit Growth YoY (%)" fill="#c99738" radius={[5, 5, 0, 0]} />
              </BarChart>
            ) : tab === 'rates' ? (
              <LineChart data={REPO_AND_GSEC_HISTORY} margin={{ top: 10, right: 18, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                <XAxis dataKey="period" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                <YAxis domain={[3.5, 8]} unit="%" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                <Tooltip contentStyle={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', borderRadius: 10 }} />
                <Legend />
                <Line type="monotone" dataKey="repoRate" name="RBI Repo Rate (%)" stroke="var(--brand-primary)" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="gsec10y" name="10Y G-Sec Yield (%)" stroke="#c99738" strokeWidth={2.5} strokeDasharray="5 4" dot={{ r: 4 }} />
              </LineChart>
            ) : (
              <LineChart data={SCB_HISTORICAL_TREND} margin={{ top: 10, right: 18, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
                <XAxis dataKey="period" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                <YAxis unit="%" tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                <Tooltip contentStyle={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', borderRadius: 10 }} />
                <Legend />
                <Line type="monotone" dataKey="roe" name="System ROE (%)" stroke="var(--brand-primary)" strokeWidth={2.8} dot={{ r: 4 }} />
                <Line type="monotone" dataKey="roa" name="System ROA (%)" stroke="#58a6c9" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>

        <p className="gi-source-line">
          {tab === 'rates'
            ? 'Source: RBI MPC statements & FBIL/RBI G-Sec yield releases (2022–Dec 2026). Illustrates easing in 2025 (−125 bps) and calibrated tightening in Oct–Dec 2026.'
            : 'Source: RBI Financial Stability Reports (FSR), Report on Trend & Progress of Banking in India, and PIB updates (FY18–Mar 2026).'}
        </p>
      </div>

      {/* Live World Bank API v2 Macro Strip */}
      <div className="bk-live-strip" aria-label="Live World Bank banking indicators">
        <div className="bk-live-head">
          <span className="ep-canvas-badge">
            {liveLoading ? (
              <>
                <RefreshCw size={12} aria-hidden="true" /> Checking live World Bank API…
              </>
            ) : (
              <>
                <Activity size={12} aria-hidden="true" /> Live Backend API ·{' '}
                {liveData ? `${liveData.fetch_status.toUpperCase()}${liveData.cached ? ' (cached 24h)' : ''}` : 'Curated Fallback'}
              </>
            )}
          </span>
          <span className="gi-source-line">GET /api/sectors/banking-finance/live-metrics · World Bank Indicators API v2</span>
        </div>

        <div className="ep-snapshot-kpis">
          {liveData && liveData.metrics.length > 0 ? (
            liveData.metrics.map((m) => (
              <div key={m.id} className="ep-kpi-card">
                <span className="ep-kpi-label">{m.label}</span>
                <strong className="ep-kpi-value">
                  {m.value !== null ? `${m.value}` : '—'}
                </strong>
                <span className="ep-kpi-note">
                  {m.value !== null ? `${m.unit} · ${m.data_period}` : 'API unavailable · RBI benchmarks active above'}
                </span>
              </div>
            ))
          ) : (
            <div className="ep-kpi-card">
              <span className="ep-kpi-label">World Bank Global Series</span>
              <strong className="ep-kpi-value">Standby</strong>
              <span className="ep-kpi-note">External API temporarily offline; verified RBI FSR &amp; MPC benchmarks are displayed above.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** Interactive Sector Credit-Exposure Explorer. */
export function CreditExposureExplorer() {
  const [selectedId, setSelectedId] = useState(SECTOR_CREDIT_EXPOSURE[0].id);
  const active = SECTOR_CREDIT_EXPOSURE.find((s) => s.id === selectedId) ?? SECTOR_CREDIT_EXPOSURE[0];

  const tierColor = (tier: string) => {
    if (tier === 'Low') return '#22b573';
    if (tier === 'Moderate') return '#58a6c9';
    if (tier === 'Cyclical') return '#c99738';
    return '#d96b52';
  };

  return (
    <div className="gi-two-col">
      <div className="gi-panel">
        <span className="gi-mini-label">Indicative Bank Credit Mix (% Share) · Click a sector bar</span>
        <div className="bk-chart-frame">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart
              data={SECTOR_CREDIT_EXPOSURE}
              layout="vertical"
              margin={{ top: 4, right: 20, left: 20, bottom: 4 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" horizontal={false} />
              <XAxis type="number" unit="%" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
              <YAxis type="category" dataKey="sector" width={145} tick={{ fill: 'var(--text-secondary)', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', borderRadius: 10 }} />
              <Bar
                dataKey="shareIndicativePct"
                name="Indicative Share (%)"
                radius={[0, 6, 6, 0]}
                cursor="pointer"
                onClick={(entry) => {
                  if (entry?.id) setSelectedId(String(entry.id));
                }}
              >
                {SECTOR_CREDIT_EXPOSURE.map((item) => (
                  <Cell
                    key={item.id}
                    fill={tierColor(item.riskTier)}
                    fillOpacity={item.id === selectedId ? 1 : 0.55}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="gi-source-line">Illustrative system-wide bank deployment mix across retail, priority, services &amp; industry.</p>
      </div>

      <div className="gi-panel" style={{ justifyContent: 'space-between' }}>
        <div>
          <span className="gi-mini-label">Selected Exposure · {active.riskTier} Risk</span>
          <h3 style={{ margin: '2px 0 12px', fontFamily: 'var(--font-serif)', fontSize: '1.4rem' }}>
            {active.sector}
          </h3>

          <div className="bk-sector-pills">
            {SECTOR_CREDIT_EXPOSURE.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`gi-pill ${s.id === selectedId ? 'is-active' : ''}`}
                onClick={() => setSelectedId(s.id)}
              >
                {s.sector.split(' ')[0]}
              </button>
            ))}
          </div>

          <div className="bk-detail-grid">
            <div>
              <span className="ep-kpi-label">Typical Yield</span>
              <strong>{active.typicalYield}</strong>
            </div>
            <div>
              <span className="ep-kpi-label">Rate Sensitivity</span>
              <strong>{active.rateSensitivity}</strong>
            </div>
            <div>
              <span className="ep-kpi-label">Key Lenders Exposed</span>
              <strong>{active.lendersExposed}</strong>
            </div>
          </div>

          <div className="bk-ripple-box">
            <AlertTriangle size={16} aria-hidden="true" />
            <div>
              <strong>How Stress Ripples Into Bank Earnings</strong>
              <p>{active.rippleRisk}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type BankFilter = 'All' | 'Large Private' | 'PSB' | 'SFB';
type CompareMetric = 'nim' | 'casa' | 'gnpa' | 'roa' | 'roe';

const METRIC_LABELS: Record<CompareMetric, string> = {
  nim: 'NIM (%)',
  casa: 'CASA (%)',
  gnpa: 'GNPA (%)',
  roa: 'ROA (%)',
  roe: 'ROE (%)',
};

/** Interactive FY26 Research Studio for 9 Major Listed Indian Banks. */
export function BankComparisonStudio() {
  const [filter, setFilter] = useState<BankFilter>('All');
  const [metric, setMetric] = useState<CompareMetric>('roa');
  const [selectedBankId, setSelectedBankId] = useState<string>(INDIAN_BANKS_DEEP_PROFILES[0].id);

  const visibleBanks =
    filter === 'All'
      ? INDIAN_BANKS_DEEP_PROFILES
      : INDIAN_BANKS_DEEP_PROFILES.filter((b) => b.category === filter);

  const activeBank: BankDeepProfile =
    visibleBanks.find((b) => b.id === selectedBankId) ?? visibleBanks[0];

  return (
    <div className="bk-studio">
      <div className="gi-panel">
        <div className="gi-head" style={{ alignItems: 'center' }}>
          <div className="gi-pill-row" role="tablist" aria-label="Filter bank category">
            {(['All', 'Large Private', 'PSB', 'SFB'] as BankFilter[]).map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={filter === cat}
                className={`gi-pill ${filter === cat ? 'is-active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="gi-pill-row" role="tablist" aria-label="Select comparison metric">
            {(Object.keys(METRIC_LABELS) as CompareMetric[]).map((k) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={metric === k}
                className={`gi-pill ${metric === k ? 'is-active' : ''}`}
                onClick={() => setMetric(k)}
              >
                {METRIC_LABELS[k]}
              </button>
            ))}
          </div>
        </div>

        <div className="bk-chart-frame">
          <ResponsiveContainer width="100%" height={270}>
            <BarChart data={visibleBanks} margin={{ top: 10, right: 16, left: 0, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
              <XAxis dataKey="ticker" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
              <YAxis unit="%" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
              <Tooltip contentStyle={{ background: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', borderRadius: 10 }} />
              <Bar
                dataKey={metric}
                name={METRIC_LABELS[metric]}
                radius={[6, 6, 0, 0]}
                cursor="pointer"
                onClick={(entry) => {
                  if (entry?.id) setSelectedBankId(String(entry.id));
                }}
              >
                {visibleBanks.map((b) => (
                  <Cell
                    key={b.id}
                    fill={metric === 'gnpa' ? '#d96b52' : b.category === 'Large Private' ? 'var(--brand-primary)' : b.category === 'PSB' ? '#58a6c9' : '#c99738'}
                    fillOpacity={b.id === activeBank.id ? 1 : 0.6}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Clickable Bank Selector Pills */}
        <div className="bk-bank-selector" aria-label="Select a bank dossier">
          {visibleBanks.map((b) => (
            <button
              key={b.id}
              type="button"
              className={`bk-bank-chip ${b.id === activeBank.id ? 'is-active' : ''}`}
              onClick={() => setSelectedBankId(b.id)}
              aria-pressed={b.id === activeBank.id}
            >
              <strong>{b.name}</strong>
              <span>{b.category} · FY26</span>
            </button>
          ))}
        </div>
      </div>

      {/* Selected Bank Deep Dossier */}
      <article className="gi-panel bk-dossier" aria-label={`${activeBank.name} FY26 research dossier`}>
        <div className="gi-head" style={{ alignItems: 'flex-start' }}>
          <div>
            <span className="gi-mini-label">
              <Building2 size={12} style={{ verticalAlign: 'middle', marginRight: 4 }} aria-hidden="true" />
              {activeBank.ticker} · {activeBank.basis} · {activeBank.period}
            </span>
            <h3 style={{ margin: '2px 0 6px', fontFamily: 'var(--font-serif)', fontSize: '1.5rem' }}>
              {activeBank.name}
            </h3>
            <p className="gi-sub">{activeBank.businessModel}</p>
          </div>
          <span className="vs-badge">{activeBank.category}</span>
        </div>

        <div className="ep-snapshot-kpis">
          <div className="ep-kpi-card"><span className="ep-kpi-label">NIM</span><strong className="ep-kpi-value">{activeBank.nimLabel}</strong></div>
          <div className="ep-kpi-card"><span className="ep-kpi-label">CASA Ratio</span><strong className="ep-kpi-value">{activeBank.casaLabel}</strong></div>
          <div className="ep-kpi-card"><span className="ep-kpi-label">GNPA</span><strong className="ep-kpi-value">{activeBank.gnpaLabel}</strong></div>
          <div className="ep-kpi-card"><span className="ep-kpi-label">ROA / ROE</span><strong className="ep-kpi-value">{activeBank.roaLabel} / {activeBank.roeLabel}</strong></div>
          <div className="ep-kpi-card"><span className="ep-kpi-label">CRAR</span><strong className="ep-kpi-value">{activeBank.crarLabel}</strong></div>
          <div className="ep-kpi-card"><span className="ep-kpi-label">CD Ratio</span><strong className="ep-kpi-value">{activeBank.cdRatioLabel}</strong></div>
        </div>

        <div className="bk-dossier-grid">
          <div><span className="ep-kpi-label">Deposit Composition</span><p>{activeBank.depositMix}</p></div>
          <div><span className="ep-kpi-label">Lending Mix</span><p>{activeBank.lendingMix}</p></div>
          <div><span className="ep-kpi-label">Revenue Sources</span><p>{activeBank.revenueSources}</p></div>
          <div><span className="ep-kpi-label">Key FY26 Development</span><p>{activeBank.keyDevelopment}</p></div>
          <div><span className="ep-kpi-label">Competitive Edge</span><p>{activeBank.competitiveEdge}</p></div>
          <div><span className="ep-kpi-label">Key Risk to Watch</span><p>{activeBank.keyRisk}</p></div>
        </div>
        <p className="gi-source-line">
          Midpoint bar values plot FY26 reported/range disclosures from official bank filings &amp; exchange releases. Informational only — not investment advice.
        </p>
      </article>
    </div>
  );
}
