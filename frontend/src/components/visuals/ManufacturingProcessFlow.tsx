import { useState } from 'react';
import type { AudienceMode, ManufacturingStage, TestComparisonItem } from '../../types/api';

interface ManufacturingProcessFlowProps {
  stages: ManufacturingStage[];
  tests: TestComparisonItem[];
  audience: AudienceMode;
}

export function ManufacturingProcessFlow({
  stages,
  tests,
  audience,
}: ManufacturingProcessFlowProps) {
  const [selectedStep, setSelectedStep] = useState<number>(stages[0]?.step ?? 1);
  const [testFilter, setTestFilter] = useState<'all' | 'routine' | 'type'>('all');

  const active = stages.find((s) => s.step === selectedStep) ?? stages[0];
  const filteredTests =
    testFilter === 'all' ? tests : tests.filter((item) => item.category === testFilter);

  if (!active) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
      <div className="visual-frame" style={{ margin: 0 }}>
        <div className="eyebrow" style={{ marginBottom: '0.85rem' }}>
          <span className="eyebrow-dot" aria-hidden="true" />
          {stages.length}-Step Factory Process Flow · Select any step
        </div>

        <div className="mfg-stepper mfg-stepper-9" role="tablist" aria-label="Manufacturing process steps">
          {stages.map((stage) => {
            const isSelected = stage.step === active.step;
            return (
              <button
                key={stage.step}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`mfg-step-btn ${isSelected ? 'active' : ''}`}
                onClick={() => setSelectedStep(stage.step)}
              >
                <span className="mfg-step-circle">{String(stage.step).padStart(2, '0')}</span>
                <span className="mfg-step-label">{stage.name}</span>
              </button>
            );
          })}
        </div>

        <div className="vc-detail-box" role="tabpanel" aria-label={`Step ${active.step}: ${active.name}`}>
          <div className="card-top-row" style={{ flexWrap: 'wrap', marginBottom: '0.65rem' }}>
            <h3 style={{ margin: 0, fontSize: '1.08rem' }}>
              {`Step ${String(active.step).padStart(2, '0')}: ${active.name}`}
            </h3>
            <span className="tag-chip" style={{ whiteSpace: 'normal' }}>
              {active.quality_check}
            </span>
          </div>

          <p style={{ fontSize: '0.92rem', color: 'var(--text-primary)', marginBottom: '0.55rem' }}>
            {active.plain_explanation}
          </p>

          <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
            <strong>Technical process:</strong> {active.technical_detail}
          </p>

          {audience === 'analyst' && active.bottleneck_note && (
            <div className="guide-callout amber" style={{ margin: '0.65rem 0 0', padding: '0.65rem 0.85rem' }}>
              <strong>Capacity / bottleneck watch:</strong> {active.bottleneck_note}
            </div>
          )}
        </div>
      </div>

      {tests.length > 0 && (
        <div className="visual-frame" style={{ margin: 0 }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '0.85rem',
            }}
          >
            <div className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Routine vs. Type Tests (IS 1180 / IS 2026)
            </div>
            <div className="chip-filters" style={{ marginBottom: 0 }} role="group" aria-label="Filter test category">
              {[
                { id: 'all', label: 'All Tests' },
                { id: 'routine', label: 'Routine (Every Unit)' },
                { id: 'type', label: 'Type (Prototype)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`filter-chip ${testFilter === opt.id ? 'active' : ''}`}
                  aria-pressed={testFilter === opt.id}
                  onClick={() => setTestFilter(opt.id as 'all' | 'routine' | 'type')}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Test</th>
                  <th>Category</th>
                  <th>Frequency</th>
                  <th>{audience === 'analyst' ? 'Engineering Purpose' : 'Plain Meaning'}</th>
                </tr>
              </thead>
              <tbody>
                {filteredTests.map((t) => (
                  <tr key={t.name}>
                    <td>
                      <strong>{t.name}</strong>
                    </td>
                    <td>
                      <span className={`claim-badge ${t.category === 'routine' ? 'claim-fact' : 'claim-interpretation'}`}>
                        {t.category === 'routine' ? 'Routine' : 'Type'}
                      </span>
                    </td>
                    <td>{t.frequency}</td>
                    <td>{audience === 'analyst' ? t.purpose : t.plain_meaning}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
