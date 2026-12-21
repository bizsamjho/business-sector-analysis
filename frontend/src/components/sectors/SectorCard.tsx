import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Factory, Globe2 } from 'lucide-react';
import type { SectorSummary, UpcomingSector } from '../../types/api';

interface PublishedSectorCardProps {
  sector: SectorSummary;
  featured?: boolean;
  ctaLabel?: string;
}

export function PublishedSectorCard({
  sector,
  featured = false,
  ctaLabel = 'Explore industry',
}: PublishedSectorCardProps) {
  const hierarchyLabel = sector.macro_sector
    ? [sector.macro_sector, sector.parent_sector, sector.industry_group].filter(Boolean).join(' · ')
    : sector.category;

  return (
    <Link
      to={`/sectors/${sector.slug}`}
      className={`sector-card ${featured ? 'sector-card-featured' : ''}`}
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        <div className="card-top-row">
          <span className="card-icon" aria-hidden="true">
            <Factory size={20} />
          </span>
          <span className="claim-badge claim-fact">
            {featured ? 'Published Guide' : 'Published'}
          </span>
        </div>

        <div>
          <div className="hierarchy-path-pill" style={{ marginBottom: '0.35rem' }}>
            {hierarchyLabel}
          </div>
          <h3 style={featured ? { fontSize: '1.6rem' } : undefined}>{sector.name}</h3>
          <p style={{ marginTop: '0.45rem' }}>{sector.summary}</p>
        </div>

        {!featured && sector.why_it_matters && (
          <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            <strong style={{ color: 'var(--text-secondary)' }}>Why it matters:</strong>{' '}
            {sector.why_it_matters}
          </p>
        )}

        <div className="sector-card-meta">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
            <Globe2 size={14} aria-hidden="true" /> {sector.region}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
            <Clock size={14} aria-hidden="true" /> {sector.reading_time_minutes} min
          </span>
          {sector.last_reviewed_date && <span>Reviewed {sector.last_reviewed_date}</span>}
        </div>

        <span className="sector-card-cta">
          {ctaLabel} <ArrowRight size={featured ? 16 : 15} aria-hidden="true" />
        </span>
      </div>

      {featured && sector.highlights.length > 0 && (
        <div className="featured-highlights">
          <div>
            <div className="eyebrow" style={{ marginBottom: '0.65rem' }}>
              What you will explore
            </div>
            <ul>
              {sector.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          {sector.tags.length > 0 && (
            <div className="tag-row">
              {sector.tags.slice(0, 4).map((tag) => (
                <span className="tag-chip" key={tag}>
                  {tag.replace(/-/g, ' ')}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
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
