import { useState } from 'react';
import { ArrowDown, ArrowUp, ChevronRight, Landmark } from 'lucide-react';
import { NPA_STAGES } from '../../data/bankingData';

/** Interactive ₹100 Bank Unit-Economics & Money-Flow Simulator. */
export function BankMoneyFlowDiagram() {
  const [depositRate, setDepositRate] = useState(5.5);
  const [lendingRate, setLendingRate] = useState(9.2);
  const [opexPct, setOpexPct] = useState(1.8);
  const [creditCostPct, setCreditCostPct] = useState(0.5);

  // Simplified ₹100 deposit model accounting for 3% CRR + 18% SLR
  const loanableRs = 79; // ₹100 - ₹3 CRR - ₹18 SLR
  const slrYield = 6.8; // illustrative govt. bond yield
  const interestEarned = (loanableRs * (lendingRate / 100)) + (18 * (slrYield / 100));
  const interestPaid = 100 * (depositRate / 100);
  const nii = interestEarned - interestPaid;
  const ppop = nii - opexPct;
  const netBeforeTax = ppop - creditCostPct;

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
            <span>Operating Expenses (% of assets) <strong>{opexPct.toFixed(1)}%</strong></span>
            <input type="range" min={1.0} max={4.0} step={0.1} value={opexPct} onChange={(e) => setOpexPct(Number(e.target.value))} />
          </label>
          <label className="ep-slider-row">
            <span>Credit Cost / NPA Provisions <strong>{creditCostPct.toFixed(1)}%</strong></span>
            <input type="range" min={0.1} max={3.0} step={0.1} value={creditCostPct} onChange={(e) => setCreditCostPct(Number(e.target.value))} />
          </label>
        </div>
        <p className="gi-source-line">Illustrative calculation only — excludes fee income &amp; corporate taxes.</p>
      </div>

      <div className="gi-panel" style={{ justifyContent: 'space-between' }}>
        <span className="gi-mini-label">Money Flow per ₹100 Deposited</span>
        <div className="gi-domino-row" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
          <div className="gi-domino">
            <span className="gi-domino-num">STEP 01 · INTEREST IN</span>
            <strong>₹{interestEarned.toFixed(2)}</strong>
            <p>₹79 lent @ {lendingRate.toFixed(1)}% + ₹18 SLR @ {slrYield}%</p>
          </div>
          <div className="gi-domino">
            <span className="gi-domino-num">STEP 02 · INTEREST PAID</span>
            <strong>− ₹{interestPaid.toFixed(2)}</strong>
            <p>Paid to depositors on ₹100 @ {depositRate.toFixed(1)}%</p>
          </div>
          <div className="gi-domino">
            <span className="gi-domino-num">STEP 03 · NII / NIM</span>
            <strong>₹{nii.toFixed(2)} ({nii.toFixed(2)}%)</strong>
            <p>Core spread before branch, staff &amp; tech costs</p>
          </div>
          <div className={`gi-domino ${netBeforeTax >= 1.2 ? 'is-final' : ''}`}>
            <span className="gi-domino-num">STEP 04 · PRE-TAX PROFIT</span>
            <strong>₹{netBeforeTax.toFixed(2)}</strong>
            <p>After ₹{opexPct.toFixed(1)} opex &amp; ₹{creditCostPct.toFixed(1)} provisions</p>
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
        { label: 'Loan Demand Moderates', detail: 'Higher EMIs slow home, car & capex borrowing.' },
        { label: 'Asset Quality Watch', detail: 'Stressed borrowers feel higher debt-service burden.' },
      ]
    : [
        { label: 'RBI Cuts Repo Rate', detail: 'Lower policy rate eases liquidity across banks.' },
        { label: 'EBLR Yields Drop First', detail: 'Floating loans reset lower faster than fixed deposits.' },
        { label: 'Near-Term NIM Squeeze', detail: 'Spreads tighten briefly until FD costs fall too.' },
        { label: 'Credit Demand Rebounds', detail: 'Cheaper EMIs boost housing, auto & corporate capex.' },
        { label: 'Bond Gains (Treasury)', detail: 'SLR govt. bond prices rise, boosting treasury profit.' },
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
    </div>
  );
}

/** Interactive 5-Stage NPA Lifecycle Flow. */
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
                borderColor: isAct ? stage.color : 'var(--border-subtle)',
                borderTopColor: stage.color,
                borderTopWidth: '3px',
                borderTopStyle: 'solid',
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
