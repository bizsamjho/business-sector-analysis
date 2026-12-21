import { BookOpen, LineChart } from 'lucide-react';
import type { AudienceMode } from '../../types/api';

interface AudienceToggleProps {
  mode: AudienceMode;
  onChange: (mode: AudienceMode) => void;
}

export function AudienceToggle({ mode, onChange }: AudienceToggleProps) {
  return (
    <div className="audience-toggle" role="group" aria-label="Reading depth">
      <button
        type="button"
        className={`audience-btn ${mode === 'beginner' ? 'active' : ''}`}
        aria-pressed={mode === 'beginner'}
        onClick={() => onChange('beginner')}
      >
        <BookOpen size={14} aria-hidden="true" />
        Beginner View
      </button>
      <button
        type="button"
        className={`audience-btn ${mode === 'analyst' ? 'active' : ''}`}
        aria-pressed={mode === 'analyst'}
        onClick={() => onChange('analyst')}
      >
        <LineChart size={14} aria-hidden="true" />
        Analyst View
      </button>
    </div>
  );
}
