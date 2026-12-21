import { Link, useOutletContext } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Car,
  Cpu,
  Factory,
  FlaskConical,
  Landmark,
  Search,
  ShoppingBag,
  Sparkles,
  Zap,
} from 'lucide-react';
import { PublishedSectorCard } from '../components/sectors/SectorCard';
import { ClaimBadge } from '../components/ui/ClaimBadge';
import { ErrorState, LoadingCards } from '../components/ui/States';
import { useAsyncData } from '../hooks/useAsyncData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { fetchGlossary } from '../services/glossaryApi';
import { fetchSectorCatalog } from '../services/sectorsApi';

interface LayoutContext {
  openSearch: () => void;
}

const MACRO_CATEGORIES = [
  {
    name: 'Energy & Power',
    subtitle: 'Power generation, transmission & distribution, transformers & grid EPC',
    icon: Zap,
    status: 'active' as const,
    meta: '1 guide · 1 company',
    to: '/sectors/indian-transformer',
  },
  {
    name: 'Industrials',
    subtitle: 'Official NSE/GICS home for Capital Goods & Electrical Equipment OEMs',
    icon: Factory,
    status: 'active' as const,
    meta: 'Taxonomy view',
    to: '/sectors/indian-transformer?tab=hierarchy',
  },
  {
    name: 'Automotive',
    subtitle: 'Vehicle OEMs, EV transitions & component makers',
    icon: Car,
    status: 'planned' as const,
    meta: 'Coming soon',
  },
  {
    name: 'Banking & Finance',
    subtitle: 'Deposits, lending spreads & credit cycles',
    icon: Landmark,
    status: 'planned' as const,
    meta: 'Coming soon',
  },
  {
    name: 'Pharmaceuticals',
    subtitle: 'Generics, APIs, R&D & regulation',
    icon: FlaskConical,
    status: 'planned' as const,
    meta: 'Planned',
  },
  {
    name: 'Consumer Goods',
    subtitle: 'Staples, retail distribution & brand moats',
    icon: ShoppingBag,
    status: 'planned' as const,
    meta: 'Planned',
  },
  {
    name: 'Technology',
    subtitle: 'Software, IT services & digital infrastructure',
    icon: Cpu,
    status: 'planned' as const,
    meta: 'Planned',
  },
  {
    name: 'Real Estate & Build',
    subtitle: 'Commercial assets, cement & building systems',
    icon: Building2,
    status: 'planned' as const,
    meta: 'Planned',
  },
];

const POPULAR_EXPLORATIONS = [
  {
    question: 'How transformers actually move electricity',
    tag: 'Visual Diagram',
    to: '/sectors/indian-transformer?tab=how-it-works',
    description: 'Explore the grid voltage flow, cutaway SVG, and 7-step factory build.',
  },
  {
    question: 'Why transformers are not a standalone sector',
    tag: 'Hierarchy',
    to: '/sectors/indian-transformer?tab=hierarchy',
    description: 'Trace AMFI/NSE, GICS (20104020), and NIC-2008 (27102) classifications.',
  },
  {
    question: 'Which segments are hardest to enter — and where openings exist',
    tag: 'Entry Barriers',
    to: '/sectors/indian-transformer?tab=barriers',
    description: 'Compare 9 segments across an interactive Barrier vs. Opportunity matrix.',
  },
  {
    question: 'Case Study: Techno Electric (NSE: TECHNOE)',
    tag: 'Company Deep Dive',
    to: '/companies/techno-electric',
    description: 'How a power EPC, smart-metering & data-centre builder differs from a transformer OEM.',
  },
  {
    question: 'EBITDA, ROCE & Working Capital in plain English',
    tag: 'Glossary',
    to: '/glossary',
    description: 'Simple everyday definitions paired with exact formulas and examples.',
  },
];

const CORE_CONCEPT_SLUGS = [
  'ebitda',
  'roce',
  'working-capital',
  'operating-margin',
  'debt-to-equity',
  'free-cash-flow',
];

