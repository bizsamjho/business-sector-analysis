import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link className="brand" to="/">
              <span className="brand-icon" aria-hidden="true">
                <Zap size={16} />
              </span>
              <span>bizsamjho</span>
              <span className="brand-dot" aria-hidden="true">
                .
              </span>
            </Link>
            <p className="footer-tagline">
              <strong>Understand Businesses. Beyond the Numbers.</strong> Plain-language industry
              guides paired with transparent analytical depth.
            </p>
          </div>

          <div>
            <div className="footer-heading">Explore</div>
            <ul className="footer-links">
              <li>
                <Link to="/sectors">All Sector Guides</Link>
              </li>
              <li>
                <Link to="/sectors/indian-transformer">Indian Transformer Sector</Link>
              </li>
              <li>
                <Link to="/glossary">Business &amp; Finance Glossary</Link>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">Standards</div>
            <ul className="footer-links">
              <li>
                <Link to="/methodology">About &amp; Research Method</Link>
              </li>
              <li>
                <a href="/api/health/ready" target="_blank" rel="noreferrer">
                  API Status
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>Educational research platform — not investment advice.</span>
          <span>BizSamjho · Every claim labeled by source and certainty.</span>
        </div>
      </div>
    </footer>
  );
}
