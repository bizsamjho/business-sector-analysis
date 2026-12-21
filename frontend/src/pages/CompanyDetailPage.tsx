import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  ExternalLink,
  Layers,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { FinancialTrendCharts } from '../components/companies/FinancialTrendCharts';
import { QuarterlyChecklist } from '../components/companies/QuarterlyChecklist';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ClaimBadge } from '../components/ui/ClaimBadge';
import { ExpandableCard } from '../components/ui/ExpandableCard';
import { ErrorState, LoadingCards } from '../components/ui/States';
import { useAsyncData } from '../hooks/useAsyncData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { fetchCompanyDetail } from '../services/companiesApi';
import type { CompanyClaimType, OutlookItem, SegmentStatus } from '../types/company';

const SEGMENT_STATUS_LABELS: Record<SegmentStatus, string> = {
  operational: 'Operational',
  under_development: 'Under development',
  planned: 'Planned / Announced',
};

const OUTLOOK_LABELS: Record<OutlookItem['classification'], string> = {
  confirmed: 'Confirmed',
  management_guidance: 'Management guidance',
  announced_plan: 'Announced plan',
  interpretation: 'Analyst interpretation',
};

const MARGIN_CATEGORY_LABELS: Record<string, string> = {
  industry_wide: 'Industry-wide',
  company_specific: 'Company-specific',
  temporary_pressure: 'Temporary pressure',
  structural_risk: 'Structural risk',
};

function mapClaimType(claim: CompanyClaimType) {
  if (claim === 'fact' || claim === 'calculated' || claim === 'interpretation' || claim === 'assumption') {
    return claim;
  }
  return 'interpretation';
}

function formatMetricValue(value: number | null, unit: string): string {
  if (value === null || value === undefined) return 'Unavailable';
  const sign = value < 0 ? '−' : '';
  const abs = Math.abs(value).toLocaleString('en-IN', { maximumFractionDigits: 2 });
  if (unit === 'INR Crore') return `${sign}₹${abs} Cr`;
  if (unit === '%') return `${sign}${abs}%`;
  if (unit === 'x') return `${sign}${abs}x`;
  return `${sign}${abs} ${unit}`;
}

