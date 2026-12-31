import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Clock,
  Compass,
  Database,
  Lightbulb,
  Menu,
  RefreshCw,
  Search,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import { FundamentalsVisualRouter } from '../components/learn/FundamentalsVisualRouter';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { useAsyncData } from '../hooks/useAsyncData';
import {
  fetchLearningTrack,
  type LearningModuleDto,
  type LearningTopicDto,
} from '../services/learningApi';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import '../styles/learn.css';

function flattenTopics(modules: LearningModuleDto[]): Array<{ mod: LearningModuleDto; topic: LearningTopicDto }> {
  return modules.flatMap((mod) => mod.topics.map((topic) => ({ mod, topic })));
}

function LessonHeader({ mod, topic }: { mod: LearningModuleDto; topic: LearningTopicDto }) {
  return (
    <header className="lk-lesson-head">
      <div className="lk-lesson-meta">
        <span className="lk-cat-eyebrow">
          {mod.title} · Lesson {topic.lesson_number}
        </span>
        <span className="lk-read-time mono-figure">
          <Clock size={13} aria-hidden="true" /> {topic.reading_minutes} min interactive
        </span>
      </div>
      <h1 className="lk-lesson-title">{topic.title}</h1>
      <p className="lk-lesson-summary">{topic.summary}</p>
    </header>
  );
}

function LessonExample({ topic }: { topic: LearningTopicDto }) {
  const ex = topic.example_payload;
  if (!ex?.body) return null;
  const clsLabel =
    ex.classification === 'actual'
      ? 'Actual Reported'
      : ex.classification === 'estimated'
        ? 'Estimated'
        : 'Illustrative';

  return (
    <section className="lk-example-card" aria-label="Real-world example">
      <div className="lk-example-head" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span className="lk-example-icon" aria-hidden="true">
            <Lightbulb size={16} />
          </span>
          <span className="eyebrow">Real-World Context · {ex.sector_tag ?? 'Business Example'}</span>
        </span>
        <span className={`lv-badge-pill ${ex.classification === 'actual' ? 'is-actual' : ''}`}>
          {clsLabel}
          {ex.reporting_period ? ` · ${ex.reporting_period}` : ''}
        </span>
      </div>
      <h3>{ex.title}</h3>
      <p>{ex.body}</p>
      {ex.assumptions && (
        <p className="lv-assump-note">
          <strong>Assumptions &amp; Methodology:</strong> {ex.assumptions}
          {ex.currency ? ` (${ex.currency})` : ''}
        </p>
      )}
      {topic.sources.length > 0 && (
        <div className="lv-source-row">
          <span>Sources:</span>
          {topic.sources.map((sr) => (
            <a
              key={sr.label}
              href={sr.url}
              target={sr.url.startsWith('http') ? '_blank' : undefined}
              rel={sr.url.startsWith('http') ? 'noreferrer' : undefined}
              className="lv-source-link"
            >
              {sr.label}
            </a>
          ))}
        </div>
      )}
      {ex.link && (
        <Link to={ex.link.to} className="lk-inline-link">
          {ex.link.label} <ArrowRight size={14} aria-hidden="true" />
        </Link>
      )}
    </section>
  );
}

