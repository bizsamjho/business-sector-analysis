import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  ExternalLink,
  Globe2,
  Landmark,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import {
  BankMoneyFlowDiagram,
  NpaLifecycleFlow,
  RbiTransmissionChain,
} from '../components/sectors/BankingVisuals';
import {
  BankComparisonStudio,
  BankingPulseDashboard,
  CreditExposureExplorer,
} from '../components/sectors/BankingPulseCharts';
import {
  IndustryTimelineSection,
  WhatIfScenarioSimulator,
} from '../components/intelligence/ScenarioAndTimelineSections';
import {
  BANK_CATEGORIES,
  BANK_SCENARIO_ARCHETYPES,
  BANKING_DATA_SOURCES,
  BANKING_HEALTH_KPIS,
  BANKING_INSTITUTIONS,
  BANKING_METRICS_DECODER,
  BANKING_TIMELINE_EVENTS,
  BANKING_VERIFIED_META,
  LENDING_SEGMENTS,
  RBI_POLICY_RATES,
  REVENUE_PILLARS,
} from '../data/bankingData';
import {
  BANKING_GLOBAL_DRIVERS,
  FUNDING_GROUP_COMPARISON,
} from '../data/bankingIntelData';
import '../styles/energyPower.css';
import '../styles/globalIntel.css';
import '../styles/bankingIntel.css';

