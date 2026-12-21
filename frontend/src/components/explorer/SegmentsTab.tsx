import { ArrowRight } from 'lucide-react';
import type { BarrierLevel, SectorDetail } from '../../types/api';
import { ClaimBadge } from '../ui/ClaimBadge';
import { SegmentComparisonTable } from '../visuals/SegmentComparisonTable';
import { SegmentIllustration } from '../visuals/SegmentIllustration';

const BARRIER_LABEL: Record<BarrierLevel, string> = {
  low: 'Low Barrier',
  medium: 'Medium Barrier',
  high: 'High Barrier',
  very_high: 'Very High Barrier',
};

interface SegmentsTabProps {
  sector: SectorDetail;
  onSelectSegment: (segmentId: string) => void;
}

export function SegmentsTab({ sector, onSelectSegment }: SegmentsTabProps) {
  const segments = sector.analysis.segment_profiles ?? [];
  const comparison = sector.analysis.segment_comparison ?? [];

  return (
    <div role="tabpanel" aria-label="Explore segments" className="explorer-stack">
      <section>
        <div className="guide-section-head">
          <div>
            <div className="eyebrow">Product Categories</div>
            <h2>Explore the 4 Core Transformer Segments</h2>
          </div>
          <ClaimBadge type="fact" />
        </div>
        <p className="guide-detail-text">
          Select any segment to open its full detail view — applications, typical customers, raw
          materials, manufacturing requirements, major companies, and entry barriers — without
          losing industry context.
        </p>

        <div className="segment-cards-grid">
          {segments.map((seg) => (
            <button
              key={seg.id}
              type="button"
              className="segment-explorer-card"
              onClick={() => onSelectSegment(seg.id)}
            >
              <div className="segment-card-illus">
                <SegmentIllustration variant={seg.id} compact />
              </div>
              <div className="card-top-row">
                <span className="card-meta-tag">{seg.short_label}</span>
                <span className={`barrier-pill barrier-${seg.entry_barrier}`}>
                  {BARRIER_LABEL[seg.entry_barrier]}
                </span>
              </div>
              <h3>{seg.name}</h3>
              <div className="segment-voltage-chip">{seg.voltage_band}</div>
              <p>{seg.plain_summary}</p>
              <div className="tag-row" style={{ marginTop: '0.25rem' }}>
                {seg.subcategories.slice(0, 3).map((sub) => (
                  <span className="tag-chip" key={sub}>
                    {sub}
                  </span>
                ))}
              </div>
              <span className="sector-card-cta">
                Inspect segment details <ArrowRight size={15} aria-hidden="true" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {comparison.length > 0 && (
        <section id="segment-comparison" className="guide-section">
          <div className="guide-section-head">
            <div>
              <div className="eyebrow">Side-by-Side Comparison</div>
              <h2>Compare Segments Without Leaving Context</h2>
            </div>
            <ClaimBadge type="interpretation" />
          </div>
          <SegmentComparisonTable rows={comparison} />
        </section>
      )}
    </div>
  );
}