export function CompanyDetailPage() {
  const { slug = 'techno-electric' } = useParams();
  const state = useAsyncData((signal) => fetchCompanyDetail(slug, signal), [slug]);
  const company = state.data;

  useDocumentTitle(
    company ? `${company.name} (${company.exchange}: ${company.ticker}) — Company Case Study` : 'Company Case Study',
  );

  if (state.loading) {
    return (
      <div className="container page-band">
        <LoadingCards count={4} label="Loading company research…" />
      </div>
    );
  }

  if (state.error || !company) {
    return (
      <div className="container page-band">
        <ErrorState
          message={state.error?.message ?? 'Company case study not found.'}
          onRetry={state.reload}
        />
      </div>
    );
  }

  return (
    <div className="company-detail-page">
      {/* 1. Editorial Hero & Dual Classification */}
      <section className="detail-hero explorer-hero-v2">
        <div className="container">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Companies', to: '/companies' },
              ...(company.related_sector_slug
                ? [
                    {
                      label: 'Linked Industry',
                      to: `/sectors/${company.related_sector_slug}`,
                    },
                  ]
                : []),
              { label: company.name },
            ]}
          />

          <div className="company-hero-grid">
            <div>
              <div className="eyebrow">
                <span className="eyebrow-dot" aria-hidden="true" />
                Company Case Study · {company.exchange}: {company.ticker}
              </div>
              <h1>{company.name}</h1>
              <p className="detail-hero-summary" style={{ marginBottom: 'var(--space-4)' }}>
                {company.tagline}
              </p>
              <div className="detail-meta-items" style={{ marginBottom: 'var(--space-4)' }}>
                <span className="detail-meta-item">
                  <Calendar size={13} aria-hidden="true" /> Last period: {company.last_reported_period}
                </span>
                <span className="detail-meta-item">
                  Verified {company.last_verified_date}
                </span>
                {!company.classification.is_pure_play_transformer_oem && (
                  <span className="company-role-pill">
                    Not a pure-play transformer OEM
                  </span>
                )}
              </div>
              <div className="hero-editorial-actions">
                <a href="#financial-performance" className="btn btn-primary">
                  Explore financials <ArrowRight size={15} aria-hidden="true" />
                </a>
                <a href="#quarterly-checklist" className="btn btn-ghost">
                  Quarterly checklist
                </a>
              </div>
            </div>

            <div className="dual-perspective-stack">
              <div className="dual-perspective-card is-functional">
                <span className="hierarchy-tier">Functional Ecosystem Route</span>
                <p className="dual-perspective-path">
                  {company.classification.functional_route.join(' → ')}
                </p>
              </div>
              <div className="dual-perspective-card">
                <span className="hierarchy-tier">Official Market Classification</span>
                <p className="dual-perspective-path">
                  {company.classification.official_classification.join(' → ')}
                </p>
              </div>
              <p className="small-note" style={{ margin: 0 }}>
                {company.classification.explanation}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Section Navigation */}
      <nav className="company-sticky-nav" aria-label="Company case study sections">
        <div className="container company-sticky-inner">
          <a href="#what-it-does">Overview</a>
          <a href="#business-segments">Segments</a>
          <a href="#money-model">How it earns</a>
          <a href="#financial-performance">Financials</a>
          <a href="#margin-analysis">Margins &amp; risks</a>
          <a href="#peer-comparison">Peers</a>
          <a href="#future-outlook">Outlook</a>
          <a href="#quarterly-checklist">Checklist</a>
          <a href="#sources">Sources</a>
        </div>
      </nav>

      <div className="container page-band company-sections-stack">
        {/* 2. Explain Like I'm New */}
        <section id="what-it-does" className="company-block">
          <div className="eyebrow">01 · Start Here (Plain English)</div>
          <h2>What does {company.name.split('&')[0].trim()} actually do?</h2>
          <div className="plain-analogy-box">
            <strong>Simple analogy</strong>
            <p>{company.simple_analogy}</p>
          </div>
          <div className="eli5-grid">
            {Object.entries(company.eli5_overview).map(([question, answer]) => (
              <div className="eli5-card" key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Business Segments with Explicit Status */}
        <section id="business-segments" className="company-block">
          <div className="eyebrow">02 · Business Segments &amp; Status</div>
          <h2>Operational businesses vs. projects under build</h2>
          <p className="section-subtitle" style={{ marginBottom: 'var(--space-5)' }}>
            Always separate revenue-generating operations from projects still under construction or
            merely announced.
          </p>
          <div className="company-segments-grid">
            {company.business_segments.map((seg) => (
              <article className="company-segment-card" key={seg.id}>
                <div className="card-top-row" style={{ marginBottom: '0.5rem' }}>
                  <span className={`seg-status-pill status-${seg.status}`}>
                    {SEGMENT_STATUS_LABELS[seg.status]}
                  </span>
                  {seg.order_book_share_pct !== null && (
                    <span className="card-meta-tag">~{seg.order_book_share_pct}% of order book</span>
                  )}
                </div>
                <h3>{seg.name}</h3>
                <p className="seg-plain">{seg.plain_summary}</p>
                <p className="seg-detail">{seg.what_it_does}</p>
                <p className="seg-key">{seg.key_details}</p>
                {seg.revenue_note && <p className="seg-rev-note">{seg.revenue_note}</p>}
              </article>
            ))}
          </div>
        </section>

        {/* 4. Industry Position & How It Makes Money */}
        <section id="money-model" className="company-block">
          <div className="eyebrow">03 · Industry Position &amp; Revenue Model</div>
          <h2>Where it sits and how money flows</h2>
          <div className="money-model-grid">
            <div className="visual-frame">
              <h3 style={{ marginTop: 0, display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Layers size={17} color="var(--brand-primary)" aria-hidden="true" />
                How revenue turns into cash
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                {company.revenue_model_summary}
              </p>
              <ol className="money-step-list">
                {company.how_money_flows.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
            <div className="visual-frame">
              <h3 style={{ marginTop: 0 }}>Key customers &amp; ecosystem link</h3>
              <div className="tag-row" style={{ marginBottom: '1rem' }}>
                {company.key_clients.map((client) => (
                  <span className="tag-chip" key={client}>
                    {client}
                  </span>
                ))}
              </div>
              <div className="guide-callout amber" style={{ marginBottom: '1rem' }}>
                <strong>Role:</strong> {company.ecosystem_role}
              </div>
              <Link
                to={`/sectors/${company.related_sector_slug}`}
                className="btn btn-ghost"
                style={{ paddingLeft: 0 }}
              >
                Explore the Transformer industry guide <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* 5. Audited Financial Performance & Visual Charts */}
        <section id="financial-performance" className="company-block">
          <div className="eyebrow">04 · Financial Performance (Audited &amp; Reported)</div>
          <h2>Numbers with plain-language meaning</h2>
          <p className="section-subtitle" style={{ marginBottom: 'var(--space-5)' }}>
            Every metric carries its reporting period, currency, unit, and statement basis
            (Consolidated vs. Standalone).
          </p>

          <div className="company-metrics-grid">
            {company.financial_metrics.map((metric) => (
              <article className="company-metric-card" key={metric.id}>
                <div className="card-top-row" style={{ marginBottom: '0.35rem' }}>
                  <span className="card-meta-tag">
                    {metric.period} · {metric.basis}
                  </span>
                  <ClaimBadge type={mapClaimType(metric.claim_type)} />
                </div>
                <div className="metric-card-label">{metric.label}</div>
                <div
                  className={`metric-card-value ${(metric.value ?? 0) < 0 ? 'is-negative' : ''}`}
                >
                  {formatMetricValue(metric.value, metric.unit)}
                </div>
                {metric.yoy_note && <div className="metric-card-yoy">{metric.yoy_note}</div>}
                <p className="metric-card-plain">{metric.plain_explanation}</p>
                {metric.source_note && (
                  <p className="metric-card-src">{metric.source_note}</p>
                )}
              </article>
            ))}
          </div>

          <div style={{ marginTop: 'var(--space-6)' }}>
            <FinancialTrendCharts
              quarterlyHistory={company.quarterly_history}
              orderBookAsOf={company.order_book_as_of}
              orderBookTotalCr={company.order_book_total_cr}
              orderBookBreakdown={company.order_book_breakdown}
              cashFlowComparison={company.cash_flow_comparison}
            />
          </div>

          {company.quarterly_history.length > 0 && (
            <div className="table-scroll" style={{ marginTop: 'var(--space-5)' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Period</th>
                    <th>Basis</th>
                    <th className="num-col">Revenue (₹ Cr)</th>
                    <th className="num-col">EBITDA (₹ Cr)</th>
                    <th className="num-col">EBITDA Margin</th>
                    <th className="num-col">PAT (₹ Cr)</th>
                    <th>YoY Revenue</th>
                  </tr>
                </thead>
                <tbody>
                  {company.quarterly_history.map((row) => (
                    <tr key={row.period}>
                      <td>
                        <strong>{row.period}</strong>
                      </td>
                      <td>{row.basis}</td>
                      <td className="num-col">{row.revenue_cr?.toLocaleString('en-IN') ?? 'N/A'}</td>
                      <td className="num-col">{row.ebitda_cr?.toLocaleString('en-IN') ?? 'N/A'}</td>
                      <td className="num-col">
                        {row.ebitda_margin_pct !== null
                          ? `${row.ebitda_margin_pct.toFixed(1)}%`
                          : 'N/A'}
                      </td>
                      <td className="num-col">{row.pat_cr?.toLocaleString('en-IN') ?? 'N/A'}</td>
                      <td>{row.yoy_revenue_note || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* 6. Why High Order Books != High Profits & Margin Analysis */}
        <section id="margin-analysis" className="company-block">
          <div className="eyebrow">05 · Margin &amp; Execution Analysis</div>
          <h2>Why a huge order book does not automatically mean high profits</h2>
          <div className="guide-callout amber" style={{ marginBottom: 'var(--space-5)' }}>
            <p style={{ margin: 0 }}>{company.why_order_book_ne_profit}</p>
          </div>
          <div className="margin-causes-grid">
            {company.margin_analysis.map((item) => (
              <article className="margin-cause-card" key={item.title}>
                <div className="card-top-row" style={{ marginBottom: '0.4rem' }}>
                  <span className="card-meta-tag">
                    {MARGIN_CATEGORY_LABELS[item.category] ?? item.category}
                  </span>
                  <ClaimBadge type={mapClaimType(item.claim_type)} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.plain_explanation}</p>
                <p className="margin-evidence">
                  <strong>Evidence:</strong> {item.evidence_note}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* 7. Peer Comparison (Consistent Period & Basis) */}
        <section id="peer-comparison" className="company-block">
          <div className="eyebrow">06 · Peer Comparison</div>
          <h2>How margins &amp; scale compare on the same FY26 consolidated basis</h2>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Period / Basis</th>
                  <th className="num-col">Revenue (₹ Cr)</th>
                  <th className="num-col">EBITDA (₹ Cr)</th>
                  <th className="num-col">EBITDA Margin</th>
                  <th>Order Book</th>
                  <th>Business Mix</th>
                </tr>
              </thead>
              <tbody>
                {company.peer_comparison.map((peer) => (
                  <tr
                    key={peer.ticker}
                    className={peer.is_subject ? 'peer-highlight-row' : undefined}
                  >
                    <td>
                      <strong>{peer.company}</strong>
                      <div className="small-note">{peer.ticker}</div>
                    </td>
                    <td>
                      {peer.period} · {peer.basis}
                    </td>
                    <td className="num-col">{peer.revenue_cr?.toLocaleString('en-IN') ?? 'N/A'}</td>
                    <td className="num-col">{peer.ebitda_cr?.toLocaleString('en-IN') ?? 'N/A'}</td>
                    <td className="num-col">
                      <strong>
                        {peer.ebitda_margin_pct !== null
                          ? `${peer.ebitda_margin_pct.toFixed(1)}%`
                          : 'N/A'}
                      </strong>
                    </td>
                    <td>{peer.order_book_note}</td>
                    <td>{peer.business_mix_note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {company.peer_note && (
            <p className="small-note" style={{ marginTop: '0.75rem' }}>
              {company.peer_note}
            </p>
          )}
        </section>

        {/* 8. Future Outlook & Risks */}
        <section id="future-outlook" className="company-block">
          <div className="eyebrow">
            <Sparkles size={13} aria-hidden="true" /> 07 · Future Outlook &amp; Key Risks
          </div>
          <h2>Separating confirmed work from plans and guidance</h2>
          <div className="outlook-grid">
            {company.future_outlook.map((item) => (
              <article className="outlook-card" key={item.title}>
                <span className={`outlook-pill outlook-${item.classification}`}>
                  {OUTLOOK_LABELS[item.classification]}
                </span>
                <h3>{item.title}</h3>
                <p>{item.summary}</p>
                {item.watch_out && (
                  <p className="outlook-watch">
                    <AlertTriangle size={13} aria-hidden="true" /> {item.watch_out}
                  </p>
                )}
              </article>
            ))}
          </div>

          <div className="risks-panel">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginTop: 0 }}>
              <ShieldAlert size={17} color="#b45309" aria-hidden="true" /> Key risks to keep in mind
            </h3>
            <ul className="clean-list">
              {company.risks.map((risk) => (
                <li key={risk}>{risk}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* 9. Interactive Quarterly Monitoring Checklist */}
        <section id="quarterly-checklist" className="company-block">
          <div className="eyebrow">08 · Upcoming Results Playbook</div>
          <h2>What to monitor in upcoming quarterly results</h2>
          <QuarterlyChecklist
            items={company.quarterly_checklist}
            nextReportingNote={company.next_reporting_note}
          />
        </section>

        {/* 10. Plain-Language Terms Explained */}
        {company.terms_explained.length > 0 && (
          <section className="company-block">
            <ExpandableCard
              title="Financial & Industry Terms Explained"
              subtitle="Plain-English definitions with real examples from this company"
            >
              <div className="terms-inline-grid">
                {company.terms_explained.map((term) => (
                  <div className="barrier-qa-card" key={term.term}>
                    <h4>{term.term}</h4>
                    <p style={{ marginBottom: '0.3rem' }}>{term.simple_explanation}</p>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                      <strong>Example:</strong> {term.company_example}
                    </p>
                    {term.glossary_slug && (
                      <Link
                        to={`/glossary?term=${term.glossary_slug}`}
                        className="sector-card-cta"
                      >
                        Open glossary <ArrowRight size={13} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                ))}
              </div>
            </ExpandableCard>
          </section>
        )}

        {/* 11. Sources & Disclaimer */}
        <section id="sources" className="company-block sources-panel">
          <div className="eyebrow">09 · Sources &amp; Verification</div>
          <h2>Primary filings &amp; references</h2>
          <div className="company-sources-list">
            {company.sources.map((src) => (
              <a
                key={src.url}
                href={src.url}
                target="_blank"
                rel="noreferrer"
                className="company-source-row"
              >
                <div>
                  <strong>{src.title}</strong>
                  <small>
                    {src.organization} · {src.source_type} · Verified {src.verified_date}
                  </small>
                  {src.note && <p>{src.note}</p>}
                </div>
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
          <p className="disclaimer-text">{company.disclaimer}</p>
        </section>
      </div>
    </div>
  );
}
