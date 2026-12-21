import { ArrowDown, Calendar, Clock, Globe2 } from 'lucide-react';
import type { AudienceMode, SectorDetail } from '../../types/api';
import { AudienceToggle } from '../ui/AudienceToggle';
import { Breadcrumbs } from '../ui/Breadcrumbs';
import { SegmentIllustration } from '../visuals/SegmentIllustration';

interface SectorHeroProps {
  sector: SectorDetail;
  audience: AudienceMode;
  onAudienceChange: (mode: AudienceMode) => void;
  onStartExploring: () => void;
}

export function SectorHero({
  sector,
  audience,
  onAudienceChange,
  onStartExploring,
}: SectorHeroProps) {
  const canonicalMacro = sector.canonical_macro_sector || sector.macro_sector || '';
  const functionalRoute =
    (sector.analysis.functional_route?.length ?? 0) > 0
      ? sector.analysis.functional_route!.join(' → ')
      : [canonicalMacro, sector.parent_sector, sector.industry_group].filter(Boolean).join(' → ') ||
        `Interactive Industry Explorer · ${sector.category}`;

  const classification = sector.analysis.industry_classification;
  const officialLabel = classification
    ? [classification.macro_sector, classification.parent_sector, classification.industry]
        .filter(Boolean)
        .join(' → ')
    : null;
  const showOfficialDifference =
    Boolean(officialLabel) &&
    Boolean(canonicalMacro) &&
    classification?.macro_sector.toLowerCase() !== canonicalMacro.toLowerCase();

  return (
    <section className="detail-hero explorer-hero-v2">
      <div className="container">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Industries', to: '/sectors' },
            ...(canonicalMacro
              ? [{ label: canonicalMacro, to: `/sectors?macro_sector=${encodeURIComponent(canonicalMacro)}` }]
              : []),
            { label: sector.name },
          ]}
        />

        <div className="hero-editorial-split">
          <div className="hero-editorial-copy">
            <div className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {functionalRoute}
            </div>
            <h1>{sector.name}</h1>
            {showOfficialDifference && officialLabel && (
              <p className="detail-official-note">
                Official market classification: <span>{officialLabel}</span>
              </p>
            )}
            <p className="detail-hero-summary" style={{ marginBottom: 'var(--space-4)' }}>
              {sector.tagline || sector.summary}
            </p>

            <div className="detail-meta-items" style={{ marginBottom: 'var(--space-5)' }}>
              <span className="detail-meta-item">
                <Globe2 size={13} aria-hidden="true" /> {sector.region}
              </span>
              <span className="detail-meta-item">
                <Clock size={13} aria-hidden="true" /> {sector.reading_time_minutes} min guide
              </span>
              {sector.last_reviewed_date && (
                <span className="detail-meta-item">
                  <Calendar size={13} aria-hidden="true" /> Verified {sector.last_reviewed_date}
                </span>
              )}
            </div>

            <div className="hero-editorial-actions">
              <button type="button" className="btn btn-primary" onClick={onStartExploring}>
                Start exploring <ArrowDown size={15} aria-hidden="true" />
              </button>
              <AudienceToggle mode={audience} onChange={onAudienceChange} />
            </div>
          </div>

          {sector.analysis.visual_key === 'transformer_grid' && (
            <div className="hero-editorial-visual">
              <SegmentIllustration variant="hero-substation" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