export function BankingLandingPage() {
  return (
    <div className="ep-page">
      {/* ── Cinematic Hero ───────────────────────────────────────── */}
      <section className="ep-cinematic-hero" id="bank-overview" aria-labelledby="bank-hero-title">
        <div className="container ep-hero-grid">
          <div className="ep-hero-copy">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Business Sectors', to: '/sectors' },
                { label: 'Banking & Finance' },
              ]}
            />
            <span className="ep-eyebrow">
              <Landmark size={13} aria-hidden="true" />
              Banking &amp; Financial Services · Financial Intelligence
            </span>
            <h1 id="bank-hero-title" className="ep-cinematic-title">
              Where Money Moves,<br />
              Trust Becomes a Business.
            </h1>
            <p className="ep-cinematic-lead">
              Explore India&apos;s banking system from deposits and lending spreads to RBI rate
              cycles, multi-year asset quality, global FX exposure, and FY26 comparisons across 9
              major listed banks — separating live API data from verified RBI disclosures.
            </p>
            <div className="ep-hero-actions">
              <a href="#bank-pulse" className="btn btn-primary">
                Open Banking Pulse <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a href="#bank-companies" className="btn btn-ghost">
                Compare 9 Indian Banks
              </a>
            </div>
          </div>

          <aside className="ep-snapshot-card" aria-label="Verified RBI Policy Rates">
            <div className="ep-snapshot-head">
              <span className="gi-mini-label">RBI Policy Snapshot · {BANKING_VERIFIED_META.ratesAsOf}</span>
              <span className="vs-badge">Verified</span>
            </div>
            <div className="ep-snapshot-kpis" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
              {RBI_POLICY_RATES.map((rate) => (
                <div key={rate.code} className="ep-kpi-card">
                  <span className="ep-kpi-label">{rate.code}</span>
                  <strong className="ep-kpi-value">{rate.value}</strong>
                  <span className="ep-kpi-note">{rate.note}</span>
                </div>
              ))}
            </div>
            <p className="gi-source-line" style={{ marginTop: 10 }}>
              Source: {BANKING_VERIFIED_META.sourceLabel} · Verified {BANKING_VERIFIED_META.lastVerifiedDate}
            </p>
          </aside>
        </div>
      </section>

      {/* ── Verified System Health KPIs ──────────────────────────── */}
      <section className="ep-section" aria-label="Indian Banking System Health">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">System Health · {BANKING_VERIFIED_META.fsrAsOf}</span>
            <h2>Indian Banks Enter FY27 with Decadal-Low Bad Loans</h2>
            <p>
              Headline indicators for Scheduled Commercial Banks (SCBs) from the Reserve Bank of
              India Financial Stability Report (March 2026).
            </p>
          </div>
          <div className="ep-snapshot-kpis">
            {BANKING_HEALTH_KPIS.map((kpi) => (
              <div key={kpi.label} className="ep-kpi-card">
                <span className="ep-kpi-label">{kpi.label}</span>
                <strong
                  className="ep-kpi-value"
                  style={kpi.tone === 'positive' ? { color: 'var(--brand-primary)' } : undefined}
                >
                  {kpi.value}
                </strong>
                <span className="ep-kpi-note">{kpi.note}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Banking Pulse: Historical Charts + Live World Bank API ─ */}
      <section className="ep-section ep-section-tinted" id="bank-pulse" aria-labelledby="bank-pulse-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">Historical Intelligence &amp; Live API</span>
            <h2 id="bank-pulse-title">Banking Pulse Dashboard</h2>
            <p>
              Switch between multi-year SCB asset quality (FY18–Mar 2026), credit vs. deposit
              growth, RBI repo rate vs. 10Y G-Sec yield (2022–Dec 2026), and profitability recovery.
            </p>
          </div>
          <BankingPulseDashboard />
        </div>
      </section>

      {/* ── Ecosystem: Bank Categories, Revenue Pillars & Regulators ─ */}
      <section className="ep-section" id="bank-ecosystem" aria-labelledby="bank-eco-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">Industry Architecture</span>
            <h2 id="bank-eco-title">The Indian Banking Ecosystem</h2>
            <p>
              Six distinct lender models — including NBFCs that partner with and borrow from banks —
              serving different customer segments under six core institutions.
            </p>
          </div>

          <div className="ep-stakeholders-grid">
            {BANK_CATEGORIES.map((cat) => (
              <article key={cat.name} className="gi-panel">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <Building2 size={16} aria-hidden="true" />
                  <h3 style={{ margin: 0, fontSize: '1.02rem' }}>{cat.name}</h3>
                </div>
                <p style={{ margin: '0 0 6px', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Examples: {cat.examples}
                </p>
                <p style={{ margin: '0 0 5px', fontSize: '0.86rem' }}>
                  <strong>Customers:</strong> {cat.customers}
                </p>
                <p style={{ margin: '0 0 5px', fontSize: '0.86rem' }}>
                  <strong>Funding edge:</strong> {cat.fundingEdge}
                </p>
                <p style={{ margin: '0 0 5px', fontSize: '0.86rem' }}>
                  <strong>Revenue engine:</strong> {cat.revenueModel}
                </p>
                <p style={{ margin: 0, fontSize: '0.83rem', color: 'var(--text-secondary)' }}>
                  {cat.modelNote}
                </p>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 28 }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', marginBottom: 12 }}>
              Four Revenue Engines Inside a Universal Bank
            </h3>
            <div className="ep-snapshot-kpis">
              {REVENUE_PILLARS.map((p) => (
                <div key={p.label} className="ep-kpi-card">
                  <span className="ep-kpi-label">{p.label}</span>
                  <strong className="ep-kpi-value" style={{ color: 'var(--brand-primary)' }}>{p.typicalShare}</strong>
                  <span className="ep-kpi-note">{p.summary}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ marginTop: 28 }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.3rem', marginBottom: 12 }}>
              Six Core Regulators &amp; Financial Institutions
            </h3>
            <div className="ep-metrics-check-grid">
              {BANKING_INSTITUTIONS.map((inst) => (
                <div key={inst.code} className="gi-panel">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '0.92rem' }}>{inst.code}</strong>
                    <span className="vs-badge">{inst.role}</span>
                  </div>
                  <div style={{ fontWeight: 600, fontSize: '0.92rem', marginTop: 4 }}>{inst.name}</div>
                  <p style={{ margin: '4px 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    {inst.note}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── How Banks Make Money & Funding Comparison ────────────── */}
      <section className="ep-section ep-section-tinted gi-section" id="bank-money" aria-labelledby="bank-money-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">Unit Economics &amp; Funding</span>
            <h2 id="bank-money-title">How Banks Make Money on ₹100 of Deposits</h2>
            <p>
              Before lending, Indian banks park 3% in CRR (0% interest) and 18% in SLR government
              bonds. Adjust deposit cost, loan yield, fee income, opex, and credit costs to see the
              full waterfall to Pre-Tax Profit (ROA proxy).
            </p>
          </div>
          <BankMoneyFlowDiagram />

          <div style={{ marginTop: 26 }}>
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.28rem', marginBottom: 10 }}>
              Deposit &amp; Funding Structure: PSBs vs. Private Banks vs. SFBs
            </h3>
            <div className="ep-sources-table-wrap">
              <table className="ep-sources-table">
                <thead>
                  <tr>
                    <th>Bank Group</th>
                    <th>Typical CASA</th>
                    <th>CD Ratio Range</th>
                    <th>Deposit Cost</th>
                    <th>Funding Risk</th>
                    <th>Repricing Dynamic</th>
                  </tr>
                </thead>
                <tbody>
                  {FUNDING_GROUP_COMPARISON.map((row) => (
                    <tr key={row.group}>
                      <td><strong>{row.group}</strong></td>
                      <td>{row.typicalCasa}</td>
                      <td>{row.cdRatioRange}</td>
                      <td>{row.depositCost}</td>
                      <td>{row.fundingRisk}</td>
                      <td>{row.repricingNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* ── Credit Exposure Explorer & Lending Segments ──────────── */}
      <section className="ep-section" id="bank-credit" aria-labelledby="bank-credit-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">Credit Allocation &amp; Sector Risk</span>
            <h2 id="bank-credit-title">Where Banks Deploy Their Funds</h2>
            <p>
              Click any sector bar to inspect yield, rate sensitivity, exposed lenders, and how
              industry stress transmits into bank NPAs.
            </p>
          </div>
          <CreditExposureExplorer />

          <div className="ep-metrics-check-grid" style={{ marginTop: 22 }}>
            {LENDING_SEGMENTS.map((seg) => (
              <div key={seg.name} className="gi-panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                  <strong>{seg.name}</strong>
                  <span className="vs-badge">Risk: {seg.risk}</span>
                </div>
                <p style={{ margin: '6px 0 4px', fontSize: '0.82rem', fontFamily: 'var(--font-mono)', color: 'var(--brand-primary)' }}>
                  Yield: {seg.yield} · Growth: {seg.growthNote}
                </p>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{seg.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RBI Monetary Policy Transmission ─────────────────────── */}
      <section className="ep-section ep-section-tinted gi-section" id="bank-rbi" aria-labelledby="bank-rbi-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">Interest Rate Cycles</span>
            <h2 id="bank-rbi-title">RBI Monetary Policy &amp; Rate Transmission</h2>
            <p>
              Not all banks react equally to repo-rate moves. Loan-repricing speed (EBLR vs. fixed),
              CASA mix, and G-Sec bond holdings decide who wins near term.
            </p>
          </div>
          <RbiTransmissionChain />
        </div>
      </section>

      {/* ── Asset Quality & NPA Lifecycle ────────────────────────── */}
      <section className="ep-section" id="bank-npa" aria-labelledby="bank-npa-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">Credit Risk &amp; Recovery</span>
            <h2 id="bank-npa-title">Asset Quality: From Standard Loan to NPA Recovery</h2>
            <p>
              Follow a loan through the 90-day NPA clock, provisioning (PCR), and recovery via IBC
              or SARFAESI — the single biggest driver of bank stock cycles.
            </p>
          </div>
          <NpaLifecycleFlow />
        </div>
      </section>

      {/* ── Global Financial Dependencies ────────────────────────── */}
      <section className="ep-section ep-section-tinted" id="bank-global" aria-labelledby="bank-global-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">
              <Globe2 size={13} aria-hidden="true" /> Global Links &amp; FX Exposure
            </span>
            <h2 id="bank-global-title">How Global Developments Affect Indian Banks</h2>
            <p>
              Even domestically focused Indian lenders respond to US Fed policy, USD/INR shifts,
              FII equity flows, trade finance, and global banking stress.
            </p>
          </div>
          <div className="ep-metrics-check-grid">
            {BANKING_GLOBAL_DRIVERS.map((item) => (
              <div key={item.factor} className="gi-panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <strong>{item.factor}</strong>
                  <span className="vs-badge">{item.direction} · {item.severity}</span>
                </div>
                <p style={{ margin: '6px 0 6px', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  {item.mechanism}
                </p>
                <small style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>
                  <strong>Most affected:</strong> {item.affectedBanks}
                </small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Interactive 9-Bank FY26 Research Studio ──────────────── */}
      <section className="ep-section" id="bank-companies" aria-labelledby="bank-companies-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">Company-Level Research · {BANKING_VERIFIED_META.bankResultsAsOf}</span>
            <h2 id="bank-companies-title">Compare 9 Major Listed Indian Banks</h2>
            <p>
              Filter by bank category, toggle NIM, CASA, GNPA, ROA, or ROE on the chart, and select
              any lender to open its complete FY26 research dossier.
            </p>
          </div>
          <BankComparisonStudio />
        </div>
      </section>

      {/* ── Metrics Decoder & Scenario Lab ───────────────────────── */}
      <section className="ep-section ep-section-tinted" id="bank-metrics" aria-labelledby="bank-metrics-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">Investor Cheat Sheet</span>
            <h2 id="bank-metrics-title">12 Essential Banking Metrics Decoded</h2>
            <p>
              Banks cannot be analysed with EBITDA or Debt-to-Equity. Use these 12 metrics to judge
              spread quality, safety, efficiency, and valuation.
            </p>
          </div>
          <div className="ep-metrics-check-grid" style={{ marginBottom: 24 }}>
            {BANKING_METRICS_DECODER.map((m) => (
              <div key={m.code} className="gi-panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
                  <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--brand-primary)' }}>
                    {m.code}
                  </strong>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{m.name}</span>
                </div>
                <p style={{ margin: '6px 0', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-primary)' }}>
                  {m.formula}
                </p>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{m.why}</p>
              </div>
            ))}
          </div>

          <details className="ep-deep-note" style={{ marginBottom: 28 }}>
            <summary>
              <ShieldCheck size={15} aria-hidden="true" /> Valuation Note: Why Price-to-Book (P/B) replaces P/E for banks
            </summary>
            <p>
              A bank&apos;s raw material is cash and financial assets marked near fair value on its
              balance sheet. When asset quality is clean (high PCR, low NNPA) and ROA sustainably
              exceeds ~1.5%, investors typically pay a higher multiple of Book Value Per Share
              (P/B). This is an analytical framework, not a buy/sell recommendation.
            </p>
          </details>

          <WhatIfScenarioSimulator
            id="bank-scenarios"
            eyebrow="Macro Sensitivity"
            title="Banking What-If Scenario Stress Lab"
            subtitle="Test illustrative changes in interest rates, demand growth, and FX pressure across PSBs, large private banks, and Small Finance Banks. Outputs are illustrative, not company forecasts."
            archetypes={BANK_SCENARIO_ARCHETYPES}
          />
        </div>
      </section>

      {/* ── Timeline ─────────────────────────────────────────────── */}
      <IndustryTimelineSection
        id="bank-timeline"
        eyebrow="Industry Developments"
        title="Key Indian Banking Milestones (2016–2026)"
        subtitle="From IBC clean-up and the HDFC mega-merger to unsecured retail risk weights, the 2025 rate-cut pivot, and December 2026 calibrated tightening."
        events={BANKING_TIMELINE_EVENTS}
      />

      {/* ── Verified Sources & API Availability ──────────────────── */}
      <section className="ep-section ep-section-tinted" id="bank-sources" aria-labelledby="bank-sources-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">Data Provenance</span>
            <h2 id="bank-sources-title">Official Sources &amp; API Availability</h2>
            <p>
              Every dataset notes its true access method, cost, and refresh frequency — keeping live
              API feeds strictly separate from dated official PDF/UI publications.
            </p>
          </div>

          <div className="ep-sources-table-wrap">
            <table className="ep-sources-table">
              <thead>
                <tr>
                  <th>Source</th>
                  <th>Coverage</th>
                  <th>Access Method</th>
                  <th>Frequency</th>
                  <th>Cost / Key</th>
                  <th>Link</th>
                </tr>
              </thead>
              <tbody>
                {BANKING_DATA_SOURCES.map((src) => (
                  <tr key={src.name}>
                    <td><strong>{src.name}</strong></td>
                    <td>{src.scope}</td>
                    <td>{src.access}</td>
                    <td>{src.freq}</td>
                    <td>{src.cost}</td>
                    <td>
                      <a href={src.url} target="_blank" rel="noreferrer" className="ep-source-link">
                        Open <ExternalLink size={12} aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="ep-cross-links" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
            <Link to="/sectors/energy-power" className="btn btn-ghost">
              <TrendingUp size={15} aria-hidden="true" /> Explore Energy &amp; Power
            </Link>
            <Link to="/sectors/automotive" className="btn btn-ghost">
              <TrendingUp size={15} aria-hidden="true" /> Explore Automotive
            </Link>
            <Link to="/glossary" className="btn btn-ghost">
              Business Glossary
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
