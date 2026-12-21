import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { EcosystemParticipant } from '../../data/learnVisuals';

interface InteractiveEcosystemFlowProps {
  title: string;
  caption: string;
  participants: EcosystemParticipant[];
}

export function InteractiveEcosystemFlow({
  title,
  caption,
  participants,
}: InteractiveEcosystemFlowProps) {
  const [selectedId, setSelectedId] = useState(participants[2]?.id ?? participants[0]?.id ?? '');
  const active = participants.find((p) => p.id === selectedId) ?? participants[0];
  if (!active) return null;

  return (
    <figure className="lk-visual-card" aria-label={title}>
      <div className="lk-visual-head">
        <span className="eyebrow">{title}</span>
        <span className="claim-badge claim-fact">Interactive Ecosystem</span>
      </div>

      <div className="lk-eco-rail" role="tablist" aria-label="Supply chain participants">
        {participants.map((p, idx) => {
          const isSelected = p.id === active.id;
          return (
            <div key={p.id} className="lk-pf-step">
              <button
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`lk-pf-node ${isSelected ? 'is-active' : ''}`}
                onClick={() => setSelectedId(p.id)}
              >
                <span className="lk-pf-num mono-figure">{p.role}</span>
                <span className="lk-pf-label">{p.title}</span>
              </button>
              {idx < participants.length - 1 && (
                <span className="lk-pf-connector" aria-hidden="true">
                  <ArrowRight size={14} />
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className="lk-pf-inspector explorer-panel-in" key={active.id} role="tabpanel">
        <div className="lk-pf-inspector-head">
          <div>
            <span className="lk-pf-role-tag">{active.role}</span>
            <h3>{active.title}</h3>
          </div>
        </div>
        <div className="lk-pf-detail-grid">
          <div className="lk-pf-detail-box">
            <span className="lk-pf-box-label">Role in the chain</span>
            <p>{active.whatTheyDo}</p>
          </div>
          <div className="lk-pf-detail-box">
            <span className="lk-pf-box-label">How they earn money</span>
            <p>{active.howTheyEarn}</p>
          </div>
        </div>
        <div className="lk-pf-finance-note">
          <strong>Example:</strong> {active.example}
        </div>
      </div>

      <figcaption className="lk-visual-caption">{caption}</figcaption>
    </figure>
  );
}
