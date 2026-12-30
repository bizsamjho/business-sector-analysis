import { useState } from 'react';
import { Link } from 'react-router-dom';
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
import {
  AlertTriangle,
  ArrowLeft,
  Database,
  ExternalLink,
  FlaskConical,
  RefreshCw,
} from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { PharmaEconomicsLab } from '../components/sectors/PharmaVisuals';
import { useAsyncData } from '../hooks/useAsyncData';
import {
  fetchPharmaceuticalsContent,
  type SectorSegmentDto,
} from '../services/pharmaceuticalsApi';
import '../styles/energyPower.css';
import '../styles/globalIntel.css';
import '../styles/pharma.css';

function textField(payload: Record<string, unknown>, key: string, fallback = '—'): string {
  const val = payload[key];
  return typeof val === 'string' && val.trim().length > 0 ? val : fallback;
}

function numberField(payload: Record<string, unknown>, key: string, fallback = 0): number {
  const val = payload[key];
  return typeof val === 'number' && Number.isFinite(val) ? val : fallback;
}

const GROUP_COLOR: Record<string, string> = {
  'High-Barrier Complex': 'var(--chart-1)',
  'Services & Contracts': 'var(--chart-2)',
  'Domestic Brands': 'var(--chart-3)',
  'B2B Manufacturing': 'var(--chart-5)',
  'Volume Exports': 'var(--chart-4)',
};

