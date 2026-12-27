import { useState } from 'react';
import { ArrowDown, ArrowUp, ChevronRight, Landmark } from 'lucide-react';
import { NPA_STAGES } from '../../data/bankingData';

/** Interactive ₹100 Bank Unit-Economics & Money-Flow Simulator. */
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

  const pctBar = (val: number, max = 10) => `${Math.max(4, Math.min(100, (Math.abs(val) / max) * 100))}%`;

  return (
    <div className="gi-two-col">
      <div className="gi-panel">
        <div className="ep-calc-head">
          <Landmark size={17} aria-hidden="true" />
          <div>
            <strong>Interactive Bank Profit Simulator (per ₹100 Deposit)</strong>
            <span>Assumes 3% CRR (0% return) &amp; 18% SLR (~6.8% govt. bond yield)</span>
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
        <p className="gi-source-line">Illustrative calculation only — excludes corporate tax (~25% effective).</p>
      </div>

      <div className="gi-panel" style={{ justifyContent: 'space-between' }}>
        <div>
          <span className="gi-mini-label">Illustrative Waterfall per ₹100 Deposited</span>
          <div className="bk-waterfall">
            <div className="bk-wf-row">
              <span>Interest Earned (Loans + SLR)</span>
              <div className="bk-wf-track"><div className="bk-wf-fill is-pos" style={{ width: pctBar(interestEarned, 13) }} /></div>
              <strong>₹{interestEarned.toFixed(2)}</strong>
            </div>
            <div className="bk-wf-row">
              <span>Less: Interest Paid to Depositors</span>
              <div className="bk-wf-track"><div className="bk-wf-fill is-neg" style={{ width: pctBar(interestPaid, 13) }} /></div>
              <strong>− ₹{interestPaid.toFixed(2)}</strong>
            </div>
            <div className="bk-wf-row is-total">
              <span>Net Interest Income (NII / NIM)</span>
              <div className="bk-wf-track"><div className="bk-wf-fill is-mid" style={{ width: pctBar(nii, 13) }} /></div>
              <strong>₹{nii.toFixed(2)}</strong>
            </div>
            <div className="bk-wf-row">
              <span>Plus: Fee &amp; Treasury Income</span>
              <div className="bk-wf-track"><div className="bk-wf-fill is-pos" style={{ width: pctBar(feeIncomePct, 13) }} /></div>
              <strong>+ ₹{feeIncomePct.toFixed(2)}</strong>
            </div>
            <div className="bk-wf-row">
              <span>Less: Branch, Staff &amp; Tech Opex</span>
              <div className="bk-wf-track"><div className="bk-wf-fill is-neg" style={{ width: pctBar(opexPct, 13) }} /></div>
              <strong>− ₹{opexPct.toFixed(2)}</strong>
            </div>
            <div className="bk-wf-row">
              <span>Less: NPA Provisions (Credit Cost)</span>
              <div className="bk-wf-track"><div className="bk-wf-fill is-warn" style={{ width: pctBar(creditCostPct, 13) }} /></div>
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
  );
}

