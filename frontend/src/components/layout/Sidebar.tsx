import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BookOpen,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  GraduationCap,
  Home,
  Info,
  Sparkles,
  X,
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
}

const VISUAL_LINKS = [
  { label: 'Visual Business Stories', to: '/visuals/stories' },
  { label: 'Animated Process Explorer', to: '/visuals/processes' },
  { label: 'Business Simulation Lab', to: '/visuals/simulator' },
  { label: 'Industry Ecosystems', to: '/visuals/ecosystems' },
  { label: 'Technical Cutaways', to: '/visuals/cutaways' },
  { label: 'Govt. Capex & Flows', to: '/visuals/govt-capex' },
  { label: 'Sector Visual Atlas', to: '/sectors/atlas' },
];

const LEARN_TRACKS = [
  { label: 'Business fundamentals', to: '/learn/business-fundamentals' },
  { label: 'How businesses work', to: '/learn/how-businesses-work' },
  { label: 'Industry fundamentals', to: '/learn/industry-fundamentals' },
  { label: 'Business economics', to: '/learn/business-economics' },
  { label: 'Financial fundamentals', to: '/learn/financial-fundamentals' },
];

export function Sidebar({
  collapsed,
  mobileOpen,
  onToggleCollapse,
  onCloseMobile,
}: SidebarProps) {
  const { pathname } = useLocation();
  const [visualsOpen, setVisualsOpen] = useState(true);
  const [learnOpen, setLearnOpen] = useState(false);

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  const handleNavClick = () => {
    if (mobileOpen) onCloseMobile();
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="sb-backdrop"
          role="presentation"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        id="app-sidebar"
        className={`app-sidebar ${collapsed ? 'is-collapsed' : ''} ${mobileOpen ? 'is-mobile-open' : ''}`}
        aria-label="Primary sidebar navigation"
      >
        <div className="sb-top-row">
          {!collapsed && (
            <div className="sb-workspace-label">
              <span className="sb-workspace-title">Learning Hub</span>
              <span className="sb-workspace-pill">Platform</span>
            </div>
          )}
          <button
            type="button"
            className="sb-mobile-close"
            onClick={onCloseMobile}
            aria-label="Close navigation sidebar"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          className="sb-collapse-handle"
          onClick={onToggleCollapse}
          aria-expanded={!collapsed}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? (
            <ChevronRight size={14} aria-hidden="true" />
          ) : (
            <ChevronLeft size={14} aria-hidden="true" />
          )}
        </button>

        <nav className="sb-nav" aria-label="Main navigation">
          {/* 1. Home */}
          <Link
            to="/"
            className={`sb-item ${isActive('/') ? 'is-active' : ''}`}
            aria-current={isActive('/') ? 'page' : undefined}
            onClick={handleNavClick}
            title={collapsed ? 'Home' : undefined}
          >
            <Home size={18} className="sb-icon" aria-hidden="true" />
            {!collapsed && <span className="sb-label">Home</span>}
          </Link>

          {/* 1b. Visual Learning (Stitch Studio — 7 visual views) */}
          <div className="sb-group">
            <div className="sb-group-head">
              <Link
                to="/visuals"
                className={`sb-item sb-group-link ${isActive('/visuals') || pathname === '/sectors/atlas' ? 'is-active' : ''}`}
                aria-current={pathname === '/visuals' ? 'page' : undefined}
                onClick={handleNavClick}
                title={collapsed ? 'Visual Learning' : undefined}
              >
                <Sparkles size={18} className="sb-icon" aria-hidden="true" />
                {!collapsed && <span className="sb-label">Visual Learning</span>}
              </Link>
              {!collapsed && (
                <button
                  type="button"
                  className="sb-caret-btn"
                  aria-expanded={visualsOpen}
                  aria-label={visualsOpen ? 'Collapse Visual Learning links' : 'Expand Visual Learning links'}
                  onClick={() => setVisualsOpen((prev) => !prev)}
                >
                  {visualsOpen ? (
                    <ChevronDown size={14} aria-hidden="true" />
                  ) : (
                    <ChevronRight size={14} aria-hidden="true" />
                  )}
                </button>
              )}
            </div>

            {!collapsed && visualsOpen && (
              <div className="sb-sublist">
                {VISUAL_LINKS.map((item) => {
                  const active = pathname === item.to;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className={`sb-subitem ${active ? 'is-active' : ''}`}
                      aria-current={active ? 'page' : undefined}
                      onClick={handleNavClick}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* 2. Learn (collapsible 4 tracks) */}
          <div className="sb-group">
            <div className="sb-group-head">
              <Link
                to="/learn"
                className={`sb-item sb-group-link ${isActive('/learn') ? 'is-active' : ''}`}
                aria-current={pathname === '/learn' ? 'page' : undefined}
                onClick={handleNavClick}
                title={collapsed ? 'Learn' : undefined}
              >
                <GraduationCap size={18} className="sb-icon" aria-hidden="true" />
                {!collapsed && <span className="sb-label">Learn</span>}
              </Link>
              {!collapsed && (
                <button
                  type="button"
                  className="sb-caret-btn"
                  aria-expanded={learnOpen}
                  aria-label={learnOpen ? 'Collapse Learn tracks' : 'Expand Learn tracks'}
                  onClick={() => setLearnOpen((prev) => !prev)}
                >
                  {learnOpen ? (
                    <ChevronDown size={14} aria-hidden="true" />
                  ) : (
                    <ChevronRight size={14} aria-hidden="true" />
                  )}
                </button>
              )}
            </div>

            {!collapsed && learnOpen && (
              <div className="sb-sublist">
                {LEARN_TRACKS.map((track) => {
                  const active =
                    pathname === track.to || pathname.startsWith(`${track.to}/`);
                  return (
                    <Link
                      key={track.to}
                      to={track.to}
                      className={`sb-subitem ${active ? 'is-active' : ''}`}
                      aria-current={active ? 'page' : undefined}
                      onClick={handleNavClick}
                    >
                      {track.label}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* 3. Explore Industries */}
          <Link
            to="/sectors"
            className={`sb-item ${isActive('/sectors') ? 'is-active' : ''}`}
            aria-current={isActive('/sectors') ? 'page' : undefined}
            onClick={handleNavClick}
            title={collapsed ? 'Explore Industries' : undefined}
          >
            <Compass size={18} className="sb-icon" aria-hidden="true" />
            {!collapsed && <span className="sb-label">Explore Industries</span>}
          </Link>

          {/* 4. Companies */}
          <Link
            to="/companies"
            className={`sb-item ${isActive('/companies') ? 'is-active' : ''}`}
            aria-current={isActive('/companies') ? 'page' : undefined}
            onClick={handleNavClick}
            title={collapsed ? 'Companies' : undefined}
          >
            <Building2 size={18} className="sb-icon" aria-hidden="true" />
            {!collapsed && <span className="sb-label">Companies</span>}
          </Link>

          <div className="sb-divider" role="separator" />

          {/* 5. Business Glossary */}
          <Link
            to="/glossary"
            className={`sb-item ${isActive('/glossary') ? 'is-active' : ''}`}
            aria-current={isActive('/glossary') ? 'page' : undefined}
            onClick={handleNavClick}
            title={collapsed ? 'Business Glossary' : undefined}
          >
            <BookOpen size={18} className="sb-icon" aria-hidden="true" />
            {!collapsed && <span className="sb-label">Business Glossary</span>}
          </Link>

          {/* 6. Methodology */}
          <Link
            to="/methodology"
            className={`sb-item ${isActive('/methodology') ? 'is-active' : ''}`}
            aria-current={isActive('/methodology') ? 'page' : undefined}
            onClick={handleNavClick}
            title={collapsed ? 'Methodology' : undefined}
          >
            <Info size={18} className="sb-icon" aria-hidden="true" />
            {!collapsed && <span className="sb-label">Methodology</span>}
          </Link>
        </nav>

        {!collapsed && (
          <div className="sb-footer-note">
            <span className="sb-footer-eyebrow">Educational Platform</span>
            <p>From zero background to intermediate business clarity.</p>
          </div>
        )}
      </aside>
    </>
  );
}
