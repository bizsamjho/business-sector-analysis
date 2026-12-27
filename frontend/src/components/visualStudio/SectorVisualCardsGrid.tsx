import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SectorArtwork } from './SectorArtwork';
import { BUSINESS_LANDSCAPE } from '../../data/industryTaxonomy';
import { ATLAS_SECTOR_META } from '../../data/visualStudioData';

interface SectorVisualCardsGridProps {
  /** Optional class name for grid spacing customization. */
  className?: string;
}

/** Illustrated 6-macro-sector discovery cards linking directly to the Industry Explorer. */
export function SectorVisualCardsGrid({ className = '' }: SectorVisualCardsGridProps) {
  return (
    <div className={`vs-three-col ${className}`.trim()}>
      {ATLAS_SECTOR_META.map((meta) => {
        const landscapeObj = BUSINESS_LANDSCAPE.find((m) => m.id === meta.id);
        const indCount = landscapeObj?.industries.length ?? 0;
        const subCount =
          landscapeObj?.industries.reduce((acc, i) => acc + i.subIndustries.length, 0) ?? 0;
        const isLive = landscapeObj?.status === 'published';

        const targetTo =
          meta.id === 'energy-power'
            ? '/sectors/energy-power'
            : meta.id === 'automotive'
              ? '/sectors/automotive'
              : meta.id === 'banking-finance'
                ? '/sectors/banking-finance'
                : meta.id === 'pharmaceuticals'
                  ? '/sectors/pharmaceuticals'
                  : `/sectors?macro_sector=${encodeURIComponent(meta.id)}`;

        return (
          <Link
            key={meta.id}
            to={targetTo}
            className={`vs-card is-interactive vs-atlas-card ${isLive ? 'is-selected' : ''}`}
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
            <SectorArtwork sectorId={meta.id} />

            <div>
              <div className="vs-section-head" style={{ marginBottom: 6 }}>
                <h3 className="vs-card-title" style={{ margin: 0, fontSize: '1.12rem' }}>
                  {meta.name}
                </h3>
                <span className="vs-badge">{meta.capitalIntensity} Capex</span>
              </div>

              <div className="vs-tier-row">
                <span className="vs-tier-chip is-sector">{indCount} Industries</span>
                <span className="vs-tier-chip is-sub">{subCount} Sub-Industries</span>
              </div>
            </div>

            <div className="vs-share-row" style={{ marginBottom: 0 }}>
              <div className="vs-share-head" style={{ fontSize: '0.78rem' }}>
                <span>Typical Margin / Return</span>
                <strong style={{ fontFamily: 'var(--font-mono)' }}>{meta.ebitdaRange}</strong>
              </div>
              <div className="vs-share-track" style={{ height: 7 }}>
                <div
                  className="vs-share-fill"
                  style={{ width: `${meta.marginBarPct}%`, background: meta.accentColor }}
                />
              </div>
            </div>

            <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              <strong style={{ color: 'var(--text-secondary)' }}>Investor Lens:</strong>{' '}
              {meta.investorLens}
            </p>

            <div className="mh-sector-foot" style={{ marginTop: 'auto', paddingTop: 4 }}>
              <span>
                {isLive && landscapeObj?.publishedGuides
                  ? `${landscapeObj.publishedGuides} guide available`
                  : 'Mapped taxonomy'}
              </span>
              <span className="ix-sector-action">
                Explore <ArrowRight size={13} aria-hidden="true" />
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
