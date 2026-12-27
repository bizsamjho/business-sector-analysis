import { useId } from 'react';

export type FlowKind = 'money' | 'credit' | 'policy' | 'risk' | 'support';

export interface FlowTypeMeta {
  kind: FlowKind;
  label: string;
  color: string;
  dash: string;
  desc: string;
}

export const FLOW_TYPES: Record<FlowKind, FlowTypeMeta> = {
  money: {
    kind: 'money',
    label: 'Money / Deposits',
    color: 'var(--chart-1)',
    dash: 'none',
    desc: 'Deposits, repayments, bond purchases, or cash flows',
  },
  credit: {
    kind: 'credit',
    label: 'Credit / Loans',
    color: 'var(--chart-2)',
    dash: '7 4',
    desc: 'Loans, wholesale funding, and credit lines',
  },
  policy: {
    kind: 'policy',
    label: 'Policy / Signals',
    color: 'var(--chart-3)',
    dash: '9 4 2 4',
    desc: 'Repo rates, regulation, and sovereign guarantees',
  },
  risk: {
    kind: 'risk',
    label: 'Risk / Stress',
    color: 'var(--chart-4)',
    dash: '3 4',
    desc: 'Defaults, outflows, contagion, and shocks',
  },
  support: {
    kind: 'support',
    label: 'Reserve / Reporting',
    color: 'var(--chart-5)',
    dash: '5 5',
    desc: 'Zero-interest CRR reserves, compliance, and rails',
  },
};

/**
 * Generates collision-free SVG arrowhead marker IDs per diagram instance so
 * multiple diagrams rendered on the same page never share or override markers.
 */
export function useFlowMarkerIds(): {
  prefix: string;
  markerId: (kind: FlowKind) => string;
  markerUrl: (kind: FlowKind) => string;
} {
  const raw = useId().replace(/:/g, '');
  const prefix = `df-${raw}`;
  const markerId = (kind: FlowKind) => `${prefix}-${kind}`;
  const markerUrl = (kind: FlowKind) => `url(#${markerId(kind)})`;
  return { prefix, markerId, markerUrl };
}

/** Reusable <defs> block declaring directional arrowheads for every flow kind. */
export function FlowArrowDefs({ markerId }: { markerId: (kind: FlowKind) => string }) {
  return (
    <defs>
      {(Object.values(FLOW_TYPES) as FlowTypeMeta[]).map((meta) => (
        <marker
          key={meta.kind}
          id={markerId(meta.kind)}
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill={meta.color} />
        </marker>
      ))}
    </defs>
  );
}

/** Reusable legend combining color, line pattern, and optional arrowhead meaning. */
export function FlowLegend({ kinds }: { kinds?: FlowKind[] }) {
  const list = kinds ? kinds.map((k) => FLOW_TYPES[k]) : Object.values(FLOW_TYPES);
  return (
    <div className="df-legend" role="list" aria-label="Flow arrow legend">
      {list.map((meta) => {
        const isDotted = meta.kind === 'support' || meta.kind === 'risk';
        return (
          <span key={meta.kind} className="df-legend-item" role="listitem" title={meta.desc}>
            <svg width="28" height="10" viewBox="0 0 28 10" aria-hidden="true">
              <line
                x1="1"
                y1="5"
                x2={isDotted ? '26' : '21'}
                y2="5"
                stroke={meta.color}
                strokeWidth="1.6"
                strokeDasharray={meta.dash === 'none' ? undefined : meta.dash}
              />
              {!isDotted && <path d="M 19 2 L 26 5 L 19 8 z" fill={meta.color} />}
            </svg>
            <span>{meta.label}</span>
          </span>
        );
      })}
    </div>
  );
}

/**
 * Computes a quadratic Bezier path from (x1,y1) to (x2,y2) bowed perpendicular
 * by `curveOffset` so two-way relationships run cleanly as two separate arrows.
 */
export function buildCurvedFlowPath(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  curveOffset = 0,
): { d: string; labelX: number; labelY: number } {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const cx = mx + nx * curveOffset;
  const cy = my + ny * curveOffset;
  // Midpoint of quadratic Bezier at t=0.5
  const labelX = 0.25 * x1 + 0.5 * cx + 0.25 * x2;
  const labelY = 0.25 * y1 + 0.5 * cy + 0.25 * y2;
  return {
    d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`,
    labelX,
    labelY,
  };
}
