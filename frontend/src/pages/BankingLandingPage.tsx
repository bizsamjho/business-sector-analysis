import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ExternalLink,
  Landmark,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import {
  BankBalanceSheetVisual,
  BankingEcosystemMap,
  BankingHeroVisual,
  GlobalFinancialLinkMap,
} from '../components/sectors/BankingInteractiveMaps';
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
  BANK_SCENARIO_ARCHETYPES,
  BANKING_DATA_SOURCES,
  BANKING_INSTITUTIONS,
  BANKING_METRICS_DECODER,
  BANKING_TIMELINE_EVENTS,
  BANKING_VERIFIED_META,
  REVENUE_PILLARS,
} from '../data/bankingData';
import { FUNDING_GROUP_COMPARISON } from '../data/bankingIntelData';
import '../styles/energyPower.css';
import '../styles/globalIntel.css';
import '../styles/bankingIntel.css';

const reveal = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.38 },
};

export function BankingLandingPage() {
  return (
    <div className="ep-page bk-page">
      {/* ── Visual Editorial Hero ────────────────────────────────── */}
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
              Banking &amp; Financial Services · Interactive Visual Guide
            </span>
            <h1 id="bank-hero-title" className="ep-cinematic-title">
              Where Money Moves,<br />
              Trust Becomes a Business.
            </h1>
            <p className="ep-cinematic-lead">
              Explore Indian banking visually — click the ecosystem, stretch RBI repo rates, stress
              bad loans, and compare 9 major listed banks.
            </p>

            {/* Compact verified headline strip */}
            <div className="ep-hero-stats">
              <div>
                <strong>6.00%</strong>
                <span>RBI Repo Rate · Dec 2026</span>
              </div>
              <div>
                <strong>1.8%</strong>
                <span>Bad Loans (GNPA) · Mar 2026</span>
              </div>
              <div>
                <strong>17.7%</strong>
                <span>Safety Buffer (CRAR) · Mar 2026</span>
              </div>
              <div>
                <strong>~14.5%</strong>
                <span>Loan Growth YoY</span>
              </div>
            </div>

            <div className="ep-hero-actions">
              <a href="#bank-ecosystem" className="btn btn-primary">
                Start Exploring <ArrowRight size={15} aria-hidden="true" />
              </a>
              <a href="#bank-companies" className="btn btn-ghost">
                Compare 9 Banks
              </a>
            </div>
          </div>

          <BankingHeroVisual />
        </div>
      </section>

      {/* ── 1. Interactive Ecosystem Map ─────────────────────────── */}
      <motion.section {...reveal} className="ep-section" id="bank-ecosystem" aria-labelledby="bank-eco-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">01 · Interactive Map</span>
            <h2 id="bank-eco-title">Who Connects to Whom in Indian Banking</h2>
            <p>
              Select any participant to trace deposits, loans, NBFC funding, and RBI policy signals.
            </p>
          </div>
          <BankingEcosystemMap />

          <details className="ep-deep-note" style={{ marginTop: 16 }}>
            <summary>
              <ShieldCheck size={15} aria-hidden="true" /> Reference: 6 Core Regulators &amp; Revenue Engines
            </summary>
            <div className="ep-metrics-check-grid" style={{ marginTop: 12 }}>
              {BANKING_INSTITUTIONS.map((inst) => (
                <div key={inst.code} className="gi-panel">
                  <strong>{inst.code} — {inst.name}</strong>
                  <p style={{ margin: '4px 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{inst.note}</p>
                </div>
              ))}
              {REVENUE_PILLARS.map((p) => (
                <div key={p.label} className="gi-panel">
                  <strong>{p.label} ({p.typicalShare})</strong>
                  <p style={{ margin: '4px 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{p.summary}</p>
                </div>
              ))}
            </div>
          </details>
        </div>
      </motion.section>

      {/* ── 2. Interactive Balance Sheet X-Ray ───────────────────── */}
      <motion.section {...reveal} className="ep-section ep-section-tinted" id="bank-balance-sheet" aria-labelledby="bank-bs-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">02 · Visual X-Ray</span>
            <h2 id="bank-bs-title">Inside a Bank&apos;s Balance Sheet</h2>
            <p>
              Toggle PSB, Large Private, and Small Finance Bank models to see why funding mixes
              and loan shares produce very different margins.
            </p>
          </div>
          <BankBalanceSheetVisual />
        </div>
      </motion.section>

      {/* ── 3. Animated Money Pipeline & Profit Simulator ────────── */}
      <motion.section {...reveal} className="ep-section gi-section" id="bank-money" aria-labelledby="bank-money-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">03 · Interactive Simulator</span>
            <h2 id="bank-money-title">Follow ₹100 From Deposit to Profit</h2>
            <p>
              Move the sliders to watch CRR, SLR, lending spread, fees, opex, and credit costs
              reshape bank profitability in real time.
            </p>
          </div>
          <BankMoneyFlowDiagram />

          <details className="ep-deep-note" style={{ marginTop: 18 }}>
            <summary>
              <ShieldCheck size={15} aria-hidden="true" /> Compare Deposit &amp; CD Ratio Profiles (PSB vs Private vs SFB)
            </summary>
            <div className="ep-sources-table-wrap" style={{ marginTop: 12 }}>
              <table className="ep-sources-table">
                <thead>
                  <tr>
                    <th>Bank Group</th>
                    <th>Typical CASA</th>
                    <th>CD Ratio</th>
                    <th>Deposit Cost</th>
                    <th>Funding Risk</th>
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
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>
      </motion.section>

      {/* ── 4. Interactive RBI Repo-Rate Slider ──────────────────── */}
      <motion.section {...reveal} className="ep-section ep-section-tinted gi-section" id="bank-rbi" aria-labelledby="bank-rbi-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">04 · Policy Simulator</span>
            <h2 id="bank-rbi-title">Move the RBI Repo Rate, Watch Banks React</h2>
            <p>
              Anchored to December 2026 (6.00% Repo, SDF 5.75%, MSF 6.25%). See how fast-resetting
              loans and sticky deposits shift near-term NIMs unevenly.
            </p>
          </div>
          <RbiTransmissionChain />
        </div>
      </motion.section>

      {/* ── 5. Interactive NPA Lifecycle & Stress Slider ─────────── */}
      <motion.section {...reveal} className="ep-section" id="bank-npa" aria-labelledby="bank-npa-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">05 · Credit Risk Lab</span>
            <h2 id="bank-npa-title">From Healthy Loan to NPA Stress</h2>
            <p>
              Click any stage of the 90-day NPA clock, or drag GNPA up to see how bad loans hit
              credit costs, ROA, and capital cushion.
            </p>
          </div>
          <NpaLifecycleFlow />
        </div>
      </motion.section>

      {/* ── 6. Banking Pulse Historical Charts + Live API ────────── */}
      <motion.section {...reveal} className="ep-section ep-section-tinted" id="bank-pulse" aria-labelledby="bank-pulse-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">06 · Official History + Live API</span>
            <h2 id="bank-pulse-title">Banking Pulse Dashboard</h2>
            <p>
              Historical SCB asset quality (FY18–Mar 2026), credit vs. deposit growth, and RBI repo
              vs. 10Y G-Sec yield (2022–Dec 2026) paired with live World Bank macro data.
            </p>
          </div>
          <BankingPulseDashboard />
        </div>
      </motion.section>

      {/* ── 7. Interactive Sector Credit Exposure ────────────────── */}
      <motion.section {...reveal} className="ep-section" id="bank-credit" aria-labelledby="bank-credit-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">07 · Exposure Map</span>
            <h2 id="bank-credit-title">Which Industries Depend on Bank Loans?</h2>
            <p>
              Click any sector bar to see yields, exposed lenders, and how industry slowdowns turn
              into bank NPAs.
            </p>
          </div>
          <CreditExposureExplorer />
        </div>
      </motion.section>

      {/* ── 8. Global Financial Dependency Map ───────────────────── */}
      <motion.section {...reveal} className="ep-section ep-section-tinted" id="bank-global" aria-labelledby="bank-global-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">08 · Global Links</span>
            <h2 id="bank-global-title">How Global Finance Moves Indian Banks</h2>
            <p>
              Click any global corridor to trace how US Fed rates, Europe, Gulf oil, and global bond
              flows hit Indian bank margins and valuations.
            </p>
          </div>
          <GlobalFinancialLinkMap />
        </div>
      </motion.section>

      {/* ── 9. Interactive 9-Bank FY26 Research Studio ───────────── */}
      <motion.section {...reveal} className="ep-section" id="bank-companies" aria-labelledby="bank-companies-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">09 · Company Explorer · {BANKING_VERIFIED_META.bankResultsAsOf}</span>
            <h2 id="bank-companies-title">Compare 9 Major Listed Indian Banks</h2>
            <p>
              Filter by bank category, switch chart metrics, and click any bank for its visual FY26
              profile.
            </p>
          </div>
          <BankComparisonStudio />

          <details className="ep-deep-note" style={{ marginTop: 18 }}>
            <summary>
              <ShieldCheck size={15} aria-hidden="true" /> Cheat Sheet: 12 Banking Metrics &amp; Why P/B Replaces P/E
            </summary>
            <p style={{ margin: '10px 0 12px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              A bank&apos;s main raw material is money itself. When bad loans are low and profits are
              steady (around ₹1.5+ earned for every ₹100 of assets), investors are usually willing
              to pay a higher Price-to-Book (P/B) ratio — meaning more per rupee of net worth.
            </p>
            <div className="ep-metrics-check-grid">
              {BANKING_METRICS_DECODER.map((m) => (
                <div key={m.code} className="gi-panel">
                  <strong style={{ fontFamily: 'var(--font-mono)', color: 'var(--brand-primary)' }}>{m.code}</strong>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}> · {m.name}</span>
                  <p style={{ margin: '4px 0', fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>{m.formula}</p>
                  <p style={{ margin: 0, fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{m.why}</p>
                </div>
              ))}
            </div>
          </details>

          <div style={{ marginTop: 22 }}>
            <WhatIfScenarioSimulator
              id="bank-scenarios"
              eyebrow="Macro Stress Test"
              title="Banking What-If Scenario Simulator"
              subtitle="Test illustrative interest-rate, demand, and FX shocks across PSBs, private banks, and SFBs (not forecasts)."
              archetypes={BANK_SCENARIO_ARCHETYPES}
            />
          </div>
        </div>
      </motion.section>

      {/* ── 10. Timeline ─────────────────────────────────────────── */}
      <IndustryTimelineSection
        id="bank-timeline"
        eyebrow="10 · Industry History"
        title="Key Indian Banking Milestones (2016–2026)"
        subtitle="From IBC clean-up and the HDFC mega-merger to the 2025 rate-cut pivot and December 2026 calibrated tightening."
        events={BANKING_TIMELINE_EVENTS}
      />

      {/* ── Verified Sources & API Availability ──────────────────── */}
      <section className="ep-section ep-section-tinted" id="bank-sources" aria-labelledby="bank-sources-title">
        <div className="container">
          <div className="ep-section-head">
            <span className="ep-eyebrow">Data Provenance · Last Verified {BANKING_VERIFIED_META.lastVerifiedDate}</span>
            <h2 id="bank-sources-title">Official Sources &amp; API Availability</h2>
            <p>
              Live API feeds are kept strictly separate from dated RBI PDFs, UI downloads, and
              illustrative simulation assumptions.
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
              <TrendingUp size={15} aria-hidden="true" /> Energy &amp; Power
            </Link>
            <Link to="/sectors/automotive" className="btn btn-ghost">
              <TrendingUp size={15} aria-hidden="true" /> Automotive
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
