import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Search, X, Zap } from 'lucide-react';

interface HeaderProps {
  onOpenSearch: () => void;
}

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/sectors', label: 'Industries' },
  { to: '/companies', label: 'Companies' },
  { to: '/glossary', label: 'Glossary' },
  { to: '/methodology', label: 'Methodology' },
];

export function Header({ onOpenSearch }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="brand" to="/" aria-label="BizSamjho Home">
          <span className="brand-icon" aria-hidden="true">
            <Zap size={18} />
          </span>
          <span>bizsamjho</span>
          <span className="brand-dot" aria-hidden="true">
            .
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="nav-link"
              aria-current={isActive(item.to) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="search-trigger"
            onClick={onOpenSearch}
            aria-label="Search industries, companies, and glossary"
          >
            <Search size={15} aria-hidden="true" />
            <span className="search-label">Search industries, companies, terms…</span>
            <span className="kbd-hint" aria-hidden="true">
              Ctrl K
            </span>
          </button>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        className={`mobile-nav-panel ${menuOpen ? 'open' : ''}`}
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            className="mobile-nav-link"
            aria-current={isActive(item.to) ? 'page' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
