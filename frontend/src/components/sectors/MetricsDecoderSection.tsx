import { useState } from 'react';
import { Calculator } from 'lucide-react';
import { POWER_METRICS_DECODER } from '../../data/energyDeepDiveData';

/** Interactive Power-Sector Metrics Decoder + Illustrative Plant Economics Calculator. */
export function MetricsDecoderSection() {
  const [selectedId, setSelectedId] = useState(POWER_METRICS_DECODER[0].id);
  const active =
    POWER_METRICS_DECODER.find((m) => m.id === selectedId) ?? POWER_METRICS_DECODER[0];

  // Illustrative plant economics simulator (plain math, clearly labeled ILLUSTRATIVE)
  const [capacityMw, setCapacityMw] = useState(100);
  const [plfPct, setPlfPct] = useState(24);
  const [tariff, setTariff] = useState(3.2);
  const [opexPct, setOpexPct] = useState(18);

  const annualMu = (capacityMw * 8760 * (plfPct / 100)) / 1000;
  // 1 MU (million kWh) × ₹/kWh ÷ 10 = ₹ Crore
  const annualRevenueCr = (annualMu * tariff) / 10;
  const ebitdaCr = annualRevenueCr * (1 - opexPct / 100);

  return (
    <section id="ep-metrics-lab" className="ep-section" aria-labelledby="ep-metrics-heading">
      <div className="ep-section-head">
        <div>
          <span className="ep-eyebrow">Metrics Decoder &amp; Interactive Economics</span>
          <h2 id="ep-metrics-heading">Speak the language of power-sector analysts</h2>
          <p className="ep-section-sub">
            Click any ratio to decode it in plain English, then play with the illustrative plant
            calculator to see how megawatts and tariffs become ₹ Crore revenue.
          </p>
        </div>
        <span className="claim-badge claim-assumption">Illustrative Calculator</span>
      </div>

      {/* 7 Industry Metric Pills */}
      <div className="ep-filter-pills" role="tablist" aria-label="Power sector financial and operating metrics">
        {POWER_METRICS_DECODER.map((metric) => (
          <button
            key={metric.id}
            type="button"
            role="tab"
            aria-selected={metric.id === selectedId}
            className={`ep-pill ${metric.id === selectedId ? 'is-active' : ''}`}
            onClick={() => setSelectedId(metric.id)}
          >
            {metric.shortCode} · {metric.unit}
          </button>
        ))}
      </div>

      <div className="ep-money-layout">
        <div className="ep-story-pillars" role="tabpanel" aria-label={`${active.name} explanation`}>
          <div className="ep-pillar-detail">
            <span className="ep-eyebrow">
              {active.shortCode} ({active.unit})
            </span>
            <h3>{active.name}</h3>
            <p>{active.plainMeaning}</p>
            <p className="ep-analogy-line">
              <strong>Formula:</strong> {active.formula}
            </p>
            <p className="ep-small-line">
              <strong>What good looks like:</strong> {active.goodSignal}
            </p>
            <p className="ep-small-line">
              <strong>Example:</strong> {active.example}
            </p>
          </div>
        </div>

        {/* Interactive Plant Revenue & EBITDA Calculator */}
        <div className="ep-calc-card">
          <div className="ep-calc-head">
            <Calculator size={17} aria-hidden="true" />
            <div>
              <strong>Illustrative Plant Revenue Simulator</strong>
              <span>See how MW, PLF/CUF, and tariff drive annual revenue</span>
            </div>
          </div>

          <div className="ep-sliders">
            <label className="ep-slider-row">
              <span>
                Plant Capacity <strong>{capacityMw} MW</strong>
              </span>
              <input
                type="range"
                min={50}
                max={1000}
                step={50}
                value={capacityMw}
                onChange={(e) => setCapacityMw(Number(e.target.value))}
              />
            </label>

            <label className="ep-slider-row">
              <span>
                PLF / CUF Utilisation <strong>{plfPct}%</strong>
              </span>
              <input
                type="range"
                min={15}
                max={85}
                step={1}
                value={plfPct}
                onChange={(e) => setPlfPct(Number(e.target.value))}
              />
            </label>

            <label className="ep-slider-row">
              <span>
                Tariff (Selling Price) <strong>₹{tariff.toFixed(1)} / kWh</strong>
              </span>
              <input
                type="range"
                min={2.0}
                max={7.0}
                step={0.1}
                value={tariff}
                onChange={(e) => setTariff(Number(e.target.value))}
              />
            </label>

            <label className="ep-slider-row">
              <span>
                Operating Cost % <strong>{opexPct}%</strong>
              </span>
              <input
                type="range"
                min={10}
                max={75}
                step={1}
                value={opexPct}
                onChange={(e) => setOpexPct(Number(e.target.value))}
              />
            </label>
          </div>

          <div className="ep-calc-outputs">
            <div>
              <span className="ep-mini-label">Annual Generation</span>
              <strong>{annualMu.toFixed(0)} MU</strong>
            </div>
            <div>
              <span className="ep-mini-label">Est. Revenue</span>
              <strong>₹{annualRevenueCr.toFixed(1)} Cr</strong>
            </div>
            <div className="is-highlight">
              <span className="ep-mini-label">Est. EBITDA</span>
              <strong>₹{ebitdaCr.toFixed(1)} Cr</strong>
            </div>
          </div>

          <p className="ep-source-line">
            Formula: MU = MW × 8,760 hrs × (PLF/100) ÷ 1,000. Revenue (₹ Cr) = MU × Tariff ÷ 10.
            Illustrative only — excludes taxes, debt interest &amp; depreciation.
          </p>
        </div>
      </div>
    </section>
  );
}
