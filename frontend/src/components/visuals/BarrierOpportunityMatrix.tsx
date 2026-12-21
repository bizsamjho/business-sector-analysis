import type { BarrierLevel, EntryBarrierItem } from '../../types/api';

/** Qualitative 2×2 Entry Barrier vs. New-Entrant Opportunity positioning matrix.
 * Explicitly labeled as Analyst Interpretation (NOT numeric market-share data).
 */

interface Position {
  x: number; // 1..4 barrier score average
  y: number; // 1..4 qualitative opportunity for nimble/new entrants
  short: string;
  anchor?: 'start' | 'end' | 'middle';
  dx?: number;
  dy?: number;
}

const SEGMENT_POSITIONS: Record<string, Position> = {
  'barrier-services': { x: 1.5, y: 3.45, short: 'Services & DGA', anchor: 'start', dx: 12, dy: 4 },
  'barrier-dry-type': { x: 2.33, y: 3.05, short: 'Dry-Type / DC', anchor: 'end', dx: -12, dy: 4 },
  'barrier-dist-oil': { x: 2.33, y: 1.85, short: 'Dist. (Std Oil)', anchor: 'end', dx: -12, dy: 4 },
  'barrier-instrument': { x: 2.5, y: 2.3, short: 'Instrument CT/PT', anchor: 'end', dx: -12, dy: 4 },
  'barrier-idt': { x: 3.0, y: 3.45, short: 'Solar/Wind IDT', anchor: 'end', dx: -12, dy: -6 },
  'barrier-speciality': { x: 3.17, y: 2.68, short: 'Speciality Ind.', anchor: 'start', dx: 12, dy: 4 },
  'barrier-components': { x: 3.33, y: 3.18, short: 'OLTC & Bushings', anchor: 'start', dx: 12, dy: 4 },
  'barrier-power': { x: 4.0, y: 1.82, short: 'Power (132–765 kV)', anchor: 'end', dx: -12, dy: 4 },
  'barrier-hvdc': { x: 4.0, y: 1.38, short: 'HVDC Converter', anchor: 'end', dx: -12, dy: 4 },
};

const COLOR_MAP: Record<BarrierLevel, string> = {
  low: '#24734a',
  medium: '#2c5f94',
  high: '#b57b12',
  very_high: '#a9342a',
};

interface BarrierOpportunityMatrixProps {
  items: EntryBarrierItem[];
  selectedId: string;
  onSelect: (id: string) => void;
}

