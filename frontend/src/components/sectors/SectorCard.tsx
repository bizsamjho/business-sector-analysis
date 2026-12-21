import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Factory, Globe2 } from 'lucide-react';
import type { SectorSummary, UpcomingSector } from '../../types/api';

interface PublishedSectorCardProps {
  sector: SectorSummary;
  featured?: boolean;
  ctaLabel?: string;
}

function getEditorialImage(slug: string): string | null {
  if (slug === 'indian-transformer') {
    return '/images/transformer-substation-editorial.jpg';
  }
  return null;
}

export function PublishedSectorCard({
  sector,
  featured = false,
  ctaLabel = 'Explore industry',
}: PublishedSectorCardProps) {
  const hierarchyLabel = sector.macro_sector
    ? [sector.macro_sector, sector.parent_sector, sector.industry_group].filter(Boolean).join(' · ')
    : sector.category;
  const editorialImage = featured ? getEditorialImage(sector.slug) : null;

  if (featured) {
    return (
      <Link to={`/sectors/${sector.slug}`} className="featured-dossier-spread">
        <div className="featured-dossier-body">
          <div className="card-top-row">
            <span className="hierarchy-path-pill">{hierarchyLabel}</span>
            <span className="claim-badge claim-fact">Published Guide</span>
          </div>

          <h3 className="featured-dossier-title">{sector.name}</h3>
          <p className="featured-dossier-summary">{sector.summary}</p>

          <div className="featured-dossier-meta">
            <span className="mono-figure">
              <Globe2 size={14} aria-hidden="true" /> {sector.region}
            </span>
            <span className="mono-figure">
              <Clock size={14} aria-hidden="true" /> {sector.reading_time_minutes} min read
            </span>
            {sector.last_reviewed_date && (
              <span className="mono-figure">Reviewed {sector.last_reviewed_date}</span>
            )}
          </div>

          {sector.highlights.length > 0 && (
            <div className="featured-dossier-highlights">
              <div className="eyebrow">Inside this guide</div>
              <ol className="dossier-highlight-list">
                {sector.highlights.map((item, idx) => (
                  <li key={item}>
                    <span className="mono-figure dossier-highlight-num">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="featured-dossier-footer">
            <span className="btn btn-primary">
              {ctaLabel} <ArrowRight size={15} aria-hidden="true" />
            </span>
            {sector.tags.length > 0 && (
              <div className="tag-row">
                {sector.tags.slice(0, 3).map((tag) => (
                  <span className="tag-chip" key={tag}>
                    {tag.replace(/-/g, ' ')}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="featured-dossier-media">
          {editorialImage ? (
            <figure className="editorial-figure">
              <img
                src={editorialImage}
                alt={`Editorial architectural illustration of the ${sector.name}`}
                loading="eager"
              />
              <figcaption>
                High-voltage substation &amp; power transformer ecosystem — visual guide inside.
              </figcaption>
            </figure>
          ) : (
            <div className="featured-dossier-fallback">
              <Factory size={36} aria-hidden="true" />
              <span>Interactive Sector Dossier</span>
            </div>
          )}
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/sectors/${sector.slug}`} className="sector-card">
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        <div className="card-top-row">
          <span className="hierarchy-path-pill">{hierarchyLabel}</span>
          <span className="claim-badge claim-fact">Published</span>
        </div>

        <div>
          <h3>{sector.name}</h3>
          <p style={{ marginTop: '0.45rem' }}>{sector.summary}</p>
        </div>

        {sector.why_it_matters && (
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
            <strong style={{ color: 'var(--text-secondary)' }}>Why it matters:</strong>{' '}
            {sector.why_it_matters}
          </p>
        )}

        <div className="sector-card-meta">
          <span className="mono-figure" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
            <Globe2 size={14} aria-hidden="true" /> {sector.region}
          </span>
          <span className="mono-figure" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
            <Clock size={14} aria-hidden="true" /> {sector.reading_time_minutes} min
          </span>
          {sector.last_reviewed_date && (
            <span className="mono-figure">Reviewed {sector.last_reviewed_date}</span>
          )}
        </div>

        <span className="sector-card-cta">
          {ctaLabel} <ArrowRight size={15} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export function PlannedSectorCard({ sector }: { sector: UpcomingSector }) {
  return (
    <div className="sector-card sector-card-planned">
      <div className="card-top-row">
        <span className="card-meta-tag">{sector.macro_sector || sector.category}</span>
        <span className="claim-badge claim-unavailable">Planned</span>
      </div>
      <h3>{sector.name}</h3>
      <p>{sector.summary}</p>
      <div className="sector-card-meta" style={{ marginTop: 'auto' }}>
        <span>{sector.region} · In research pipeline</span>
      </div>
    </div>
  );
}
