import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  Database,
  ExternalLink,
  FlaskConical,
  Globe2,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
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

/** Animated Molecule-to-Medicine SVG visual (UI artwork only — zero business facts hardcoded). */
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
        {/* Clean hexagon ring chain */}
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

  const [vcKey, setVcKey] = useState<string>('ksm');
  const [rdKey, setRdKey] = useState<string>('clinical');
  const [segKey, setSegKey] = useState<string>('branded-generics');
  const [shockKey, setShockKey] = useState<string>('fda-warning');
  const [companySlug, setCompanySlug] = useState<string>('sun-pharma');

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
  const economics = data.metrics.filter((m) => m.metric_group === 'economics');
  const valueChain = byType(data.segments, 'value_chain');
  const rdStages = byType(data.segments, 'rd_stage');
  const segments = byType(data.segments, 'segment');
  const shocks = byType(data.segments, 'shock_chain');
  const markets = byType(data.segments, 'market');
  const regs = byType(data.segments, 'regulation');
  const metricGuide = byType(data.segments, 'metric_guide');
  const sources = byType(data.segments, 'source');

  const activeVc = valueChain.find((v) => v.item_key === vcKey) ?? valueChain[0];
  const activeRd = rdStages.find((r) => r.item_key === rdKey) ?? rdStages[0];
  const activeSeg = segments.find((s) => s.item_key === segKey) ?? segments[0];
  const activeShock = shocks.find((s) => s.item_key === shockKey) ?? shocks[0];
  const activeCompany =
    data.entity_profiles.find((c) => c.entity_slug === companySlug) ?? data.entity_profiles[0];

  const shockSteps = Array.isArray(activeShock?.details_payload?.steps)
    ? (activeShock.details_payload.steps as string[])
    : [];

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
              Follow the real business behind every tablet — from Chinese chemical inputs and US FDA
              inspections to why two drugmakers with the same sales can earn completely different
              profits.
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
                Explore Value Chain <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a href="#pharma-companies" className="btn btn-ghost">
                12 Indian Companies
              </a>
            </div>
          </div>

          <PharmaHeroVisual />
        </div>
      </section>

      {/* ── 01 · 7-Stage Value Chain ─────────────────────────────── */}
      <section className="ep-section" id="pharma-chain" aria-labelledby="pharma-chain-title">
        <div className="ph-sec-head">
          <span className="ep-eyebrow">01 · Follow the Medicine</span>
          <h2 id="pharma-chain-title">From Raw Chemical to Pharmacy Counter</h2>
          <p>Click any stage to see who participates, how they earn money, and where risks hide.</p>
        </div>

        <div className="ph-stage-rail" role="tablist" aria-label="Pharmaceutical value chain stages">
          {valueChain.map((st, idx) => (
            <button
              key={st.item_key}
              type="button"
              role="tab"
              aria-selected={activeVc?.item_key === st.item_key}
              className={`ph-stage-btn ${activeVc?.item_key === st.item_key ? 'is-active' : ''}`}
              onClick={() => setVcKey(st.item_key)}
            >
              <span className="ph-stage-num">0{idx + 1}</span>
              <strong>{st.title}</strong>
            </button>
          ))}
        </div>

        {activeVc && (
          <motion.div
            key={activeVc.item_key}
            initial={{ opacity: 0.45, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="gi-panel ph-detail-box"
          >
            <span className="gi-mini-label">{activeVc.subtitle} · Source: {activeVc.source_label}</span>
            <h3>{activeVc.title}</h3>
            <p className="ph-body">{activeVc.summary}</p>
            <div className="ph-meta-grid">
              <div><span className="ep-kpi-label">Key Players</span><strong>{String(activeVc.details_payload.players ?? '—')}</strong></div>
              <div><span className="ep-kpi-label">How They Earn</span><strong>{String(activeVc.details_payload.revenue ?? '—')}</strong></div>
              <div><span className="ep-kpi-label">Main Risk</span><strong>{String(activeVc.details_payload.risk ?? '—')}</strong></div>
            </div>
          </motion.div>
        )}
      </section>

      {/* ── 01b · R&D & Commercialization Journey (API-driven) ──── */}
      {rdStages.length > 0 && (
        <section className="ep-section" id="pharma-rd" aria-labelledby="pharma-rd-title">
          <div className="ph-sec-head">
            <span className="ep-eyebrow">02 · Innovators vs. Generics &amp; CRAMS</span>
            <h2 id="pharma-rd-title">The Long, Risky Journey From Lab Idea to Medicine</h2>
            <p>
              Innovators risk years and billions on trials before earning a patent; Indian generics
              and CDMO/CRAMS partners step in with speed, chemistry, and manufacturing scale.
            </p>
          </div>

          <div className="ph-stage-rail" role="tablist" aria-label="R&D and clinical trial stages">
            {rdStages.map((r, idx) => (
              <button
                key={r.item_key}
                type="button"
                role="tab"
                aria-selected={activeRd?.item_key === r.item_key}
                className={`ph-stage-btn ${activeRd?.item_key === r.item_key ? 'is-active' : ''}`}
                onClick={() => setRdKey(r.item_key)}
              >
                <span className="ph-stage-num">0{idx + 1}</span>
                <strong>{r.title}</strong>
              </button>
            ))}
          </div>

          {activeRd && (
            <motion.div
              key={activeRd.item_key}
              initial={{ opacity: 0.45, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
              className="gi-panel ph-detail-box"
            >
              <span className="gi-mini-label">{activeRd.subtitle} · Source: {activeRd.source_label}</span>
              <h3>{activeRd.title}</h3>
              <p className="ph-body">{activeRd.summary}</p>
              <div className="ph-meta-grid">
                <div><span className="ep-kpi-label">Who Leads Here</span><strong>{String(activeRd.details_payload.who ?? '—')}</strong></div>
                <div><span className="ep-kpi-label">Typical Timeline</span><strong>{String(activeRd.details_payload.duration ?? '—')}</strong></div>
                <div><span className="ep-kpi-label">Business Risk</span><strong>{String(activeRd.details_payload.risk ?? '—')}</strong></div>
              </div>
            </motion.div>
          )}

          {economics.length > 0 && (
            <div className="gi-panel" style={{ marginTop: 12 }}>
              <span className="gi-mini-label">Illustrative Unit Economics (from Backend API)</span>
              <div className="ph-econ-bars">
                {economics.map((ec) => {
                  const num = Number(ec.value_numeric) || 0;
                  return (
                    <div key={ec.metric_key} className="ph-econ-row">
                      <span>{ec.label}</span>
                      <div className="ph-econ-track">
                        <div className="ph-econ-fill" style={{ width: `${Math.min(100, num * 3)}%` }} />
                      </div>
                      <strong>₹{ec.value_numeric} profit</strong>
                    </div>
                  );
                })}
              </div>
              <p className="gi-source-line">Illustrative comparison showing why branded/specialty drugs retain more profit per ₹100 than plain generics.</p>
            </div>
          )}
        </section>
      )}

      {/* ── 02 · 9 Business Segments ─────────────────────────────── */}
      <section className="ep-section" id="pharma-segments" aria-labelledby="pharma-seg-title">
        <div className="ph-sec-head">
          <span className="ep-eyebrow">02 · Business Models</span>
          <h2 id="pharma-seg-title">Nine Ways Pharma Companies Make Money</h2>
          <p>Making plain generic pills is a very different business from inventing specialty drugs or running lab research.</p>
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
            transition={{ duration: 0.22 }}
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
          </motion.div>
        )}
      </section>

      {/* ── 03 · Cause-and-Effect Shock Stories ──────────────────── */}
      <section className="ep-section" id="pharma-shocks" aria-labelledby="pharma-shock-title">
        <div className="ph-sec-head">
          <span className="ep-eyebrow">03 · Real-World Cause &amp; Effect</span>
          <h2 id="pharma-shock-title">What Happens When Things Go Wrong?</h2>
          <p>Switch between three classic pharma shocks — including why a US FDA Warning Letter is different from an Import Alert.</p>
        </div>

        <div className="gi-pill-row" role="tablist" aria-label="Pharmaceutical shock scenario">
          {shocks.map((sh) => (
            <button
              key={sh.item_key}
              type="button"
              role="tab"
              aria-selected={activeShock?.item_key === sh.item_key}
              className={`gi-pill ${activeShock?.item_key === sh.item_key ? 'is-active' : ''}`}
              onClick={() => setShockKey(sh.item_key)}
            >
              {sh.title}
            </button>
          ))}
        </div>

        {activeShock && (
          <div className="gi-panel ph-detail-box">
            <span className="gi-mini-label">{activeShock.subtitle} · Source: {activeShock.source_label}</span>
            <p className="ph-body">{activeShock.summary}</p>
            <div className="ph-domino-grid">
              {shockSteps.map((step, i) => (
                <div key={step} className="ph-domino-step">
                  <span className="gi-domino-num">0{i + 1}</span>
                  <strong>{step}</strong>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* ── 04 · Global Markets & Regulations ────────────────────── */}
      <section className="ep-section" id="pharma-global" aria-labelledby="pharma-global-title">
        <div className="ph-sec-head">
          <span className="ep-eyebrow">
            <Globe2 size={13} aria-hidden="true" /> 04 · Markets &amp; Rules
          </span>
          <h2 id="pharma-global-title">Where Indian Medicines Sell &amp; Who Sets the Rules</h2>
        </div>

        <div className="ph-two-col">
          <div className="gi-panel">
            <span className="gi-mini-label">Key Markets</span>
            <div className="ph-stack-list">
              {markets.map((m) => (
                <div key={m.item_key} className="ph-list-row">
                  <div>
                    <strong>{m.title}</strong>
                    <span className="ph-subtag">{m.subtitle}</span>
                    <p>{m.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="gi-panel">
            <span className="gi-mini-label">Regulators &amp; Government Policy</span>
            <div className="ph-stack-list">
              {regs.map((r) => (
                <div key={r.item_key} className="ph-list-row">
                  <div>
                    <strong>{r.title}</strong>
                    <span className="ph-subtag">{r.subtitle}</span>
                    <p>{r.summary}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 05 · 12 Indian Pharma Companies ──────────────────────── */}
      <section className="ep-section" id="pharma-companies" aria-labelledby="pharma-comp-title">
        <div className="ph-sec-head">
          <span className="ep-eyebrow">
            <Building2 size={13} aria-hidden="true" /> 05 · Company Explorer
          </span>
          <h2 id="pharma-comp-title">12 Listed Indian Pharma Leaders Compared</h2>
          <p>Not every pharma company does the same thing — click a company to inspect its business model, moat, and main risk.</p>
        </div>

        <div className="ph-company-grid" aria-label="Select a pharmaceutical company">
          {data.entity_profiles.map((c) => (
            <button
              key={c.entity_slug}
              type="button"
              className={`ph-comp-chip ${activeCompany?.entity_slug === c.entity_slug ? 'is-active' : ''}`}
              aria-pressed={activeCompany?.entity_slug === c.entity_slug}
              onClick={() => setCompanySlug(c.entity_slug)}
            >
              <strong>{c.name}</strong>
              <span>{c.category}</span>
            </button>
          ))}
        </div>

        {activeCompany && (
          <motion.article
            key={activeCompany.entity_slug}
            initial={{ opacity: 0.45, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="gi-panel ph-detail-box"
          >
            <div className="gi-head" style={{ alignItems: 'center' }}>
              <div>
                <span className="gi-mini-label">
                  {activeCompany.ticker} · {activeCompany.reporting_basis} · {activeCompany.reporting_period}
                </span>
                <h3>{activeCompany.name}</h3>
              </div>
              <span className="vs-badge">{activeCompany.category}</span>
            </div>
            <p className="ph-body">{String(activeCompany.profile_payload.model ?? '')}</p>
            <div className="ph-meta-grid">
              <div><span className="ep-kpi-label">Competitive Edge</span><strong>{String(activeCompany.profile_payload.edge ?? '—')}</strong></div>
              <div><span className="ep-kpi-label">Key Risk to Watch</span><strong>{String(activeCompany.profile_payload.risk ?? '—')}</strong></div>
              <div><span className="ep-kpi-label">Source</span><strong>{activeCompany.source_label}</strong></div>
            </div>
          </motion.article>
        )}
      </section>

      {/* ── 06 · Metrics Cheat Sheet, Timeline & Sources ─────────── */}
      <section className="ep-section" id="pharma-metrics" aria-labelledby="pharma-met-title">
        <details className="ep-deep-note">
          <summary>
            <ShieldCheck size={15} aria-hidden="true" /> Cheat Sheet: 12 Pharma Metrics Every Investor Checks
          </summary>
          <div className="ep-metrics-check-grid" style={{ marginTop: 12 }}>
            {metricGuide.map((mg) => (
              <div key={mg.item_key} className="gi-panel">
                <strong style={{ color: 'var(--brand-primary)' }}>{mg.title}</strong>
                <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}> · {mg.subtitle}</span>
                <p style={{ margin: '4px 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{mg.summary}</p>
              </div>
            ))}
          </div>
        </details>
      </section>

      <section className="ep-section" id="pharma-sources" aria-labelledby="pharma-src-title">
        <div className="ph-sec-head">
          <span className="ep-eyebrow">06 · Milestones &amp; Sources</span>
          <h2 id="pharma-src-title">Key Developments &amp; Official Data Provenance</h2>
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
