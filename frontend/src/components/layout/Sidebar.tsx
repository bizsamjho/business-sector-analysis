import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BookOpen,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Home,
  Info,
  X,
} from 'lucide-react';
import { SIDEBAR_SECTORS } from '../../data/sidebarNav';

interface SidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
}

export function Sidebar({
  collapsed,
  mobileOpen,
  onToggleCollapse,
  onCloseMobile,
}: SidebarProps) {
  const { pathname, hash, search } = useLocation();
  const inSectors = pathname === '/sectors' || pathname.startsWith('/sectors/');
  const [sectorsOpen, setSectorsOpen] = useState(true);
  const [scrollActiveHash, setScrollActiveHash] = useState<string>('');

  // Automatically expand Business Sectors when navigating into any sector route
  useEffect(() => {
    if (inSectors) {
      setSectorsOpen(true);
    }
  }, [inSectors]);

  // Reset scroll-tracked hash cleanly on route changes
  useEffect(() => {
    setScrollActiveHash(hash);
  }, [pathname, hash]);

  // Sync active sidebar topic as the user scrolls through sections
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const activeSector = SIDEBAR_SECTORS.find(
      (s) => s.status === 'published' && s.to === pathname && (s.topics?.length ?? 0) > 0,
    );
    if (!activeSector?.topics) return undefined;

    const elements = activeSector.topics
      .map((t) => document.getElementById(t.hash.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setScrollActiveHash(`#${visible[0].target.id}`);
        }
      },
      { rootMargin: '-96px 0px -60% 0px', threshold: 0.01 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  const isActive = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  const handleNavClick = () => {
    if (mobileOpen) onCloseMobile();
  };

  const isSectorActive = (sectorId: string, sectorTo: string) => {
    if (pathname === sectorTo) return true;
    if (sectorId === 'energy-power' && pathname === '/sectors/indian-transformer') return true;
    if (pathname === '/sectors' && search.includes(`macro_sector=${sectorId}`)) return true;
    return false;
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
              <span className="sb-workspace-title">BizSamjho</span>
              <span className="sb-workspace-pill">Research</span>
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

          <Link
            to="/learn"
            className={`sb-item ${isActive('/learn') ? 'is-active' : ''}`}
            aria-current={isActive('/learn') ? 'page' : undefined}
            onClick={handleNavClick}
            aria-label="Learn"
            title={collapsed ? 'Learn' : undefined}
          >
            <BookOpen size={18} className="sb-icon" aria-hidden="true" />
            {!collapsed && <span className="sb-label">Learn</span>}
          </Link>

          {/* Business Sectors */}
          <div className="sb-group">
            <div className="sb-group-head">
              <Link
                to="/sectors"
                className={`sb-item sb-group-link ${inSectors ? 'is-active' : ''}`}
                aria-current={pathname === '/sectors' ? 'page' : undefined}
                onClick={handleNavClick}
                title={collapsed ? 'Business Sectors' : undefined}
              >
                <Compass size={18} className="sb-icon" aria-hidden="true" />
                {!collapsed && <span className="sb-label">Business Sectors</span>}
              </Link>
              {!collapsed && (
                <button
                  type="button"
                  className="sb-caret-btn"
                  aria-expanded={sectorsOpen}
                  aria-label={
                    sectorsOpen ? 'Collapse Business Sectors' : 'Expand Business Sectors'
                  }
                  onClick={() => setSectorsOpen((prev) => !prev)}
                >
                  {sectorsOpen ? (
                    <ChevronDown size={14} aria-hidden="true" />
                  ) : (
                    <ChevronRight size={14} aria-hidden="true" />
                  )}
                </button>
              )}
            </div>

            {!collapsed && sectorsOpen && (
              <div className="sb-sublist">
                {SIDEBAR_SECTORS.map((sector) => {
                  const active = isSectorActive(sector.id, sector.to);
                  const showTopics =
                    active && sector.status === 'published' && (sector.topics?.length ?? 0) > 0;

                  if (sector.status === 'planned') {
                    return (
                      <div key={sector.id} className="sb-subrow is-planned" aria-disabled="true">
                        <span>{sector.name}</span>
                        <span className="sb-soon-pill">Soon</span>
                      </div>
                    );
                  }

                  return (
                    <div key={sector.id} className="sb-sector-branch">
                      <Link
                        to={sector.to}
                        className={`sb-subitem sb-subrow ${active ? 'is-active' : ''}`}
                        aria-current={pathname === sector.to ? 'page' : undefined}
                        onClick={handleNavClick}
                      >
                        <span>{sector.name}</span>
                      </Link>

                      {showTopics && (
                        <div
                          className="sb-topic-list"
                          aria-label={`${sector.name} learning topics`}
                        >
                          {sector.topics!.map((topic, idx) => {
                            const effectiveHash = scrollActiveHash || hash;
                            const isTopicActive =
                              pathname === sector.to &&
                              (effectiveHash === topic.hash || (!effectiveHash && idx === 0));
                            return (
                              <Link
                                key={topic.id}
                                to={`${sector.to}${topic.hash}`}
                                className={`sb-topic-item ${isTopicActive ? 'is-active' : ''}`}
                                aria-current={isTopicActive ? 'location' : undefined}
                                onClick={() => {
                                  setScrollActiveHash(topic.hash);
                                  handleNavClick();
                                }}
                              >
                                {topic.label}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}

                <Link
                  to="/sectors"
                  className={`sb-subitem ${pathname === '/sectors' && !search ? 'is-active' : ''}`}
                  onClick={handleNavClick}
                >
                  Other sectors…
                </Link>
              </div>
            )}
          </div>

          {/* 3. Companies */}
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

          {/* 4. Business Glossary */}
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

          {/* 5. Methodology */}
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
            <span className="sb-footer-eyebrow">Sector-First Learning</span>
            <p>Pick a sector to explore how its value chain, economics, and businesses work.</p>
          </div>
        )}
      </aside>
    </>
  );
}
