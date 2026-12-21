import { Link, useOutletContext } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Compass,
  GitBranch,
  LineChart,
  Search,
  ShieldAlert,
} from 'lucide-react';
import { PlannedSectorCard, PublishedSectorCard } from '../components/sectors/SectorCard';
import { ClaimBadge } from '../components/ui/ClaimBadge';
import { ErrorState, LoadingCards } from '../components/ui/States';
import { useAsyncData } from '../hooks/useAsyncData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { fetchGlossary } from '../services/glossaryApi';
import { fetchSectorCatalog } from '../services/sectorsApi';

interface LayoutContext {
  openSearch: () => void;
}

const CORE_CONCEPT_SLUGS = [
  'ebitda',
  'roce',
  'working-capital',
  'operating-margin',
  'debt-to-equity',
  'free-cash-flow',
];

const QUICK_JUMPS = [
  { label: 'Transformer Industry', to: '/sectors/indian-transformer' },
  { label: 'Industry Hierarchy', to: '/sectors/indian-transformer?tab=hierarchy' },
  { label: 'Entry Barriers', to: '/sectors/indian-transformer?tab=barriers' },
  { label: 'How It Works', to: '/sectors/indian-transformer?tab=how-it-works' },
  { label: 'EBITDA', to: '/glossary?term=ebitda' },
  { label: 'ROCE', to: '/glossary?term=roce' },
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
      <section className="hero-section">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              Interactive Industry Intelligence
            </div>
            <h1 className="hero-title">
              Understand <span className="editorial-em">industries</span> in minutes, not days.
            </h1>
            <p className="hero-intro">
              Visual hierarchies, interactive diagrams, entry-barrier comparisons, and plain-English
              definitions — designed for beginners and rigorous enough for experienced analysts.
            </p>

            {/* Search elevated as the primary discovery entry point */}
            <button
              type="button"
              className="hero-search-bar hero-search-prominent"
              onClick={openSearch}
              aria-label="Open search dialog for industries and financial terms"
            >
              <Search size={18} aria-hidden="true" />
              <span>Search industries, segments, or terms like EBITDA &amp; ROCE…</span>
              <span className="kbd-hint" aria-hidden="true">
                Ctrl K
              </span>
            </button>

            <div className="quick-jumps" aria-label="Popular explorations">
              <span className="quick-jumps-label">Jump to:</span>
              {QUICK_JUMPS.map((item) => (
                <Link key={item.label} to={item.to} className="filter-chip">
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="hero-actions" style={{ marginTop: 'var(--space-5)', marginBottom: 0 }}>
              <Link className="btn btn-primary" to="/sectors">
                Explore industries <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link className="btn btn-secondary" to="/glossary">
                Plain-language glossary
              </Link>
            </div>
          </div>

          <aside className="hero-visual" aria-label="How BizSamjho organizes research">
            <div className="hero-card-label">Our Progressive Exploration Flow</div>
            <div className="audience-split">
              <div className="audience-pillar">
                <span className="pillar-icon" aria-hidden="true">
                  <Compass size={17} />
                </span>
                <div>
                  <h3>1. Big Picture First</h3>
                  <p>
                    Six at-a-glance cards answer what the industry does, who plays, what drives
                    demand, and where openings exist in 60 seconds.
                  </p>
                </div>
              </div>
              <div className="audience-pillar">
                <span className="pillar-icon" aria-hidden="true">
                  <GitBranch size={17} />
                </span>
                <div>
                  <h3>2. Hierarchy &amp; Drill-Down</h3>
                  <p>
                    Click from Macro-Sector down to product categories and sub-segments without
                    mixing components, processes, or customers.
                  </p>
                </div>
              </div>
              <div className="audience-pillar">
                <span className="pillar-icon" aria-hidden="true">
                  <ShieldAlert size={17} />
                </span>
                <div>
                  <h3>3. Entry Barriers &amp; Moats</h3>
                  <p>
                    Compare capital needs, engineering depth, certifications, approvals, and
                    working capital across every segment independently.
                  </p>
                </div>
              </div>
              <div className="audience-pillar">
                <span className="pillar-icon" aria-hidden="true">
                  <BookOpen size={17} />
                </span>
                <div>
                  <h3>4. Two Reading Depths</h3>
                  <p>
                    Toggle between Beginner View and Analyst View — backed by honest labels for
                    facts, interpretations, assumptions, and pending data.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="page-band page-band-subtle" aria-labelledby="featured-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="eyebrow">Featured Interactive Explorer</div>
              <h2 id="featured-heading">Start with our reference industry guide</h2>
              <p className="section-subtitle">
                Every industry follows the same reusable framework: Overview → Hierarchy → Entry
                Barriers → How It Works → Deep Research.
              </p>
            </div>
            <Link className="btn btn-ghost" to="/sectors">
              Browse all industries <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {catalog.loading && <LoadingCards count={2} label="Loading featured industries…" />}

          {catalog.error && (
            <ErrorState message={catalog.error.message} onRetry={catalog.reload} />
          )}

          {!catalog.loading && !catalog.error && featuredSector && (
            <>
              <PublishedSectorCard sector={featuredSector} featured />

              {(catalog.data?.upcoming_sectors?.length ?? 0) > 0 && (
                <div className="roadmap-block">
                  <div className="eyebrow" style={{ marginBottom: 'var(--space-4)' }}>
                    Coming Next · Multi-Industry Architecture Ready
                  </div>
                  <div className="roadmap-grid">
                    {catalog.data?.upcoming_sectors.map((sector) => (
                      <PlannedSectorCard sector={sector} key={sector.id} />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {(catalog.data?.insights?.length ?? 0) > 0 && (
        <section className="page-band" aria-labelledby="insights-heading">
          <div className="container">
            <div className="section-header">
              <div>
                <div className="eyebrow">Latest Insights</div>
                <h2 id="insights-heading">Key takeaways from published research</h2>
              </div>
              <Link className="btn btn-ghost" to="/methodology">
                <LineChart size={15} aria-hidden="true" /> How we verify claims
              </Link>
            </div>

            <div className="insights-grid">
              {catalog.data?.insights.map((insight) => {
                const targetSlug = insight.sector_slug || featuredSector?.slug || 'indian-transformer';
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

      <section className="page-band page-band-subtle" aria-labelledby="concepts-heading">
        <div className="container">
          <div className="section-header">
            <div>
              <div className="eyebrow">Plain-Language Finance</div>
              <h2 id="concepts-heading">Understand the terms analysts actually use</h2>
              <p className="section-subtitle">
                Every term pairs a simple everyday explanation with its precise financial definition.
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
                    See definition &amp; example <ArrowRight size={14} aria-hidden="true" />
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
