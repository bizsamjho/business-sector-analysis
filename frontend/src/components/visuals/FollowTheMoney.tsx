import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { MoneyFlowSection } from '../../types/api';

interface FollowTheMoneyProps {
  data: MoneyFlowSection;
}

export function FollowTheMoney({ data }: FollowTheMoneyProps) {
  const [selectedId, setSelectedId] = useState<string>(data.participants[0]?.id ?? '');
  const active = data.participants.find((p) => p.id === selectedId) ?? data.participants[0];

  if (!active) return null;

  return (
    <div className="visual-frame" style={{ margin: 0 }}>
      <div className="eyebrow" style={{ marginBottom: '0.6rem' }}>
        <span className="eyebrow-dot" aria-hidden="true" />
        Follow the Money · Commercial Ecosystem Flow
      </div>
      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '0.9rem' }}>
        {data.overview}
      </p>

      <div className="money-flow-grid" role="tablist" aria-label="Commercial participants">
        {data.participants.map((node, index) => {
          const isSelected = node.id === active.id;
          return (
            <div key={node.id} className="money-node-wrap">
              <button
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`money-node-btn ${isSelected ? 'active' : ''}`}
                onClick={() => setSelectedId(node.id)}
              >
                <span className="hierarchy-tier">{node.role}</span>
                <strong>{node.short_title}</strong>
              </button>
              {index < data.participants.length - 1 && (
                <ArrowRight size={14} className="money-arrow" aria-hidden="true" />
              )}
            </div>
          );
        })}
      </div>

      <div className="vc-detail-box" role="tabpanel" aria-label={active.short_title}>
        <div className="card-top-row" style={{ flexWrap: 'wrap', marginBottom: '0.65rem' }}>
          <h3 style={{ margin: 0, fontSize: '1.08rem' }}>{active.short_title}</h3>
          <span className="tag-chip">{active.role}</span>
        </div>

        <div className="money-qa-grid">
          <div className="barrier-qa-card">
            <h4>What they provide</h4>
            <p>{active.provides}</p>
          </div>
          <div className="barrier-qa-card">
            <h4>Who buys / sells to</h4>
            <p>{active.sells_to}</p>
          </div>
          <div className="barrier-qa-card">
            <h4>Who pays them</h4>
            <p>{active.paid_by}</p>
          </div>
          <div className="barrier-qa-card">
            <h4>Revenue drivers</h4>
            <p>{active.revenue_drivers}</p>
          </div>
          <div className="barrier-qa-card">
            <h4>Profitability drivers</h4>
            <p>{active.profitability_drivers}</p>
          </div>
          <div className="barrier-qa-card">
            <h4>Major costs &amp; risks</h4>
            <p>{active.major_costs_and_risks}</p>
          </div>
        </div>
      </div>

      <p className="visual-caption">{data.commercial_note}</p>
    </div>
  );
}
