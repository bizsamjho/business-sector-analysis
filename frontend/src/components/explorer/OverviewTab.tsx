import { ArrowRight, Building2, GitBranch, Sparkles, TrendingUp, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAsyncData } from '../../hooks/useAsyncData';
import { fetchCompanies } from '../../services/companiesApi';
import type { GlossaryTerm, SectorDetail } from '../../types/api';
import { ClaimBadge } from '../ui/ClaimBadge';
import { ExpandableCard } from '../ui/ExpandableCard';
import { LearningCheckpoints } from '../visuals/LearningCheckpoints';
import { renderIndustryVisual } from './visualRegistry';

interface OverviewTabProps {
  sector: SectorDetail;
  glossaryBySlug: Record<string, GlossaryTerm>;
  onSelectSegment: (segmentId: string) => void;
  onSwitchTab: (tab: string) => void;
}

const RELATIONSHIP_LABELS: Record<string, string> = {
  official_classification: 'Official taxonomy',
  value_chain: 'Value-chain link',
  end_user: 'End-user sector',
  adjacent_sector: 'Adjacent industry',
  company_ecosystem: 'Company ecosystem',
};

export function OverviewTab({
  sector,
  glossaryBySlug,
  onSelectSegment,
  onSwitchTab,
}: OverviewTabProps) {
  const analysis = sector.analysis;
  const segments = analysis.segment_profiles ?? [];
  const buyers = analysis.primary_buyers ?? [];
  const relatedIndustries = analysis.related_industries ?? [];
  const industryVisual = renderIndustryVisual(analysis.visual_key);

  const visibleTerms = (analysis.key_terms ?? [])
    .slice(0, 6)
    .map((slug) => glossaryBySlug[slug])
    .filter(Boolean);

  const companiesState = useAsyncData(
    (signal) => fetchCompanies({ sector: sector.slug }, signal),
    [sector.slug],
  );
  const linkedCompanies = Array.isArray(companiesState.data) ? companiesState.data : [];

  return (
    <div role="tabpanel" aria-label="Understand" className="explorer-stack">
      {/* 1 & 2. Open Editorial Spread: What it is & What it makes (no heavy box soup) */}
      <section id="understand-industry" className="editorial-spread-grid">
        <article className="editorial-spread-lead">
          <div className="card-top-row" style={{ marginBottom: '0.65rem' }}>
            <span className="eyebrow">01 · What is this industry?</span>
            <ClaimBadge type="fact" />
          </div>
          <h2>{analysis.understand_industry?.title ?? sector.name}</h2>
          <p className="guide-lead">
            {analysis.understand_industry?.summary ?? sector.summary}
          </p>
          {sector.why_it_matters && (
            <aside className="editorial-insight-callout">
              <span className="eyebrow">Why it matters</span>
              <p>{sector.why_it_matters}</p>
            </aside>
          )}
        </article>

        <article className="editorial-spread-side">
          <span className="eyebrow" style={{ marginBottom: '0.5rem', display: 'block' }}>
            02 · What products does it make?
          </span>
          <h3>{segments.length > 0 ? `${segments.length} core segments` : 'Core offering'}</h3>
          <p className="editorial-body-sm">
            {sector.what_it_does}
          </p>
          {segments.length > 0 && (
            <>
              <div className="bento-mini-pills">
                {segments.map((seg) => (
                  <button
                    key={seg.id}
                    type="button"
                    className="filter-chip"
                    onClick={() => onSelectSegment(seg.id)}
                  >
                    {seg.short_label || seg.name}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className="btn btn-ghost"
                style={{ paddingLeft: 0, marginTop: '0.75rem' }}
                onClick={() => onSwitchTab('segments')}
              >
                Compare all {segments.length} segments <ArrowRight size={14} aria-hidden="true" />
              </button>
            </>
          )}
        </article>
      </section>

      {/* Registered bespoke industry visual (interactive SVG flow diagram) */}
      {industryVisual}

      {/* 3 & 4. Buyers & Demand — Open Ruled Horizontal Band */}
      <section className="editorial-ruled-split">
        <div className="editorial-ruled-col">
          <div className="eyebrow" style={{ marginBottom: '0.65rem' }}>
            <Users size={13} aria-hidden="true" /> 03 · Who buys these products?
          </div>
          {buyers.length > 0 ? (
            <div className="tag-row">
              {buyers.map((buyer) => (
                <span className="tag-chip" key={buyer}>
                  {buyer}
                </span>
              ))}
            </div>
          ) : (
            <p className="editorial-body-sm" style={{ margin: 0 }}>
              {analysis.revenue_model}
            </p>
          )}
        </div>

        <div className="editorial-ruled-col">
          <div className="eyebrow" style={{ marginBottom: '0.65rem' }}>
            <TrendingUp size={13} aria-hidden="true" /> 04 · Why does demand exist?
          </div>
          <ul className="clean-list editorial-body-sm">
            {analysis.growth_drivers.slice(0, 3).map((driver) => (
              <li key={driver}>{driver}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 & 6. Segments Ledger + Highlighted Business Opportunities */}
      <section className="editorial-spread-grid">
        <article className="editorial-ledger-panel">
          <span className="eyebrow" style={{ marginBottom: '0.4rem', display: 'block' }}>
            05 · Which segments exist?
          </span>
          <h3>Inspect each segment in context</h3>
          <div className="bento-seg-list">
            {segments.map((seg, idx) => (
              <button
                key={seg.id}
                type="button"
                className="seg-ledger-row"
                onClick={() => onSelectSegment(seg.id)}
              >
                <span className="seg-ledger-num mono-figure">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="seg-ledger-text">
                  <strong>{seg.name}</strong>
                  <small className="mono-figure">{seg.voltage_band}</small>
                </span>
                <ArrowRight size={15} className="seg-ledger-arrow" aria-hidden="true" />
              </button>
            ))}
          </div>
        </article>

        <article className="editorial-highlight-panel">
          <span className="eyebrow" style={{ marginBottom: '0.5rem', display: 'block' }}>
            <Sparkles size={13} aria-hidden="true" /> 06 · Where are the business opportunities?
          </span>
          <h3>Niches, localization &amp; aftermarket services</h3>
          <ul className="clean-list editorial-body-sm" style={{ marginBottom: 'var(--space-5)' }}>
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

      {/* Cross-Industry Relationships — Top-Ruled Index */}
      {relatedIndustries.length > 0 && (
        <section className="editorial-band-rule" aria-labelledby="related-industries-heading">
          <div className="eyebrow" style={{ marginBottom: '0.4rem' }}>
            <GitBranch size={13} aria-hidden="true" /> Cross-Industry Relationships
          </div>
          <h3 id="related-industries-heading" className="editorial-subhead">
            How this industry connects across the economy
          </h3>
          <div className="relationships-grid">
            {relatedIndustries.map((rel) => (
              <article key={rel.target_id} className="relationship-ledger-item">
                <span className="card-meta-tag">
                  {RELATIONSHIP_LABELS[rel.relationship_type] ?? rel.relationship_type}
                </span>
                <h4>{rel.target_name}</h4>
                <p>{rel.explanation}</p>
                {rel.target_slug ? (
                  <Link to={`/sectors/${rel.target_slug}`} className="sector-card-cta">
                    Explore guide <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                ) : (
                  <Link
                    to={`/sectors?q=${encodeURIComponent(rel.target_name)}`}
                    className="sector-card-cta"
                  >
                    Explore in taxonomy <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Linked Company Case Studies */}
      {linkedCompanies.map((company) => (
        <section
          key={company.id}
          className="featured-company-banner"
          aria-label={`Featured company case study: ${company.name}`}
        >
          <div>
            <div className="eyebrow" style={{ marginBottom: '0.4rem' }}>
              <Building2 size={13} aria-hidden="true" /> Linked Company Case Study ·{' '}
              <span className="mono-figure">{company.exchange}: {company.ticker}</span>
            </div>
            <h3>{company.name}</h3>
            <p>{company.tagline}</p>
          </div>
          <Link to={`/companies/${company.slug}`} className="btn btn-primary">
            Read company case study <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </section>
      ))}

      {/* Visible Plain-Language Key Terms */}
      {visibleTerms.length > 0 && (
        <section>
          <ExpandableCard
            title="Plain-Language Key Terms"
            subtitle="Visible explanations — no finance or engineering background needed"
          >
            <div className="terms-inline-grid">
              {visibleTerms.map((term) => (
                <div key={term.slug} className="barrier-qa-card">
                  <h4>{term.term}</h4>
                  <p style={{ marginBottom: '0.35rem' }}>{term.simple_explanation}</p>
                  {term.example && (
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                      {term.example}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </ExpandableCard>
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