export function BarrierOpportunityMatrix({
  items,
  selectedId,
  onSelect,
}: BarrierOpportunityMatrixProps) {
  const width = 680;
  const height = 340;
  const pad = { top: 28, right: 28, bottom: 48, left: 56 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const toX = (score: number) => pad.left + ((score - 1) / 3.25) * plotW;
  const toY = (opp: number) => pad.top + plotH - ((opp - 0.85) / 3.05) * plotH;

  const midX = toX(2.65);
  const midY = toY(2.4);

  return (
    <div className="visual-frame" style={{ margin: 0 }}>
      <div
        className="card-top-row"
        style={{ flexWrap: 'wrap', marginBottom: '0.75rem', gap: '0.5rem' }}
      >
        <div className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Entry Barrier vs. New-Entrant Opportunity Matrix
        </div>
        <span className="claim-badge claim-interpretation">Analyst Interpretation</span>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label="2 by 2 strategic matrix plotting Entry Barrier Difficulty on the horizontal axis against New-Entrant Opportunity on the vertical axis."
          style={{ width: '100%', minWidth: 500, height: 'auto' }}
        >
          {/* Quadrant fills */}
          <rect x={pad.left} y={pad.top} width={midX - pad.left} height={midY - pad.top} fill="#eaf4ed" />
          <rect x={midX} y={pad.top} width={pad.left + plotW - midX} height={midY - pad.top} fill="#fcf4df" />
          <rect x={pad.left} y={midY} width={midX - pad.left} height={pad.top + plotH - midY} fill="#eef2f6" />
          <rect x={midX} y={midY} width={pad.left + plotW - midX} height={pad.top + plotH - midY} fill="#faecea" />

          {/* Grid crosshairs */}
          <line x1={midX} y1={pad.top} x2={midX} y2={pad.top + plotH} stroke="#c5cac0" strokeDasharray="4 4" />
          <line x1={pad.left} y1={midY} x2={pad.left + plotW} y2={midY} stroke="#c5cac0" strokeDasharray="4 4" />
          <rect x={pad.left} y={pad.top} width={plotW} height={plotH} fill="none" stroke="#c5cac0" />

          {/* Quadrant titles */}
          <text x={pad.left + 10} y={pad.top + 18} fontFamily="DM Mono, monospace" fontSize="9.5" fill="#1b4c34">
            ACCESSIBLE OPENINGS
          </text>
          <text x={pad.left + plotW - 10} y={pad.top + 18} textAnchor="end" fontFamily="DM Mono, monospace" fontSize="9.5" fill="#6d490f">
            HIGH-VALUE NICHES
          </text>
          <text x={pad.left + 10} y={pad.top + plotH - 10} fontFamily="DM Mono, monospace" fontSize="9.5" fill="#22425e">
            COMPETITIVE VOLUME
          </text>
          <text x={pad.left + plotW - 10} y={pad.top + plotH - 10} textAnchor="end" fontFamily="DM Mono, monospace" fontSize="9.5" fill="#7a2118">
            ESTABLISHED TITAN MOATS
          </text>

          {/* Axis labels */}
          <text
            x={pad.left + plotW / 2}
            y={height - 12}
            textAnchor="middle"
            fontFamily="DM Sans, sans-serif"
            fontSize="11"
            fontWeight="600"
            fill="#43524a"
          >
            Entry Barrier Difficulty → (Low 1.0 · Very High 4.0)
          </text>
          <text
            x={18}
            y={pad.top + plotH / 2}
            textAnchor="middle"
            fontFamily="DM Sans, sans-serif"
            fontSize="11"
            fontWeight="600"
            fill="#43524a"
            transform={`rotate(-90 18 ${pad.top + plotH / 2})`}
          >
            New-Entrant Opportunity →
          </text>

          {/* Data bubbles */}
          {items.map((item) => {
            const pos = SEGMENT_POSITIONS[item.id];
            if (!pos) return null;
            const cx = toX(pos.x);
            const cy = toY(pos.y);
            const isSelected = item.id === selectedId;
            const fill = COLOR_MAP[item.overall_rating];
            const anchor = pos.anchor ?? (pos.x > 3.5 ? 'end' : 'start');
            const dx = pos.dx ?? (anchor === 'end' ? -12 : 12);
            const dy = pos.dy ?? 4;

            return (
              <g
                key={item.id}
                onClick={() => onSelect(item.id)}
                role="button"
                tabIndex={0}
                aria-label={`Select ${item.segment}`}
                style={{ cursor: 'pointer' }}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelect(item.id)}
              >
                {isSelected && (
                  <circle cx={cx} cy={cy} r={14} fill="none" stroke={fill} strokeWidth="2" opacity="0.45" />
                )}
                <circle
                  cx={cx}
                  cy={cy}
                  r={isSelected ? 9 : 7}
                  fill={fill}
                  stroke="#fff"
                  strokeWidth="2"
                />
                <text
                  x={cx + dx}
                  y={cy + dy}
                  textAnchor={anchor}
                  fontFamily="DM Sans, sans-serif"
                  fontSize={isSelected ? '11' : '10'}
                  fontWeight={isSelected ? '700' : '500'}
                  fill="#18221d"
                >
                  {pos.short}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <p className="visual-caption">
        <strong>How to read this matrix:</strong> Barriers do <em>not</em> scale simply with
        physical size. Compact precision parts like <strong>OLTC &amp; Bushings</strong> carry high
        technical moats <em>and</em> strong import-substitution opportunity, while{' '}
        <strong>Services &amp; DGA</strong> offer the most accessible entry point. Click any dot to
        inspect its full 5-question brief below.
      </p>
    </div>
  );
}