export function PharmaBusinessModelsPage() {
  const { data, loading, error, reload } = useAsyncData(
    (signal) => fetchPharmaceuticalsContent(signal),
    [],
  );
  const [groupFilter, setGroupFilter] = useState<string>('All');

  if (loading) {
    return (
      <div className="ep-page ph-page" aria-busy="true" aria-label="Loading Pharma business models">
        <div className="ph-state-card">
          <FlaskConical size={22} aria-hidden="true" />
          <strong>Loading Pharma business models from database…</strong>
          <p>Fetching revenue mechanics, margin benchmarks, R&amp;D intensity, and source links.</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="ep-page ph-page">
        <div className="ph-state-card is-error" role="alert">
          <AlertTriangle size={22} aria-hidden="true" />
          <strong>Could not load Pharma business models</strong>
          <p>{error.message}</p>
          <button type="button" className="btn btn-primary" onClick={reload}>
            <RefreshCw size={14} aria-hidden="true" /> Retry
          </button>
        </div>
      </div>
    );
  }

  if (!data || data.source_mode === 'empty') {
    return (
      <div className="ep-page ph-page">
        <div className="ph-state-card">
          <Database size={22} aria-hidden="true" />
          <strong>No Pharma business model records found</strong>
          <p>Start the backend API to seed verified Pharmaceuticals content.</p>
        </div>
      </div>
    );
  }

  const allModels: SectorSegmentDto[] = data.segments.filter((s) => s.segment_type === 'segment');
  const sources = data.segments.filter((s) => s.segment_type === 'source');
  const groups = [
    'All',
    ...Array.from(new Set(allModels.map((m) => textField(m.details_payload, 'model_group', 'Other')))),
  ];

  const visibleModels =
    groupFilter === 'All'
      ? allModels
      : allModels.filter((m) => textField(m.details_payload, 'model_group', 'Other') === groupFilter);

  const chartData = [...allModels]
    .map((m) => ({
      name: m.title.replace(' (India)', '').replace(' (Contract Mfg.)', '').replace(' (Contract Research)', ''),
      marginMid: numberField(m.details_payload, 'margin_mid', 0),
      marginRange: textField(m.details_payload, 'margin'),
      group: textField(m.details_payload, 'model_group', 'Other'),
    }))
    .sort((a, b) => b.marginMid - a.marginMid);

  return (
    <div className="ep-page ph-page">
      {/* ── Header ───────────────────────────────────────────────── */}
      <section className="ph-hero" aria-labelledby="pharma-bm-title">
        <div className="ph-hero-copy">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Business Sectors', to: '/sectors' },
              { label: 'Pharmaceuticals', to: '/sectors/pharmaceuticals' },
              { label: 'Business Models' },
            ]}
          />
          <span className="ep-eyebrow">
            <FlaskConical size={13} aria-hidden="true" />
            Deep Dive · {allModels.length} Revenue Models ·{' '}
            {data.source_mode === 'database' ? 'Database' : 'Backend Seed'}
          </span>
          <h1 id="pharma-bm-title" className="ph-title">
            How Different Pharma Companies<br />
            Actually Earn Money
          </h1>
          <p className="ph-lead">
            Not all drugmakers behave alike. A US generic tablet maker fights price wars, an Indian
            chronic brand builds doctor loyalty, and a CDMO rents high-compliance factories on
            multi-year contracts. Compare all {allModels.length} models visually below.
          </p>
          <div className="ep-hero-actions">
            <Link to="/sectors/pharmaceuticals#pharma-segments" className="btn btn-ghost">
              <ArrowLeft size={14} aria-hidden="true" /> Back to Pharmaceuticals
            </Link>
          </div>
        </div>
      </section>

      {/* ── 01 · Indicative EBITDA Margin Comparison Chart ───────── */}
      <section className="ep-section" aria-labelledby="pharma-bm-chart-title">
        <div className="ph-sec-head">
          <span className="ep-eyebrow">01 · Margin Ladder</span>
          <h2 id="pharma-bm-chart-title">Indicative EBITDA Margin by Business Model</h2>
          <p>
            Bars show the approximate midpoint of each model’s typical EBITDA margin range, derived
            from industry filings, IBEF, DoP, and Pharmexcil references (illustrative benchmarks,
            not company forecasts).
          </p>
        </div>

        <div className="gi-panel ph-visual-panel">
          <ResponsiveContainer width="100%" height={390}>
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 8, right: 28, left: 16, bottom: 8 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
              <XAxis
                type="number"
                domain={[0, 46]}
                unit="%"
                tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
              />
              <YAxis
                type="category"
                dataKey="name"
                width={175}
                tick={{ fill: 'var(--text-primary)', fontSize: 11.5 }}
              />
              <Tooltip
                contentStyle={{
                  background: 'var(--tooltip-bg)',
                  borderColor: 'var(--tooltip-border)',
                  borderRadius: 10,
                }}
                formatter={(_value, _name, item) => [
                  `${item?.payload?.marginRange ?? ''} (midpoint ${item?.payload?.marginMid ?? 0}%)`,
                  item?.payload?.group ?? 'Model',
                ]}
              />
              <Bar dataKey="marginMid" name="Indicative Margin Midpoint" radius={[0, 6, 6, 0]}>
                {chartData.map((entry) => (
                  <Cell key={entry.name} fill={GROUP_COLOR[entry.group] ?? 'var(--chart-1)'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* ── 02 · Interactive Money-Flow Cards for All 11 Models ─── */}
      <section className="ep-section" aria-labelledby="pharma-bm-cards-title">
        <div className="ph-sec-head">
          <span className="ep-eyebrow">02 · Money-Flow Breakdown</span>
          <h2 id="pharma-bm-cards-title">Who Pays, What’s Sold &amp; Where Margin Comes From</h2>
        </div>

        <div className="gi-pill-row" role="tablist" aria-label="Filter business model category">
          {groups.map((grp) => (
            <button
              key={grp}
              type="button"
              role="tab"
              aria-selected={groupFilter === grp}
              className={`gi-pill ${groupFilter === grp ? 'is-active' : ''}`}
              onClick={() => setGroupFilter(grp)}
            >
              {grp}
            </button>
          ))}
        </div>

        <div className="ph-bm-grid">
          {visibleModels.map((m) => (
            <article key={m.item_key} className="ph-bm-card">
              <div className="ph-bm-card-head">
                <div>
                  <span className="gi-mini-label">
                    {textField(m.details_payload, 'model_group', 'Pharma Model')}
                  </span>
                  <h3>{m.title}</h3>
                </div>
                <span className="ph-bm-margin-pill">
                  {textField(m.details_payload, 'margin')}
                </span>
              </div>

              <p className="ph-body" style={{ marginBottom: 0 }}>{m.summary}</p>

              <div className="ph-bm-flow" aria-label="Money flow">
                <div className="ph-bm-flow-step">
                  <span>Who Pays</span>
                  <strong>{textField(m.details_payload, 'who_pays')}</strong>
                </div>
                <div className="ph-bm-flow-step">
                  <span>How It Earns</span>
                  <strong>{textField(m.details_payload, 'revenue_model')}</strong>
                </div>
                <div className="ph-bm-flow-step">
                  <span>Major Costs</span>
                  <strong>{textField(m.details_payload, 'major_costs')}</strong>
                </div>
              </div>

              <div className="ph-bm-facts">
                <div>
                  <span>R&amp;D Intensity</span>
                  <strong>{textField(m.details_payload, 'rd_intensity')}</strong>
                </div>
                <div>
                  <span>Cash Cycle</span>
                  <strong>{textField(m.details_payload, 'cash_cycle')}</strong>
                </div>
                <div>
                  <span>Indian Examples</span>
                  <strong>{textField(m.details_payload, 'examples')}</strong>
                </div>
                <div>
                  <span>Key Risk</span>
                  <strong>{textField(m.details_payload, 'risk')}</strong>
                </div>
              </div>

              <span className="ph-bm-source">Source: {m.source_label}</span>
            </article>
          ))}
        </div>
      </section>

      {/* ── 03 · Interactive ₹100 Unit Economics Lab ─────────────── */}
      <section className="ep-section" aria-labelledby="pharma-bm-lab-title">
        <div className="ph-sec-head">
          <span className="ep-eyebrow">03 · Unit Economics Simulator</span>
          <h2 id="pharma-bm-lab-title">Stress-Test Every ₹100 of Pharma Revenue</h2>
        </div>
        <PharmaEconomicsLab />
      </section>

      {/* ── 04 · Trusted Data Sources ────────────────────────────── */}
      <section className="ep-section" aria-labelledby="pharma-bm-src-title">
        <div className="ph-sec-head">
          <span className="ep-eyebrow">04 · Provenance</span>
          <h2 id="pharma-bm-src-title">Trusted Sources Behind These Benchmarks</h2>
        </div>

        <div className="ep-sources-table-wrap">
          <table className="ep-sources-table">
            <thead>
              <tr>
                <th>Source</th>
                <th>Scope</th>
                <th>Access</th>
                <th>Link</th>
              </tr>
            </thead>
            <tbody>
              {sources.map((src) => (
                <tr key={src.item_key}>
                  <td><strong>{src.title}</strong></td>
                  <td>{src.summary}</td>
                  <td>{textField(src.details_payload, 'access', 'Portal')}</td>
                  <td>
                    <a href={src.source_label} target="_blank" rel="noreferrer" className="ep-source-link">
                      Open <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
