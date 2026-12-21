import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { ProductJourneyStage } from '../../types/api';

interface FollowTheProductProps {
  stages: ProductJourneyStage[];
}

export function FollowTheProduct({ stages }: FollowTheProductProps) {
  const [selectedStep, setSelectedStep] = useState<number>(stages[0]?.step ?? 1);
  const currentIdx = Math.max(
    0,
    stages.findIndex((s) => s.step === selectedStep),
  );
  const active = stages[currentIdx] ?? stages[0];

  if (!active) return null;

  return (
    <div className="visual-frame" style={{ margin: 0 }}>
      <div className="eyebrow" style={{ marginBottom: '0.85rem' }}>
        <span className="eyebrow-dot" aria-hidden="true" />
        Follow the Product · Interactive Journey ({stages.length} Stages)
      </div>

      <div className="journey-rail" role="tablist" aria-label="Product lifecycle journey">
        {stages.map((stage) => {
          const isSelected = stage.step === active.step;
          return (
            <button
              key={stage.step}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`journey-step-btn ${isSelected ? 'active' : ''}`}
              onClick={() => setSelectedStep(stage.step)}
            >
              <span className="mfg-step-circle">{String(stage.step).padStart(2, '0')}</span>
              <span className="journey-step-name">{stage.name}</span>
              <span className="journey-step-sub">{stage.short_label}</span>
            </button>
          );
        })}
      </div>

      <div className="vc-detail-box" role="tabpanel" aria-label={`Stage ${active.step}: ${active.name}`}>
        <div className="card-top-row" style={{ flexWrap: 'wrap', marginBottom: '0.65rem' }}>
          <h3 style={{ margin: 0, fontSize: '1.12rem' }}>
            {`Stage ${String(active.step).padStart(2, '0')} — ${active.name}`}
          </h3>
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            <button
              type="button"
              className="filter-chip"
              disabled={currentIdx === 0}
              onClick={() => currentIdx > 0 && setSelectedStep(stages[currentIdx - 1].step)}
              aria-label="Previous product stage"
            >
              <ArrowLeft size={13} aria-hidden="true" /> Prev
            </button>
            <button
              type="button"
              className="filter-chip"
              disabled={currentIdx >= stages.length - 1}
              onClick={() =>
                currentIdx < stages.length - 1 && setSelectedStep(stages[currentIdx + 1].step)
              }
              aria-label="Next product stage"
            >
              Next <ArrowRight size={13} aria-hidden="true" />
            </button>
          </div>
        </div>

        <p className="guide-lead" style={{ fontSize: '0.94rem', marginBottom: '0.85rem' }}>
          {active.what_happens}
        </p>

        <div className="two-col-grid" style={{ marginBottom: '0.85rem' }}>
          <div>
            <div className="eyebrow" style={{ marginBottom: '0.35rem' }}>
              Who participates
            </div>
            <ul className="clean-list" style={{ fontSize: '0.82rem' }}>
              {active.participants.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="eyebrow" style={{ marginBottom: '0.35rem' }}>
              Required inputs
            </div>
            <ul className="clean-list" style={{ fontSize: '0.82rem' }}>
              {active.inputs_required.map((inp) => (
                <li key={inp}>{inp}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="two-col-grid">
          <div className="barrier-qa-card">
            <h4>What determines cost &amp; quality</h4>
            <p>{active.cost_and_quality_drivers}</p>
          </div>
          <div className="barrier-qa-card">
            <h4>Where business value is created</h4>
            <p>{active.value_created}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
