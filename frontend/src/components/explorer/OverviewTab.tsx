import { ArrowRight, Building2, Sparkles, TrendingUp, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { GlossaryTerm, SectorDetail } from '../../types/api';
import { ClaimBadge } from '../ui/ClaimBadge';
import { ExpandableCard } from '../ui/ExpandableCard';
import { GridVoltageDiagram } from '../visuals/GridVoltageDiagram';
import { LearningCheckpoints } from '../visuals/LearningCheckpoints';

interface OverviewTabProps {
  sector: SectorDetail;
  glossaryBySlug: Record<string, GlossaryTerm>;
  onSelectSegment: (segmentId: string) => void;
  onSwitchTab: (tab: string) => void;
}

const KEY_TERM_SLUGS = ['crgo-steel', 'oltc', 'kva-mva-rating', 'hvdc', 'ebitda', 'roce'];

export function OverviewTab({
  sector,
  glossaryBySlug,
  onSelectSegment,
  onSwitchTab,
}: OverviewTabProps) {
  const analysis = sector.analysis;
  const segments = analysis.segment_profiles ?? [];
  const visibleTerms = KEY_TERM_SLUGS.map((slug) => glossaryBySlug[slug]).filter(Boolean);

  return (
    <div role="tabpanel" aria-label="Understand" className="explorer-stack">
      {/* 1 & 2. Asymmetric Editorial Bento: What it is & What it makes */}
      <section id="understand-industry" className="bento-split">
        <article className="bento-lead-card">
          <div className="card-top-row" style={{ marginBottom: '0.5rem' }}>
            <span className="eyebrow">01 · What is this industry?</span>
            <ClaimBadge type="fact" />
          </div>
          <h2>The voltage backbone of modern electricity</h2>
          <p className="guide-lead" style={{ fontSize: '0.98rem', marginBottom: '0.75rem' }}>
            {analysis.understand_industry?.summary ?? sector.summary}
          </p>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', margin: 0 }}>
            {sector.why_it_matters}
          </p>
        </article>

        <article className="bento-side-card">
          <span className="eyebrow" style={{ marginBottom: '0.35rem', display: 'block' }}>
            02 · What products does it make?
          </span>
          <h3>Four core voltage-control categories</h3>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '0.75rem' }}>
            {sector.what_it_does}
          </p>
          <div className="bento-mini-pills">
            {segments.map((seg) => (
              <button
                key={seg.id}
                type="button"
                className="filter-chip"
                onClick={() => onSelectSegment(seg.id)}
              >
                {seg.name.replace(/ Transformers$/i, '')}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="btn btn-ghost"
            style={{ paddingLeft: 0, marginTop: '0.5rem' }}
            onClick={() => onSwitchTab('segments')}
          >
            Compare all {segments.length || 4} segments <ArrowRight size={14} aria-hidden="true" />
          </button>
        </article>
      </section>

      {/* Interactive 7-Stage Electricity Ecosystem */}
      {sector.slug === 'indian-transformer' && <GridVoltageDiagram />}

      {/* 3 & 4. Buyers & Demand Strip (visually distinct from lead cards) */}
      <section className="bento-strip">
        <div className="bento-strip-col">
          <div className="eyebrow" style={{ marginBottom: '0.45rem' }}>
            <Users size={13} aria-hidden="true" /> 03 · Who buys these products?
          </div>
          <div className="tag-row">
            {[
              'Central & State Utilities (DISCOMs)',
              'Solar & Wind Developers',
              'Substation EPC Contractors',
              'Hyperscale Data Centres',
              'Railways & Metros',
              'Steel, Cement & Heavy Industry',
            ].map((buyer) => (
              <span className="tag-chip" key={buyer}>
                {buyer}
              </span>
            ))}
          </div>
        </div>

        <div className="bento-strip-col">
          <div className="eyebrow" style={{ marginBottom: '0.45rem' }}>
            <TrendingUp size={13} aria-hidden="true" /> 04 · Why does demand exist?
          </div>
          <ul className="clean-list" style={{ fontSize: '0.84rem' }}>
            {analysis.growth_drivers.slice(0, 3).map((driver) => (
              <li key={driver}>{driver}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 & 6. Segments + Business Opportunities Highlight */}
      <section className="bento-split">
        <article className="bento-side-card">
          <span className="eyebrow" style={{ marginBottom: '0.35rem', display: 'block' }}>
            05 · Which segments exist?
          </span>
          <h3>Click any segment to inspect in context</h3>
          <div className="bento-seg-list">
            {segments.map((seg) => (
              <button
                key={seg.id}
                type="button"
                className="bento-seg-row"
                onClick={() => onSelectSegment(seg.id)}
              >
                <span>
                  <strong>{seg.name}</strong>
                  <small>{seg.voltage_band}</small>
                </span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            ))}
          </div>
        </article>

        <article className="bento-lead-card is-tinted">
          <span className="eyebrow" style={{ marginBottom: '0.35rem', display: 'block' }}>
            <Sparkles size={13} aria-hidden="true" /> 06 · Where are the business opportunities?
          </span>
          <h3>Niches, localization &amp; aftermarket services</h3>
          <ul className="clean-list" style={{ fontSize: '0.86rem', marginBottom: 'var(--space-4)' }}>
            {analysis.opportunities.slice(0, 4).map((opp) => (
              <li key={opp}>{opp}</li>
            ))}
          </ul>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => onSwitchTab('opportunities')}
          >
            Explore Entry Barriers &amp; Opportunities <ArrowRight size={15} aria-hidden="true" />
          </button>
        </article>
      </section>

      {/* Visible Plain-Language Key Terms (Never hidden only in tooltips) */}
      {visibleTerms.length > 0 && (
        <section>
          <ExpandableCard
            title="Plain-Language Key Terms (CRGO, OLTC, MVA, HVDC, EBITDA, ROCE)"
            subtitle="Visible explanations — no finance or engineering background needed"
          >
            <div className="terms-inline-grid">
              {visibleTerms.map((term) => (
                <div key={term.slug} className="barrier-qa-card">
                  <h4>{term.term}</h4>
                  <p style={{ marginBottom: '0.35rem' }}>{term.simple_explanation}</p>
                  {term.example && (
                    <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{term.example}</p>
                  )}
                </div>
              ))}
            </div>
          </ExpandableCard>
        </section>
      )}

      {/* Featured Ecosystem Company Case Study */}
      {sector.slug === 'indian-transformer' && (
        <section className="featured-company-banner" aria-label="Featured company case study">
          <div>
            <div className="eyebrow" style={{ marginBottom: '0.35rem' }}>
              <Building2 size={13} aria-hidden="true" /> Featured Ecosystem Case Study · NSE: TECHNOE
            </div>
            <h3>Techno Electric &amp; Engineering Limited</h3>
            <p>
              See how a real <strong>power EPC, smart-metering &amp; data-centre company</strong>{' '}
              buys and integrates transformers into grid substations — and why it is{' '}
              <em>not</em> a pure-play transformer manufacturer.
            </p>
          </div>
          <Link to="/companies/techno-electric" className="btn btn-primary">
            Read company case study <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </section>
      )}

      {/* Optional Quick Learning Checkpoints */}
      {(analysis.learning_checkpoints?.length ?? 0) > 0 && (
        <section id="learning-checkpoints">
          <ExpandableCard
            title="Optional: Quick Learning Checkpoints"
            subtitle="Test your understanding with instant plain-English explanations"
          >
            <LearningCheckpoints items={analysis.learning_checkpoints ?? []} />
          </ExpandableCard>
        </section>
      )}
    </div>
  );
}
