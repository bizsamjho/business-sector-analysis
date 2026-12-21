import { Link } from 'react-router-dom';
import { ArrowRight, Building2 } from 'lucide-react';
import { useAsyncData } from '../../hooks/useAsyncData';
import { fetchCompanies } from '../../services/companiesApi';
import type { SectorDetail } from '../../types/api';
import { ClaimBadge } from '../ui/ClaimBadge';
import { EcosystemMap } from '../visuals/EcosystemMap';

interface CompaniesTabProps {
  sector: SectorDetail;
}

export function CompaniesTab({ sector }: CompaniesTabProps) {
  const analysis = sector.analysis;
  const companiesState = useAsyncData(
    (signal) => fetchCompanies({ sector: sector.slug }, signal),
    [sector.slug],
  );
  const linkedCompanies = Array.isArray(companiesState.data) ? companiesState.data : [];

  return (
    <div role="tabpanel" aria-label="Companies" className="explorer-stack explorer-panel-in">
      {linkedCompanies.length > 0 && (
        <section id="linked-company-profiles">
          <div className="guide-section-head">
            <div>
              <div className="eyebrow">Published Company Case Studies</div>
              <h2>Explore real companies in this ecosystem</h2>
            </div>
            <ClaimBadge type="fact" />
          </div>

          <div className="ix-companies-tab-grid">
            {linkedCompanies.map((company) => (
              <Link
                key={company.id}
                to={`/companies/${company.slug}`}
                className="ix-linked-company-card"
              >
                <div className="card-top-row">
                  <span className="hierarchy-path-pill mono-figure">
                    {company.exchange}: {company.ticker}
                  </span>
                  <span className="claim-badge claim-fact">{company.ecosystem_role}</span>
                </div>
                <div>
                  <h3 style={{ margin: '0 0 0.35rem', fontSize: '1.15rem' }}>{company.name}</h3>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    {company.tagline}
                  </p>
                </div>
                <span className="ix-sector-action" style={{ marginTop: 'auto' }}>
                  <Building2 size={14} aria-hidden="true" /> Open company profile{' '}
                  <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {(analysis.ecosystem_player_groups?.length ?? 0) > 0 && (
        <section id="major-players" className={linkedCompanies.length > 0 ? 'guide-section' : undefined}>
          <div className="guide-section-head">
            <div>
              <div className="eyebrow">Market Participants &amp; Archetypes</div>
              <h2>OEMs, Suppliers, EPC Contractors &amp; Utilities</h2>
            </div>
            <ClaimBadge type="interpretation" />
          </div>
          {analysis.players_note && (
            <div className="guide-callout amber">{analysis.players_note}</div>
          )}
          <EcosystemMap groups={analysis.ecosystem_player_groups ?? []} />
        </section>
      )}

      {linkedCompanies.length === 0 && (analysis.ecosystem_player_groups?.length ?? 0) === 0 && (
        <section className="info-panel">
          <h3>Company profiles coming soon</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: 'var(--space-4)' }}>
            We are preparing detailed company breakdowns mapped to this industry&rsquo;s value chain.
          </p>
          <Link to="/companies" className="btn btn-secondary">
            Browse all company profiles <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </section>
      )}
    </div>
  );
}
