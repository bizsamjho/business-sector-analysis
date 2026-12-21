import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { ProcessStageConfig } from '../../data/learnVisuals';

interface ProcessFlowDiagramProps {
  title: string;
  caption: string;
  badge?: string;
  stages: ProcessStageConfig[];
  initialStageId?: string;
}

export function ProcessFlowDiagram({
  title,
  caption,
  badge = 'Interactive Flow',
  stages,
  initialStageId,
}: ProcessFlowDiagramProps) {
  const defaultIdx = initialStageId
    ? Math.max(
        0,
        stages.findIndex((s) => s.id === initialStageId),
      )
    : 0;
  const [activeIndex, setActiveIndex] = useState(defaultIdx);
  const active = stages[activeIndex] ?? stages[0];

  if (!active) return null;

  return (
    <figure className="lk-visual-card" aria-label={title}>
      <div className="lk-visual-head">
        <span className="eyebrow">{title}</span>
        <span className="claim-badge claim-fact">{badge}</span>
      </div>

      {/* Connected Interactive Stage Rail */}
      <div className="lk-pf-rail" role="tablist" aria-label={`${title} stages`}>
        {stages.map((stage, idx) => {
          const isSelected = idx === activeIndex;
          const isReached = idx < activeIndex;
          return (
            <div key={stage.id} className="lk-pf-step">
              <button
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`lk-pf-node ${isSelected ? 'is-active' : ''} ${isReached ? 'is-reached' : ''}`}
                onClick={() => setActiveIndex(idx)}
              >
                <span className="lk-pf-num mono-figure">{String(idx + 1).padStart(2, '0')}</span>
                <span className="lk-pf-label">{stage.label}</span>
                <span className="lk-pf-sub">{stage.shortDesc}</span>
              </button>
              {idx < stages.length - 1 && (
                <span
                  className={`lk-pf-connector ${idx < activeIndex ? 'is-lit' : ''}`}
                  aria-hidden="true"
                >
                  <ArrowRight size={14} />
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Live Selected Stage Inspector */}
      <div
        className="lk-pf-inspector explorer-panel-in"
        key={active.id}
        role="tabpanel"
        aria-label={active.label}
      >
        <div className="lk-pf-inspector-head">
          <div>
            <span className="lk-pf-role-tag">{active.roleTag}</span>
            <h3>
              {activeIndex + 1}. {active.label}
            </h3>
          </div>
          <div className="lk-pf-nav-btns">
            <button
              type="button"
              className="filter-chip"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              aria-label="Previous stage"
            >
              <ArrowLeft size={13} aria-hidden="true" /> Prev
            </button>
            <button
              type="button"
              className="filter-chip"
              disabled={activeIndex === stages.length - 1}
              onClick={() => setActiveIndex((i) => Math.min(stages.length - 1, i + 1))}
              aria-label="Next stage"
            >
              Next <ArrowRight size={13} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="lk-pf-detail-grid">
          <div className="lk-pf-detail-box">
            <span className="lk-pf-box-label">What happens here</span>
            <p>{active.whatHappens}</p>
          </div>
          <div className="lk-pf-detail-box">
            <span className="lk-pf-box-label">Why it is important</span>
            <p>{active.whyImportant}</p>
          </div>
          <div className="lk-pf-detail-box is-example">
            <span className="lk-pf-box-label">Everyday example</span>
            <p>{active.everydayExample}</p>
          </div>
          <div className="lk-pf-detail-box is-example">
            <span className="lk-pf-box-label">Industry example</span>
            <p>{active.industryExample}</p>
          </div>
        </div>

        {active.financialRole && (
          <div className="lk-pf-finance-note">
            <strong>Financial link:</strong> {active.financialRole}
          </div>
        )}
      </div>

      <figcaption className="lk-visual-caption">{caption}</figcaption>
    </figure>
  );
}
