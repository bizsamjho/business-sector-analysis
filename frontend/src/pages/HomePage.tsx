import { Link, useOutletContext } from 'react-router-dom';
import {
  ArrowRight,
  Car,
  Compass,
  Cpu,
  Factory,
  FlaskConical,
  Landmark,
  Search,
  Zap,
} from 'lucide-react';
import { BUSINESS_LANDSCAPE, type TaxonomyMacroSector } from '../data/industryTaxonomy';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

interface LayoutContext {
  openSearch: () => void;
}

const MACRO_ICONS: Record<TaxonomyMacroSector['iconKey'], typeof Zap> = {
  zap: Zap,
  factory: Factory,
  car: Car,
  landmark: Landmark,
  flask: FlaskConical,
  cpu: Cpu,
};

export function HomePage() {
  useDocumentTitle('Understand How Businesses Really Work');
  const { openSearch } = useOutletContext<LayoutContext>();

  return (
    <div className="mh-page explorer-fade-in">
      {/* Section 1: Welcome & Introduction */}
      <section className="mh-hero" aria-label="Welcome to BizSamjho">
        <span className="mh-eyebrow">BizSamjho · Business Learning Platform</span>
        <h1 className="mh-title">Understand How Businesses Really Work.</h1>
        <p className="mh-subtitle">
          Explore industries, discover how companies make money, and learn the business fundamentals
          behind the products and services we use every day.
        </p>

        <button
          type="button"
          className="mh-search-btn"
          onClick={openSearch}
          aria-label="Search an industry, company or business concept"
        >
          <Search size={18} aria-hidden="true" />
          <span>Search an industry, company or business concept...</span>
          <span className="kbd-hint" aria-hidden="true">
            Ctrl K
          </span>
        </button>
      </section>

      {/* Section 2: Start Learning */}
      <section aria-labelledby="start-learning-heading">
        <div className="mh-start-card">
          <div className="mh-start-copy">
            <span className="mh-start-icon" aria-hidden="true">
              <Compass size={21} />
            </span>
            <h2 id="start-learning-heading">New to Business? Start Here.</h2>
            <p>
              Learn the fundamentals of how businesses operate before exploring individual
              industries.
            </p>
          </div>
          <Link to="/learn/business-fundamentals" className="btn btn-primary">
            Start Learning <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Section 3: Explore Industries */}
      <section aria-labelledby="explore-industries-heading">
        <div className="mh-section-head">
          <div>
            <div className="eyebrow">Explore Industries</div>
            <h2 id="explore-industries-heading">Browse major business sectors</h2>
          </div>
          <Link to="/sectors" className="btn btn-secondary">
            Explore all industries <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="mh-sector-grid">
          {BUSINESS_LANDSCAPE.map((macro) => {
            const Icon = MACRO_ICONS[macro.iconKey];
            const isLive = macro.status === 'published';
            return (
              <Link
                key={macro.id}
                to={`/sectors?macro_sector=${encodeURIComponent(macro.id)}`}
                className="mh-sector-card"
              >
                <div className="card-top-row">
                  <span className={`ix-sector-icon accent-${macro.accent}`} aria-hidden="true">
                    <Icon size={17} />
                  </span>
                  {isLive && (
                    <span className="claim-badge claim-fact">
                      {macro.publishedGuides} guide
                    </span>
                  )}
                </div>
                <h3>{macro.name}</h3>
                <p>{macro.description}</p>
                <div className="mh-sector-foot">
                  <span>{isLive ? 'Guide available' : 'Mapped taxonomy'}</span>
                  <span className="ix-sector-action">
                    Explore <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Section 4: Featured Industry */}
      <section aria-labelledby="featured-industry-heading">
        <div className="mh-section-head">
          <div>
            <div className="eyebrow">Featured Industry</div>
            <h2 id="featured-industry-heading">Flagship guide</h2>
          </div>
        </div>

        <div className="mh-featured-card">
          <div className="mh-featured-body">
            <span className="hierarchy-path-pill" style={{ width: 'fit-content' }}>
              Energy &amp; Power · Transformers
            </span>
            <h3>Indian Transformer Industry</h3>
            <p>
              Learn how transformers move electricity from power plants to homes, how they are
              manufactured step by step, what drives costs, and which companies operate across the
              grid ecosystem.
            </p>
            <div style={{ marginTop: '0.25rem' }}>
              <Link to="/sectors/indian-transformer" className="btn btn-primary">
                Explore Industry <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mh-featured-media">
            <img
              src="/images/transformer-substation-editorial.jpg"
              alt="High-voltage power transformer and electrical substation"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
