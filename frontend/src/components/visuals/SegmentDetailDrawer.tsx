import { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Factory,
  Layers,
  ShieldAlert,
  Sparkles,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import type { BarrierLevel, SegmentProfile } from '../../types/api';
import { SegmentIllustration } from './SegmentIllustration';

const BARRIER_LABEL: Record<BarrierLevel, string> = {
  low: 'Low Entry Barrier',
  medium: 'Medium Entry Barrier',
  high: 'High Entry Barrier',
  very_high: 'Very High Entry Barrier',
};

interface SegmentDetailDrawerProps {
  segment: SegmentProfile | null;
  allSegments?: SegmentProfile[];
  onSelectSegment?: (segmentId: string) => void;
  onClose: () => void;
  onJumpToBarriers?: () => void;
}

export function SegmentDetailDrawer({
  segment,
  allSegments = [],
  onSelectSegment,
  onClose,
  onJumpToBarriers,
}: SegmentDetailDrawerProps) {
  useEffect(() => {
    if (!segment) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [segment, onClose]);

  if (!segment) return null;

  const currentIdx = allSegments.findIndex((s) => s.id === segment.id);
  const prevSeg = currentIdx > 0 ? allSegments[currentIdx - 1] : null;
  const nextSeg =
    currentIdx >= 0 && currentIdx < allSegments.length - 1 ? allSegments[currentIdx + 1] : null;

  return (
    <div
      className="drawer-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-label={`${segment.name} detailed profile`}
      >
        <div className="drawer-header">
          <div>
            <div className="eyebrow" style={{ marginBottom: '0.25rem' }}>
              <span className="eyebrow-dot" aria-hidden="true" />
              {segment.short_label}
            </div>
            <h2>{segment.name}</h2>
            <div className="drawer-meta-row">
              <span className="tag-chip">{segment.voltage_band}</span>
              <span className={`barrier-pill barrier-${segment.entry_barrier}`}>
                {BARRIER_LABEL[segment.entry_barrier]}
              </span>
            </div>
          </div>
          <button
            type="button"
            className="search-close-btn"
            onClick={onClose}
            aria-label="Close segment details"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Sibling Segment Switcher Bar */}
        {allSegments.length > 1 && onSelectSegment && (
          <div className="drawer-sibling-bar" role="tablist" aria-label="Switch between segments">
            {allSegments.map((sib) => {
              const active = sib.id === segment.id;
              return (
                <button
                  key={sib.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`drawer-sibling-btn ${active ? 'active' : ''}`}
                  onClick={() => onSelectSegment(sib.id)}
                >
                  {sib.name.replace(/ Transformers$/i, '')}
                </button>
              );
            })}
          </div>
        )}

        <div className="drawer-body">
          <div className="segment-card-illus" style={{ marginBottom: 0 }}>
            <SegmentIllustration variant={segment.id} compact />
          </div>
          <p className="guide-lead" style={{ marginBottom: 'var(--space-2)' }}>
            {segment.plain_summary}
          </p>

          <section className="drawer-section">
            <h3>
              <Layers size={15} aria-hidden="true" /> Subcategories
            </h3>
            <div className="tag-row">
              {segment.subcategories.map((sub) => (
                <span className="tag-chip" key={sub}>
                  {sub}
                </span>
              ))}
            </div>
          </section>

          <div className="two-col-grid">
            <section className="drawer-section">
              <h3>
                <Factory size={15} aria-hidden="true" /> Typical Customers &amp; Applications
              </h3>
              <ul className="clean-list" style={{ fontSize: '0.84rem' }}>
                {segment.applications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="drawer-section">
              <h3>
                <Wrench size={15} aria-hidden="true" /> Key Raw Materials
              </h3>
              <ul className="clean-list" style={{ fontSize: '0.84rem' }}>
                {segment.key_raw_materials.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </div>

          <section className="drawer-section">
            <h3>
              <Wrench size={15} aria-hidden="true" /> Manufacturing Requirements
            </h3>
            <ul className="clean-list" style={{ fontSize: '0.84rem' }}>
              {segment.manufacturing_requirements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className="drawer-section">
            <h3>
              <Users size={15} aria-hidden="true" /> Suppliers &amp; Notable Manufacturers (Non-Ranked)
            </h3>
            <div className="tag-row">
              {segment.major_players.map((player) => (
                <span className="tag-chip" key={player}>
                  {player}
                </span>
              ))}
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '0.65rem', marginBottom: 0 }}>
              {segment.competitive_landscape}
            </p>
          </section>

          <section className="drawer-section drawer-highlight-box">
            <div className="card-top-row" style={{ marginBottom: '0.45rem' }}>
              <h3 style={{ margin: 0 }}>
                <ShieldAlert size={15} aria-hidden="true" /> Entry Barrier &amp; Time to Credibility
              </h3>
              <span className={`barrier-pill barrier-${segment.entry_barrier}`}>
                {BARRIER_LABEL[segment.entry_barrier]}
              </span>
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-primary)', margin: '0 0 0.5rem' }}>
              <Clock size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} aria-hidden="true" />
              <strong>Typical ramp:</strong> {segment.time_to_credibility}
            </p>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', margin: 0 }}>
              <Sparkles size={13} style={{ verticalAlign: 'middle', marginRight: 4 }} aria-hidden="true" />
              <strong>Business opportunities:</strong> {segment.new_entrant_opportunity}
            </p>
          </section>

          {onJumpToBarriers && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onClose();
                onJumpToBarriers();
              }}
            >
              Compare in Entry Barrier Matrix
            </button>
          )}
        </div>

        {/* Bottom Prev / Next sibling navigation */}
        {(prevSeg || nextSeg) && onSelectSegment && (
          <div className="drawer-footer">
            {prevSeg ? (
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => onSelectSegment(prevSeg.id)}
              >
                <ArrowLeft size={14} aria-hidden="true" /> {prevSeg.name.replace(/ Transformers$/i, '')}
              </button>
            ) : (
              <span />
            )}
            {nextSeg && (
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => onSelectSegment(nextSeg.id)}
              >
                {nextSeg.name.replace(/ Transformers$/i, '')} <ArrowRight size={14} aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
