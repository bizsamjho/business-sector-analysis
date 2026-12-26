import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight, CheckCircle2, Database, ExternalLink, Scale } from 'lucide-react';
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ANALYST_PLAYBOOK,
  DATA_SOURCES_AND_APIS,
  ENERGY_RESEARCH_META,
  INDIA_CAPACITY_SNAPSHOT,
  POWER_PRICING_MECHANISMS,
  POWER_STAKEHOLDERS,
} from '../../data/energyPowerResearch';
import { useAsyncData } from '../../hooks/useAsyncData';
import { fetchEnergyLiveMetrics } from '../../services/energyLiveApi';

/** Verified All-India Installed Capacity Snapshot (CEA / MNRE / PIB — Nov 30, 2026). */
export function IndiaCapacitySnapshotSection() {
  const liveState = useAsyncData((signal) => fetchEnergyLiveMetrics(signal), []);
  const liveItems = (liveState.data?.metrics ?? []).filter((m) => m.value !== null);
  return (
    <section id="ep-india-data" className="ep-section" aria-labelledby="ep-india-data-heading">
      <div className="ep-section-head">
        <div>
          <span className="ep-eyebrow">Verified India Snapshot · As of {INDIA_CAPACITY_SNAPSHOT.asOf}</span>
          <h2 id="ep-india-data-heading">Where India’s electricity capacity actually stands</h2>
          <p className="ep-section-sub">
            Real official figures from CEA &amp; MNRE showing how thermal still anchors supply
            while solar and wind power most new additions.
          </p>
        </div>
        <span className="claim-badge claim-fact">
          <CheckCircle2 size={12} aria-hidden="true" /> Verified Fact
        </span>
      </div>

      <div className="ep-snapshot-grid">
        <div className="ep-snapshot-kpis">
          <div className="ep-kpi-card">
            <span className="ep-mini-label">Total Installed Capacity</span>
            <strong>{INDIA_CAPACITY_SNAPSHOT.totalGw.toFixed(2)} GW</strong>
            <small>All-India (Nov 30, 2026)</small>
          </div>
          <div className="ep-kpi-card is-emerald">
            <span className="ep-mini-label">Non-Fossil Capacity</span>
            <strong>{INDIA_CAPACITY_SNAPSHOT.nonFossilGw.toFixed(2)} GW</strong>
            <small>{INDIA_CAPACITY_SNAPSHOT.nonFossilSharePct}% of total capacity</small>
          </div>
          <div className="ep-kpi-card">
            <span className="ep-mini-label">Thermal Capacity</span>
            <strong>{INDIA_CAPACITY_SNAPSHOT.thermalGw.toFixed(2)} GW</strong>
            <small>{INDIA_CAPACITY_SNAPSHOT.thermalSharePct}% of total capacity</small>
          </div>
          <div className="ep-kpi-card">
            <span className="ep-mini-label">2030 Non-Fossil Goal</span>
            <strong>~{Math.round(INDIA_CAPACITY_SNAPSHOT.targetProgressPct)}%</strong>
            <small>{INDIA_CAPACITY_SNAPSHOT.pipelineAwardedGw} GW awarded pipeline</small>
            <div className="ep-goal-bar" aria-hidden="true">
              <div style={{ width: `${INDIA_CAPACITY_SNAPSHOT.targetProgressPct}%` }} />
            </div>
          </div>
        </div>

        <div className="ep-chart-card">
          <div className="ep-chart-head">
            <span className="ep-mini-label">Installed Capacity Breakdown (GW)</span>
            <p className="ep-chart-caption">
              Note: Capacity (GW) is maximum potential output — actual electricity generated (MU)
              differs because solar/wind run fewer hours than coal or nuclear plants.
            </p>
          </div>
          <div className="ep-chart-wrap" role="img" aria-label="India installed electricity capacity breakdown in gigawatts">
            <ResponsiveContainer width="100%" height={250}>
              <BarChart
                data={INDIA_CAPACITY_SNAPSHOT.breakdown}
                layout="vertical"
                margin={{ top: 4, right: 18, left: 16, bottom: 4 }}
              >
                <XAxis
                  type="number"
                  unit=" GW"
                  tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
                  axisLine={{ stroke: 'var(--border-subtle)' }}
                  tickLine={false}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={122}
                  tick={{ fill: 'var(--text-secondary)', fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  formatter={(val) => [`${val} GW`, 'Installed']}
                  contentStyle={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-strong)',
                    borderRadius: 10,
                    color: 'var(--text-primary)',
                  }}
                />
                <Bar dataKey="gw" radius={[0, 6, 6, 0]}>
                  {INDIA_CAPACITY_SNAPSHOT.breakdown.map((entry) => (
                    <Cell key={entry.id} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="ep-source-line">
            Source: {ENERGY_RESEARCH_META.primarySourceLabel} ({INDIA_CAPACITY_SNAPSHOT.asOf}) · Last
            verified {ENERGY_RESEARCH_META.lastVerifiedDate}. Plus{' '}
            {INDIA_CAPACITY_SNAPSHOT.pipelineTenderingGw} GW currently under tendering.
          </p>
        </div>
      </div>

      {liveItems.length > 0 && (
        <div className="ep-live-strip" aria-label="Live World Bank India electricity indicators">
          {liveItems.map((item) => (
            <div key={item.id} className="ep-live-pill-card">
              <span className="ep-mini-label">{item.label}</span>
              <strong>
                {item.value?.toLocaleString('en-IN')} {item.unit}
              </strong>
              <small>
                Year {item.data_period} · {item.source_name}
                {liveState.data?.cached ? ' (cached)' : ''}
              </small>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

/** Interactive Pricing, PPAs & Who Regulates India's Power Sector. */
export function PricingAndRegulationSection() {
  const [activeId, setActiveId] = useState(POWER_PRICING_MECHANISMS[0].id);
  const active =
    POWER_PRICING_MECHANISMS.find((item) => item.id === activeId) ?? POWER_PRICING_MECHANISMS[0];

  return (
    <section id="ep-pricing" className="ep-section" aria-labelledby="ep-pricing-heading">
      <div className="ep-section-head">
        <div>
          <span className="ep-eyebrow">Pricing, Contracts &amp; Regulation</span>
          <h2 id="ep-pricing-heading">How electricity prices are decided — and who makes the rules</h2>
          <p className="ep-section-sub">
            Electricity isn’t priced the same everywhere. Some companies lock in 25-year contracts;
            others trade every 15 minutes on power exchanges.
          </p>
        </div>
      </div>

      <div className="ep-filter-pills" role="tablist" aria-label="Electricity pricing mechanisms">
        {POWER_PRICING_MECHANISMS.map((mech) => (
          <button
            key={mech.id}
            type="button"
            role="tab"
            aria-selected={mech.id === activeId}
            className={`ep-pill ${mech.id === activeId ? 'is-active' : ''}`}
            onClick={() => setActiveId(mech.id)}
          >
            {mech.shortLabel}
          </button>
        ))}
      </div>

      <div className="ep-story-panel" role="tabpanel" aria-label={`${active.name} details`}>
        <div className="ep-story-lead">
          <span className="ep-eyebrow">Price Stability: {active.priceStability}</span>
          <h3>{active.name}</h3>
          <p className="ep-analogy-line">
            <strong>Everyday analogy:</strong> {active.analogy}
          </p>
          <p className="ep-story-copy">{active.plainSummary}</p>
        </div>

        <div className="ep-story-pillars">
          <div className="ep-story-item">
            <div className="ep-story-item-head">
              <Scale size={15} aria-hidden="true" />
              <span>How It Works</span>
            </div>
            <p>{active.howItWorks}</p>
          </div>
          <div className="ep-story-item">
            <div className="ep-story-item-head">
              <span>Who Uses It</span>
            </div>
            <p>{active.whoUsesIt}</p>
          </div>
          <div className="ep-cons-box">
            <span className="ep-mini-label">Key Risk</span>
            <p>{active.keyRisk}</p>
          </div>
        </div>
      </div>

      <div className="ep-stakeholders-grid" aria-label="Key Indian power-sector stakeholders">
        {POWER_STAKEHOLDERS.map((s) => (
          <div key={s.code} className="ep-stakeholder-card">
            <span className="ep-stage-step">{s.code}</span>
            <strong>{s.name}</strong>
            <span className="ep-seg-cat">{s.role}</span>
            <p>{s.whyItMatters}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Interactive "How to Analyze a Power Company" Playbook. */
export function AnalystPlaybookSection() {
  const [activeId, setActiveId] = useState(ANALYST_PLAYBOOK[0].id);
  const active = ANALYST_PLAYBOOK.find((a) => a.id === activeId) ?? ANALYST_PLAYBOOK[0];

  return (
    <section id="ep-analyst-lens" className="ep-section" aria-labelledby="ep-analyst-heading">
      <div className="ep-section-head">
        <div>
          <span className="ep-eyebrow">Investor &amp; Analyst Playbook</span>
          <h2 id="ep-analyst-heading">How to analyze an Energy &amp; Power company</h2>
          <p className="ep-section-sub">
            Different parts of the grid need different yardsticks. Pick a business archetype to see
            the metrics and red flags analysts actually check.
          </p>
        </div>
        <div className="ep-filter-pills" role="tablist" aria-label="Company archetypes">
          {ANALYST_PLAYBOOK.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={item.id === activeId}
              className={`ep-pill ${item.id === activeId ? 'is-active' : ''}`}
              onClick={() => setActiveId(item.id)}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <div className="ep-playbook-card" role="tabpanel" aria-label={`${active.name} analysis guide`}>
        <div className="ep-inspector-head">
          <div>
            <span className="ep-eyebrow">{active.businessType}</span>
            <h3>{active.name}</h3>
          </div>
          {active.deepLink && (
            <Link to={active.deepLink.to} className="btn btn-primary">
              {active.deepLink.label} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="ep-metrics-check-grid">
          {active.keyMetrics.map((m) => (
            <div key={m.label} className="ep-mini-box">
              <strong>{m.label}</strong>
              <p>{m.plainWhy}</p>
            </div>
          ))}
        </div>

        <div className="ep-cons-box">
          <span className="ep-mini-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <AlertTriangle size={13} aria-hidden="true" /> Red Flags to Watch
          </span>
          <ul>
            {active.redFlags.map((flag) => (
              <li key={flag}>{flag}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** Transparent Sources, Update Cadence & Verified API Availability Matrix. */
export function SourcesAndApisSection() {
  return (
    <section id="ep-sources" className="ep-section" aria-labelledby="ep-sources-heading">
      <div className="ep-section-head">
        <div>
          <span className="ep-eyebrow">
            <Database size={13} aria-hidden="true" /> Sources &amp; Live Data Architecture
          </span>
          <h2 id="ep-sources-heading">Official sources &amp; verified API availability</h2>
          <p className="ep-section-sub">
            Core explanations stay curated in our repository so the page never breaks if an external
            service is down. Live metrics should pull only from verified, cached backend APIs.
          </p>
        </div>
      </div>

      <div className="ep-table-scroll">
        <table className="ep-sources-table">
          <thead>
            <tr>
              <th>Source</th>
              <th>Coverage</th>
              <th>Access Type</th>
              <th>Cost / Licensing</th>
              <th>Cadence</th>
            </tr>
          </thead>
          <tbody>
            {DATA_SOURCES_AND_APIS.map((src) => (
              <tr key={src.name}>
                <td>
                  <a href={src.url} target="_blank" rel="noreferrer" className="ep-source-link">
                    <strong>{src.name}</strong>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                  <div className="ep-source-note">{src.note}</div>
                </td>
                <td>{src.scope}</td>
                <td>
                  <span
                    className={`ep-access-badge ${
                      src.accessType === 'Open REST API'
                        ? 'is-open'
                        : src.accessType === 'Restricted API'
                          ? 'is-restricted'
                          : ''
                    }`}
                  >
                    {src.accessType}
                  </span>
                </td>
                <td>{src.cost}</td>
                <td>{src.cadence}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
