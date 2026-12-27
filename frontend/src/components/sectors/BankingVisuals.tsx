import { useState } from 'react';
import { ChevronRight, Landmark } from 'lucide-react';
import { NPA_STAGES } from '../../data/bankingData';

/** Interactive ₹100 Bank Unit-Economics & Animated Money-Flow Pipeline Simulator. */
export function BankMoneyFlowDiagram() {
  const [depositRate, setDepositRate] = useState(5.5);
  const [lendingRate, setLendingRate] = useState(9.2);
  const [feeIncomePct, setFeeIncomePct] = useState(1.1);
  const [opexPct, setOpexPct] = useState(1.8);
  const [creditCostPct, setCreditCostPct] = useState(0.5);

  // Simplified ₹100 deposit model accounting for 3% CRR + 18% SLR
  const loanableRs = 79; // ₹100 - ₹3 CRR - ₹18 SLR
  const slrYield = 6.8; // illustrative govt. bond yield
  const interestEarned = (loanableRs * (lendingRate / 100)) + (18 * (slrYield / 100));
  const interestPaid = 100 * (depositRate / 100);
  const nii = interestEarned - interestPaid;
  const totalRevenue = nii + feeIncomePct;
  const ppop = totalRevenue - opexPct;
  const netBeforeTax = ppop - creditCostPct;

  const pctBar = (val: number, max = 13) =>
    `${Math.max(4, Math.min(100, (Math.abs(val) / max) * 100))}%`;

  return (
    <div className="bk-sim-wrap">
      {/* Clean Connected Process Strip (subtle dividers, zero arrow spam, tabular-nums prevent shifts) */}
      <div className="bk-pipe-strip" aria-label="Live money pipeline per ₹100 deposit">
        <div className="bk-pipe-node">
          <span className="ep-kpi-label">01 · Deposits</span>
          <strong style={{ fontVariantNumeric: 'tabular-nums' }}>₹100.00</strong>
          <small>Savers → Bank · {depositRate.toFixed(1)}%</small>
        </div>
        <div className="bk-pipe-node">
          <span className="ep-kpi-label">02 · CRR (RBI)</span>
          <strong style={{ fontVariantNumeric: 'tabular-nums' }}>₹3.00</strong>
          <small>Zero interest · Reserve</small>
        </div>
        <div className="bk-pipe-node">
          <span className="ep-kpi-label">03 · SLR (G-Secs)</span>
          <strong style={{ fontVariantNumeric: 'tabular-nums' }}>₹18.00</strong>
          <small>Govt. bonds · {slrYield}%</small>
        </div>
        <div className="bk-pipe-node is-accent">
          <span className="ep-kpi-label">04 · Lending Pool</span>
          <strong style={{ fontVariantNumeric: 'tabular-nums' }}>₹79.00</strong>
          <small>Earns {lendingRate.toFixed(1)}%</small>
        </div>
        <div className={`bk-pipe-node ${netBeforeTax >= 1.2 ? 'is-accent' : 'is-risk'}`}>
          <span className="ep-kpi-label">05 · Pre-Tax Profit</span>
          <strong style={{ fontVariantNumeric: 'tabular-nums' }}>₹{netBeforeTax.toFixed(2)}</strong>
          <small>After opex &amp; credit cost</small>
        </div>
      </div>

      <div className="gi-two-col">
        <div className="gi-panel">
          <div className="ep-calc-head">
            <Landmark size={17} aria-hidden="true" />
            <div>
              <strong>Interactive Bank Profit Simulator (per ₹100 Deposit)</strong>
              <span>Drag sliders to watch the pipeline &amp; waterfall recalculate live</span>
            </div>
          </div>

          <div className="ep-sliders">
            <label className="ep-slider-row">
              <span>Avg. Deposit Cost (blended CASA + FD) <strong>{depositRate.toFixed(1)}%</strong></span>
              <input type="range" min={3.0} max={7.5} step={0.1} value={depositRate} onChange={(e) => setDepositRate(Number(e.target.value))} />
            </label>
            <label className="ep-slider-row">
              <span>Avg. Loan Yield <strong>{lendingRate.toFixed(1)}%</strong></span>
              <input type="range" min={7.0} max={14.0} step={0.1} value={lendingRate} onChange={(e) => setLendingRate(Number(e.target.value))} />
            </label>
            <label className="ep-slider-row">
              <span>Fee, Commission &amp; Treasury Income <strong>{feeIncomePct.toFixed(1)}%</strong></span>
              <input type="range" min={0.2} max={3.0} step={0.1} value={feeIncomePct} onChange={(e) => setFeeIncomePct(Number(e.target.value))} />
            </label>
            <label className="ep-slider-row">
              <span>Operating Expenses (% of assets) <strong>{opexPct.toFixed(1)}%</strong></span>
              <input type="range" min={1.0} max={4.0} step={0.1} value={opexPct} onChange={(e) => setOpexPct(Number(e.target.value))} />
            </label>
            <label className="ep-slider-row">
              <span>Credit Cost / NPA Provisions <strong>{creditCostPct.toFixed(1)}%</strong></span>
              <input type="range" min={0.1} max={3.0} step={0.1} value={creditCostPct} onChange={(e) => setCreditCostPct(Number(e.target.value))} />
            </label>
          </div>
          <p className="gi-source-line">Illustrative assumptions only — excludes corporate tax (~25% effective).</p>
        </div>

        <div className="gi-panel" style={{ justifyContent: 'space-between' }}>
          <div>
            <span className="gi-mini-label">Illustrative Profit Waterfall per ₹100 Deposited</span>
            <div className="bk-waterfall">
              <div className="bk-wf-row">
                <span>Interest Earned (Loans + SLR)</span>
                <div className="bk-wf-track"><div className="bk-wf-fill is-pos" style={{ width: pctBar(interestEarned) }} /></div>
                <strong>₹{interestEarned.toFixed(2)}</strong>
              </div>
              <div className="bk-wf-row">
                <span>Less: Interest Paid to Depositors</span>
                <div className="bk-wf-track"><div className="bk-wf-fill is-neg" style={{ width: pctBar(interestPaid) }} /></div>
                <strong>− ₹{interestPaid.toFixed(2)}</strong>
              </div>
              <div className="bk-wf-row is-total">
                <span>Net Interest Income (NII / NIM)</span>
                <div className="bk-wf-track"><div className="bk-wf-fill is-mid" style={{ width: pctBar(nii) }} /></div>
                <strong>₹{nii.toFixed(2)}</strong>
              </div>
              <div className="bk-wf-row">
                <span>Plus: Fee &amp; Treasury Income</span>
                <div className="bk-wf-track"><div className="bk-wf-fill is-pos" style={{ width: pctBar(feeIncomePct) }} /></div>
                <strong>+ ₹{feeIncomePct.toFixed(2)}</strong>
              </div>
              <div className="bk-wf-row">
                <span>Less: Branch, Staff &amp; Tech Opex</span>
                <div className="bk-wf-track"><div className="bk-wf-fill is-neg" style={{ width: pctBar(opexPct) }} /></div>
                <strong>− ₹{opexPct.toFixed(2)}</strong>
              </div>
              <div className="bk-wf-row">
                <span>Less: NPA Provisions (Credit Cost)</span>
                <div className="bk-wf-track"><div className="bk-wf-fill is-warn" style={{ width: pctBar(creditCostPct) }} /></div>
                <strong>− ₹{creditCostPct.toFixed(2)}</strong>
              </div>
            </div>
          </div>

          <div className="bk-sim-summary">
            <div>
              <span className="ep-kpi-label">PPOP (Before Provisions)</span>
              <strong>₹{ppop.toFixed(2)}</strong>
            </div>
            <div>
              <span className="ep-kpi-label">Pre-Tax Profit (ROA Proxy)</span>
              <strong style={{ color: netBeforeTax >= 1.2 ? 'var(--brand-primary)' : 'var(--status-danger-text)' }}>
                ₹{netBeforeTax.toFixed(2)} ({netBeforeTax.toFixed(2)}%)
              </strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Interactive RBI Repo-Rate Slider & Transmission Simulator (default: Dec 2026 6.00%). */
export function RbiTransmissionChain() {
  const BASE_REPO = 6.0;
  const [repo, setRepo] = useState(BASE_REPO);
  const deltaBps = Math.round((repo - BASE_REPO) * 100);
  const isHike = deltaBps >= 0;

  // Illustrative transmission sensitivities relative to Dec 2026 6.00% baseline
  const eblrHomeRate = 8.95 + (repo - BASE_REPO) * 0.95;
  const fd1YRate = 6.8 + (repo - BASE_REPO) * 0.55;
  const gsec10Y = 7.27 + (repo - BASE_REPO) * 0.45;
  const emiDeltaPct = (repo - BASE_REPO) * 6.5;

  const impactRows = [
    {
      group: 'PSBs (SBI / BoB / Union)',
      nimBps: Math.round(deltaBps * 0.22),
      note: 'Sticky rural CASA cushions deposits; large G-Sec book gains if rates drop.',
    },
    {
      group: 'Large Private (ICICI / Kotak / HDFC)',
      nimBps: Math.round(deltaBps * 0.14),
      note: 'High EBLR loan mix resets quickly; FD competition tempers upside.',
    },
    {
      group: 'Small Finance Banks (AU SFB)',
      nimBps: Math.round(deltaBps * -0.24),
      note: 'Higher term-deposit share & fixed loans make SFBs benefit most from cuts.',
    },
  ];

  const steps = isHike
    ? [
        { label: `Repo ${repo.toFixed(2)}%`, detail: `${deltaBps === 0 ? 'Dec 2026 baseline' : `+${deltaBps} bps tightening`}` },
        { label: `EBLR ~${eblrHomeRate.toFixed(2)}%`, detail: 'Floating loans reprice almost immediately.' },
        { label: `1Y FD ~${fd1YRate.toFixed(2)}%`, detail: 'Deposits lag — aiding short-term spreads.' },
        { label: `10Y G-Sec ~${gsec10Y.toFixed(2)}%`, detail: 'Higher yields weigh on bond MTM value.' },
        { label: 'Demand Moderates', detail: 'Higher EMIs test stretched borrowers.' },
      ]
    : [
        { label: `Repo ${repo.toFixed(2)}%`, detail: `${deltaBps} bps easing cycle` },
        { label: `EBLR ~${eblrHomeRate.toFixed(2)}%`, detail: 'Floating yields fall faster than FDs.' },
        { label: `1Y FD ~${fd1YRate.toFixed(2)}%`, detail: 'Sticky FDs create near-term NIM lag.' },
        { label: `10Y G-Sec ~${gsec10Y.toFixed(2)}%`, detail: 'Lower yields boost SLR bond MTM gains.' },
        { label: 'Credit Rebounds', detail: 'Lower EMIs lift housing & auto demand.' },
      ];

  return (
    <div className="gi-chain-panel">
      <div className="gi-head" style={{ alignItems: 'center' }}>
        <div>
          <span className="gi-mini-label">Interactive RBI Repo-Rate Simulator</span>
          <h3 style={{ margin: '2px 0 0', fontFamily: 'var(--font-serif)', fontSize: '1.35rem' }}>
            Drag the Repo Rate: {repo.toFixed(2)}%{' '}
            <span style={{ fontSize: '0.9rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
              ({deltaBps > 0 ? `+${deltaBps}` : deltaBps} bps vs Dec 2026)
            </span>
          </h3>
        </div>
        <div className="gi-pill-row" role="tablist" aria-label="RBI rate presets">
          <button type="button" role="tab" aria-selected={repo === 5.25} className={`gi-pill ${repo === 5.25 ? 'is-active' : ''}`} onClick={() => setRepo(5.25)}>
            Rate Cut (5.25%)
          </button>
          <button type="button" role="tab" aria-selected={repo === 6.0} className={`gi-pill ${repo === 6.0 ? 'is-active' : ''}`} onClick={() => setRepo(6.0)}>
            Current (6.00%)
          </button>
          <button type="button" role="tab" aria-selected={repo === 6.75} className={`gi-pill ${repo === 6.75 ? 'is-active' : ''}`} onClick={() => setRepo(6.75)}>
            Rate Hike (6.75%)
          </button>
        </div>
      </div>

      <label className="ep-slider-row" style={{ marginTop: 4 }}>
        <span>
          RBI Policy Repo Rate <strong>{repo.toFixed(2)}%</strong> · Est. EMI shift:{' '}
          <strong>{emiDeltaPct >= 0 ? `+${emiDeltaPct.toFixed(1)}` : emiDeltaPct.toFixed(1)}%</strong>
        </span>
        <input
          type="range"
          min={4.0}
          max={7.5}
          step={0.25}
          value={repo}
          onChange={(e) => setRepo(Number(e.target.value))}
          aria-label="Adjust RBI Repo Rate"
        />
      </label>

      <div className="gi-domino-row">
        {steps.map((s, idx) => (
          <div key={idx} className="gi-domino-wrap">
            <div className={`gi-domino ${idx === steps.length - 1 ? 'is-final' : ''}`}>
              <span className="gi-domino-num">0{idx + 1}</span>
              <strong>{s.label}</strong>
              <p>{s.detail}</p>
            </div>
            {idx < steps.length - 1 && (
              <ChevronRight className="gi-domino-arrow" size={16} aria-hidden="true" />
            )}
          </div>
        ))}
      </div>

      <div className="bk-impact-strip">
        {impactRows.map((row) => (
          <div key={row.group} className="bk-impact-cell">
            <span className="ep-kpi-label">{row.group}</span>
            <strong style={{ color: row.nimBps > 0 ? 'var(--brand-primary)' : row.nimBps < 0 ? 'var(--status-danger-text)' : 'var(--text-primary)' }}>
              {row.nimBps > 0 ? `+${row.nimBps}` : row.nimBps} bps near-term NIM
            </strong>
            <small>{row.note}</small>
          </div>
        ))}
      </div>
      <p className="gi-source-line">Illustrative sensitivity model anchored to Dec 2026 RBI Repo (6.00%) — not a bank forecast.</p>
    </div>
  );
}

/** Interactive 5-Stage NPA Lifecycle + NPA Stress Impact Slider. */
export function NpaLifecycleFlow() {
  const [selectedStep, setSelectedStep] = useState(NPA_STAGES[2].step);
  const [gnpaSim, setGnpaSim] = useState(1.8);
  const active = NPA_STAGES.find((s) => s.step === selectedStep) ?? NPA_STAGES[0];

  // Illustrative stress impact on bank earnings & capital relative to Mar 2026 1.8% GNPA
  const extraGnpa = Math.max(0, gnpaSim - 1.8);
  const estCreditCost = 0.5 + extraGnpa * 0.42;
  const estRoa = Math.max(-0.8, 1.35 - extraGnpa * 0.34);
  const estCrar = Math.max(9.5, 17.7 - extraGnpa * 0.58);

  return (
    <div className="ep-ecosystem-canvas">
      <div className="ep-canvas-topbar" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
        <span className="ep-canvas-badge">Stages 01–03: Loan Classification</span>
        <span className="ep-canvas-badge">Stages 04–05: Bank Action &amp; Recovery</span>
      </div>
      <div className="gi-domino-row">
        {NPA_STAGES.map((stage) => {
          const isAct = stage.step === selectedStep;
          const sideColor = isAct ? stage.color : 'var(--border-subtle)';
          return (
            <button
              key={stage.step}
              type="button"
              onClick={() => setSelectedStep(stage.step)}
              aria-pressed={isAct}
              className="gi-domino"
              style={{
                textAlign: 'left',
                cursor: 'pointer',
                borderTopWidth: '3px',
                borderTopStyle: 'solid',
                borderTopColor: stage.color,
                borderRightWidth: '1px',
                borderRightStyle: 'solid',
                borderRightColor: sideColor,
                borderBottomWidth: '1px',
                borderBottomStyle: 'solid',
                borderBottomColor: sideColor,
                borderLeftWidth: '1px',
                borderLeftStyle: 'solid',
                borderLeftColor: sideColor,
                background: isAct ? 'var(--bg-tinted)' : 'var(--bg-subtle)',
              }}
            >
              <span className="gi-domino-num" style={{ color: stage.color }}>
                {stage.step} · {stage.days}
              </span>
              <strong>{stage.name}</strong>
              <p>{stage.meaning}</p>
            </button>
          );
        })}
      </div>

      {/* Interactive NPA Stress Impact Bar */}
      <div className="bk-stress-bar">
        <label className="ep-slider-row">
          <span>
            Simulate System GNPA Stress <strong>{gnpaSim.toFixed(1)}%</strong>{' '}
            <small style={{ color: 'var(--text-muted)' }}>(Mar 2026 actual: 1.8%)</small>
          </span>
          <input
            type="range"
            min={1.5}
            max={8.0}
            step={0.1}
            value={gnpaSim}
            onChange={(e) => setGnpaSim(Number(e.target.value))}
            aria-label="Simulate GNPA Stress Ratio"
          />
        </label>
        <div className="bk-stress-metrics">
          <div>
            <span className="ep-kpi-label">Est. Credit Cost</span>
            <strong>{estCreditCost.toFixed(2)}%</strong>
          </div>
          <div>
            <span className="ep-kpi-label">Est. System ROA</span>
            <strong style={{ color: estRoa >= 1 ? 'var(--brand-primary)' : 'var(--status-danger-text)' }}>
              {estRoa.toFixed(2)}%
            </strong>
          </div>
          <div>
            <span className="ep-kpi-label">Est. CRAR Cushion</span>
            <strong>{estCrar.toFixed(1)}%</strong>
          </div>
        </div>
      </div>

      <p className="gi-source-line" style={{ marginTop: 10 }}>
        <strong>Active stage ({active.name}):</strong> {active.meaning} Stress outputs are illustrative sensitivity estimates anchored to Mar 2026 RBI FSR (GNPA 1.8%, CRAR 17.7%).
      </p>
    </div>
  );
}
