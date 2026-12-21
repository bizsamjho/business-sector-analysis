import { ArrowRight } from 'lucide-react';
import type { BarrierLevel, GlossaryTerm, SectorDetail } from '../../types/api';
import { ClaimBadge } from '../ui/ClaimBadge';
import { ExpandableCard } from '../ui/ExpandableCard';
import { TermTooltip } from '../ui/TermTooltip';
import { LearningCheckpoints } from '../visuals/LearningCheckpoints';

const BARRIER_LABEL: Record<BarrierLevel, string> = {
  low: 'Low Barrier',
  medium: 'Medium Barrier',
  high: 'High Barrier',
  very_high: 'Very High Barrier',
};

interface OverviewTabProps {
  sector: SectorDetail;
  glossaryBySlug: Record<string, GlossaryTerm>;
  onSelectSegment: (segmentId: string) => void;
  onSwitchTab: (tab: string) => void;
}

export function OverviewTab({
  sector,
  glossaryBySlug,
  onSelectSegment,
  onSwitchTab,
}: OverviewTabProps) {
  const analysis = sector.analysis;
  const segments = analysis.segment_profiles ?? [];
  const ecosystemSteps = analysis.ecosystem_flow ?? [];

  return (
    <div role="tabpanel" aria-label="Overview" className="explorer-stack">
      {segments.length > 0 && (
        <section id="understand-industry">
          <div className="section-header" style={{ marginBottom: 'var(--space-5)' }}>
            <div>
              <div className="eyebrow">Explore Core Segments</div>
              <h2>Click any segment to drill down without leaving context</h2>
              <p className="section-subtitle">
                Inspect subcategories, applications, manufacturing needs, notable players, and entry
                barriers right inside an in-context panel.
              </p>
            </div>
            <ClaimBadge type="fact" />
          </div>

          <div className="segment-cards-grid">
            {segments.map((seg) => (
              <button
                key={seg.id}
                type="button"
                className="segment-explorer-card"
                onClick={() => onSelectSegment(seg.id)}
              >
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
                  Inspect segment <ArrowRight size={15} aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {ecosystemSteps.length > 0 && (
        <section className="visual-frame" style={{ margin: 0 }}>
          <div className="eyebrow" style={{ marginBottom: '0.8rem' }}>
            <span className="eyebrow-dot" aria-hidden="true" />
            How the Ecosystem Connects (Distinct Roles)
          </div>
          <div className="eco-strip">
            {ecosystemSteps.map((step, i, arr) => (
              <div key={step.role} className="eco-strip-wrap">
                <div className="eco-strip-node">
                  <span className="hierarchy-tier">{step.role}</span>
                  <strong>{step.title}</strong>
                  <p>{step.description}</p>
                </div>
                {i < arr.length - 1 && (
                  <ArrowRight size={16} className="hierarchy-arrow" aria-hidden="true" />
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="insights-grid">
        <button
          type="button"
          className="insight-card jump-card"
          onClick={() => onSwitchTab('hierarchy')}
        >
          <span className="card-meta-tag">Taxonomy &amp; Structure</span>
          <h3>See where this industry fits</h3>
          <p>
            Explore the expandable taxonomy separating macro-sector, parent sector, industry,
            sub-sector, and product categories.
          </p>
          <span className="sector-card-cta">
            Open Industry Hierarchy <ArrowRight size={15} aria-hidden="true" />
          </span>
        </button>

        <button
          type="button"
          className="insight-card jump-card"
          onClick={() => onSwitchTab('barriers')}
        >
          <span className="card-meta-tag">Moat Analysis</span>
          <h3>Compare Entry Barriers side by side</h3>
          <p>
            Explore visual ratings across capital, engineering, certifications, approvals, working
            capital, and critical input access.
          </p>
          <span className="sector-card-cta">
            Open Barrier Heatmap <ArrowRight size={15} aria-hidden="true" />
          </span>
        </button>

        <button
          type="button"
          className="insight-card jump-card"
          onClick={() => onSwitchTab('how-it-works')}
        >
          <span className="card-meta-tag">Visual Mechanics</span>
          <h3>Explore architecture &amp; processes</h3>
          <p>
            Dive into interactive cutaway diagrams, type-comparison tables, and step-by-step
            manufacturing &amp; testing flows.
          </p>
          <span className="sector-card-cta">
            Explore How It Works <ArrowRight size={15} aria-hidden="true" />
          </span>
        </button>
      </section>

      <section className="info-panel">
        <div className="card-top-row" style={{ flexWrap: 'wrap', marginBottom: '0.5rem' }}>
          <h3 style={{ margin: 0 }}>The 1-minute plain-English takeaway</h3>
          {glossaryBySlug['kva-mva-rating'] && (
            <TermTooltip label="What is kVA / MVA?" term={glossaryBySlug['kva-mva-rating']} />
          )}
        </div>
        <p className="guide-lead" style={{ fontSize: '0.96rem' }}>
          {analysis.understand_industry?.summary ?? sector.summary}
        </p>
        <ExpandableCard
          title="Read deeper industry context"
          subtitle="Additional structural notes and takeaways"
        >
          <p className="guide-detail-text">{analysis.understand_industry?.details}</p>
          <ul className="clean-list">
            {(analysis.understand_industry?.bullets ?? []).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </ExpandableCard>
      </section>

      {(analysis.learning_checkpoints?.length ?? 0) > 0 && (
        <section id="learning-checkpoints">
          <ExpandableCard
            title="Optional: Quick Learning Checkpoints"
            subtitle="Test your understanding with short explanations — skip anytime"
          >
            <LearningCheckpoints items={analysis.learning_checkpoints ?? []} />
          </ExpandableCard>
        </section>
      )}
    </div>
  );
}
