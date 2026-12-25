import type { EnergySegmentId } from '../../data/energyPowerData';

interface EnergySegmentArtProps {
  segmentId: EnergySegmentId;
}

/** Crisp theme-aware SVG illustrations for each of the 8 Energy & Power segments. */
export function EnergySegmentArt({ segmentId }: EnergySegmentArtProps) {
  return (
    <div className={`ep-seg-art ep-art-${segmentId}`} aria-hidden="true">
      {segmentId === 'thermal' && (
        <svg viewBox="0 0 180 96" className="ep-art-svg">
          <path d="M28 80 L38 30 H62 L72 80 Z" fill="none" stroke="#d9a04a" strokeWidth="2.2" />
          <path d="M84 80 V44 H146 V80" fill="none" stroke="#e0ae57" strokeWidth="2" />
          <line x1="20" y1="80" x2="160" y2="80" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
          <path d="M44 22 C44 12, 56 12, 56 6" fill="none" stroke="#d9a04a" strokeWidth="1.8" strokeDasharray="3 3" />
          <path d="M56 24 C60 15, 70 15, 72 8" fill="none" stroke="#c1cbc5" strokeWidth="1.6" strokeDasharray="3 3" />
          <rect x="98" y="54" width="16" height="14" rx="2" fill="#d9a04a" fillOpacity="0.25" stroke="#d9a04a" strokeWidth="1.4" />
          <rect x="122" y="54" width="12" height="26" rx="1" fill="#22b573" fillOpacity="0.2" stroke="#4fd193" strokeWidth="1.4" />
        </svg>
      )}
      {segmentId === 'hydro' && (
        <svg viewBox="0 0 180 96" className="ep-art-svg">
          <path d="M24 28 H76 L92 78 H24 Z" fill="#58a6c9" fillOpacity="0.16" stroke="#58a6c9" strokeWidth="2" />
          <path d="M84 48 C108 48, 108 72, 134 72 C146 72, 154 68, 162 66" fill="none" stroke="#58a6c9" strokeWidth="2.4" />
          <path d="M90 58 C110 58, 114 78, 140 78" fill="none" stroke="#4fd193" strokeWidth="1.8" strokeDasharray="4 4" />
          <circle cx="52" cy="56" r="10" fill="none" stroke="#4fd193" strokeWidth="2" />
          <line x1="52" y1="46" x2="52" y2="66" stroke="#4fd193" strokeWidth="1.5" />
          <line x1="42" y1="56" x2="62" y2="56" stroke="#4fd193" strokeWidth="1.5" />
        </svg>
      )}
      {segmentId === 'solar' && (
        <svg viewBox="0 0 180 96" className="ep-art-svg">
          <circle cx="132" cy="24" r="12" fill="#e0ae57" fillOpacity="0.25" stroke="#e0ae57" strokeWidth="2" />
          <polygon points="30,72 52,40 124,40 104,72" fill="#22b573" fillOpacity="0.14" stroke="#4fd193" strokeWidth="2" />
          <line x1="56" y1="40" x2="36" y2="72" stroke="#4fd193" strokeWidth="1.3" />
          <line x1="80" y1="40" x2="60" y2="72" stroke="#4fd193" strokeWidth="1.3" />
          <line x1="102" y1="40" x2="82" y2="72" stroke="#4fd193" strokeWidth="1.3" />
          <line x1="41" y1="56" x2="114" y2="56" stroke="#4fd193" strokeWidth="1.3" />
          <line x1="68" y1="72" x2="68" y2="82" stroke="#e0ae57" strokeWidth="2.2" />
          <line x1="52" y1="82" x2="84" y2="82" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
        </svg>
      )}
      {segmentId === 'wind' && (
        <svg viewBox="0 0 180 96" className="ep-art-svg">
          <line x1="76" y1="34" x2="76" y2="82" stroke="#4fd193" strokeWidth="2.4" />
          <circle cx="76" cy="34" r="4" fill="#22b573" />
          <path d="M76 34 L76 10" stroke="#4fd193" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M76 34 L55 46" stroke="#4fd193" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M76 34 L97 46" stroke="#4fd193" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="126" y1="46" x2="126" y2="82" stroke="#8ec1ec" strokeWidth="2" />
          <circle cx="126" cy="46" r="3" fill="#8ec1ec" />
          <path d="M126 46 L126 26" stroke="#8ec1ec" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M126 46 L110 56" stroke="#8ec1ec" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M126 46 L142 56" stroke="#8ec1ec" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="28" y1="82" x2="156" y2="82" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
        </svg>
      )}
      {segmentId === 'nuclear' && (
        <svg viewBox="0 0 180 96" className="ep-art-svg">
          <ellipse cx="90" cy="48" rx="42" ry="15" transform="rotate(0 90 48)" fill="none" stroke="#a78bfa" strokeWidth="1.8" />
          <ellipse cx="90" cy="48" rx="42" ry="15" transform="rotate(60 90 48)" fill="none" stroke="#a78bfa" strokeWidth="1.8" />
          <ellipse cx="90" cy="48" rx="42" ry="15" transform="rotate(120 90 48)" fill="none" stroke="#4fd193" strokeWidth="1.8" />
          <circle cx="90" cy="48" r="8" fill="#a78bfa" fillOpacity="0.3" stroke="#a78bfa" strokeWidth="2" />
        </svg>
      )}
      {segmentId === 'transmission' && (
        <svg viewBox="0 0 180 96" className="ep-art-svg">
          <path d="M46 82 L60 22 L74 82 M46 38 H74 M42 54 H78" fill="none" stroke="#22b573" strokeWidth="2" />
          <path d="M114 82 L126 30 L138 82 M114 44 H138 M110 58 H142" fill="none" stroke="#4fd193" strokeWidth="2" />
          <path d="M46 38 Q82 50 114 44" fill="none" stroke="#d9a04a" strokeWidth="1.8" strokeDasharray="4 3" />
          <path d="M74 38 Q94 49 138 44" fill="none" stroke="#d9a04a" strokeWidth="1.8" strokeDasharray="4 3" />
          <line x1="20" y1="82" x2="160" y2="82" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
        </svg>
      )}
      {segmentId === 'distribution' && (
        <svg viewBox="0 0 180 96" className="ep-art-svg">
          <rect x="28" y="42" width="38" height="38" rx="4" fill="#d9a04a" fillOpacity="0.16" stroke="#d9a04a" strokeWidth="2" />
          <line x1="66" y1="54" x2="108" y2="54" stroke="#4fd193" strokeWidth="2" strokeDasharray="4 3" />
          <path d="M108 80 V48 L128 32 L148 48 V80 Z" fill="#22b573" fillOpacity="0.14" stroke="#4fd193" strokeWidth="2" />
          <rect x="122" y="58" width="12" height="22" fill="#22b573" fillOpacity="0.3" />
          <line x1="16" y1="80" x2="164" y2="80" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
        </svg>
      )}
      {segmentId === 'power-equipment' && (
        <svg viewBox="0 0 180 96" className="ep-art-svg">
          <rect x="52" y="34" width="76" height="44" rx="6" fill="#22b573" fillOpacity="0.15" stroke="#22b573" strokeWidth="2.2" />
          <line x1="68" y1="20" x2="68" y2="34" stroke="#d9a04a" strokeWidth="3" strokeLinecap="round" />
          <line x1="90" y1="16" x2="90" y2="34" stroke="#d9a04a" strokeWidth="3" strokeLinecap="round" />
          <line x1="112" y1="20" x2="112" y2="34" stroke="#d9a04a" strokeWidth="3" strokeLinecap="round" />
          <rect x="68" y="45" width="18" height="22" rx="2" fill="none" stroke="#4fd193" strokeWidth="1.8" />
          <rect x="94" y="45" width="18" height="22" rx="2" fill="none" stroke="#d9a04a" strokeWidth="1.8" />
          <line x1="28" y1="78" x2="152" y2="78" stroke="currentColor" strokeOpacity="0.35" strokeWidth="2" />
        </svg>
      )}
    </div>
  );
}
