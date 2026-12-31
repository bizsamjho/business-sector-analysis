import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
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
  X,
} from 'lucide-react';
import { ConceptFlowDiagram } from '../components/learn/ConceptFlowDiagram';
import { FundamentalsVisualRouter } from '../components/learn/FundamentalsVisualRouter';
import { LearningCourseArtwork } from '../components/learn/LearningCourseArtwork';
import { getLessonCheck } from '../components/learn/lessonChecks';
import { getLessonGuide, type LessonGuide } from '../components/learn/lessonGuides';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import { LearningCheckpoints } from '../components/visuals/LearningCheckpoints';
import { useAsyncData } from '../hooks/useAsyncData';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLearningProgress, type LearningProgress } from '../hooks/useLearningProgress';
import {
  fetchLearningTrack,
  flattenLearningTopics,
  FUNDAMENTALS_TRACK,
  learningLessonPath,
  searchLearningTopics,
  type LearningModuleDto,
  type LearningTopicDto,
} from '../services/learningApi';
import '../styles/learn.css';

function LessonHeader({ mod, topic, takeaway }: { mod: LearningModuleDto; topic: LearningTopicDto; takeaway: string }) {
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
      <p className="lk-lesson-summary">{takeaway}</p>
    </header>
  );
}

function LessonExample({ topic, stats }: { topic: LearningTopicDto; stats?: LessonGuide['stats'] }) {
  const ex = topic.example_payload;
  if (!ex?.body) return null;
  const clsLabel =
    ex.classification === 'actual'
      ? 'Actual Reported'
      : ex.classification === 'estimated'
        ? 'Estimated'
        : 'Illustrative';

  return (
    <section className="lk-example-card" aria-label="Worked example">
      <div className="lk-example-head">
        <span className="lk-example-label">
          <span className="lk-example-icon" aria-hidden="true">
            <Lightbulb size={16} />
          </span>
          <span className="eyebrow">Worked Example · {ex.sector_tag ?? 'Business Example'}</span>
        </span>
        <span className={`lv-badge-pill ${ex.classification === 'actual' ? 'is-actual' : ''}`}>
          {clsLabel}
          {ex.reporting_period ? ` · ${ex.reporting_period}` : ''}
        </span>
      </div>
      {stats && (
        <dl className="lk-example-stats">
          {stats.map(([value, label]) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
      )}
      <details className="lk-reading-details">
        <summary>Show full example &amp; source</summary>
        <div className="lk-detail-content">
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
              {topic.sources.map(({ label, url }) => {
                const external = /^https?:\/\//i.test(url);
                if (!external && !/^\/(?![/\\])/.test(url)) return null;
                return (
                  <a key={label} href={url} target={external ? '_blank' : undefined}
                    rel={external ? 'noreferrer' : undefined} className="lv-source-link">{label}</a>
                );
              })}
            </div>
          )}
          {ex.link && /^\/(?![/\\])/.test(ex.link.to) && (
            <Link to={ex.link.to} className="lk-inline-link">
              {ex.link.label} <ArrowRight size={14} aria-hidden="true" />
            </Link>
          )}
        </div>
      </details>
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

function LessonStepFlow({ steps }: { steps: LessonGuide['steps'] }) {
  const [active, setActive] = useState(0);
  if (!steps.length) return null;

  return (
    <section className="lk-info-card" aria-label="How it works">
      <h2 className="lk-card-eyebrow">How It Works</h2>
      <ol className="lk-step-flow">
        {steps.map(([label], index) => (
          <li key={index}>
            <button type="button" aria-pressed={active === index} onClick={() => setActive(index)}>
              <span className="lk-step-dot" aria-hidden="true">{index + 1}</span>
              {label}
            </button>
            {index < steps.length - 1 && <ArrowRight className="lk-step-arrow" size={14} aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <p className="lk-active-step" role="status">{steps[active][1]}</p>
    </section>
  );
}

function LessonBody({ mod, topic }: { mod: LearningModuleDto; topic: LearningTopicDto }) {
  const guide = getLessonGuide(topic.slug);
  const check = getLessonCheck(topic.slug);

  return (
    <>
      <LessonHeader mod={mod} topic={topic} takeaway={guide?.takeaway ?? check?.objective ?? topic.summary} />
      <section aria-label="Guided interactive visual" className="lk-lesson-visual">
        <FundamentalsVisualRouter visualKey={topic.visual_key} config={topic.visual_config} />
      </section>
      {guide && (
        <section className="lk-info-card lk-diagram-card" aria-label="Concept at a glance">
          <h2 className="lk-card-eyebrow">Concept at a Glance</h2>
          <ConceptFlowDiagram diagram={guide.diagram} />
        </section>
      )}
      <div className="lk-duo-grid">
        <section className="lk-info-card is-highlight lk-tldr-card" aria-label="Concept definition">
          <h2 className="lk-card-eyebrow"><Sparkles size={13} aria-hidden="true" /> What It Is</h2>
          <p>{guide?.concept ?? topic.what_is_it}</p>
        </section>
        <section className="lk-info-card lk-tldr-card" aria-label="Why it matters">
          <h2 className="lk-card-eyebrow"><Lightbulb size={13} aria-hidden="true" /> Why It Matters</h2>
          <p>{guide?.relevance ?? topic.why_it_matters}</p>
        </section>
      </div>
      <LessonStepFlow steps={guide?.steps ?? topic.how_it_works.map((step, index) => [`Step ${index + 1}`, step])} />
      <LessonExample topic={topic} stats={guide?.stats} />
      <details className="lk-reading-details lk-full-notes">
        <summary>Read full notes</summary>
        <div className="lk-detail-content">
          {check && <p><strong>Learning objective:</strong> {check.objective}</p>}
          <p><strong>What it is:</strong> {topic.what_is_it}</p>
          <p><strong>Why it matters:</strong> {topic.why_it_matters}</p>
          {!!topic.how_it_works.length && <ol>{topic.how_it_works.map((step) => <li key={step}>{step}</li>)}</ol>}
          {!!topic.business_impact.length && (
            <ul className="lk-clean-bullets">
              {topic.business_impact.map((point) => <li key={point}>{point}</li>)}
            </ul>
          )}
          <KeyTermsStrip topic={topic} />
        </div>
      </details>
      {check && (
        <section className="lk-info-card lk-quick-check" aria-label="Knowledge check">
          <h2 className="lk-card-eyebrow">Quick Check</h2>
          <LearningCheckpoints items={[check.checkpoint]} />
        </section>
      )}
    </>
  );
}

function LearnStateView({ state, message, onRetry }: { state: 'loading' | 'error' | 'empty' | 'not-found'; message?: string; onRetry?: () => void }) {
  return (
    <div className="lk-hub-wrap">
      <div className={`lv-state-box ${state === 'error' ? 'is-error' : ''}`} role={state === 'error' ? 'alert' : 'status'}>
        {state === 'error' ? <AlertTriangle size={22} aria-hidden="true" /> : state === 'empty' ? <Database size={22} aria-hidden="true" /> : <Compass size={22} aria-hidden="true" />}
        <strong>
          {state === 'loading'
            ? 'Loading Business Fundamentals…'
            : state === 'error'
              ? 'Could not load Business Fundamentals curriculum'
              : state === 'not-found'
                ? 'Learning page not found'
                : 'No learning topics found yet'}
        </strong>
        <p>{message ?? 'Fetching interactive lessons, diagrams, and examples.'}</p>
        {onRetry && (
          <button type="button" className="btn btn-primary" onClick={onRetry}>
            <RefreshCw size={14} aria-hidden="true" /> Retry
          </button>
        )}
        {(state === 'not-found' || state === 'empty') && (
          <Link to="/learn" className="btn btn-secondary">
            <ArrowLeft size={14} aria-hidden="true" /> Back to Learning
          </Link>
        )}
      </div>
    </div>
  );
}

function FundamentalsWorkspace({
  modules,
  sourceMode,
  flat,
  idx,
  progress,
  complete,
}: {
  modules: LearningModuleDto[];
  sourceMode: string;
  flat: ReturnType<typeof flattenLearningTopics>;
  idx: number;
  progress: LearningProgress;
  complete: (slug: string) => void;
}) {
  const current = flat[idx];
  const prev = idx > 0 ? flat[idx - 1].topic : undefined;
  const next = idx < flat.length - 1 ? flat[idx + 1].topic : undefined;
  const completed = new Set(progress.completedSlugs);
  const isComplete = completed.has(current.topic.slug);
  const remaining = flat.filter(({ topic }) => !completed.has(topic.slug));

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
                          to={learningLessonPath(item.slug)}
                          className={`lk-studio-topic-link ${isCurrent ? 'is-active' : ''}`}
                          aria-current={isCurrent ? 'page' : undefined}
                          onClick={() => setMobileNavOpen(false)}
                        >
                          <span className="lk-topic-num">{item.lesson_number}</span>
                          <span className="lk-topic-label">{item.short_title}</span>
                          {completed.has(item.slug) && <CompletionBadge compact />}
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

      <div className="lk-studio-main">
        <div className="lk-studio-inner">
          <div className="lk-studio-topbar">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Business Fundamentals', to: '/learn' },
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

          <article
            key={current.topic.slug}
            className="lk-lesson"
          >
            <LessonBody mod={current.mod} topic={current.topic} />

            <div className="lk-completion-controls">
              <span role="status">{isComplete && <CompletionBadge />}</span>
              {!isComplete && (
                <button type="button" className="btn btn-primary" onClick={() => complete(current.topic.slug)}>
                  <Check size={16} aria-hidden="true" /> Mark Lesson Complete
                </button>
              )}
            </div>

            {!next && (
              <section className="lk-course-recap" aria-labelledby="course-recap-heading">
                <span className="eyebrow">Course Review</span>
                <h2 id="course-recap-heading">End-of-Course Recap</h2>
                <p>{remaining.length ? `${flat.length - remaining.length} of ${flat.length} lessons completed. Revisit anything you want to practice.` : 'You completed the course. Here’s what you’ve learned.'}</p>
                <ul>
                  {modules.map((mod) => (
                    <li key={mod.slug}><strong>{mod.title}</strong> — {mod.description}</li>
                  ))}
                </ul>
                <div className="lk-course-actions">
                  {remaining.length > 0 && remaining[0].topic.slug !== current.topic.slug && (
                    <Link to={learningLessonPath(remaining[0].topic.slug)} className="btn btn-primary">Review Unfinished Lessons</Link>
                  )}
                  <Link to="/learn" className="btn btn-secondary">Back to Course Overview</Link>
                </div>
              </section>
            )}

            <nav className="lk-prev-next" aria-label="Previous and next topics">
              {prev ? (
                <Link to={learningLessonPath(prev.slug)} className="lk-pn-link">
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
                <Link to={learningLessonPath(next.slug)} className="lk-pn-link is-next">
                  <span>
                    <small>Next topic</small>
                    <strong>{next.lesson_number}. {next.short_title}</strong>
                  </span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              )}
            </nav>
          </article>
        </div>
      </div>
    </div>
  );
}

function CompletionBadge({ compact = false }: { compact?: boolean }) {
  return (
    <span className="lk-completion-badge">
      <Check size={14} aria-hidden="true" />
      <span className={compact ? 'sr-only' : undefined}>Completed</span>
    </span>
  );
}

function LearnHubView({ modules, flat, progress }: {
  modules: LearningModuleDto[];
  flat: ReturnType<typeof flattenLearningTopics>;
  progress: LearningProgress;
}) {
  const [query, setQuery] = useState('');
  const completed = new Set(progress.completedSlugs);
  const count = flat.filter(({ topic }) => completed.has(topic.slug)).length;
  const minutes = flat.reduce((sum, { topic }) => sum + topic.reading_minutes, 0);
  const resume = flat.find(({ topic }) => topic.slug === progress.lastVisitedSlug)?.topic;
  const needle = query.trim().toLowerCase();
  const hits = searchLearningTopics(modules, query);

  return (
    <div className="lk-hub-wrap explorer-fade-in">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Business Fundamentals' }]} />

      <header className="lk-course-hero">
        <div className="lk-course-intro">
          <span className="eyebrow">Start Learning · Visual Course</span>
          <h1 className="lk-hub-title">Business Fundamentals</h1>
          <p className="lk-hub-desc">
            Follow a neighborhood grocery to see how a business makes money. Then test the ideas
            for yourself with animated stories, interactive charts, and scenarios from other industries.
          </p>
          <div className="lk-course-meta">
            <span><BookOpen size={15} aria-hidden="true" /> {modules.length} modules · {flat.length} lessons</span>
            <span><Clock size={15} aria-hidden="true" /> About {minutes} min</span>
          </div>
          <div className="lk-course-actions">
            <Link to={learningLessonPath((resume ?? flat[0].topic).slug)} className="btn btn-primary">
              {resume ? 'Resume' : 'Begin Lesson 1'} <ArrowRight size={16} aria-hidden="true" />
            </Link>
            {resume && <span className="lk-course-resume">Lesson {resume.lesson_number} · {resume.short_title}</span>}
          </div>
        </div>
        <LearningCourseArtwork />
      </header>

      <section className="lk-course-progress" aria-label="Course progress">
        <div>
          <label htmlFor="course-progress">Your Progress</label>
          <span>{count} of {flat.length} lessons complete</span>
        </div>
        <progress id="course-progress" value={count} max={flat.length} />
      </section>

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

      {needle ? (
        <section className="lk-search-results" aria-label="Matching topics">
          <div className="eyebrow" style={{ marginBottom: '0.8rem' }}>
            {hits.length} matching {hits.length === 1 ? 'topic' : 'topics'}
          </div>
          <div className="lk-hit-list">
            {hits.map(({ topic: t }) => (
              <Link key={t.slug} to={learningLessonPath(t.slug)} className="lk-hit-card">
                <div>
                  <span className="lk-hit-cat">Lesson {t.lesson_number}</span>
                  {completed.has(t.slug) && <CompletionBadge />}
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
          {modules.map((mod, index) => (
            <div key={mod.slug} className="lk-mod-section">
              <div className="lk-module-meta">
                <span className="eyebrow">Module {String(index + 1).padStart(2, '0')}</span>
                {mod.topics.every((topic) => completed.has(topic.slug)) && <CompletionBadge />}
              </div>
              <h2 className="lk-mod-section-title">{mod.title}</h2>
              <p className="lk-module-description">{mod.description}</p>
              <div className="lk-topic-cards-grid">
                {mod.topics.map((t) => (
                  <Link key={t.slug} to={learningLessonPath(t.slug)} className="lk-topic-card">
                    <div className="lk-cat-top">
                      <span className="lk-topic-badge mono-figure">Lesson {t.lesson_number}</span>
                      <span className="lk-read-time mono-figure">{t.reading_minutes} min</span>
                    </div>
                    <h3>{t.short_title}</h3>
                    <p>{t.summary}</p>
                    {completed.has(t.slug) && <CompletionBadge />}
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

function LearningTrackPage({ trackId, topicId }: { trackId?: string; topicId?: string }) {
  const { data, loading, error, reload } = useAsyncData(
    (signal) => fetchLearningTrack(FUNDAMENTALS_TRACK, signal),
    [],
  );
  const { progress, visit, complete } = useLearningProgress();
  const modules = data?.modules.filter((mod) => mod.topics.length > 0) ?? [];
  const flat = flattenLearningTopics(modules);
  const idx = topicId ? flat.findIndex(({ topic }) => topic.slug === topicId) : 0;
  const visitSlug = trackId && idx >= 0 ? flat[idx]?.topic.slug : undefined;

  useEffect(() => {
    if (visitSlug) visit(visitSlug);
  }, [visit, visitSlug]);

  if (loading) return <LearnStateView state="loading" />;
  if (error) return <LearnStateView state="error" message={error.message} onRetry={reload} />;
  if (!data || !flat.length) {
    return <LearnStateView state="empty" message="There are no lessons available for this course right now." onRetry={reload} />;
  }
  if (idx < 0) {
    return <LearnStateView state="not-found" message="That lesson isn’t part of Business Fundamentals." />;
  }
  if (!trackId) return <LearnHubView modules={modules} flat={flat} progress={progress} />;
  return (
    <FundamentalsWorkspace
      modules={modules}
      sourceMode={data.source_mode}
      flat={flat}
      idx={idx}
      progress={progress}
      complete={complete}
    />
  );
}

export function LearnPage() {
  const { trackId, topicId } = useParams();
  useDocumentTitle('Business Fundamentals · Start Learning · BizSamjho');
  if (trackId && trackId !== FUNDAMENTALS_TRACK) {
    return <LearnStateView state="not-found" message="That learning track isn’t available." />;
  }
  return <LearningTrackPage trackId={trackId} topicId={topicId} />;
}
