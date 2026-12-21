import { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Car,
  CheckCircle2,
  Coins,
  Compass,
  Cpu,
  Factory,
  FlaskConical,
  Info,
  Landmark,
  Layers,
  Network,
  Search,
  Wrench,
  Zap,
} from 'lucide-react';
import { EcosystemHeroVisual } from '../components/explorer/EcosystemHeroVisual';
import { ErrorState, LoadingCards } from '../components/ui/States';
import {
  BUSINESS_LANDSCAPE,
  HOW_BUSINESSES_WORK_PATHS,
  findMacroById,
  type LearningPathway,
  type TaxonomyMacroSector,
} from '../data/industryTaxonomy';
import { useAsyncData } from '../hooks/useAsyncData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { fetchCompanies } from '../services/companiesApi';
import { fetchSectorCatalog } from '../services/sectorsApi';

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

const PATHWAY_ICONS: Record<LearningPathway['iconKey'], typeof Factory> = {
  factory: Factory,
  coins: Coins,
  layers: Layers,
  network: Network,
  wrench: Wrench,
};

const TRANSFORMER_MODULE_LINKS = [
  { label: '1. Overview', to: '/sectors/indian-transformer' },
  { label: '2. Industry Structure', to: '/sectors/indian-transformer?tab=structure' },
  { label: '3. Products & Segments', to: '/sectors/indian-transformer?tab=segments' },
  { label: '4. How It Works', to: '/sectors/indian-transformer?tab=how-it-works' },
  { label: '5. Business Economics', to: '/sectors/indian-transformer?tab=business' },
  { label: '6. Companies', to: '/sectors/indian-transformer?tab=companies' },
  { label: '7. Opportunities & Risks', to: '/sectors/indian-transformer?tab=opportunities' },
];