export function HomePage() {
  useDocumentTitle('Understand Businesses. Beyond the Numbers.');
  const { openSearch } = useOutletContext<LayoutContext>();

  const catalog = useAsyncData((signal) => fetchSectorCatalog({ limit: 6 }, signal), []);
  const glossary = useAsyncData((signal) => fetchGlossary(undefined, signal), []);

  const featuredSector = catalog.data?.items[0] ?? null;
  const coreConcepts = (glossary.data?.items ?? []).filter((term) =>
    CORE_CONCEPT_SLUGS.includes(term.slug),
  );

  return (
    <>
      {/* 1. Calm, Discovery-First Editorial Hero */}
      <section className="hero-section hero-editorial">
        <div className="container hero-centered">
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            BizSamjho · Interactive Industry Intelligence
          </div>
          <h1 className="hero-title hero-title-centered">
            Understand <span className="editorial-em">industries</span> in minutes, not days.
          </h1>
          <p className="hero-intro hero-intro-centered">
            An interactive knowledge explorer combining visual hierarchies, entry-barrier matrices,
            and plain-English explanations — built for both beginners and serious analysts.
          </p>

          <button
            type="button"
            className="hero-search-bar hero-search-center"
            onClick={openSearch}
            aria-label="Open universal search for industries, segments, and financial terms"
          >
            <Search size={18} aria-hidden="true" />
            <span>Search industries, segments, or terms like EBITDA, CRGO, ROCE…</span>
            <span className="kbd-hint" aria-hidden="true">
              Ctrl K
            </span>
          </button>

          <div className="quick-jumps quick-jumps-center" aria-label="Example searches and entry points">
            <span className="quick-jumps-label">Try:</span>
            <Link to="/sectors/indian-transformer" className="filter-chip">
              Transformer Industry
            </Link>
            <Link to="/sectors/indian-transformer?tab=hierarchy" className="filter-chip">
              Industry Hierarchy
            </Link>
            <Link to="/sectors/indian-transformer?tab=barriers" className="filter-chip">
              Entry Barriers
            </Link>
            <Link to="/glossary?term=ebitda" className="filter-chip">
              EBITDA
            </Link>
            <Link to="/glossary?term=roce" className="filter-chip">
              ROCE
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Macro Taxonomy Discovery Grid */}
      <section className="page-band" aria-labelledby="categories-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="eyebrow">Explore by Macro-Sector</div>
              <h2 id="categories-heading">Browse the business landscape</h2>
              <p className="section-subtitle">
                Every guide sits inside one clean, non-duplicated taxonomy — from macro-sector down
                to product categories and sub-segments.
              </p>
            </div>
            <Link className="btn btn-ghost" to="/sectors">
              View all guides <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="taxonomy-cat-grid">
            {MACRO_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              if (cat.status === 'active' && cat.to) {
                return (
                  <Link key={cat.name} to={cat.to} className="taxonomy-cat-card is-active">
                    <div className="card-top-row">
                      <span className="card-icon" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                      <span className="tax-status-live">{cat.meta}</span>
                    </div>
                    <h3>{cat.name}</h3>
                    <p>{cat.subtitle}</p>
                    <span className="sector-card-cta">
                      Explore now <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                );
              }
              return (
                <div key={cat.name} className="taxonomy-cat-card is-planned" aria-disabled="true">
                  <div className="card-top-row">
                    <span className="card-icon muted" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <span className="tax-status-muted">{cat.meta}</span>
                  </div>
                  <h3>{cat.name}</h3>
                  <p>{cat.subtitle}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Featured Interactive Explorer + Research Pipeline */}
      <section className="page-band page-band-subtle" aria-labelledby="featured-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="eyebrow">Featured Reference Guide</div>
              <h2 id="featured-heading">See the interactive explorer in action</h2>
              <p className="section-subtitle">
                Level A quick understanding → Level B hierarchy &amp; barriers → Level C deep analyst
                research.
              </p>
            </div>
          </div>

          {catalog.loading && <LoadingCards count={2} label="Loading featured industries…" />}
          {catalog.error && (
            <ErrorState message={catalog.error.message} onRetry={catalog.reload} />
          )}

          {!catalog.loading && !catalog.error && featuredSector && (
            <PublishedSectorCard sector={featuredSector} featured />
          )}
        </div>
      </section>

      {/* 4. Popular Explorations — Visual Curiosity Entry Points */}
      <section className="page-band" aria-labelledby="explorations-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="eyebrow">Popular Explorations</div>
              <h2 id="explorations-heading">Jump straight to a key question</h2>
            </div>
            <Sparkles size={18} color="var(--brand-accent)" aria-hidden="true" />
          </div>

          <div className="explorations-grid">
            {POPULAR_EXPLORATIONS.map((item) => (
              <Link key={item.question} to={item.to} className="exploration-row">
                <div className="exploration-meta">
                  <span className="exploration-tag">{item.tag}</span>
                  <h3>{item.question}</h3>
                  <p>{item.description}</p>
                </div>
                <ArrowRight size={18} className="exploration-arrow" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Latest Insights */}
      {(catalog.data?.insights?.length ?? 0) > 0 && (
        <section className="page-band page-band-subtle" aria-labelledby="insights-heading">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="eyebrow">Latest Insights</div>
                <h2 id="insights-heading">Key takeaways from published research</h2>
              </div>
              <Link className="btn btn-ghost" to="/methodology">
                How we verify claims <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="insights-grid">
              {catalog.data?.insights.map((insight) => {
                const targetSlug =
                  insight.sector_slug || featuredSector?.slug || 'indian-transformer';
                return (
                  <Link
                    key={insight.id}
                    to={`/sectors/${targetSlug}#${insight.section_anchor}`}
                    className="insight-card"
                  >
                    <div className="card-top-row">
                      <ClaimBadge type={insight.claim_type} />
                      <span className="card-meta-tag">{insight.audience}</span>
                    </div>
                    <h3>{insight.title}</h3>
                    <p>{insight.summary}</p>
                    <span className="sector-card-cta">
                      Jump to explorer <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 6. Plain-Language Finance Concepts */}
      <section className="page-band" aria-labelledby="concepts-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="eyebrow">
                <BookOpen size={13} aria-hidden="true" /> Plain-Language Finance
              </div>
              <h2 id="concepts-heading">Core concepts, explained without jargon</h2>
            </div>
            <Link className="btn btn-ghost" to="/glossary">
              Open full glossary <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {glossary.loading && <LoadingCards count={3} label="Loading financial concepts…" />}
          {glossary.error && (
            <ErrorState message={glossary.error.message} onRetry={glossary.reload} />
          )}

          {!glossary.loading && !glossary.error && (
            <div className="concepts-grid">
              {coreConcepts.map((term) => (
                <Link
                  key={term.id}
                  to={`/glossary?term=${term.slug}`}
                  className="concept-card"
                >
                  <div className="card-meta-tag">{term.category}</div>
                  <h3>{term.term}</h3>
                  <p>{term.simple_explanation}</p>
                  <span className="sector-card-cta">
                    See definition &amp; formula <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
