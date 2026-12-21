import { ArrowUpRight, BookOpen, Video } from 'lucide-react';
import type { AudienceMode, GlossaryTerm, SectorDetail } from '../../types/api';
import { ClaimBadge } from '../ui/ClaimBadge';
import { ExpandableCard } from '../ui/ExpandableCard';
import { TermTooltip } from '../ui/TermTooltip';
import { CostStructureVisual } from '../visuals/CostStructureVisual';
import { EcosystemMap } from '../visuals/EcosystemMap';
import { FinancialLensChart } from '../visuals/FinancialLensChart';
import { FollowTheMoney } from '../visuals/FollowTheMoney';
import { SegmentComparisonTable } from '../visuals/SegmentComparisonTable';
import { ValueChainFlow } from '../visuals/ValueChainFlow';

interface DeepResearchTabProps {
  sector: SectorDetail;
  audience: AudienceMode;
  glossaryBySlug: Record<string, GlossaryTerm>;
}

export function DeepResearchTab({ sector, audience, glossaryBySlug }: DeepResearchTabProps) {
  const analysis = sector.analysis;

  return (
    <div role="tabpanel" aria-label="Deep Research" className="explorer-stack">
      <section id="raw-materials-costs">
        <div className="guide-section-head">
          <div>
            <div className="eyebrow">01 / Business Economics</div>
            <h2>Revenue Model &amp; Cost Structure</h2>
          </div>
          <ClaimBadge type="fact" />
        </div>
        <p className="guide-lead">
          {analysis.revenue_model}{' '}
          {glossaryBySlug['price-variation-clause'] && (
            <TermTooltip
              label="Price Variation Clause (PVC)"
              term={glossaryBySlug['price-variation-clause']}
            />
          )}
        </p>

        {(analysis.revenue_streams?.length ?? 0) > 0 && (
          <div className="insights-grid" style={{ marginBottom: 'var(--space-5)' }}>
            {analysis.revenue_streams?.map((stream) => (
              <div className="info-panel" key={stream.title}>
                <div style={{ marginBottom: '0.45rem' }}>
                  <ClaimBadge type={stream.claim_type} />
                </div>
                <h3>{stream.title}</h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: 0 }}>
                  {stream.summary}
                </p>
                {audience === 'analyst' && stream.details && (
                  <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.5rem', marginBottom: 0 }}>
                    {stream.details}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}

        {(analysis.cost_structure?.length ?? 0) > 0 && (
          <CostStructureVisual items={analysis.cost_structure ?? []} audience={audience} />
        )}
      </section>

      {analysis.money_flow && (
        <section id="follow-the-money" className="guide-section">
          <div className="guide-section-head">
            <div>
              <div className="eyebrow">02 / Commercial Ecosystem</div>
              <h2>Follow the Money</h2>
            </div>
            <ClaimBadge type="interpretation" />
          </div>
          <FollowTheMoney data={analysis.money_flow} />
        </section>
      )}

      {(analysis.segment_comparison?.length ?? 0) > 0 && (
        <section id="segment-comparison" className="guide-section">
          <div className="guide-section-head">
            <div>
              <div className="eyebrow">03 / Side-by-Side Matrix</div>
              <h2>Compare Industry Segments</h2>
            </div>
            <ClaimBadge type="interpretation" />
          </div>
          <SegmentComparisonTable rows={analysis.segment_comparison ?? []} />
        </section>
      )}

      {(analysis.value_chain?.length ?? 0) > 0 && (
        <section id="value-chain" className="guide-section">
          <div className="guide-section-head">
            <div>
              <div className="eyebrow">02 / End-to-End Flow</div>
              <h2>Industry Value Chain</h2>
            </div>
            <ClaimBadge type="fact" />
          </div>
          <ValueChainFlow stages={analysis.value_chain ?? []} audience={audience} />
        </section>
      )}

      {(analysis.ecosystem_player_groups?.length ?? 0) > 0 && (
        <section id="major-players" className="guide-section">
          <div className="guide-section-head">
            <div>
              <div className="eyebrow">03 / Ecosystem Archetypes</div>
              <h2>Key Players &amp; Ecosystem</h2>
            </div>
            <ClaimBadge type="interpretation" />
          </div>
          <div className="guide-callout amber">{analysis.players_note}</div>
          <EcosystemMap groups={analysis.ecosystem_player_groups ?? []} />
        </section>
      )}

      {(analysis.applications?.length ?? 0) > 0 && (
        <section id="applications" className="guide-section">
          <div className="guide-section-head">
            <div>
              <div className="eyebrow">04 / Demand Sources</div>
              <h2>Applications &amp; End-User Industries</h2>
            </div>
            <ClaimBadge type="fact" />
          </div>
          <div className="applications-grid">
            {(analysis.applications ?? []).map((app) => (
              <article key={app.id} className="info-panel">
                <h3 style={{ marginBottom: '0.35rem' }}>{app.name}</h3>
                <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>
                  {app.summary}
                </p>
                <p style={{ fontSize: '0.78rem', color: 'var(--brand-primary)', margin: '0 0 0.2rem' }}>
                  <strong>Units:</strong> {app.transformer_types_used}
                </p>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>
                  <strong>Catalyst:</strong> {app.growth_catalyst}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {(analysis.financial_metrics_guide?.length ?? 0) > 0 && (
        <section id="financial-performance" className="guide-section">
          <div className="guide-section-head">
            <div>
              <div className="eyebrow">05 / Financial Lens</div>
              <h2>Financial Performance Metrics</h2>
            </div>
            <ClaimBadge type="unavailable" />
          </div>
          <FinancialLensChart
            metrics={analysis.financial_metrics_guide ?? []}
            audience={audience}
            glossaryBySlug={glossaryBySlug}
          />
        </section>
      )}

      <section id="demand-opportunities" className="guide-section">
        <div className="guide-section-head">
          <div>
            <div className="eyebrow">06 / Balance &amp; Trends</div>
            <h2>Demand, Supply &amp; Emerging Tech</h2>
          </div>
          <ClaimBadge type="interpretation" />
        </div>
        {analysis.demand_and_supply && (
          <div className="two-col-grid" style={{ marginBottom: 'var(--space-5)' }}>
            <div className="info-panel">
              <h3>Demand forces</h3>
              <ul className="clean-list">
                {analysis.demand_and_supply.demand_factors.map((f) => (
                  <li key={f.title}>
                    <strong>{f.title}:</strong> {f.description}
                  </li>
                ))}
              </ul>
            </div>
            <div className="info-panel">
              <h3>Supply constraints</h3>
              <ul className="clean-list">
                {analysis.demand_and_supply.supply_factors.map((f) => (
                  <li key={f.title}>
                    <strong>{f.title}:</strong> {f.description}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
        {(analysis.emerging_trends?.length ?? 0) > 0 && (
          <div className="trends-grid">
            {(analysis.emerging_trends ?? []).map((trend) => (
              <article key={trend.title} className="info-panel">
                <div className="card-top-row" style={{ marginBottom: '0.4rem' }}>
                  <span className="tag-chip">{trend.category}</span>
                  <ClaimBadge type={trend.claim_type} />
                </div>
                <h3>{trend.title}</h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: 0 }}>
                  {trend.summary}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>

      <section id="risks-outlook" className="guide-section">
        <div className="guide-section-head">
          <div>
            <div className="eyebrow">07 / Risks &amp; Outlook</div>
            <h2>Risks, Opportunities &amp; Future Outlook</h2>
          </div>
          <ClaimBadge type="assumption" />
        </div>
        <div className="two-col-grid" style={{ marginBottom: 'var(--space-4)' }}>
          <div className="info-panel">
            <h3>Key risks</h3>
            <ul className="clean-list">
              {analysis.risks.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="info-panel">
            <h3>Growth opportunities</h3>
            <ul className="clean-list">
              {analysis.opportunities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        {(analysis.future_outlook?.length ?? 0) > 0 && (
          <div className="insights-grid">
            {(analysis.future_outlook ?? []).map((item) => (
              <div className="info-panel" key={item.title}>
                <div style={{ marginBottom: '0.45rem' }}>
                  <ClaimBadge type={item.claim_type} />
                </div>
                <h3>{item.title}</h3>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: 0 }}>
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section id="sources" className="guide-section">
        <div className="guide-section-head">
          <div>
            <div className="eyebrow">08 / Sources &amp; Disclosures</div>
            <h2>Sources and References</h2>
          </div>
          <ClaimBadge type="fact" />
        </div>

        <div className="guide-callout" style={{ display: 'flex', gap: '0.75rem' }}>
          <BookOpen size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
          <div>
            <strong>Research integrity note</strong>
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.86rem' }}>{analysis.data_note}</p>
          </div>
        </div>

        <h3 style={{ fontSize: '1.05rem', marginBottom: 'var(--space-3)' }}>
          Primary Institutions &amp; Standards
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: 'var(--space-5)' }}>
          {analysis.sources.map((src) => (
            <a key={src.url} href={src.url} target="_blank" rel="noreferrer" className="source-card">
              <div>
                <h3>{src.title}</h3>
                {src.note && <p>{src.note}</p>}
              </div>
              <ArrowUpRight size={17} color="var(--brand-primary)" style={{ flexShrink: 0 }} aria-hidden="true" />
            </a>
          ))}
        </div>

        {(analysis.video_references?.length ?? 0) > 0 && (
          <>
            <h3 style={{ fontSize: '1.05rem', marginBottom: 'var(--space-3)', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <Video size={17} color="var(--brand-accent)" aria-hidden="true" />
              Supplementary Video References
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: 'var(--space-5)' }}>
              {analysis.video_references?.map((vid) => (
                <a key={vid.url} href={vid.url} target="_blank" rel="noreferrer" className="source-card">
                  <div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                      <h3 style={{ margin: 0 }}>{vid.title}</h3>
                      {vid.availability === 'unavailable' && (
                        <span className="claim-badge claim-unavailable">Unavailable on YouTube</span>
                      )}
                    </div>
                    {vid.note && <p>{vid.note}</p>}
                  </div>
                  <ArrowUpRight size={16} color="var(--text-muted)" style={{ flexShrink: 0 }} aria-hidden="true" />
                </a>
              ))}
            </div>
          </>
        )}

        {(analysis.data_availability?.length ?? 0) > 0 && (
          <div className="table-scroll" style={{ marginBottom: 'var(--space-5)' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Topic / Metric</th>
                  <th>Status</th>
                  <th>Details</th>
                  <th>Recommended Source</th>
                </tr>
              </thead>
              <tbody>
                {analysis.data_availability?.map((row) => (
                  <tr key={row.metric_or_topic}>
                    <td>
                      <strong>{row.metric_or_topic}</strong>
                    </td>
                    <td>
                      <span
                        className={`claim-badge ${
                          row.status === 'included'
                            ? 'claim-fact'
                            : row.status === 'qualitative_only'
                              ? 'claim-interpretation'
                              : 'claim-unavailable'
                        }`}
                      >
                        {row.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td>{row.explanation}</td>
                    <td>{row.recommended_source}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {(analysis.source_verification_guidance?.length ?? 0) > 0 && (
          <ExpandableCard
            title="Checklist for verifying company-level data"
            subtitle="Period, currency, unit scope & Standalone vs. Consolidated checks"
          >
            <ul className="clean-list">
              {analysis.source_verification_guidance?.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </ExpandableCard>
        )}
      </section>
    </div>
  );
}
