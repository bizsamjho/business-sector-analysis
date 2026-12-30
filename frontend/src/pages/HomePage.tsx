import { Link, useOutletContext } from 'react-router-dom';
import { ArrowRight, Compass, Search } from 'lucide-react';
import { SectorVisualCardsGrid } from '../components/visualStudio/SectorVisualCardsGrid';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

interface LayoutContext {
  openSearch: () => void;
}

export function HomePage() {
  useDocumentTitle('Understand How Businesses Really Work');
  const { openSearch } = useOutletContext<LayoutContext>();

  return (
    <div className="mh-page explorer-fade-in">
      {/* Section 1: Welcome & Introduction */}
      <section className="mh-hero" aria-label="Welcome to BizSamjho">
        <span className="mh-eyebrow">BizSamjho · Business Learning Platform</span>
        <h1 className="mh-title">
          Understand How Businesses{' '}
          <em className="mh-title-accent">Really</em> Work.
        </h1>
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

        <SectorVisualCardsGrid />
      </section>
    </div>
  );
}
