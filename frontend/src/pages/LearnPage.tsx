import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Clock,
  Compass,
  Lightbulb,
  Menu,
  Search,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import { ConceptVisual } from '../components/learn/ConceptVisuals';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import {
  ALL_FUNDAMENTAL_TOPICS,
  FUNDAMENTAL_MODULES,
  findFundamentalTopic,
  searchFundamentalTopics,
} from '../data/businessFundamentalsData';
import { findLearnTopic } from '../data/learningCurriculum';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import '../styles/learn.css';

function FundamentalsWorkspace({ topicId }: { topicId?: string }) {
  const { module, topic, index, total, prev, next } = findFundamentalTopic(topicId);
  const [openModules, setOpenModules] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(FUNDAMENTAL_MODULES.map((m) => [m.id, true])),
  );
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useDocumentTitle(`${topic.title} · Business Fundamentals · BizSamjho`);

  const toggleModule = (modId: string) => {
    setOpenModules((prevState) => ({ ...prevState, [modId]: !prevState[modId] }));
  };

  return (
    <div className="lk-studio-shell explorer-fade-in">
      {/* Persistent Left Topic Sidebar (Collapsible module groups) */}
      <aside
        className={`lk-studio-sidebar ${mobileNavOpen ? 'is-mobile-open' : ''}`}
        aria-label="Business Fundamentals curriculum navigation"
      >
        <div className="lk-studio-sb-head">
          <div className="lk-studio-sb-brand">
            <span className="lk-studio-icon" aria-hidden="true">
              <Compass size={16} />
            </span>
            <div>
              <strong>Business Fundamentals</strong>
              <span>{total} Visual Topics</span>
            </div>
          </div>
          <button
            type="button"
            className="lk-mobile-drawer-close"
            onClick={() => setMobileNavOpen(false)}
            aria-label="Close topics menu"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <nav className="lk-studio-nav" aria-label="Fundamentals topics">
          {FUNDAMENTAL_MODULES.map((mod) => {
            const isOpen = openModules[mod.id] ?? true;
            return (
              <div key={mod.id} className="lk-mod-group">
                <button
                  type="button"
                  className="lk-mod-toggle"
                  onClick={() => toggleModule(mod.id)}
                  aria-expanded={isOpen}
                >
                  <span>{mod.title}</span>
                  {isOpen ? (
                    <ChevronDown size={14} aria-hidden="true" />
                  ) : (
                    <ChevronRight size={14} aria-hidden="true" />
                  )}
                </button>

                {isOpen && (
                  <div className="lk-mod-list">
                    {mod.topics.map((item) => {
                      const isCurrent = item.id === topic.id;
                      return (
                        <Link
                          key={item.id}
                          to={`/learn/business-fundamentals/${item.id}`}
                          className={`lk-studio-topic-link ${isCurrent ? 'is-active' : ''}`}
                          aria-current={isCurrent ? 'page' : undefined}
                          onClick={() => setMobileNavOpen(false)}
                        >
                          <span className="lk-topic-num">{item.number}</span>
                          <span className="lk-topic-label">{item.shortTitle}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="lk-studio-sb-foot">
          <Link to="/learn" className="lk-back-hub">
            <ArrowLeft size={13} aria-hidden="true" /> All Learning Areas
          </Link>
        </div>
      </aside>

      {/* Main Visual Learning Stage */}
      <main className="lk-studio-main">
        <div className="lk-studio-inner">
          {/* Top bar: Breadcrumbs + Mobile Topics button + Topic progress indicator */}
          <div className="lk-studio-topbar">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Business Fundamentals', to: '/learn/business-fundamentals' },
                { label: topic.shortTitle },
              ]}
            />
            <div className="lk-topbar-actions">
              <span className="lk-step-indicator">
                Topic {String(index + 1).padStart(2, '0')} of {total}
              </span>
              <button
                type="button"
                className="lk-mobile-topics-btn"
                onClick={() => setMobileNavOpen((v) => !v)}
                aria-expanded={mobileNavOpen}
              >
                <Menu size={14} aria-hidden="true" /> Topics
              </button>
            </div>
          </div>

          <motion.article
            key={topic.id}
            initial={{ opacity: 0.45, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className="lk-lesson"
          >
            {/* Editorial Lesson Header */}
            <header className="lk-lesson-head">
              <div className="lk-lesson-meta">
                <span className="lk-cat-eyebrow">
                  {module.title} · Lesson {topic.number}
                </span>
                <span className="lk-read-time mono-figure">
                  <Clock size={13} aria-hidden="true" /> {topic.readingMinutes} min interactive
                </span>
              </div>
              <h1 className="lk-lesson-title">{topic.title}</h1>
              <p className="lk-lesson-summary">{topic.summary}</p>
            </header>

            {/* Primary Interactive Visual Diagram (front and center!) */}
            <section aria-label="Interactive visual explanation" className="lk-lesson-visual">
              <ConceptVisual visualKey={topic.visualKey} />
            </section>

            {/* 1. What is it & 2. Why does it matter */}
            <section className="lk-duo-grid" aria-label="Concept fundamentals">
              <div className="lk-info-card">
                <span className="lk-card-eyebrow">
                  <BookOpen size={13} aria-hidden="true" /> What Is This Concept?
                </span>
                <p>{topic.whatIsIt}</p>
              </div>
              <div className="lk-info-card is-highlight">
                <span className="lk-card-eyebrow">
                  <Sparkles size={13} aria-hidden="true" /> Why Does It Matter?
                </span>
                <p>{topic.whyItMatters}</p>
              </div>
            </section>

            {/* 3. How does it work & 6. Business impact */}
            <section className="lk-duo-grid" aria-label="How it works and business impact">
              <div className="lk-info-card">
                <span className="lk-card-eyebrow">How It Works</span>
                <ul className="lk-step-bullets">
                  {topic.howItWorks.map((step, i) => (
                    <li key={step}>
                      <span className="lk-step-dot">{i + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lk-info-card">
                <span className="lk-card-eyebrow">
                  <TrendingUp size={13} aria-hidden="true" /> How It Affects a Business
                </span>
                <ul className="lk-clean-bullets">
                  {topic.businessImpact.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* 5. Real-World Example */}
            <section className="lk-example-card" aria-label="Real-world example">
              <div className="lk-example-head">
                <span className="lk-example-icon" aria-hidden="true">
                  <Lightbulb size={16} />
                </span>
                <span className="eyebrow">Real-World Example · {topic.example.sectorTag}</span>
              </div>
              <h3>{topic.example.title}</h3>
              <p>{topic.example.body}</p>
              {topic.example.sectorLink && (
                <Link to={topic.example.sectorLink.to} className="lk-inline-link">
                  {topic.example.sectorLink.label} <ArrowRight size={14} aria-hidden="true" />
                </Link>
              )}
            </section>

            {/* 7. Key Terms to Remember */}
            <section className="lk-terms-section" aria-label="Key terms to remember">
              <span className="eyebrow" style={{ marginBottom: '0.75rem', display: 'inline-block' }}>
                Key Terms to Remember
              </span>
              <div className="lk-terms-grid">
                {topic.keyTerms.map((kt) => (
                  <div key={kt.term} className="lk-term-card">
                    <strong>{kt.term}</strong>
                    <p>{kt.definition}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Previous / Next Navigation */}
            <nav className="lk-prev-next" aria-label="Previous and next topics">
              {prev ? (
                <Link to={`/learn/business-fundamentals/${prev.id}`} className="lk-pn-link">
                  <ArrowLeft size={15} aria-hidden="true" />
                  <span>
                    <small>Previous topic</small>
                    <strong>
                      {prev.number}. {prev.shortTitle}
                    </strong>
                  </span>
                </Link>
              ) : (
                <span />
              )}

              {next && (
                <Link
                  to={`/learn/business-fundamentals/${next.id}`}
                  className="lk-pn-link is-next"
                >
                  <span>
                    <small>Next topic</small>
                    <strong>
                      {next.number}. {next.shortTitle}
                    </strong>
                  </span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              )}
            </nav>
          </motion.article>
        </div>
      </main>
    </div>
  );
}

function LearnHubView() {
  useDocumentTitle('Business Fundamentals · Start Learning · BizSamjho');
  const [query, setQuery] = useState('');
  const hits = query.trim() ? searchFundamentalTopics(query) : [];

  return (
    <div className="lk-hub-wrap explorer-fade-in">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Business Fundamentals' }]} />

      <header className="lk-hub-head">
        <span className="eyebrow">Start Learning · Universal Concepts</span>
        <h1 className="lk-hub-title">Business Fundamentals</h1>
        <p className="lk-hub-desc">
          Learn the {ALL_FUNDAMENTAL_TOPICS.length} core concepts shared across every industry —
          visually, interactively, and in plain English — before diving into specific sectors.
        </p>

        <div className="lk-search-box" role="search" aria-label="Search learning topics">
          <Search size={17} color="var(--text-muted)" aria-hidden="true" />
          <label htmlFor="learn-topic-search" className="sr-only">
            Search topics and concepts
          </label>
          <input
            id="learn-topic-search"
            type="search"
            placeholder="Search concepts (e.g. CAPEX, balance sheet, supply & demand, ROI)…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              type="button"
              className="lk-search-clear"
              onClick={() => setQuery('')}
              aria-label="Clear search"
            >
              <X size={15} aria-hidden="true" />
            </button>
          )}
        </div>
      </header>

      {query.trim() ? (
        <section className="lk-search-results" aria-label="Matching topics">
          <div className="eyebrow" style={{ marginBottom: '0.8rem' }}>
            {hits.length} matching {hits.length === 1 ? 'topic' : 'topics'}
          </div>
          {hits.length === 0 ? (
            <div className="info-panel">
              <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
                No topics matched &ldquo;{query}&rdquo;. Try &ldquo;profit&rdquo;, &ldquo;assets&rdquo;,
                &ldquo;CAPEX&rdquo;, or &ldquo;supply&rdquo;.
              </p>
            </div>
          ) : (
            <div className="lk-hit-list">
              {hits.map((t) => (
                <Link key={t.id} to={`/learn/business-fundamentals/${t.id}`} className="lk-hit-card">
                  <div>
                    <span className="lk-hit-cat">Lesson {t.number}</span>
                    <h3>{t.title}</h3>
                    <p>{t.summary}</p>
                  </div>
                  <ArrowRight size={16} className="lk-hit-arrow" aria-hidden="true" />
                </Link>
              ))}
            </div>
          )}
        </section>
      ) : (
        <section className="lk-modules-overview" aria-label="Business Fundamentals modules">
          {FUNDAMENTAL_MODULES.map((mod) => (
            <div key={mod.id} className="lk-mod-section">
              <h2 className="lk-mod-section-title">{mod.title}</h2>
              <div className="lk-topic-cards-grid">
                {mod.topics.map((t) => (
                  <Link
                    key={t.id}
                    to={`/learn/business-fundamentals/${t.id}`}
                    className="lk-topic-card"
                  >
                    <div className="lk-cat-top">
                      <span className="lk-topic-badge mono-figure">Lesson {t.number}</span>
                      <span className="lk-read-time mono-figure">{t.readingMinutes} min</span>
                    </div>
                    <h3>{t.shortTitle}</h3>
                    <p>{t.summary}</p>
                    <span className="lk-cat-cta">
                      Explore Visually <ArrowRight size={14} aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

/** Backward-compatible fallback for legacy category slugs */
function LegacyArticleFallback({ categoryId, topicId }: { categoryId: string; topicId?: string }) {
  const match = findLearnTopic(categoryId, topicId);
  if (!match) {
    return <FundamentalsWorkspace topicId={topicId} />;
  }
  return <FundamentalsWorkspace topicId={match.topic.id} />;
}

export function LearnPage() {
  const { trackId, topicId } = useParams();
  if (!trackId) {
    return <LearnHubView />;
  }
  if (trackId === 'business-fundamentals') {
    return <FundamentalsWorkspace topicId={topicId} />;
  }
  // Route legacy learning slugs gracefully into the unified Fundamentals experience
  if (topicId && ALL_FUNDAMENTAL_TOPICS.some((t) => t.id === topicId)) {
    return <FundamentalsWorkspace topicId={topicId} />;
  }
  return <LegacyArticleFallback categoryId={trackId} topicId={topicId} />;
}