/** Interactive RBI Monetary Policy Rate Hike / Cut Transmission Chain. */
export function RbiTransmissionChain() {
  const [direction, setDirection] = useState<'hike' | 'cut'>('hike');
  const isHike = direction === 'hike';

  const steps = isHike
    ? [
        { label: 'RBI Hikes Repo Rate', detail: 'Example: +50 bps to 6.00% (Dec 2026 MPC).' },
        { label: 'EBLR Loans Reprice Fast', detail: 'Home & MSME floating loans jump almost immediately.' },
        { label: 'Deposit Rates Follow', detail: 'FDs reprice slower — boosting short-term NIMs.' },
        { label: 'Bond Prices Slip (MTM)', detail: '10Y G-Sec yields rise (e.g. ~7.27%), creating treasury drag.' },
        { label: 'Demand & Credit Watch', detail: 'Higher EMIs moderate borrowing & test weak borrowers.' },
      ]
    : [
        { label: 'RBI Cuts Repo Rate', detail: 'Lower policy rate eases liquidity across banks.' },
        { label: 'EBLR Yields Drop First', detail: 'Floating loans reset lower faster than fixed deposits.' },
        { label: 'Near-Term NIM Squeeze', detail: 'Spreads tighten briefly until FD costs fall too.' },
        { label: 'Bond Gains (Treasury)', detail: 'SLR govt. bond prices rise, boosting treasury profit.' },
        { label: 'Credit Demand Rebounds', detail: 'Cheaper EMIs boost housing, auto & corporate capex.' },
      ];

  const impactRows = isHike
    ? [
        { group: 'PSBs (SBI / BoB / Union)', impact: 'Positive near-term NIM', note: 'Low CD ratio & sticky rural CASA cushion deposit repricing.' },
        { group: 'Large Private (ICICI / Kotak / HDFC)', impact: 'Mixed to Positive', note: 'Fast EBLR resets help yields; deposit competition tempers upside.' },
        { group: 'Small Finance Banks (AU SFB)', impact: 'Near-term NIM Pressure', note: 'High term-deposit share & fixed-rate auto loans reprice slowly.' },
      ]
    : [
        { group: 'PSBs (SBI / BoB / Union)', impact: 'Treasury Gain, Lower NIM', note: 'Large G-Sec investment books gain mark-to-market value.' },
        { group: 'Large Private (ICICI / Kotak / HDFC)', impact: 'Short-term Squeeze', note: 'High EBLR loan mix resets down before retail FDs mature.' },
        { group: 'Small Finance Banks (AU SFB)', impact: 'Medium-term Tailwind', note: 'Lower wholesale/FD funding costs widen spreads on fixed loans.' },
      ];

  return (
    <div className="gi-chain-panel">
      <div className="gi-head" style={{ alignItems: 'center' }}>
        <div>
          <span className="gi-mini-label">Monetary Policy Transmission</span>
          <h3 style={{ margin: '2px 0 0', fontFamily: 'var(--font-serif)', fontSize: '1.35rem' }}>
            What happens when the RBI {isHike ? 'hikes' : 'cuts'} interest rates?
          </h3>
        </div>
        <div className="gi-pill-row" role="tablist" aria-label="RBI rate direction">
          <button
            type="button"
            role="tab"
            aria-selected={isHike}
            className={`gi-pill ${isHike ? 'is-active' : ''}`}
            onClick={() => setDirection('hike')}
          >
            <ArrowUp size={13} aria-hidden="true" /> Rate Hike
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isHike}
            className={`gi-pill ${!isHike ? 'is-active' : ''}`}
            onClick={() => setDirection('cut')}
          >
            <ArrowDown size={13} aria-hidden="true" /> Rate Cut
          </button>
        </div>
      </div>

      <div className="gi-domino-row">
        {steps.map((s, idx) => (
          <div key={s.label} className="gi-domino-wrap">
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
            <strong>{row.impact}</strong>
            <small>{row.note}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Interactive 5-Stage NPA Lifecycle Flow (zero shorthand border conflicts). */
export function NpaLifecycleFlow() {
  const [selectedStep, setSelectedStep] = useState(NPA_STAGES[2].step);
  const active = NPA_STAGES.find((s) => s.step === selectedStep) ?? NPA_STAGES[0];

  return (
    <div className="ep-ecosystem-canvas">
      <div className="ep-canvas-topbar">
        <span className="ep-canvas-badge">Asset Quality Lifecycle · Click any stage to inspect</span>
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
      <p className="gi-source-line" style={{ marginTop: 12 }}>
        <strong>Active stage ({active.name}):</strong> {active.meaning} High provisioning (PCR) cushions
        future profits and keeps net worth (Book Value) trustworthy.
      </p>
    </div>
  );
}