export function HomePage() {
  useDocumentTitle('Understand Businesses. Beyond the Numbers.');
  const { openSearch } = useOutletContext<LayoutContext>();
  const [selectedMacroId, setSelectedMacroId] = useState<string>('energy-power');

  const catalog = useAsyncData((signal) => fetchSectorCatalog({ limit: 6 }, signal), []);
  const companiesState = useAsyncData((signal) => fetchCompanies(undefined, signal), []);

  const featuredSector = catalog.data?.items[0] ?? null;
  const companies = Array.isArray(companiesState.data) ? companiesState.data : [];
  const activeMacro = findMacroById(selectedMacroId) ?? BUSINESS_LANDSCAPE[0];

  return (
    <div className="explorer-fade-in">
      {/* Section A: Compact Industry Explorer Hero */}
      <section className="ix-hero" aria-label="BizSamjho platform overview">
        <div className="container ix-hero-grid">
          <div className="ix-hero-copy">
            <div className="ix-brand-eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              BizSamjho · Interactive Industry Explorer
            </div>
            <h1 className="ix-hero-title">Understand Businesses. Beyond the Numbers.</h1>
            <p className="ix-hero-subtitle">
              Explore industries, understand business models, discover how products are
              manufactured, learn how money flows through businesses, and understand how companies
              operate.
            </p>

            <button
              type="button"
              className="ix-hero-search"
              onClick={openSearch}
              aria-label="Open universal search for industries, companies, and financial terms"
            >
              <Search size={17} aria-hidden="true" />
              <span>Search industries, companies, or business terms (e.g. Transformer, EBITDA)…</span>
              <span className="kbd-hint" aria-hidden="true">
                Ctrl K
              </span>
            </button>

            <div className="ix-hero-actions">
              <Link to="/sectors" className="btn btn-primary">
                <Compass size={16} aria-hidden="true" /> Explore Industries
              </Link>
              <Link to="/companies" className="btn btn-secondary">
                <Building2 size={16} aria-hidden="true" /> Explore Companies
              </Link>
            </div>

            <nav className="ix-hero-links" aria-label="Quick explorer entry points">
              <span>Quick start:</span>
              <Link to="/sectors/indian-transformer">Transformer Industry</Link>
              <span aria-hidden="true">·</span>
              <Link to="/sectors/indian-transformer?tab=how-it-works">Grid &amp; Cutaway Diagrams</Link>
              <span aria-hidden="true">·</span>
              <Link to="/glossary">Financial Glossary</Link>
            </nav>
          </div>

          <EcosystemHeroVisual />
        </div>
      </section>

      {/* Section B: Explore the Business Landscape */}
      <section className="ix-section ix-section-alt" aria-labelledby="landscape-heading">
        <div className="container">
          <div className="ix-section-head">
            <div>
              <div className="eyebrow">Business Landscape</div>
              <h2 id="landscape-heading">Explore industries by sector &amp; hierarchy</h2>
              <p>
                Select any macro-sector below to inspect its industries, sub-industries, and
                cross-sector connections.
              </p>
            </div>
            <Link to="/sectors" className="btn btn-secondary">
              Full Industry Directory <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="ix-taxonomy-note" role="note">
            <Info size={16} style={{ flexShrink: 0, marginTop: 2, color: 'var(--brand-primary)' }} aria-hidden="true" />
            <span>
              <strong>Illustrative explorer taxonomy:</strong> Sectors below are grouped to make
              navigation intuitive. Official market classifications (AMFI/NSE, GICS, NIC-2008) are
              shown separately inside each published guide&rsquo;s <em>Industry Structure</em> tab.
            </span>
          </div>

          <div className="ix-landscape-grid">
            {BUSINESS_LANDSCAPE.map((macro) => {
              const Icon = MACRO_ICONS[macro.iconKey];
              const isSelected = macro.id === activeMacro.id;
              const isLive = macro.status === 'published';
              return (
                <button
                  key={macro.id}
                  type="button"
                  className={`ix-sector-tile ${isLive ? 'is-live' : ''} ${isSelected ? 'is-selected' : ''}`}
                  aria-expanded={isSelected}
                  onClick={() => setSelectedMacroId(macro.id)}
                >
                  <div className="ix-sector-tile-top">
                    <span className={`ix-sector-icon accent-${macro.accent}`} aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <span className={isLive ? 'claim-badge claim-fact' : 'claim-badge claim-unavailable'}>
                      {isLive ? `${macro.publishedGuides} published guide` : 'Planned'}
                    </span>
                  </div>

                  <div>
                    <h3>{macro.name}</h3>
                    <p style={{ marginTop: '0.35rem' }}>{macro.description}</p>
                  </div>

                  <div className="ix-sub-pills">
                    {macro.industries.map((ind) => (
                      <span
                        key={ind.id}
                        className={`ix-sub-pill ${ind.status === 'published' ? 'is-live' : ''}`}
                      >
                        {ind.name}
                      </span>
                    ))}
                  </div>

                  <div className="ix-sector-tile-foot">
                    <span className="mono-figure">
                      {isLive
                        ? `${macro.publishedGuides} guide · ${macro.publishedCompanies} company`
                        : `${macro.industries.length} core industries mapped`}
                    </span>
                    <span className="ix-sector-action">
                      {isSelected ? 'Viewing hierarchy' : 'Inspect'} <ArrowRight size={13} aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Hierarchy Inspector for Selected Macro-Sector */}
          <div className="ix-hierarchy-panel explorer-panel-in" key={activeMacro.id}>
            <div className="ix-hierarchy-panel-head">
              <div>
                <div className="eyebrow">Selected Macro-Sector · {activeMacro.name}</div>
                <h3 style={{ margin: '0.25rem 0 0.3rem', fontSize: '1.2rem' }}>
                  Business Landscape → {activeMacro.name}
                </h3>
                {activeMacro.officialNote && (
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    {activeMacro.officialNote}
                  </p>
                )}
              </div>
              {activeMacro.to && (
                <Link to={activeMacro.to} className="btn btn-primary">
                  Open {activeMacro.name} guide <ArrowRight size={15} aria-hidden="true" />
                </Link>
              )}
            </div>

            <div className="ix-hierarchy-branches">
              {activeMacro.industries.map((industry) => (
                <div
                  key={industry.id}
                  className={`ix-branch-card ${industry.status === 'published' ? 'is-live' : ''}`}
                >
                  <div className="card-top-row">
                    <h4>{industry.name}</h4>
                    <span
                      className={
                        industry.status === 'published'
                          ? 'claim-badge claim-fact'
                          : 'claim-badge claim-unavailable'
                      }
                    >
                      {industry.status === 'published' ? 'Available' : 'Planned'}
                    </span>
                  </div>
                  <p>{industry.summary}</p>
                  {industry.subIndustries.length > 0 && (
                    <ul className="ix-branch-subs">
                      {industry.subIndustries.map((sub) => (
                        <li key={sub.id}>
                          <CheckCircle2
                            size={13}
                            color={sub.status === 'published' ? 'var(--status-positive-text)' : 'var(--text-muted)'}
                            aria-hidden="true"
                          />
                          {sub.slug ? (
                            <Link to={`/sectors/${sub.slug}`} style={{ color: 'var(--brand-primary)', fontWeight: 500 }}>
                              {sub.name}
                            </Link>
                          ) : (
                            <span>{sub.name}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                  {industry.to && (
                    <Link to={industry.to} className="ix-sector-action" style={{ marginTop: 'auto', paddingTop: '0.4rem' }}>
                      Explore {industry.name} <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {activeMacro.relatedMacroIds.length > 0 && (
              <div className="ix-related-bar">
                <span>Related sectors:</span>
                {activeMacro.relatedMacroIds.map((relId) => {
                  const target = findMacroById(relId);
                  if (!target) return null;
                  return (
                    <button
                      key={relId}
                      type="button"
                      className="ix-related-chip"
                      onClick={() => setSelectedMacroId(relId)}
                    >
                      {target.name} <ArrowRight size={12} aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section C: How Businesses Work */}
      <section className="ix-section" aria-labelledby="how-work-heading">
        <div className="container">
          <div className="ix-section-head">
            <div>
              <div className="eyebrow">How Businesses Work</div>
              <h2 id="how-work-heading">Learn industries through visual building blocks</h2>
              <p>
                Jump directly into the interactive diagrams and frameworks that explain how real
                businesses operate.
              </p>
            </div>
          </div>

          <div className="ix-pillars-grid">
            {HOW_BUSINESSES_WORK_PATHS.map((item) => {
              const Icon = PATHWAY_ICONS[item.iconKey];
              return (
                <Link key={item.id} to={item.to} className="ix-pillar-card">
                  <div className="card-top-row">
                    <span className="ix-pillar-icon" aria-hidden="true">
                      <Icon size={17} />
                    </span>
                    <span className="ix-pillar-badge">{item.badge}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  <span className="ix-pillar-cta">
                    Open explorer <ArrowRight size={13} aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section D: Featured Industry Explorer (Transformer Flagship) */}
      <section className="ix-section ix-section-alt" aria-labelledby="featured-explorer-heading">
        <div className="container">
          <div className="ix-section-head">
            <div>
              <div className="eyebrow">Featured Industry Explorer</div>
              <h2 id="featured-explorer-heading">
                Reference implementation: Indian Transformer Industry
              </h2>
              <p>
                Our first complete end-to-end interactive guide — from grid voltage physics to
                manufacturing steps, value chains, and business economics.
              </p>
            </div>
          </div>

          {catalog.loading && <LoadingCards count={1} label="Loading featured industry…" />}
          {catalog.error && (
            <ErrorState message={catalog.error.message} onRetry={catalog.reload} />
          )}

          {!catalog.loading && !catalog.error && featuredSector && (
            <div className="ix-featured-wrap">
              <div className="ix-featured-body">
                <div className="card-top-row">
                  <span className="hierarchy-path-pill">
                    Energy &amp; Power → Transmission &amp; Distribution → Transformers
                  </span>
                  <span className="claim-badge claim-fact">Complete Guide</span>
                </div>

                <h3>{featuredSector.name}</h3>
                <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
                  {featuredSector.summary}
                </p>

                <div className="ix-featured-modules" aria-label="Jump to transformer explorer section">
                  {TRANSFORMER_MODULE_LINKS.map((mod) => (
                    <Link key={mod.label} to={mod.to} className="ix-module-link">
                      <span>{mod.label}</span>
                      <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '0.4rem' }}>
                  <Link to={`/sectors/${featuredSector.slug}`} className="btn btn-primary">
                    Launch Transformer Explorer <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/sectors/${featuredSector.slug}?tab=how-it-works`}
                    className="btn btn-secondary"
                  >
                    See Grid &amp; Cutaway Diagrams
                  </Link>
                </div>
              </div>

              <div className="ix-featured-media">
                <img
                  src="/images/transformer-substation-editorial.jpg"
                  alt="High-voltage power transformer and substation infrastructure illustration"
                />
                <div className="ix-featured-media-cap">
                  Interactive grid schematic, component cutaway, 9-step factory flow, value chain,
                  and entry-barrier matrix included.
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Section E: Discover Companies */}
      <section className="ix-section" aria-labelledby="companies-bridge-heading">
        <div className="container">
          <div className="ix-companies-bridge">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
              <div className="eyebrow">
                <Building2 size={13} aria-hidden="true" /> Discover Companies
              </div>
              <h2 id="companies-bridge-heading" style={{ margin: 0, fontSize: 'var(--text-2xl)' }}>
                See how real companies fit into industry value chains
              </h2>
              <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
                Company profiles distinguish OEMs, EPC contractors, component suppliers, and
                utilities — connecting financial performance directly back to business models.
              </p>
              <div style={{ marginTop: '0.35rem' }}>
                <Link to="/companies" className="btn btn-primary">
                  Explore Companies <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="ix-company-list">
              {companies.length > 0 ? (
                companies.slice(0, 3).map((company) => (
                  <Link
                    key={company.id}
                    to={`/companies/${company.slug}`}
                    className="ix-company-preview-card"
                  >
                    <div>
                      <div className="eyebrow" style={{ marginBottom: '0.2rem' }}>
                        {company.exchange}: {company.ticker} · {company.ecosystem_role}
                      </div>
                      <strong style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>
                        {company.name}
                      </strong>
                      <p style={{ margin: '0.25rem 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                        {company.tagline}
                      </p>
                    </div>
                    <ArrowRight size={16} color="var(--brand-primary)" aria-hidden="true" />
                  </Link>
                ))
              ) : (
                <div className="ix-company-preview-card">
                  <div>
                    <div className="eyebrow" style={{ marginBottom: '0.2rem' }}>
                      Company Ecosystem Profiles
                    </div>
                    <strong style={{ fontSize: '1rem' }}>Linked to published industry guides</strong>
                    <p style={{ margin: '0.25rem 0 0', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                      Browse company classifications, revenue segments, and quarterly research
                      checklists.
                    </p>
                  </div>
                  <Link to="/companies" className="ix-sector-action">
                    View <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
