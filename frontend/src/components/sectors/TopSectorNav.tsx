import { Link } from 'react-router-dom';
import { Car, Cpu, Factory, FlaskConical, Landmark, Layers, Zap } from 'lucide-react';
import { BUSINESS_LANDSCAPE, type TaxonomyMacroSector } from '../../data/industryTaxonomy';

const MACRO_ICONS: Record<TaxonomyMacroSector['iconKey'], typeof Zap> = {
  zap: Zap,
  factory: Factory,
  car: Car,
  landmark: Landmark,
  flask: FlaskConical,
  cpu: Cpu,
};

interface TopSectorNavProps {
  activeMacroId?: string;
  /** Optional handler to update URL params smoothly on SectorsPage; falls back to Link navigation on detail pages. */
  onSelectMacro?: (macroId: string) => void;
  showAllOption?: boolean;
}

export function TopSectorNav({
  activeMacroId = '',
  onSelectMacro,
  showAllOption = true,
}: TopSectorNavProps) {
  return (
    <nav className="top-sector-nav" aria-label="Sector navigation">
      <div className="top-sector-nav-inner">
        {showAllOption &&
          (onSelectMacro ? (
            <button
              type="button"
              className={`top-sector-link ${activeMacroId === '' ? 'is-active' : ''}`}
              aria-current={activeMacroId === '' ? 'true' : undefined}
              onClick={() => onSelectMacro('')}
            >
              <Layers size={14} aria-hidden="true" />
              <span>All Sectors</span>
            </button>
          ) : (
            <Link
              to="/sectors"
              className={`top-sector-link ${activeMacroId === '' ? 'is-active' : ''}`}
            >
              <Layers size={14} aria-hidden="true" />
              <span>All Sectors</span>
            </Link>
          ))}

        {BUSINESS_LANDSCAPE.map((macro) => {
          const Icon = MACRO_ICONS[macro.iconKey];
          const isActive = activeMacroId === macro.id;
          const targetUrl = `/sectors?macro_sector=${encodeURIComponent(macro.id)}`;

          if (onSelectMacro) {
            return (
              <button
                key={macro.id}
                type="button"
                className={`top-sector-link ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => onSelectMacro(macro.id)}
              >
                <Icon size={14} aria-hidden="true" />
                <span>{macro.name}</span>
                {macro.publishedGuides > 0 && (
                  <span className="top-sector-dot" aria-label="Published guide available" />
                )}
              </button>
            );
          }

          return (
            <Link
              key={macro.id}
              to={targetUrl}
              className={`top-sector-link ${isActive ? 'is-active' : ''}`}
              aria-current={isActive ? 'true' : undefined}
            >
              <Icon size={14} aria-hidden="true" />
              <span>{macro.name}</span>
              {macro.publishedGuides > 0 && (
                <span className="top-sector-dot" aria-label="Published guide available" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
