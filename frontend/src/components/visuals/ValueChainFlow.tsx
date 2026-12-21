import { useState } from 'react';
import type { AudienceMode, ValueChainStage } from '../../types/api';
import { ClaimBadge } from '../ui/ClaimBadge';

interface ValueChainFlowProps {
  stages: ValueChainStage[];
  audience: AudienceMode;
}

export function ValueChainFlow({ stages, audience }: ValueChainFlowProps) {
  const [selectedStep, setSelectedStep] = useState<number>(stages[0]?.step ?? 1);
  const activeStage = stages.find((s) => s.step === selectedStep) ?? stages[0];

  if (!activeStage) return null;

  const formatNum = (step: number) => String(step).padStart(2, '0');

  return (
    <div className="visual-frame">
      <div className="eyebrow" style={{ marginBottom: '0.75rem' }}>
        <span className="eyebrow-dot" aria-hidden="true" />
        Interactive Value Chain · Select a stage
      </div>

      <div className="value-chain-grid" role="tablist" aria-label="Industry value chain stages">
        {stages.map((stage) => {
          const isSelected = stage.step === activeStage.step;
          return (
            <button
              key={stage.step}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`vc-stage ${isSelected ? 'active' : ''}`}
              onClick={() => setSelectedStep(stage.step)}
            >
              <span className="vc-step-num">{`STAGE ${formatNum(stage.step)}`}</span>
              <span className="vc-name">{stage.name}</span>
              <span className="vc-plain-preview">{stage.plain_role}</span>
            </button>
          );
        })}
      </div>

      <div
        className="vc-detail-box"
        role="tabpanel"
        aria-label={`Stage ${activeStage.step}: ${activeStage.name}`}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.5rem',
            marginBottom: '0.75rem',
          }}
        >
          <h3 style={{ margin: 0, fontSize: '1.05rem', fontVariantNumeric: 'tabular-nums' }}>
            {`${formatNum(activeStage.step)}. ${activeStage.name}`}
          </h3>
          <ClaimBadge type={activeStage.claim_type} />
        </div>

        <p style={{ fontSize: '0.92rem', color: 'var(--text-primary)', marginBottom: '0.6rem' }}>
          {activeStage.plain_role}
        </p>

        {(audience === 'analyst' || activeStage.analyst_detail) && (
          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '0.85rem' }}>
            <strong>Deeper look:</strong> {activeStage.analyst_detail}
          </p>
        )}

        <div className="two-col-grid">
          <div>
            <div className="eyebrow" style={{ marginBottom: '0.4rem' }}>
              Key inputs / participants
            </div>
            <ul className="clean-list" style={{ fontSize: '0.82rem' }}>
              {activeStage.key_inputs_or_players.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="eyebrow" style={{ marginBottom: '0.4rem' }}>
              What drives value here
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: 0 }}>
              {activeStage.value_driver}
            </p>
          </div>
        </div>
      </div>

      <p className="visual-caption">
        <strong>Takeaway:</strong> Understanding where value concentrates across these four stages
        explains why raw-material lead times, utility approvals, and testing capacity can shape
        manufacturer profits just as much as sales volume.
      </p>
    </div>
  );
}
