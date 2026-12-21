import {
  Calendar,
  Clock,
  Factory,
  Globe2,
  Layers,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import type { AudienceMode, SectorDetail } from '../../types/api';
import { AudienceToggle } from '../ui/AudienceToggle';
import { Breadcrumbs } from '../ui/Breadcrumbs';

const ICON_MAP = {
  factory: Factory,
  shield: ShieldCheck,
  layers: Layers,
  trending: TrendingUp,
  alert: ShieldAlert,
  sparkles: Sparkles,
} as const;

interface SectorHeroProps {
  sector: SectorDetail;
  audience: AudienceMode;
  onAudienceChange: (mode: AudienceMode) => void;
}

export function SectorHero({ sector, audience, onAudienceChange }: SectorHeroProps) {
  const glanceItems = sector.analysis.at_a_glance ?? [];
  const hierarchyLabel = sector.macro_sector
    ? [sector.macro_sector, sector.parent_sector, sector.industry_group].filter(Boolean).join(' · ')
    : `Interactive Industry Explorer · ${sector.category}`;

  return (
    <section className="detail-hero explorer-hero">
      <div className="container">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Explore Sectors', to: '/sectors' },
            ...(sector.macro_sector ? [{ label: sector.macro_sector, to: '/sectors' }] : []),
            { label: sector.name },
          ]}
        />

        <div className="explorer-hero-top">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {hierarchyLabel}
            </div>
            <h1>{sector.name}</h1>
            <p className="detail-hero-summary" style={{ marginBottom: 0 }}>
              {sector.tagline || sector.summary}
            </p>
          </div>

          <div className="explorer-hero-controls">
            <AudienceToggle mode={audience} onChange={onAudienceChange} />
            <div className="detail-meta-items">
              <span className="detail-meta-item" title="Level A: Quick overview · Level B: Hierarchy & barriers · Level C: Deep analyst research">
                <strong>3-Level Guide</strong> · A → B → C
              </span>
              <span className="detail-meta-item">
                <Globe2 size={13} aria-hidden="true" /> {sector.region}
              </span>
              <span className="detail-meta-item">
                <Clock size={13} aria-hidden="true" /> {sector.reading_time_minutes} min
              </span>
              {sector.last_reviewed_date && (
                <span className="detail-meta-item">
                  <Calendar size={13} aria-hidden="true" /> {sector.last_reviewed_date}
                </span>
              )}
            </div>
          </div>
        </div>

        {glanceItems.length > 0 && (
          <div className="glance-grid" aria-label="Industry at a glance">
            {glanceItems.map((card) => {
              const Icon = ICON_MAP[card.icon as keyof typeof ICON_MAP] ?? Layers;
              return (
                <div className="glance-card" key={card.id}>
                  <span className="glance-label">
                    <Icon size={13} aria-hidden="true" /> {card.label}
                  </span>
                  <strong>{card.value}</strong>
                  <span>{card.detail}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
