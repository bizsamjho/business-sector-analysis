import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import type { LearningCheckpoint } from '../../types/api';

interface LearningCheckpointsProps {
  items: LearningCheckpoint[];
}

export function LearningCheckpoints({ items }: LearningCheckpointsProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});

  if (items.length === 0) return null;

  const answeredCount = Object.keys(answers).length;
  const correctCount = items.filter((item) => answers[item.id] === item.correct_index).length;

  return (
    <div className="checkpoint-list">
      <div className="card-top-row" style={{ flexWrap: 'wrap', marginBottom: 'var(--space-3)' }}>
        <div className="eyebrow">
          <HelpCircle size={13} aria-hidden="true" /> Optional Quick Check · {answeredCount}/{items.length} answered
          {answeredCount > 0 ? ` (${correctCount} correct)` : ''}
        </div>
        {answeredCount > 0 && (
          <button
            type="button"
            className="filter-chip"
            onClick={() => setAnswers({})}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
          >
            <RotateCcw size={12} aria-hidden="true" /> Reset
          </button>
        )}
      </div>

      {items.map((item, qIdx) => {
        const chosen = answers[item.id];
        const hasAnswered = chosen !== undefined;
        const isCorrect = chosen === item.correct_index;

        return (
          <fieldset key={item.id} className="checkpoint-card">
            <legend className="checkpoint-question">
              Q{qIdx + 1}. {item.question}
            </legend>
            <div className="checkpoint-options">
              {item.options.map((opt, idx) => {
                const selected = chosen === idx;
                const rightOpt = idx === item.correct_index;
                let stateClass = '';
                if (hasAnswered) {
                  if (rightOpt) stateClass = 'is-correct';
                  else if (selected) stateClass = 'is-wrong';
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    className={`checkpoint-opt-btn ${stateClass}`}
                    aria-pressed={selected}
                    onClick={() => setAnswers((prev) => ({ ...prev, [item.id]: idx }))}
                  >
                    <span>{opt}</span>
                    {hasAnswered && rightOpt && (
                      <CheckCircle2 size={15} color="#1b6b41" aria-hidden="true" />
                    )}
                    {hasAnswered && selected && !rightOpt && (
                      <XCircle size={15} color="#9e2a20" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>

            {hasAnswered && (
              <div className={`checkpoint-feedback ${isCorrect ? 'is-correct' : 'is-review'}`} role="status">
                <strong>{isCorrect ? 'Correct!' : 'Good try — here is the key takeaway:'}</strong>{' '}
                {item.explanation}{' '}
                {item.related_term_slug && (
                  <Link
                    to={`/glossary?term=${item.related_term_slug}`}
                    className="term-popover-link"
                    style={{ marginLeft: 4 }}
                  >
                    Glossary <ArrowRight size={12} aria-hidden="true" />
                  </Link>
                )}
              </div>
            )}
          </fieldset>
        );
      })}
    </div>
  );
}