function KeyTermsStrip({ topic }: { topic: LearningTopicDto }) {
  if (!topic.key_terms.length) return null;
  return (
    <section className="lk-terms-section" aria-label="Key terms to remember">
      <span className="eyebrow" style={{ marginBottom: '0.65rem', display: 'inline-block' }}>
        Key Terms to Remember
      </span>
      <div className="lk-terms-grid">
        {topic.key_terms.map((kt) => (
          <div key={kt.term} className="lk-term-card">
            <strong>{kt.term}</strong>
            <p>{kt.definition}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

/** Varied editorial rhythm driven by backend layout_variant so lessons never feel identical. */
function VariedLessonBody({ mod, topic }: { mod: LearningModuleDto; topic: LearningTopicDto }) {
  const visual = <FundamentalsVisualRouter visualKey={topic.visual_key} config={topic.visual_config} />;

  if (topic.layout_variant === 'stage') {
    return (
      <>
        <LessonHeader mod={mod} topic={topic} />
        <section aria-label="Interactive visual scene" className="lk-lesson-visual">{visual}</section>
        <div className="lk-duo-grid">
          <div className="lk-info-card is-highlight">
            <span className="lk-card-eyebrow"><Sparkles size={13} aria-hidden="true" /> Core Idea</span>
            <p>{topic.what_is_it}</p>
            <p className="lv-sub-note" style={{ marginTop: 6 }}>{topic.why_it_matters}</p>
          </div>
          <LessonExample topic={topic} />
        </div>
        <KeyTermsStrip topic={topic} />
      </>
    );
  }

  if (topic.layout_variant === 'lab') {
    return (
      <>
        <LessonHeader mod={mod} topic={topic} />
        <section aria-label="Interactive financial simulation" className="lk-lesson-visual">{visual}</section>
        <div className="lk-duo-grid">
          <div className="lk-info-card">
            <span className="lk-card-eyebrow"><TrendingUp size={13} aria-hidden="true" /> What To Watch</span>
            <ul className="lk-clean-bullets">
              {topic.business_impact.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </div>
          <div className="lk-info-card">
            <span className="lk-card-eyebrow">How It Moves Step-by-Step</span>
            <ul className="lk-step-bullets">
              {topic.how_it_works.map((st, i) => (
                <li key={st}><span className="lk-step-dot">{i + 1}</span><span>{st}</span></li>
              ))}
            </ul>
          </div>
        </div>
        <LessonExample topic={topic} />
        <KeyTermsStrip topic={topic} />
      </>
    );
  }

  if (topic.layout_variant === 'market') {
    return (
      <>
        <LessonHeader mod={mod} topic={topic} />
        <section aria-label="Interactive market curve" className="lk-lesson-visual">{visual}</section>
        <LessonExample topic={topic} />
        <div className="lk-duo-grid">
          <div className="lk-info-card is-highlight">
            <span className="lk-card-eyebrow">Why Prices Move</span>
            <p>{topic.why_it_matters}</p>
          </div>
          <div className="lk-info-card">
            <span className="lk-card-eyebrow">Business Impact</span>
            <ul className="lk-clean-bullets">
              {topic.business_impact.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </div>
        </div>
        <KeyTermsStrip topic={topic} />
      </>
    );
  }

  // 'compare' variant
  return (
    <>
      <div className="lv-compare-top">
        <LessonHeader mod={mod} topic={topic} />
        <div className="lk-info-card is-highlight">
          <span className="lk-card-eyebrow"><Sparkles size={13} aria-hidden="true" /> Quick Takeaway</span>
          <p>{topic.what_is_it}</p>
        </div>
      </div>
      <section aria-label="Interactive visual comparison" className="lk-lesson-visual">{visual}</section>
      <div className="lk-duo-grid">
        <LessonExample topic={topic} />
        <div className="lk-info-card">
          <span className="lk-card-eyebrow"><TrendingUp size={13} aria-hidden="true" /> Why It Matters</span>
          <p>{topic.why_it_matters}</p>
          <ul className="lk-clean-bullets" style={{ marginTop: 6 }}>
            {topic.business_impact.map((pt) => <li key={pt}>{pt}</li>)}
          </ul>
        </div>
      </div>
      <KeyTermsStrip topic={topic} />
    </>
  );
}

function LearnStateView({ state, message, onRetry }: { state: 'loading' | 'error' | 'empty'; message?: string; onRetry?: () => void }) {
  return (
    <div className="lk-hub-wrap">
      <div className={`lv-state-box ${state === 'error' ? 'is-error' : ''}`} role={state === 'error' ? 'alert' : 'status'}>
        {state === 'error' ? <AlertTriangle size={22} aria-hidden="true" /> : state === 'empty' ? <Database size={22} aria-hidden="true" /> : <Compass size={22} aria-hidden="true" />}
        <strong>
          {state === 'loading'
            ? 'Loading Business Fundamentals from database…'
            : state === 'error'
              ? 'Could not load Business Fundamentals curriculum'
              : 'No learning topics found yet'}
        </strong>
        <p>{message ?? 'Fetching interactive lessons, diagrams, and examples.'}</p>
        {onRetry && (
          <button type="button" className="btn btn-primary" onClick={onRetry}>
            <RefreshCw size={14} aria-hidden="true" /> Retry
          </button>
        )}
      </div>
    </div>
  );
}

function FundamentalsWorkspace({
  modules,
  sourceMode,
  topicSlug,
}: {
  modules: LearningModuleDto[];
  sourceMode: string;
  topicSlug?: string;
}) {
  const flat = flattenTopics(modules);
  const foundIdx = topicSlug ? flat.findIndex((x) => x.topic.slug === topicSlug) : 0;
  const idx = foundIdx >= 0 ? foundIdx : 0;
  const current = flat[idx];
  const prev = idx > 0 ? flat[idx - 1].topic : undefined;
  const next = idx < flat.length - 1 ? flat[idx + 1].topic : undefined;

  const [openModules, setOpenModules] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(modules.map((m) => [m.slug, true])),
  );
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useDocumentTitle(`${current.topic.title} · Business Fundamentals · BizSamjho`);

  return (
    <div className="lk-studio-shell explorer-fade-in">
      <aside
        className={`lk-studio-sidebar ${mobileNavOpen ? 'is-mobile-open' : ''}`}
        aria-label="Business Fundamentals curriculum navigation"
      >
        <div className="lk-studio-sb-head">
          <div className="lk-studio-sb-brand">
            <span className="lk-studio-icon" aria-hidden="true"><Compass size={16} /></span>
            <div>
              <strong>Business Fundamentals</strong>
              <span>{flat.length} Visual Topics</span>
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
          {modules.map((mod) => {
            const isOpen = openModules[mod.slug] ?? true;
            return (
              <div key={mod.slug} className="lk-mod-group">
                <button
                  type="button"
                  className="lk-mod-toggle"
                  onClick={() => setOpenModules((s) => ({ ...s, [mod.slug]: !(s[mod.slug] ?? true) }))}
                  aria-expanded={isOpen}
                >
                  <span>{mod.title}</span>
                  {isOpen ? <ChevronDown size={14} aria-hidden="true" /> : <ChevronRight size={14} aria-hidden="true" />}
                </button>
                {isOpen && (
                  <div className="lk-mod-list">
                    {mod.topics.map((item) => {
                      const isCurrent = item.slug === current.topic.slug;
                      return (
                        <Link
                          key={item.slug}
                          to={`/learn/business-fundamentals/${item.slug}`}
                          className={`lk-studio-topic-link ${isCurrent ? 'is-active' : ''}`}
                          aria-current={isCurrent ? 'page' : undefined}
                          onClick={() => setMobileNavOpen(false)}
                        >
                          <span className="lk-topic-num">{item.lesson_number}</span>
                          <span className="lk-topic-label">{item.short_title}</span>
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
            <ArrowLeft size={13} aria-hidden="true" /> All Learning Topics
          </Link>
          <span className="lv-src-tag">
            <Database size={11} aria-hidden="true" /> {sourceMode === 'database' ? 'Database' : 'Backend Seed'}
          </span>
        </div>
      </aside>

      <main className="lk-studio-main">
        <div className="lk-studio-inner">
          <div className="lk-studio-topbar">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Business Fundamentals', to: '/learn/business-fundamentals' },
                { label: current.topic.short_title },
              ]}
            />
            <div className="lk-topbar-actions">
              <span className="lk-step-indicator">
                Topic {String(idx + 1).padStart(2, '0')} of {flat.length}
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
            key={current.topic.slug}
            initial={{ opacity: 0.45, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            className={`lk-lesson is-${current.topic.layout_variant}`}
          >
            <VariedLessonBody mod={current.mod} topic={current.topic} />

            <nav className="lk-prev-next" aria-label="Previous and next topics">
              {prev ? (
                <Link to={`/learn/business-fundamentals/${prev.slug}`} className="lk-pn-link">
                  <ArrowLeft size={15} aria-hidden="true" />
                  <span>
                    <small>Previous topic</small>
                    <strong>{prev.lesson_number}. {prev.short_title}</strong>
                  </span>
                </Link>
              ) : (
                <span />
              )}

              {next && (
                <Link to={`/learn/business-fundamentals/${next.slug}`} className="lk-pn-link is-next">
                  <span>
                    <small>Next topic</small>
                    <strong>{next.lesson_number}. {next.short_title}</strong>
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

function LearnHubView({ modules }: { modules: LearningModuleDto[] }) {
  useDocumentTitle('Business Fundamentals · Start Learning · BizSamjho');
  const [query, setQuery] = useState('');
  const allTopics = flattenTopics(modules).map((x) => x.topic);
  const needle = query.trim().toLowerCase();
  const hits = needle
    ? allTopics.filter((t) => `${t.title} ${t.summary} ${t.what_is_it}`.toLowerCase().includes(needle))
    : [];

  return (
    <div className="lk-hub-wrap explorer-fade-in">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Business Fundamentals' }]} />

      <header className="lk-hub-head">
        <span className="eyebrow">Start Learning · Visual Documentary</span>
        <h1 className="lk-hub-title">Business Fundamentals</h1>
        <p className="lk-hub-desc">
          Explore all {allTopics.length} visual lessons shared across every industry — powered by
          animated stories, interactive simulations, and real-world examples.
        </p>

        <div className="lk-search-box" role="search" aria-label="Search learning topics">
          <Search size={17} color="var(--text-muted)" aria-hidden="true" />
          <label htmlFor="learn-topic-search" className="sr-only">Search topics and concepts</label>
          <input
            id="learn-topic-search"
            type="search"
            placeholder="Search concepts (e.g. CAPEX, grocery, balance sheet, ROI)…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button type="button" className="lk-search-clear" onClick={() => setQuery('')} aria-label="Clear search">
              <X size={15} aria-hidden="true" />
            </button>
          )}
        </div>
      </header>

      {needle ? (
        <section className="lk-search-results" aria-label="Matching topics">
          <div className="eyebrow" style={{ marginBottom: '0.8rem' }}>
            {hits.length} matching {hits.length === 1 ? 'topic' : 'topics'}
          </div>
          <div className="lk-hit-list">
            {hits.map((t) => (
              <Link key={t.slug} to={`/learn/business-fundamentals/${t.slug}`} className="lk-hit-card">
                <div>
                  <span className="lk-hit-cat">Lesson {t.lesson_number}</span>
                  <h3>{t.title}</h3>
                  <p>{t.summary}</p>
                </div>
                <ArrowRight size={16} className="lk-hit-arrow" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </section>
      ) : (
        <section className="lk-modules-overview" aria-label="Business Fundamentals modules">
          {modules.map((mod) => (
            <div key={mod.slug} className="lk-mod-section">
              <h2 className="lk-mod-section-title">{mod.title}</h2>
              <div className="lk-topic-cards-grid">
                {mod.topics.map((t) => (
                  <Link key={t.slug} to={`/learn/business-fundamentals/${t.slug}`} className="lk-topic-card">
                    <div className="lk-cat-top">
                      <span className="lk-topic-badge mono-figure">Lesson {t.lesson_number}</span>
                      <span className="lk-read-time mono-figure">{t.reading_minutes} min</span>
                    </div>
                    <h3>{t.short_title}</h3>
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

export function LearnPage() {
  const { trackId, topicId } = useParams();
  const { data, loading, error, reload } = useAsyncData(
    (signal) => fetchLearningTrack('business-fundamentals', signal),
    [],
  );

  if (loading) return <LearnStateView state="loading" />;
  if (error) return <LearnStateView state="error" message={error.message} onRetry={reload} />;
  if (!data || !data.modules.length) {
    return <LearnStateView state="empty" message="Start the backend server to load Business Fundamentals lessons." />;
  }

  if (!trackId) return <LearnHubView modules={data.modules} />;
  return (
    <FundamentalsWorkspace
      modules={data.modules}
      sourceMode={data.source_mode}
      topicSlug={topicId}
    />
  );
}
