import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Calendar, Search } from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { EmptyState, ErrorState, LoadingCards } from '../components/ui/States';
import { useAsyncData } from '../hooks/useAsyncData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { fetchCompanies } from '../services/companiesApi';

export function CompaniesPage() {
  useDocumentTitle('Company Research');
  const [query, setQuery] = useState('');
  const state = useAsyncData((signal) => fetchCompanies(undefined, signal), []);

  const filtered = useMemo(() => {
    const items = state.data ?? [];
    const needle = query.trim().toLowerCase();
    if (!needle) return items;
    return items.filter((company) =>
      [company.name, company.ticker, company.tagline, company.summary, company.ecosystem_role]
        .join(' ')
        .toLowerCase()
        .includes(needle),
    );
  }, [state.data, query]);

  return (
    <div className="container">
      <section className="page-header-block">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Companies' }]} />
        <div className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Company Research
        </div>
        <h1>Understand real businesses inside each industry</h1>
        <p className="section-subtitle">
          Deep-dive case studies connecting industry structure to actual revenue models, audited
          financials, cash conversion, peer comparisons, and quarterly monitoring checklists.
        </p>
      </section>

      <section className="page-band">
        <div className="filter-toolbar" role="search" aria-label="Filter company case studies">
          <div className="filter-input-wrap">
            <Search size={16} color="var(--text-muted)" aria-hidden="true" />
            <label htmlFor="company-search" className="sr-only">
              Search companies
            </label>
            <input
              id="company-search"
              type="search"
              placeholder="Search by company name, ticker (e.g. TECHNOE), or business role…"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </div>
        </div>

        {state.loading && <LoadingCards count={2} label="Loading company case studies…" />}
        {state.error && <ErrorState message={state.error.message} onRetry={state.reload} />}

        {!state.loading && !state.error && filtered.length === 0 && (
          <EmptyState
            title="No company case studies match your search"
            description="Try searching for Techno Electric or clearing your search filter."
            actionLabel="Clear search"
            onAction={() => setQuery('')}
          />
        )}

        {!state.loading && !state.error && filtered.length > 0 && (
          <div className="company-directory-grid">
            {filtered.map((company) => (
              <article key={company.id} className="company-directory-card">
                <div className="card-top-row" style={{ marginBottom: '0.5rem' }}>
                  <span className="card-meta-tag">
                    <Building2 size={12} aria-hidden="true" /> {company.exchange}: {company.ticker}
                  </span>
                  <span className="detail-meta-item">
                    <Calendar size={12} aria-hidden="true" /> Verified {company.last_verified_date}
                  </span>
                </div>
                <h2>
                  <Link to={`/companies/${company.slug}`}>{company.name}</Link>
                </h2>
                <p className="company-dir-tagline">{company.tagline}</p>
                <p className="company-dir-summary">{company.summary}</p>
                <div className="company-dir-meta">
                  <span className="tag-chip">{company.ecosystem_role}</span>
                  <Link
                    to={`/sectors/${company.related_sector_slug}`}
                    className="tag-chip"
                    style={{ textDecoration: 'none' }}
                  >
                    Linked industry
                  </Link>
                </div>
                <Link to={`/companies/${company.slug}`} className="btn btn-primary">
                  Open case study <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
