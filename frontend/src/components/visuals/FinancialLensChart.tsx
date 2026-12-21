import type { AudienceMode, FinancialMetricGuide, GlossaryTerm } from '../../types/api';
import { TermTooltip } from '../ui/TermTooltip';

interface FinancialLensChartProps {
  metrics: FinancialMetricGuide[];
  audience: AudienceMode;
  glossaryBySlug: Record<string, GlossaryTerm>;
}

export function FinancialLensChart({ metrics, audience, glossaryBySlug }: FinancialLensChartProps) {
  return (
    <div>
      <div className="guide-callout amber" role="note">
        <strong>Transparency note:</strong> Company-level financial figures (INR crore, margins,
        returns) are not displayed in this qualitative edition until verified filings are loaded.
        Below is the plain-language evaluation toolkit showing <em>what</em> each metric means and{' '}
        <em>why</em> it matters for this sector.
      </div>

      <div className="metrics-grid">
        {metrics.map((metric) => (
          <article className="metric-card" key={metric.slug}>
            <div className="metric-card-top">
              <div>
                <span className="metric-short">{metric.short_label}</span>
                <h3>
                  <TermTooltip label={metric.name} term={glossaryBySlug[metric.slug]} />
                </h3>
              </div>
              <span className="claim-badge claim-unavailable">Framework</span>
            </div>

            <p style={{ fontSize: '0.88rem', color: 'var(--text-primary)', margin: 0 }}>
              {metric.simple_explanation}
            </p>

            {audience === 'analyst' && (
              <div className="formula-box">
                <strong>Definition:</strong> {metric.detailed_definition}
              </div>
            )}

            <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: 0 }}>
              <strong>Why it matters here:</strong> {metric.why_it_matters_here}
            </p>

            {audience === 'analyst' && (
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', margin: 0 }}>
                <strong>What to watch:</strong> {metric.what_to_watch}
              </p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
