import { Link, useOutletContext } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Clock,
  Compass,
  Factory,
  Globe2,
  LineChart,
  Search,
} from 'lucide-react';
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
              Understand Businesses. Beyond the Numbers.
            </div>
            <h1 className="hero-title">
              See how the <span className="editorial-em">business world</span> really works.
            </h1>
            <p className="hero-intro">
              Clear, source-backed guides to the industries shaping everyday life. Start with plain
              language if you&rsquo;re new — switch to deeper analytical detail whenever you want.
            </p>

            <div className="hero-actions">
              <Link className="btn btn-primary" to="/sectors">
                Explore sectors <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link className="btn btn-secondary" to="/glossary">
                Learn financial terms
              </Link>
            </div>

            <button
              type="button"
              className="hero-search-bar"
              onClick={openSearch}
              aria-label="Open search dialog for sectors and financial terms"
            >
              <Search size={17} aria-hidden="true" />
              <span>Search sectors, industries, or terms like EBITDA &amp; ROCE…</span>
            </button>
          </div>

          <aside className="hero-visual" aria-label="Built for beginners and analysts">
            <div className="hero-card-label">One Platform · Two Reading Depths</div>
            <div className="audience-split">
              <div className="audience-pillar">
                <span className="pillar-icon" aria-hidden="true">
                  <BookOpen size={17} />
                </span>
                <div>
                  <h3>For Beginners &amp; Students</h3>
                  <p>
                    No finance jargon required. Understand what an industry makes, who buys it, and
                    why everyday terms matter — in plain English.
                  </p>
                </div>
              </div>
              <div className="audience-pillar">
                <span className="pillar-icon" aria-hidden="true">
                  <LineChart size={17} />
                </span>
                <div>
                  <h3>For Investors &amp; Analysts</h3>
                  <p>
                    Value-chain mechanics, contract risks, cost-driver sensitivity, and transparent
                    sourcing — with zero fabricated market figures.
                  </p>
                </div>
              </div>
              <div className="audience-pillar">
                <span className="pillar-icon" aria-hidden="true">
                  <Compass size={17} />
                </span>
                <div>
                  <h3>Honest Research Labels</h3>
                  <p>
                    Every major section distinguishes verified facts, analyst interpretations,
                    forward-looking assumptions, and pending data.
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
              <div className="eyebrow">Featured Research</div>
              <h2 id="featured-heading">Start with our flagship sector guide</h2>
              <p className="section-subtitle">
                Every guide places each sub-sector inside its real industrial hierarchy so you see
                how related businesses connect.
              </p>
            </div>
            <Link className="btn btn-ghost" to="/sectors">
              View all sectors <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {catalog.loading && <LoadingCards count={2} label="Loading featured sectors…" />}

          {catalog.error && (
            <ErrorState message={catalog.error.message} onRetry={catalog.reload} />
          )}

          {!catalog.loading && !catalog.error && featuredSector && (
            <>
              <Link
                to={`/sectors/${featuredSector.slug}`}
                className="sector-card sector-card-featured"
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                  <div className="card-top-row">
                    <span className="card-icon" aria-hidden="true">
                      <Factory size={20} />
                    </span>
                    <span className="claim-badge claim-fact">Published Guide</span>
                  </div>

                  <div>
                    <div className="hierarchy-path-pill" style={{ marginBottom: '0.4rem' }}>
                      {featuredSector.macro_sector
                        ? `${featuredSector.macro_sector} · ${featuredSector.parent_sector} · ${featuredSector.industry_group}`
                        : featuredSector.category}
                    </div>
                    <h3 style={{ fontSize: '1.65rem' }}>{featuredSector.name}</h3>
                    <p style={{ marginTop: '0.5rem' }}>{featuredSector.summary}</p>
                  </div>

                  <div className="sector-card-meta">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Globe2 size={14} aria-hidden="true" /> {featuredSector.region}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Clock size={14} aria-hidden="true" /> {featuredSector.reading_time_minutes}{' '}
                      min read
                    </span>
                    {featuredSector.last_reviewed_date && (
                      <span>Reviewed {featuredSector.last_reviewed_date}</span>
                    )}
                  </div>

                  <span className="sector-card-cta">
                    Read 15-section analysis <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </div>

                <div className="featured-highlights">
                  <div>
                    <div className="eyebrow" style={{ marginBottom: '0.65rem' }}>
                      What you will learn
                    </div>
                    <ul>
                      {featuredSector.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="tag-row">
                    {featuredSector.tags.slice(0, 4).map((tag) => (
                      <span className="tag-chip" key={tag}>
                        {tag.replace(/-/g, ' ')}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>

              {(catalog.data?.upcoming_sectors?.length ?? 0) > 0 && (
                <div className="roadmap-block">
                  <div className="eyebrow" style={{ marginBottom: 'var(--space-4)' }}>
                    Coming Next in Our Research Pipeline
                  </div>
                  <div className="roadmap-grid">
                    {catalog.data?.upcoming_sectors.map((sector) => (
                      <div className="sector-card sector-card-planned" key={sector.id}>
                        <div className="card-top-row">
                          <span className="card-meta-tag">{sector.category}</span>
                          <span className="claim-badge claim-unavailable">Planned</span>
                        </div>
                        <h3>{sector.name}</h3>
                        <p>{sector.summary}</p>
                        <div className="sector-card-meta" style={{ marginTop: 'auto' }}>
                          <span>{sector.region} · In research pipeline</span>
                        </div>
                      </div>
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
                How we verify claims <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="insights-grid">
              {catalog.data?.insights.map((insight) => (
                <Link
                  key={insight.id}
                  to={`/sectors/indian-transformer#${insight.section_anchor}`}
                  className="insight-card"
                >
                  <div className="card-top-row">
                    <ClaimBadge type={insight.claim_type} />
                    <span className="card-meta-tag">{insight.audience}</span>
                  </div>
                  <h3>{insight.title}</h3>
                  <p>{insight.summary}</p>
                  <span className="sector-card-cta">
                    Jump to section <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              ))}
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
                You shouldn&rsquo;t need a finance degree to read a business report. Click any
                concept for its simple explanation and technical definition.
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
