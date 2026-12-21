import { Link } from 'react-router-dom';
import { Menu, Moon, Search, Sun, Zap } from 'lucide-react';
import type { ThemeMode } from '../../hooks/useTheme';

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
  theme: ThemeMode;
  onSelectTheme: (mode: ThemeMode) => void;
}

export function Header({
  onOpenSearch,
  onOpenMobileMenu,
  theme,
  onSelectTheme,
}: HeaderProps) {
  return (
    <header className="site-header platform-topbar">
      <div className="platform-topbar-inner">
        <div className="topbar-left">
          <button
            type="button"
            className="topbar-mobile-btn"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            aria-controls="app-sidebar"
          >
            <Menu size={19} aria-hidden="true" />
          </button>

          <Link className="brand" to="/" aria-label="BizSamjho Home">
            <span className="brand-icon" aria-hidden="true">
              <Zap size={16} />
            </span>
            <span>bizsamjho</span>
            <span className="brand-dot" aria-hidden="true">
              .
            </span>
          </Link>

          <span className="topbar-tagline">Understand Businesses</span>
        </div>

        <div className="topbar-right">
          <button
            type="button"
            className="search-trigger topbar-search"
            onClick={onOpenSearch}
            aria-label="Search industries, companies, and glossary"
          >
            <Search size={15} aria-hidden="true" />
            <span className="search-label">Search industries, companies, terms…</span>
            <span className="kbd-hint" aria-hidden="true">
              Ctrl K
            </span>
          </button>

          <div
            className="theme-switcher"
            role="group"
            aria-label="Select theme"
          >
            <button
              type="button"
              className={`theme-switch-btn ${theme === 'light' ? 'is-active' : ''}`}
              aria-pressed={theme === 'light'}
              onClick={() => onSelectTheme('light')}
              title="Switch to light theme"
            >
              <Sun size={14} aria-hidden="true" />
              <span className="theme-switch-label">Light</span>
            </button>
            <button
              type="button"
              className={`theme-switch-btn ${theme === 'dark' ? 'is-active' : ''}`}
              aria-pressed={theme === 'dark'}
              onClick={() => onSelectTheme('dark')}
              title="Switch to dark theme"
            >
              <Moon size={14} aria-hidden="true" />
              <span className="theme-switch-label">Dark</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
