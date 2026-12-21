import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Clock,
  GraduationCap,
} from 'lucide-react';
import { Breadcrumbs } from '../components/ui/Breadcrumbs';
import {
  LEARNING_TRACKS,
  countAllLessons,
  findLearningTrack,
} from '../data/learningCurriculum';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const PROGRESS_KEY = 'bizsamjho_learn_completed_v1';

function loadCompleted(): Set<string> {
  try {
    const raw = window.localStorage.getItem(PROGRESS_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.filter((x) => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

export function LearnPage() {
  const { trackId } = useParams();
  const navigate = useNavigate();
  const track = findLearningTrack(trackId);
  const [selectedLessonId, setSelectedLessonId] = useState<string>(track.lessons[0]?.id ?? '');
  const [completed, setCompleted] = useState<Set<string>>(loadCompleted);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);

  useDocumentTitle(`Learn · ${track.title}`);

  useEffect(() => {
    setSelectedLessonId(track.lessons[0]?.id ?? '');
    setSelectedOption(null);
  }, [track.id, track.lessons]);

  const lessonIdx = Math.max(
    0,
    track.lessons.findIndex((l) => l.id === selectedLessonId),
  );
  const lesson = track.lessons[lessonIdx] ?? track.lessons[0];
  const prevLesson = lessonIdx > 0 ? track.lessons[lessonIdx - 1] : undefined;
  const nextLesson = lessonIdx < track.lessons.length - 1 ? track.lessons[lessonIdx + 1] : undefined;

  const totalLessons = countAllLessons();
  const completedCount = completed.size;
  const progressPct = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0;

  const toggleComplete = (id: string) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        window.localStorage.setItem(PROGRESS_KEY, JSON.stringify([...next]));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const selectLesson = (id: string) => {
    setSelectedLessonId(id);
    setSelectedOption(null);
  };

  return (
    <div className="learn-wrap explorer-fade-in">
      <Breadcrumbs
        items={[
          { label: 'Home', to: '/' },
          { label: 'Learn', to: '/learn' },
          { label: track.title },
        ]}
      />

      <div className="card-top-row" style={{ flexWrap: 'wrap', alignItems: 'flex-end', gap: '1rem' }}>
        <div>
          <div className="eyebrow" style={{ marginBottom: '0.35rem' }}>
            <GraduationCap size={14} aria-hidden="true" /> Structured Business Learning
          </div>
          <h1 style={{ fontSize: 'var(--text-3xl)', margin: '0 0 0.4rem' }}>
            From beginner to intermediate clarity
          </h1>
          <p className="section-subtitle" style={{ margin: 0 }}>
            Practical lessons built with real industries — no dry textbook jargon.
          </p>
        </div>

        <div style={{ minWidth: 200 }}>
          <div className="mono-figure" style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
            Progress: {completedCount}/{totalLessons} lessons ({progressPct}%)
          </div>
          <div className="learn-progress-bar" aria-label="Overall learning progress">
            <div className="learn-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
        </div>
      </div>

      {/* 4 Track Selector Cards */}
      <div className="learn-track-tabs" role="tablist" aria-label="Learning tracks">
        {LEARNING_TRACKS.map((t) => {
          const isActive = t.id === track.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`learn-track-btn ${isActive ? 'is-active' : ''}`}
              onClick={() => navigate(`/learn/${t.id}`)}
            >
              <span className="learn-level-tag">{t.level}</span>
              <strong style={{ fontSize: '0.94rem', color: 'var(--text-primary)' }}>
                {t.title}
              </strong>
              <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                {t.lessons.length} lessons
              </span>
            </button>
          );
        })}
      </div>

      {/* Lesson List + Active Lesson Reader */}
      <div className="learn-layout">
        <aside className="learn-lesson-list" aria-label={`${track.title} lessons`}>
          <div className="eyebrow" style={{ marginBottom: '0.25rem', paddingInline: '0.35rem' }}>
            {track.title}
          </div>
          {track.lessons.map((item) => {
            const isActive = item.id === lesson.id;
            const isDone = completed.has(item.id);
            return (
              <button
                key={item.id}
                type="button"
                className={`learn-lesson-row ${isActive ? 'is-active' : ''}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => selectLesson(item.id)}
              >
                {isDone ? (
                  <CheckCircle2 size={16} color="var(--brand-primary)" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                ) : (
                  <Circle size={16} color="var(--text-muted)" style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
                )}
                <span style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
                  <strong style={{ fontSize: '0.84rem', color: 'var(--text-primary)', lineHeight: 1.35 }}>
                    {item.title}
                  </strong>
                  <span className="mono-figure" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                    {item.durationMinutes} min read
                  </span>
                </span>
              </button>
            );
          })}
        </aside>

        <article className="learn-lesson-card explorer-panel-in" key={lesson.id}>
          <div className="card-top-row" style={{ flexWrap: 'wrap' }}>
            <span className="hierarchy-path-pill">{track.level} · {track.title}</span>
            <span className="mono-figure" style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              <Clock size={13} aria-hidden="true" /> {lesson.durationMinutes} min
            </span>
          </div>

          <div>
            <h2 style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.7rem)', margin: '0 0 0.45rem' }}>
              {lesson.title}
            </h2>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--brand-secondary)', fontWeight: 500 }}>
              Goal: {lesson.objective}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {lesson.explanation.map((para) => (
              <p key={para} style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.97rem' }}>
                {para}
              </p>
            ))}
          </div>

          <div className="learn-example-box">
            <div className="eyebrow" style={{ marginBottom: '0.3rem' }}>Practical Example</div>
            <h3 style={{ fontSize: '0.98rem', margin: '0 0 0.35rem' }}>{lesson.exampleTitle}</h3>
            <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              {lesson.exampleBody}
            </p>
          </div>

          <div className="learn-takeaways">
            <div className="eyebrow" style={{ marginBottom: '0.45rem' }}>Key Takeaways</div>
            <ul className="clean-list" style={{ margin: 0, fontSize: '0.9rem' }}>
              {lesson.takeaways.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          {lesson.quiz && (
            <div className="info-panel" style={{ background: 'var(--bg-canvas)' }}>
              <div className="eyebrow" style={{ marginBottom: '0.35rem' }}>Quick Check (Optional)</div>
              <p style={{ fontWeight: 600, fontSize: '0.93rem', marginBottom: '0.75rem' }}>
                {lesson.quiz.question}
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {lesson.quiz.options.map((opt, idx) => {
                  const chosen = selectedOption === idx;
                  const isCorrect = idx === lesson.quiz!.correctIndex;
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={`filter-chip ${chosen ? 'active' : ''}`}
                      style={{ textAlign: 'left', justifyContent: 'flex-start', padding: '0.55rem 0.85rem' }}
                      aria-pressed={chosen}
                      onClick={() => setSelectedOption(idx)}
                    >
                      {opt}
                      {chosen && (isCorrect ? ' ✓' : ' ×')}
                    </button>
                  );
                })}
              </div>
              {selectedOption !== null && (
                <p
                  style={{
                    margin: '0.75rem 0 0',
                    fontSize: '0.84rem',
                    color:
                      selectedOption === lesson.quiz.correctIndex
                        ? 'var(--status-positive-text)'
                        : 'var(--status-warning-text)',
                  }}
                >
                  <strong>
                    {selectedOption === lesson.quiz.correctIndex ? 'Correct! ' : 'Not quite — '}
                  </strong>
                  {lesson.quiz.explanation}
                </p>
              )}
            </div>
          )}

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '0.75rem',
              paddingTop: '0.85rem',
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            <button
              type="button"
              className={`btn ${completed.has(lesson.id) ? 'btn-secondary' : 'btn-primary'}`}
              onClick={() => toggleComplete(lesson.id)}
            >
              <CheckCircle2 size={15} aria-hidden="true" />
              {completed.has(lesson.id) ? 'Marked complete' : 'Mark lesson complete'}
            </button>

            {lesson.exploreLink && (
              <Link to={lesson.exploreLink.to} className="btn btn-secondary">
                {lesson.exploreLink.label} <ArrowRight size={14} aria-hidden="true" />
              </Link>
            )}
          </div>

          <div className="se-prev-next" style={{ marginTop: 0 }}>
            {prevLesson ? (
              <button type="button" className="se-pn-btn" onClick={() => selectLesson(prevLesson.id)}>
                <ArrowLeft size={13} aria-hidden="true" /> {prevLesson.title}
              </button>
            ) : (
              <span />
            )}
            {nextLesson && (
              <button type="button" className="se-pn-btn" onClick={() => selectLesson(nextLesson.id)}>
                {nextLesson.title} <ArrowRight size={13} aria-hidden="true" />
              </button>
            )}
          </div>
        </article>
      </div>
    </div>
  );
}
