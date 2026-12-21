import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { BarrierLevel, BarrierScore, EntryBarrierItem } from '../../types/api';
import { BarrierOpportunityMatrix } from './BarrierOpportunityMatrix';

const SCORE_LABEL: Record<BarrierScore, string> = {
  1: 'Low',
  2: 'Med',
  3: 'High',
  4: 'Very High',
};

const OVERALL_LABEL: Record<BarrierLevel, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  very_high: 'Very High',
};

const LAYER_LABEL: Record<EntryBarrierItem['layer'], string> = {
  product_category: 'Product Segment',
  sub_component: 'Critical Component',
  service: 'Service / Aftermarket',
};

const FACTORS = [
  { key: 'capital_and_machinery', label: 'Capital & Plant' },
  { key: 'technical_expertise', label: 'Engineering' },
  { key: 'testing_and_certifications', label: 'Testing & BIS' },
  { key: 'customer_approvals', label: 'Approvals' },
  { key: 'working_capital_and_scale', label: 'Working Cap.' },
  { key: 'raw_material_access', label: 'Inputs / CRGO' },
] as const;

interface EntryBarriersHeatmapProps {
  items: EntryBarrierItem[];
  note: string;
  onInspectSegment?: (segmentId: string) => void;
}

export function EntryBarriersHeatmap({
  items,
  note,
  onInspectSegment,
}: EntryBarriersHeatmapProps) {
  const [ratingFilter, setRatingFilter] = useState<'all' | BarrierLevel>('all');
  const [selectedId, setSelectedId] = useState<string>(items[0]?.id ?? '');

  const visible = useMemo(
    () => (ratingFilter === 'all' ? items : items.filter((item) => item.overall_rating === ratingFilter)),
    [items, ratingFilter],
  );

  const active =
    visible.find((item) => item.id === selectedId) ?? visible[0] ?? items[0] ?? null;

  const ranked = useMemo(() => {
    return [...visible]
      .map((item) => {
        const vals = Object.values(item.scores);
        const avg = vals.reduce((acc, v) => acc + v, 0) / vals.length;
        return { item, avg };
      })
      .sort((a, b) => b.avg - a.avg);
  }, [visible]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
      <div className="guide-callout amber" role="note">
        <strong>Independent assessment principle:</strong> {note}
      </div>

      <BarrierOpportunityMatrix
        items={items}
        selectedId={active?.id ?? ''}
        onSelect={setSelectedId}
      />

      {/* Visual Barrier Strength Comparison Chart */}
      <div className="visual-frame" style={{ margin: 0 }}>
        <div className="eyebrow" style={{ marginBottom: '0.85rem' }}>
          <span className="eyebrow-dot" aria-hidden="true" />
          Visual Comparison · Relative Entry Difficulty (1.0 Low → 4.0 Very High)
        </div>
        <div className="barrier-chart-list" role="list" aria-label="Relative entry barrier comparison">
          {ranked.map(({ item, avg }) => {
            const pct = (avg / 4) * 100;
            const isSelected = active?.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="listitem"
                className={`barrier-chart-row ${isSelected ? 'selected' : ''}`}
                onClick={() => setSelectedId(item.id)}
              >
                <span className="barrier-chart-name">{item.segment}</span>
                <span className="barrier-chart-track" aria-hidden="true">
                  <span
                    className={`barrier-chart-fill rating-${item.overall_rating}`}
                    style={{ width: `${pct}%` }}
                  />
                </span>
                <span className={`barrier-pill barrier-${item.overall_rating}`}>
                  {avg.toFixed(1)} · {OVERALL_LABEL[item.overall_rating]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="visual-frame" style={{ margin: 0 }}>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
            marginBottom: '1rem',
          }}
        >
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            Entry Barrier Heatmap · Click any row for full analysis
          </div>

          <div className="chip-filters" style={{ marginBottom: 0 }} role="group" aria-label="Filter by entry barrier rating">
            {[
              { id: 'all', label: 'All (9)' },
              { id: 'low', label: 'Low' },
              { id: 'medium', label: 'Medium' },
              { id: 'high', label: 'High' },
              { id: 'very_high', label: 'Very High' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`filter-chip ${ratingFilter === opt.id ? 'active' : ''}`}
                aria-pressed={ratingFilter === opt.id}
                onClick={() => setRatingFilter(opt.id as 'all' | BarrierLevel)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="table-scroll">
          <table className="heatmap-table">
            <thead>
              <tr>
                <th style={{ minWidth: 230 }}>Ecosystem Segment</th>
                <th>Overall</th>
                {FACTORS.map((factor) => (
                  <th key={factor.key} style={{ textAlign: 'center' }}>
                    {factor.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map((item) => {
                const isSelected = active?.id === item.id;
                return (
                  <tr
                    key={item.id}
                    className={`heatmap-row ${isSelected ? 'selected' : ''}`}
                    onClick={() => setSelectedId(item.id)}
                  >
                    <td>
                      <button
                        type="button"
                        className="heatmap-row-btn"
                        aria-pressed={isSelected}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedId(item.id);
                        }}
                      >
                        <strong>{item.segment}</strong>
                        <span className="heatmap-layer-tag">{LAYER_LABEL[item.layer]}</span>
                      </button>
                    </td>
                    <td>
                      <span className={`barrier-pill barrier-${item.overall_rating}`}>
                        {OVERALL_LABEL[item.overall_rating]}
                      </span>
                    </td>
                    {FACTORS.map((factor) => {
                      const score = item.scores[factor.key];
                      return (
                        <td key={factor.key} style={{ textAlign: 'center' }}>
                          <span className={`heat-cell score-${score}`}>{SCORE_LABEL[score]}</span>
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="heatmap-legend" aria-label="Heatmap color scale">
          <span className="heat-cell score-1">Low (1)</span>
          <span className="heat-cell score-2">Med (2)</span>
          <span className="heat-cell score-3">High (3)</span>
          <span className="heat-cell score-4">Very High (4)</span>
        </div>
      </div>

      {active && (
        <article className="info-panel" aria-label={`Entry barrier analysis for ${active.segment}`}>
          <div className="card-top-row" style={{ flexWrap: 'wrap', marginBottom: '0.75rem' }}>
            <div>
              <span className="eyebrow">{LAYER_LABEL[active.layer]}</span>
              <h3 style={{ margin: '0.2rem 0 0', fontSize: '1.25rem' }}>{active.segment}</h3>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
              <span className={`barrier-pill barrier-${active.overall_rating}`}>
                Overall: {OVERALL_LABEL[active.overall_rating]}
              </span>
              {active.segment_ref && onInspectSegment && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  style={{ padding: '0.45rem 0.8rem', fontSize: '0.78rem' }}
                  onClick={() => onInspectSegment(active.segment_ref!)}
                >
                  Open Segment Guide <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <p className="guide-lead" style={{ fontSize: '0.96rem', marginBottom: 'var(--space-4)' }}>
            {active.rating_reason}
          </p>

          <div className="two-col-grid">
            <div className="barrier-qa-card">
              <h4>1. How difficult is it to enter?</h4>
              <p>{active.difficulty_summary}</p>
            </div>
            <div className="barrier-qa-card">
              <h4>2. Investments &amp; capabilities required</h4>
              <p>{active.investments_and_capabilities}</p>
            </div>
            <div className="barrier-qa-card">
              <h4>3. Time to establish credibility</h4>
              <p>{active.time_to_credibility}</p>
            </div>
            <div className="barrier-qa-card">
              <h4>4. Incumbent competitive advantages</h4>
              <p>{active.incumbent_advantages}</p>
            </div>
          </div>

          <div className="guide-callout" style={{ marginBottom: 0, marginTop: 'var(--space-4)' }}>
            <strong>5. Opportunities for smaller or new companies:</strong>{' '}
            {active.opportunity_for_new_entrants}
          </div>
        </article>
      )}
    </div>
  );
}
