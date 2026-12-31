import { useId } from 'react';
import type { DiagramGuide, DiagramLayout } from './lessonGuides';

type Point = readonly [x: number, y: number];
type Edge = readonly [from: number, to: number, offset?: number];

const layouts: Record<DiagramLayout, { points: readonly Point[]; edges: readonly Edge[]; height: number }> = {
  straight: { points: [[88, 50], [280, 50], [472, 50]], edges: [[0, 1], [1, 2]], height: 100 },
  bend: { points: [[155, 48], [405, 48], [405, 144], [155, 144]], edges: [[0, 1], [1, 2], [2, 3]], height: 192 },
  split: { points: [[88, 96], [280, 48], [280, 144], [472, 48], [472, 144]], edges: [[0, 1], [0, 2], [1, 3], [2, 4]], height: 192 },
  fork: { points: [[88, 96], [280, 96], [472, 48], [472, 144]], edges: [[0, 1], [1, 2], [1, 3]], height: 192 },
  merge: { points: [[88, 48], [88, 144], [280, 96], [472, 96]], edges: [[0, 2], [1, 2], [2, 3]], height: 192 },
  loop: { points: [[155, 48], [405, 48], [405, 144], [155, 144]], edges: [[0, 1], [1, 2], [2, 3], [3, 0]], height: 192 },
  exchange: { points: [[88, 83], [280, 83], [472, 83]], edges: [[0, 1, -10], [1, 2, -10], [2, 1, 10], [1, 0, 10]], height: 166 },
};

const compactLayouts: Record<DiagramLayout, { points: readonly Point[]; height: number }> = {
  straight: { points: [[175, 44], [175, 143], [175, 242]], height: 286 },
  bend: { points: [[80, 48], [270, 48], [270, 144], [80, 144]], height: 192 },
  split: { points: [[175, 44], [80, 153], [270, 153], [80, 252], [270, 252]], height: 296 },
  fork: { points: [[175, 44], [175, 143], [80, 252], [270, 252]], height: 296 },
  merge: { points: [[80, 44], [270, 44], [175, 153], [175, 252]], height: 296 },
  loop: { points: [[80, 48], [270, 48], [270, 144], [80, 144]], height: 192 },
  exchange: { points: [[175, 65], [175, 164], [175, 263]], height: 328 },
};

function labelLines(label: string) {
  return label.split(' ').reduce<string[]>((lines, word) => {
    const last = lines.at(-1);
    if (last && last.length + word.length < 17) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
    return lines;
  }, []);
}

export function ConceptFlowDiagram({ diagram }: { diagram: DiagramGuide }) {
  return (
    <div className="lk-flow-diagram" role="img" aria-label="Concept flow diagram" aria-description={diagram.description}>
      <FlowArt diagram={diagram} compact={false} />
      <FlowArt diagram={diagram} compact />
    </div>
  );
}

function FlowArt({ diagram, compact }: { diagram: DiagramGuide; compact: boolean }) {
  const id = useId();
  const layout = layouts[diagram.layout];
  const { points, height } = compact ? compactLayouts[diagram.layout] : layout;
  const width = compact ? 350 : 560;

  return (
    <svg className={`lk-flow-svg ${compact ? 'is-compact' : 'is-wide'}`} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <defs>
        <marker id={`${id}-arrow`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 Z" className="lk-flow-arrowhead" />
        </marker>
      </defs>
      {diagram.layout === 'exchange' && (
        <g className="lk-flow-direction">
          <text x={width / 2} y={compact ? 21 : 29}>Goods move to the customer {compact ? '↓' : '→'}</text>
          <text x={width / 2} y={compact ? 318 : 146}>{compact ? '↑' : '←'} Payments move to suppliers</text>
        </g>
      )}
      {layout.edges.map(([from, to, offset = 0]) => {
        const [x1, y1] = points[from];
        const [x2, y2] = points[to];
        const dx = x2 - x1;
        const dy = y2 - y1;
        const gap = Math.min(82 / Math.abs(dx), 38 / Math.abs(dy));
        const offsetX = dx === 0 ? offset : 0;
        const offsetY = dx === 0 ? 0 : offset;
        return (
          <line key={`${from}-${to}`} className={offset > 0 ? 'lk-flow-edge is-return' : 'lk-flow-edge'}
            x1={x1 + gap * dx + offsetX} y1={y1 + gap * dy + offsetY}
            x2={x2 - gap * dx + offsetX} y2={y2 - gap * dy + offsetY}
            markerEnd={`url(#${id}-arrow)`} />
        );
      })}
      {diagram.nodes.map(([label, detail], index) => {
        const [x, y] = points[index];
        const lines = labelLines(label);
        return (
          <g key={label} className={index === diagram.nodes.length - 1 ? 'lk-flow-node is-result' : 'lk-flow-node'} transform={`translate(${x} ${y})`}>
            <rect x="-76" y="-32" width="152" height="64" rx="12" />
            {lines.map((line, lineIndex) => (
              <text key={lineIndex} y={lines.length === 1 ? -3 : -12 + lineIndex * 16} className="lk-flow-label">{line}</text>
            ))}
            <text y={lines.length === 1 ? 18 : 22} className="lk-flow-detail">{detail}</text>
          </g>
        );
      })}
    </svg>
  );
}
