import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { ClaimBadge } from '../components/ui/ClaimBadge';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function MethodologyPage() {
  useDocumentTitle('About & Research Methodology');

  return (
    <div className="container">
      <section className="page-header-block">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About & Methodology' }]} />
        <div className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Our Guiding Principle
        </div>
        <h1>
          Make business easy to understand,{' '}
          <span className="editorial-em">without compromising depth.</span>
        </h1>
        <p className="section-subtitle">
          BizSamjho exists to bridge the gap between overly technical financial reports and
          oversimplified summaries. Every guide serves both curious beginners and rigorous analysts.
        </p>
      </section>

      <section className="page-band">
        <div className="two-col-grid" style={{ marginBottom: 'var(--space-10)' }}>
          <div className="info-panel">
            <BookOpen size={20} color="var(--brand-primary)" style={{ marginBottom: '0.65rem' }} aria-hidden="true" />
            <h3>Plain language first</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0 }}>
              Financial terms like EBITDA, ROCE, and Working Capital are always accompanied by clear,
              everyday explanations — while keeping exact definitions available through the Analyst
              View toggle and Glossary.
            </p>
          </div>
          <div className="info-panel">
            <ShieldCheck size={20} color="var(--brand-primary)" style={{ marginBottom: '0.65rem' }} aria-hidden="true" />
            <h3>Never fabricate data</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0 }}>
              When comparable, dated primary figures are not yet available, we say so explicitly
              rather than inventing market sizes, rankings, or percentage shares.
            </p>
          </div>
        </div>

        <h2 style={{ fontSize: '1.5rem', fontWeight: 500, marginBottom: 'var(--space-4)' }}>
          How we label certainty
        </h2>
        <div className="table-scroll" style={{ marginBottom: 'var(--space-10)' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Label</th>
                <th>Meaning</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>
                  <ClaimBadge type="fact" />
                </td>
                <td>Established technical mechanics, regulatory frameworks, or cited public records.</td>
              </tr>
              <tr>
                <td>
                  <ClaimBadge type="interpretation" />
                </td>
                <td>Analytical readings of industry economics, risks, or drivers based on sector structure.</td>
              </tr>
              <tr>
                <td>
                  <ClaimBadge type="assumption" />
                </td>
                <td>Forward-looking directional themes that depend on future policy, costs, or adoption.</td>
              </tr>
              <tr>
                <td>
                  <ClaimBadge type="unavailable" />
                </td>
                <td>Quantitative figures or rankings intentionally omitted until verified primary sources are ingested.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="guide-callout amber" role="note">
          <strong>Educational disclaimer:</strong> BizSamjho provides educational business and
          industry research only. Nothing on this platform constitutes investment, legal, or tax
          advice.
        </div>

        <div style={{ marginTop: 'var(--space-6)', display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
          <Link to="/sectors/indian-transformer" className="btn btn-primary">
            Read the Indian Transformer guide <ArrowRight size={15} aria-hidden="true" />
          </Link>
          <Link to="/glossary" className="btn btn-secondary">
            Browse the Glossary
          </Link>
        </div>
      </section>
    </div>
  );
}
