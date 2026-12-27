import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  ExternalLink,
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
  IndustryTimelineSection,
  WhatIfScenarioSimulator,
} from '../components/intelligence/ScenarioAndTimelineSections';
import {
  BANK_CATEGORIES,
  BANK_COMPARISON_SNAPSHOT,
  BANK_SCENARIO_ARCHETYPES,
  BANKING_DATA_SOURCES,
  BANKING_HEALTH_KPIS,
  BANKING_INSTITUTIONS,
  BANKING_METRICS_DECODER,
  BANKING_TIMELINE_EVENTS,
  BANKING_VERIFIED_META,
  LENDING_SEGMENTS,
  RBI_POLICY_RATES,
} from '../data/bankingData';
import '../styles/energyPower.css';
import '../styles/globalIntel.css';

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
              Banking &amp; Financial Services · Business Intelligence
            </span>
            <h1 id="bank-hero-title" className="ep-cinematic-title">
              Where Money Moves,<br />
              Trust Becomes a Business.
            </h1>
            <p className="ep-cinematic-lead">
              Understand how Indian banks turn low-cost deposits into loans, transmit RBI interest
              rates, manage credit risk (NPAs), and earn returns on equity — with verified December
              2026 policy rates and March 2026 RBI Financial Stability Report data.
            </p>
            <div className="ep-hero-actions">
              <a href="#bank-money" className="btn btn-primary">
                Simulate Bank Profit <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a href="#bank-rbi" className="btn btn-ghost">
                RBI Policy Transmission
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

      {/* ── Ecosystem: Bank Categories & Institutions ────────────── */}
      <section className="ep-section ep-section-tinted" id="bank-ecosystem" aria-labelledby="bank-eco-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">Industry Architecture</span>
            <h2 id="bank-eco-title">The Indian Banking Ecosystem</h2>
            <p>
              Different bank licenses serve very different customer segments, deposit bases, and
              return profiles — overseen by six core institutions.
            </p>
          </div>

          <div className="ep-stakeholders-grid">
            {BANK_CATEGORIES.map((cat) => (
              <article key={cat.name} className="gi-panel">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <Building2 size={16} aria-hidden="true" />
                  <h3 style={{ margin: 0, fontSize: '1.02rem' }}>{cat.name}</h3>
                </div>
                <p style={{ margin: '0 0 8px', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  Examples: {cat.examples}
                </p>
                <p style={{ margin: '0 0 6px', fontSize: '0.88rem' }}>
                  <strong>Funding edge:</strong> {cat.fundingEdge}
                </p>
                <p style={{ margin: '0 0 6px', fontSize: '0.88rem' }}>
                  <strong>Loan mix:</strong> {cat.loanMix}
                </p>
                <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {cat.modelNote}
                </p>
              </article>
            ))}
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

      {/* ── How Banks Make Money (Interactive Simulator) ─────────── */}
      <section className="ep-section gi-section" id="bank-money" aria-labelledby="bank-money-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">Unit Economics</span>
            <h2 id="bank-money-title">How Banks Make Money on ₹100 of Deposits</h2>
            <p>
              Before earning a rupee on loans, Indian banks must park 3% in CRR (zero interest) and
              18% in SLR government bonds. Adjust the sliders to see how deposit costs, loan yields,
              operating expenses, and credit costs shape profitability.
            </p>
          </div>
          <BankMoneyFlowDiagram />
        </div>
      </section>

      {/* ── Lending & Credit Segments ────────────────────────────── */}
      <section className="ep-section ep-section-tinted" id="bank-lending" aria-labelledby="bank-lending-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">Credit Deployment</span>
            <h2 id="bank-lending-title">Where Banks Deploy Their Funds</h2>
            <p>
              Each loan book balances yield against collateral strength, EMI rate sensitivity, and
              economic cycle risk.
            </p>
          </div>
          <div className="ep-metrics-check-grid">
            {LENDING_SEGMENTS.map((seg) => (
              <div key={seg.name} className="gi-panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
                  <strong>{seg.name}</strong>
                  <span className="vs-badge">Risk: {seg.risk}</span>
                </div>
                <p style={{ margin: '6px 0 4px', fontSize: '0.83rem', fontFamily: 'var(--font-mono)', color: 'var(--brand-primary)' }}>
                  Yield profile: {seg.yield}
                </p>
                <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>{seg.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── RBI Monetary Policy Transmission ─────────────────────── */}
      <section className="ep-section gi-section" id="bank-rbi" aria-labelledby="bank-rbi-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">Interest Rate Cycles</span>
            <h2 id="bank-rbi-title">RBI Monetary Policy &amp; Rate Transmission</h2>
            <p>
              Because floating loans (EBLR) reprice faster than fixed deposits, repo-rate hikes
              often expand bank NIMs initially, whereas rate cuts can squeeze spreads temporarily.
            </p>
          </div>
          <RbiTransmissionChain />
        </div>
      </section>

      {/* ── Asset Quality & NPA Lifecycle ────────────────────────── */}
      <section className="ep-section ep-section-tinted" id="bank-npa" aria-labelledby="bank-npa-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">Credit Risk &amp; Recovery</span>
            <h2 id="bank-npa-title">Asset Quality: From Standard Loan to NPA Recovery</h2>
            <p>
              In banking, profits look strong until borrowers miss payments. Follow a loan through
              the 90-day NPA clock, provisioning (PCR), and recovery under IBC or SARFAESI.
            </p>
          </div>
          <NpaLifecycleFlow />
        </div>
      </section>

      {/* ── Interactive Financial Metrics Decoder ────────────────── */}
      <section className="ep-section" id="bank-metrics" aria-labelledby="bank-metrics-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">Investor Cheat Sheet</span>
            <h2 id="bank-metrics-title">12 Essential Banking Metrics Decoded</h2>
            <p>
              Banks cannot be analysed like factories — EBITDA and Debt-to-Equity do not work. Use
              these 12 core metrics to judge spread quality, safety, efficiency, and valuation.
            </p>
          </div>
          <div className="ep-metrics-check-grid">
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
          <details className="ep-deep-note" style={{ marginTop: 18 }}>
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
        </div>
      </section>

      {/* ── Bank Comparisons & What-If Scenario Lab ──────────────── */}
      <section className="ep-section ep-section-tinted" id="bank-compare" aria-labelledby="bank-compare-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">Competitive Positioning</span>
            <h2 id="bank-compare-title">Major Indian Banks &amp; Scenario Stress Lab</h2>
            <p>
              Compare how PSBs, large private banks, and Small Finance Banks differ in franchise
              strength — then test illustrative macro shocks on NIM / margin sensitivity.
            </p>
          </div>

          <div className="ep-metrics-check-grid" style={{ marginBottom: 28 }}>
            {BANK_COMPARISON_SNAPSHOT.map((row) => (
              <div key={row.bank} className="gi-panel">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <strong>{row.bank}</strong>
                  <span className="vs-badge">{row.type}</span>
                </div>
                <p style={{ margin: '6px 0 0', fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                  {row.strength}
                </p>
              </div>
            ))}
          </div>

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
        subtitle="From IBC clean-up and unsecured retail risk weights to December 2026 monetary tightening."
        events={BANKING_TIMELINE_EVENTS}
      />

      {/* ── Verified Sources & API Availability ──────────────────── */}
      <section className="ep-section ep-section-tinted" id="bank-sources" aria-labelledby="bank-sources-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">Data Provenance</span>
            <h2 id="bank-sources-title">Official Sources &amp; API Availability</h2>
            <p>
              Every dataset below notes its real access method so users know what is live via REST
              API versus manually downloaded from official portals.
            </p>
          </div>

          <div className="ep-sources-table-wrap">
            <table className="ep-sources-table">
              <thead>
                <tr>
                  <th>Source</th>
                  <th>Coverage</th>
                  <th>Access Method</th>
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
