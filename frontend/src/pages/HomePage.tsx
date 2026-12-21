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
    subtitle: 'Industrial machinery & official taxonomy home for electrical OEMs',
    icon: Factory,
    status: 'planned' as const,
    meta: 'Cross-ref: Energy & Power',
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
    description: 'Explore the grid voltage flow, cutaway diagram, and 7-step factory build.',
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
      {/* 1. Editorial Masthead Hero */}
      <section className="hero-section hero-editorial">
        <div className="container hero-centered">
          <div className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            BizSamjho · Business Research &amp; Learning Platform
          </div>
          <h1 className="hero-title hero-title-centered">
            Understand <span className="editorial-em">industries</span> in minutes, not days.
          </h1>
          <p className="hero-intro hero-intro-centered">
            Plain-language sector guides backed by visual hierarchies, comparison matrices, and
            source-verified research — built for curious beginners and serious analysts alike.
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

          <nav className="quick-jumps quick-jumps-center" aria-label="Example searches and entry points">
            <span className="quick-jumps-label">Jump to:</span>
            <Link to="/sectors/indian-transformer" className="quick-jump-link">
              Transformer Industry
            </Link>
            <span className="quick-jump-sep" aria-hidden="true">·</span>
            <Link to="/sectors/indian-transformer?tab=hierarchy" className="quick-jump-link">
              Industry Hierarchy
            </Link>
            <span className="quick-jump-sep" aria-hidden="true">·</span>
            <Link to="/sectors/indian-transformer?tab=barriers" className="quick-jump-link">
              Entry Barriers
            </Link>
            <span className="quick-jump-sep" aria-hidden="true">·</span>
            <Link to="/glossary?term=ebitda" className="quick-jump-link">
              EBITDA
            </Link>
            <span className="quick-jump-sep" aria-hidden="true">·</span>
            <Link to="/glossary?term=roce" className="quick-jump-link">
              ROCE
            </Link>
          </nav>

          <div className="hero-standards-strip" aria-label="Platform research standards">
            <div className="hero-standard-item">
              <span className="mono-figure">01</span>
              <span>Two reading depths: Beginner &amp; Analyst</span>
            </div>
            <div className="hero-standard-item">
              <span className="mono-figure">02</span>
              <span>Every claim tagged Fact, Interpretation, or Assumption</span>
            </div>
            <div className="hero-standard-item">
              <span className="mono-figure">03</span>
              <span>Educational research — zero investment advice</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Reference Guide (Editorial Spread) */}
      <section className="page-band page-band-subtle" aria-labelledby="featured-heading">
        <div className="container">
          <div className="section-header editorial-section-head">
            <div>
              <div className="eyebrow">Featured Reference Guide</div>
              <h2 id="featured-heading">Start with our flagship sector dossier</h2>
              <p className="section-subtitle">
                From first-principles overview to official taxonomy, segment economics, and entry
                barriers.
              </p>
            </div>
            <Link className="btn btn-secondary" to="/sectors">
              Browse all guides <ArrowRight size={15} aria-hidden="true" />
            </Link>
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

      {/* 3. Macro-Sector Landscape (Hairline Index Directory — no generic card soup) */}
      <section className="page-band" aria-labelledby="categories-heading">
        <div className="container">
          <div className="section-header editorial-section-head">
            <div>
              <div className="eyebrow">Explore by Macro-Sector</div>
              <h2 id="categories-heading">Browse the business landscape</h2>
              <p className="section-subtitle">
                One clean, non-duplicated taxonomy mapping macro-sectors down to product categories
                and sub-segments.
              </p>
            </div>
            <Link className="btn btn-ghost" to="/sectors">
              View full directory <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="sector-index-grid">
            {MACRO_CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              if (cat.status === 'active' && cat.to) {
                return (
                  <Link key={cat.name} to={cat.to} className="sector-index-row is-active">
                    <div className="sector-index-lead">
                      <span className="sector-index-icon" aria-hidden="true">
                        <Icon size={17} />
                      </span>
                      <div>
                        <div className="sector-index-title-row">
                          <h3>{cat.name}</h3>
                          <span className="tax-status-live">Published</span>
                        </div>
                        <p>{cat.subtitle}</p>
                      </div>
                    </div>
                    <div className="sector-index-meta">
                      <span className="mono-figure">{cat.meta}</span>
                      <span className="sector-index-cta">
                        Explore <ArrowRight size={14} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                );
              }
              return (
                <div key={cat.name} className="sector-index-row is-planned" aria-disabled="true">
                  <div className="sector-index-lead">
                    <span className="sector-index-icon muted" aria-hidden="true">
                      <Icon size={17} />
                    </span>
                    <div>
                      <div className="sector-index-title-row">
                        <h3>{cat.name}</h3>
                      </div>
                      <p>{cat.subtitle}</p>
                    </div>
                  </div>
                  <div className="sector-index-meta">
                    <span className="tax-status-muted">{cat.meta}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Popular Explorations — Numbered Editorial Ledger */}
      <section className="page-band page-band-subtle" aria-labelledby="explorations-heading">
        <div className="container">
          <div className="section-header editorial-section-head">
            <div>
              <div className="eyebrow">Guided Questions</div>
              <h2 id="explorations-heading">Jump straight to a key question</h2>
              <p className="section-subtitle">
                Short entry points into the diagrams, taxonomies, and case studies readers visit
                most.
              </p>
            </div>
          </div>

          <div className="explorations-grid">
            {POPULAR_EXPLORATIONS.map((item, idx) => (
              <Link key={item.question} to={item.to} className="exploration-row">
                <span className="exploration-index mono-figure" aria-hidden="true">
                  {String(idx + 1).padStart(2, '0')}
                </span>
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

      {/* 5. Latest Insights — Editorial Briefing Columns */}
      {(catalog.data?.insights?.length ?? 0) > 0 && (
        <section className="page-band" aria-labelledby="insights-heading">
          <div className="container">
            <div className="section-header editorial-section-head">
              <div>
                <div className="eyebrow">Research Briefing</div>
                <h2 id="insights-heading">Key takeaways from published research</h2>
              </div>
              <Link className="btn btn-ghost" to="/methodology">
                How we verify claims <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="editorial-brief-grid">
              {catalog.data?.insights.map((insight) => {
                const targetSlug =
                  insight.sector_slug || featuredSector?.slug || 'indian-transformer';
                return (
                  <Link
                    key={insight.id}
                    to={`/sectors/${targetSlug}#${insight.section_anchor}`}
                    className="editorial-brief-item"
                  >
                    <div className="card-top-row">
                      <ClaimBadge type={insight.claim_type} />
                      <span className="card-meta-tag">{insight.audience}</span>
                    </div>
                    <h3>{insight.title}</h3>
                    <p>{insight.summary}</p>
                    <span className="sector-card-cta">
                      Read in guide <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 6. Plain-Language Finance Concepts — Clean Ruled Glossary Ledger */}
      <section className="page-band page-band-subtle" aria-labelledby="concepts-heading">
        <div className="container">
          <div className="section-header editorial-section-head">
            <div>
              <div className="eyebrow">
                <BookOpen size={13} aria-hidden="true" /> Plain-Language Finance
              </div>
              <h2 id="concepts-heading">Core concepts, explained without jargon</h2>
              <p className="section-subtitle">
                Everyday explanations paired with formulas and sector context.
              </p>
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
            <div className="glossary-ledger-grid">
              {coreConcepts.map((term) => (
                <Link
                  key={term.id}
                  to={`/glossary?term=${term.slug}`}
                  className="glossary-ledger-item"
                >
                  <div className="card-meta-tag">{term.category}</div>
                  <h3>{term.term}</h3>
                  <p>{term.simple_explanation}</p>
                  {term.formula && (
                    <div className="glossary-formula-preview mono-figure">{term.formula}</div>
                  )}
                  <span className="sector-card-cta">
                    Definition &amp; example <ArrowRight size={14} aria-hidden="true" />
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
