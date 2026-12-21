import { useState } from 'react';
import { CheckCircle2, ChevronDown, Circle } from 'lucide-react';
import type { QuarterlyWatchItem } from '../../types/company';

interface QuarterlyChecklistProps {
  items: QuarterlyWatchItem[];
  nextReportingNote: string;
}

export function QuarterlyChecklist({
  items,
  nextReportingNote,
}: QuarterlyChecklistProps) {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  const toggleChecked = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const progressPct = items.length > 0 ? Math.round((checkedIds.length / items.length) * 100) : 0;

  return (
    <div className="checklist-shell">
      <div className="checklist-header">
        <div>
          <span className="eyebrow">Interactive Quarterly Monitoring</span>
          <p className="checklist-progress-text">
            {checkedIds.length} of {items.length} indicators reviewed ({progressPct}%)
          </p>
        </div>
        {checkedIds.length > 0 && (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setCheckedIds([])}
          >
            Reset checklist
          </button>
        )}
      </div>

      <div className="checklist-progress-bar" aria-hidden="true">
        <div style={{ width: `${progressPct}%` }} />
      </div>

      {nextReportingNote && (
        <p className="small-note" style={{ marginTop: '0.65rem', marginBottom: '1rem' }}>
          <strong>Reporting schedule note:</strong> {nextReportingNote}
        </p>
      )}

      <div className="checklist-items">
        {items.map((item) => {
          const isChecked = checkedIds.includes(item.id);
          const isOpen = openId === item.id;
          return (
            <div
              key={item.id}
              className={`checklist-card ${isChecked ? 'is-checked' : ''}`}
            >
              <div className="checklist-card-top">
                <button
                  type="button"
                  className="checklist-check-btn"
                  onClick={() => toggleChecked(item.id)}
                  aria-pressed={isChecked}
                  aria-label={`Mark ${item.indicator} as reviewed`}
                >
                  {isChecked ? (
                    <CheckCircle2 size={19} color="var(--brand-primary)" aria-hidden="true" />
                  ) : (
                    <Circle size={19} color="var(--text-muted)" aria-hidden="true" />
                  )}
                </button>
                <button
                  type="button"
                  className="checklist-toggle-btn"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                >
                  <span className="checklist-title">{item.indicator}</span>
                  <ChevronDown
                    size={16}
                    className={`checklist-chevron ${isOpen ? 'is-open' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {isOpen && (
                <div className="checklist-body">
                  <div className="checklist-detail-grid">
                    <div>
                      <span className="checklist-label">What it means</span>
                      <p>{item.what_it_means}</p>
                    </div>
                    <div>
                      <span className="checklist-label">Why it matters</span>
                      <p>{item.why_it_matters}</p>
                    </div>
                    <div className="signal-box is-good">
                      <span className="checklist-label">Improvement signal</span>
                      <p>{item.improvement_signal}</p>
                    </div>
                    <div className="signal-box is-warn">
                      <span className="checklist-label">Deterioration / watch-out</span>
                      <p>{item.deterioration_signal}</p>
                    </div>
                  </div>
                  <p className="checklist-source">
                    <strong>Where to find it:</strong> {item.where_to_find}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
