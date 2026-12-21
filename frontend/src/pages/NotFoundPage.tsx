import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Page Not Found');

  return (
    <div className="container page-band">
      <div className="state-card centered" style={{ maxWidth: 580, margin: '0 auto' }}>
        <Compass size={32} color="var(--brand-primary)" aria-hidden="true" />
        <div className="eyebrow">404 · Route Not Found</div>
        <h1 style={{ fontSize: '2rem', margin: 0 }}>We couldn&rsquo;t find that page</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', margin: 0 }}>
          The sector guide or page you requested doesn&rsquo;t exist or may have moved.
        </p>
        <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-2)' }}>
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={15} aria-hidden="true" /> Return Home
          </Link>
          <Link to="/sectors" className="btn btn-secondary">
            Explore Sectors
          </Link>
        </div>
      </div>
    </div>
  );
}
