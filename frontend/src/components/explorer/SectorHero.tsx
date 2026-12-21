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
  const functionalRoute =
    sector.slug === 'indian-transformer'
      ? 'Energy & Power → Power T&D → Transformers'
      : sector.macro_sector
        ? [sector.macro_sector, sector.parent_sector, sector.industry_group]
            .filter(Boolean)
            .join(' → ')
        : `Interactive Industry Explorer · ${sector.category}`;
  const officialLabel = sector.macro_sector
    ? [sector.macro_sector, sector.parent_sector, sector.industry_group].filter(Boolean).join(' → ')
    : null;

  return (
    <section className="detail-hero explorer-hero-v2">
      <div className="container">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            {
              label: sector.slug === 'indian-transformer' ? 'Energy & Power' : 'Industries',
              to: '/sectors',
            },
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
            {sector.slug === 'indian-transformer' && officialLabel && (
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

          <div className="hero-editorial-visual">
            <SegmentIllustration variant="hero-substation" />
          </div>
        </div>
      </div>
    </section>
  );
}
