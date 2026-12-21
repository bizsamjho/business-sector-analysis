import type { AudienceMode, CostItem, CostWeight } from '../../types/api';

const WEIGHT_LABELS: Record<CostWeight, string> = {
  high: 'Major driver (qualitative)',
  medium: 'Moderate driver (qualitative)',
  variable: 'Variable / project-dependent',
  low: 'Smaller driver (qualitative)',
};

interface CostStructureVisualProps {
  items: CostItem[];
  audience: AudienceMode;
}

export function CostStructureVisual({ items, audience }: CostStructureVisualProps) {
  return (
    <div className="visual-frame">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.5rem',
          marginBottom: '1rem',
        }}
      >
        <div className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Qualitative Cost Drivers (No Fabricated % Shares)
        </div>
        <span className="claim-badge claim-interpretation">Directional Profile</span>
      </div>

      <div className="cost-tier-list">
        {items.map((item) => (
          <div className="cost-tier-row" key={item.name}>
            <div className="cost-tier-head">
              <div>
                <strong style={{ fontSize: '0.92rem' }}>{item.name}</strong>{' '}
                <span className="tag-chip" style={{ marginLeft: '0.35rem' }}>
                  {item.category}
                </span>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--text-muted)',
                }}
              >
                {WEIGHT_LABELS[item.relative_importance]}
              </span>
            </div>

            <div className="cost-bar-track" aria-hidden="true">
              <div className={`cost-bar-fill ${item.relative_importance}`} />
            </div>

            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: '0 0 0.3rem' }}>
              {item.plain_explanation}
            </p>

            {audience === 'analyst' && (
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0 }}>
                <strong>Cost driver:</strong> {item.cost_driver}{' '}
                {item.volatility_note && <span>— {item.volatility_note}</span>}
              </p>
            )}
          </div>
        ))}
      </div>

      <p className="visual-caption">
        <strong>Why bar lengths are indicative, not percentages:</strong> Exact cost-to-sales ratios
        differ by voltage class, product mix, and accounting disclosure. This visual intentionally
        shows qualitative relative importance rather than inventing industry-wide percentages.
      </p>
    </div>
  );
}
