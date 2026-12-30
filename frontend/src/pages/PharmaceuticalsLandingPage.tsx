import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  Database,
  ExternalLink,
  FlaskConical,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import {
  PharmaCompanyStudio,
  PharmaEconomicsLab,
  PharmaGlobalSupplyMap,
  PharmaRdFunnel,
  PharmaShockVisualizer,
  PharmaValueChainDiagram,
} from '../components/sectors/PharmaVisuals';
import { useAsyncData } from '../hooks/useAsyncData';
import {
  fetchPharmaceuticalsContent,
  type SectorSegmentDto,
} from '../services/pharmaceuticalsApi';
import '../styles/energyPower.css';
import '../styles/globalIntel.css';
import '../styles/pharma.css';

function byType(segments: SectorSegmentDto[], type: string): SectorSegmentDto[] {
  return segments.filter((s) => s.segment_type === type);
}

/** Animated Molecule-to-Medicine SVG visual (UI artwork only). */
function PharmaHeroVisual() {
  return (
    <div className="ph-hero-visual" aria-hidden="true">
      <svg viewBox="0 0 380 240" className="ph-svg" role="presentation">
        <defs>
          <radialGradient id="phGlow" cx="50%" cy="50%" r="52%">
            <stop offset="0%" stopColor="var(--chart-1)" stopOpacity="0.26" />
            <stop offset="100%" stopColor="var(--chart-1)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="190" cy="120" r="108" fill="url(#phGlow)" />
        <polygon points="118,86 150,68 182,86 182,122 150,140 118,122" className="ph-hex" />
        <polygon points="182,86 214,68 246,86 246,122 214,140 182,122" className="ph-hex is-accent" />
        <polygon points="150,140 182,122 214,140 214,176 182,194 150,176" className="ph-hex is-blue" />
        <circle cx="150" cy="104" r="6" className="ph-node-dot" />
        <circle cx="214" cy="104" r="6" className="ph-node-dot is-gold" />
        <circle cx="182" cy="158" r="6" className="ph-node-dot is-blue" />
        <text x="190" y="220" textAnchor="middle" className="ph-svg-cap">
          KSM → API → Formulation → Global Patients
        </text>
      </svg>
    </div>
  );
}

export function PharmaceuticalsLandingPage() {
  const { data, loading, error, reload } = useAsyncData(
    (signal) => fetchPharmaceuticalsContent(signal),
    [],
  );
  const [segKey, setSegKey] = useState<string>('branded-generics');

  if (loading) {
    return (
      <div className="ep-page ph-page" aria-busy="true" aria-label="Loading Pharmaceuticals sector">
        <div className="ph-state-card">
          <FlaskConical size={22} aria-hidden="true" />
          <strong>Loading Pharmaceuticals intelligence from database…</strong>
          <p>Fetching verified metrics, value chain, shock stories, and 12 company profiles.</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="ep-page ph-page">
        <div className="ph-state-card is-error" role="alert">
          <AlertTriangle size={22} aria-hidden="true" />
          <strong>Could not load Pharmaceuticals data from backend API</strong>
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
          <strong>No Pharmaceuticals content found in the database yet</strong>
          <p>Run `backend/sql/003_add_sector_segments.sql` and start the API to seed verified data.</p>
        </div>
      </div>
    );
  }

  const headlines = data.metrics.filter((m) => m.metric_group === 'headline');
  const valueChain = byType(data.segments, 'value_chain');
  const rdStages = byType(data.segments, 'rd_stage');
  const segments = byType(data.segments, 'segment');
  const shocks = byType(data.segments, 'shock_chain');
  const markets = byType(data.segments, 'market');
  const regs = byType(data.segments, 'regulation');
  const metricGuide = byType(data.segments, 'metric_guide');
  const sources = byType(data.segments, 'source');

  const activeSeg = segments.find((s) => s.item_key === segKey) ?? segments[0];

  return (
    <div className="ep-page ph-page">
      {/* ── Editorial Hero ───────────────────────────────────────── */}
      <section className="ph-hero" id="pharma-overview" aria-labelledby="pharma-hero-title">
        <div className="ph-hero-grid">
          <div className="ph-hero-copy">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Business Sectors', to: '/sectors' },
                { label: 'Pharmaceuticals' },
              ]}
            />
            <span className="ep-eyebrow">
              <FlaskConical size={13} aria-hidden="true" />
              Pharmaceuticals · <Database size={11} aria-hidden="true" />{' '}
              {data.source_mode === 'database' ? 'Database' : 'Backend Seed'}
            </span>
            <h1 id="pharma-hero-title" className="ph-title">
              How India Became the<br />
              Pharmacy of the World.
            </h1>
            <p className="ph-lead">
              An interactive visual journey through India’s medicine business — follow chemical
              inputs, explore R&amp;D risk, simulate profit margins, and compare 12 listed leaders.
            </p>

            <div className="ph-kpi-strip">
              {headlines.slice(0, 4).map((m) => (
                <div key={m.metric_key}>
                  <strong>{m.value_numeric}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>

            <div className="ep-hero-actions">
              <a href="#pharma-chain" className="btn btn-primary">
                Follow a Medicine <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a href="#pharma-companies" className="btn btn-ghost">
                Compare 12 Companies
              </a>
            </div>
          </div>

          <PharmaHeroVisual />
        </div>
      </section>

      {/* ── 01 · Animated 7-Stage Value Chain ────────────────────── */}
      <section className="ep-section" id="pharma-chain" aria-labelledby="pharma-chain-title">
        <div className="ph-sec-head">
          <span className="ep-eyebrow">01 · Follow the Medicine</span>
          <h2 id="pharma-chain-title">From Raw Chemical to Pharmacy Counter</h2>
        </div>
        <PharmaValueChainDiagram stages={valueChain} />
      </section>

      {/* ── 02 · Animated R&D & Clinical Trial Risk Funnel ───────── */}
      {rdStages.length > 0 && (
        <section className="ep-section" id="pharma-rd" aria-labelledby="pharma-rd-title">
          <div className="ph-sec-head">
            <span className="ep-eyebrow">02 · Innovators vs. Generics &amp; CRAMS</span>
            <h2 id="pharma-rd-title">The Long, Risky Journey From Lab Idea to Medicine</h2>
            <p>
              Bar length shows remaining commercial odds; innovators shoulder trial risk while
              Indian generics and CDMOs earn from scale, speed, and chemistry.
            </p>
          </div>
          <PharmaRdFunnel stages={rdStages} />
        </section>
      )}

      {/* ── 03 · Business Models Explorer ────────────────────────── */}
      <section className="ep-section" id="pharma-segments" aria-labelledby="pharma-seg-title">
        <div className="ph-seg-actions">
          <div className="ph-sec-head" style={{ marginBottom: 0 }}>
            <span className="ep-eyebrow">03 · Business Models</span>
            <h2 id="pharma-seg-title">How Different Pharma Companies Earn Money</h2>
          </div>
          <Link to="/sectors/pharmaceuticals/business-models" className="btn btn-primary">
            Explore Visual Deep Dive <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="gi-pill-row" role="tablist" aria-label="Pharmaceutical business segments">
          {segments.map((s) => (
            <button
              key={s.item_key}
              type="button"
              role="tab"
              aria-selected={activeSeg?.item_key === s.item_key}
              className={`gi-pill ${activeSeg?.item_key === s.item_key ? 'is-active' : ''}`}
              onClick={() => setSegKey(s.item_key)}
            >
              {s.title}
            </button>
          ))}
        </div>

        {activeSeg && (
          <motion.div
            key={activeSeg.item_key}
            initial={{ opacity: 0.45, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="gi-panel ph-detail-box"
          >
            <span className="gi-mini-label">{activeSeg.subtitle}</span>
            <h3>{activeSeg.title}</h3>
            <p className="ph-body">{activeSeg.summary}</p>
            <div className="ph-meta-grid">
              <div><span className="ep-kpi-label">Typical EBITDA Margin</span><strong>{String(activeSeg.details_payload.margin ?? '—')}</strong></div>
              <div><span className="ep-kpi-label">Upfront CAPEX</span><strong>{String(activeSeg.details_payload.capex ?? '—')}</strong></div>
              <div><span className="ep-kpi-label">Competitive Edge</span><strong>{String(activeSeg.details_payload.edge ?? '—')}</strong></div>
            </div>
            <div className="ph-meta-grid" style={{ marginTop: 10 }}>
              <div><span className="ep-kpi-label">Who Pays</span><strong>{String(activeSeg.details_payload.who_pays ?? '—')}</strong></div>
              <div><span className="ep-kpi-label">How It Earns</span><strong>{String(activeSeg.details_payload.revenue_model ?? '—')}</strong></div>
              <div><span className="ep-kpi-label">Indian Examples</span><strong>{String(activeSeg.details_payload.examples ?? '—')}</strong></div>
            </div>
          </motion.div>
        )}
      </section>

      {/* ── 04 · Interactive ₹100 Profit Lab ─────────────────────── */}
      <section className="ep-section" aria-labelledby="pharma-econ-title">
        <div className="ph-sec-head">
          <span className="ep-eyebrow">04 · Financial Storytelling</span>
          <h2 id="pharma-econ-title">Why Two Drugmakers Earn Completely Different Margins</h2>
        </div>
        <PharmaEconomicsLab />
      </section>

      {/* ── 05 · Interactive Global Supply-Chain Map ─────────────── */}
      <section className="ep-section" id="pharma-global" aria-labelledby="pharma-global-title">
        <div className="ph-sec-head">
          <span className="ep-eyebrow">05 · Global Supply Chain</span>
          <h2 id="pharma-global-title">China Inputs In, Global Medicines Out</h2>
        </div>
        <PharmaGlobalSupplyMap markets={markets} />

        <details className="ep-deep-note" style={{ marginTop: 14 }}>
          <summary>
            <ShieldCheck size={15} aria-hidden="true" /> Regulators &amp; Policy Reference (CDSCO, US FDA, NPPA, PLI)
          </summary>
          <div className="ep-metrics-check-grid" style={{ marginTop: 12 }}>
            {regs.map((r) => (
              <div key={r.item_key} className="gi-panel">
                <strong>{r.title}</strong>
                <span className="ph-subtag">{r.subtitle}</span>
                <p className="ph-small">{r.summary}</p>
              </div>
            ))}
          </div>
        </details>
      </section>

      {/* ── 06 · Animated Cause-and-Effect Shock Stories ─────────── */}
      <section className="ep-section" id="pharma-shocks" aria-labelledby="pharma-shock-title">
        <div className="ph-sec-head">
          <span className="ep-eyebrow">06 · Cause &amp; Effect Lab</span>
          <h2 id="pharma-shock-title">What Happens When Things Go Wrong?</h2>
        </div>
        <PharmaShockVisualizer shocks={shocks} />
      </section>

      {/* ── 07 · Filterable 12-Company Studio ────────────────────── */}
      <section className="ep-section" id="pharma-companies" aria-labelledby="pharma-comp-title">
        <div className="ph-sec-head">
          <span className="ep-eyebrow">07 · Company Comparison Studio</span>
          <h2 id="pharma-comp-title">12 Listed Indian Pharma Leaders</h2>
        </div>
        <PharmaCompanyStudio companies={data.entity_profiles} />
      </section>

      {/* ── 08 · Metrics Cheat Sheet, Timeline & Sources ─────────── */}
      <section className="ep-section" id="pharma-metrics">
        <details className="ep-deep-note">
          <summary>
            <ShieldCheck size={15} aria-hidden="true" /> Cheat Sheet: 12 Pharma Metrics Every Investor Checks
          </summary>
          <div className="ep-metrics-check-grid" style={{ marginTop: 12 }}>
            {metricGuide.map((mg) => (
              <div key={mg.item_key} className="gi-panel">
                <strong style={{ color: 'var(--brand-primary)' }}>{mg.title}</strong>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}> · {mg.subtitle}</span>
                <p className="ph-small">{mg.summary}</p>
              </div>
            ))}
          </div>
        </details>
      </section>

      <section className="ep-section" id="pharma-sources" aria-labelledby="pharma-src-title">
        <div className="ph-sec-head">
          <span className="ep-eyebrow">08 · Milestones &amp; Provenance</span>
          <h2 id="pharma-src-title">Key Developments &amp; Official Sources</h2>
        </div>

        <div className="ph-timeline-grid">
          {data.timeline_events.map((ev) => (
            <div key={`${ev.event_date_label}-${ev.title}`} className="gi-panel">
              <span className="gi-mini-label">{ev.event_date_label} · {ev.category}</span>
              <strong style={{ fontSize: '0.96rem' }}>{ev.title}</strong>
              <p className="ph-small">{ev.summary}</p>
              <small style={{ color: 'var(--text-muted)', fontSize: '0.76rem' }}>Source: {ev.source_label}</small>
            </div>
          ))}
        </div>

        <div className="ep-sources-table-wrap" style={{ marginTop: 18 }}>
          <table className="ep-sources-table">
            <thead>
              <tr>
                <th>Source</th>
                <th>Scope</th>
                <th>Access</th>
                <th>Cadence</th>
                <th>Link</th>
              </tr>
            </thead>
            <tbody>
              {sources.map((src) => (
                <tr key={src.item_key}>
                  <td><strong>{src.title}</strong></td>
                  <td>{src.summary}</td>
                  <td>{String(src.details_payload.access ?? 'Portal')}</td>
                  <td>{String(src.details_payload.cadence ?? 'Periodic')}</td>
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

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 18 }}>
          <Link to="/sectors/energy-power" className="btn btn-ghost">Energy &amp; Power</Link>
          <Link to="/sectors/automotive" className="btn btn-ghost">Automotive</Link>
          <Link to="/sectors/banking-finance" className="btn btn-ghost">Banking &amp; Finance</Link>
        </div>
      </section>
    </div>
  );
}
