/** Educational conceptual visual illustrating voltage step-up & step-down across the grid.
 * Desktop/tablet renders a crisp horizontal SVG; mobile renders a readable vertical flow.
 * Purely structural — no fabricated numeric figures are displayed.
 */

const FLOW_NODES = [
  { label: 'Power Plant', sub: 'Generates AC electricity', variant: 'neutral' },
  { label: 'Step-Up Transformer', sub: 'Raises voltage for travel', variant: 'up' },
  { label: 'Transmission Lines', sub: 'Moves power with lower loss', variant: 'neutral' },
  { label: 'Step-Down Transformer', sub: 'Lowers voltage for safe use', variant: 'down' },
  { label: 'End Users', sub: 'Homes, hospitals & factories', variant: 'neutral' },
] as const;

export function GridVoltageDiagram() {
  return (
    <div className="visual-frame">
      <div className="eyebrow" style={{ marginBottom: '0.75rem' }}>
        <span className="eyebrow-dot" aria-hidden="true" />
        Conceptual Grid Flow
      </div>

      {/* Desktop / tablet crisp horizontal diagram */}
      <div className="grid-svg-desktop">
        <svg
          viewBox="0 0 820 175"
          role="img"
          aria-label="Power flows from generation plant to step-up transformer, high-voltage transmission lines, step-down transformers, and finally homes and factories."
          style={{ width: '100%', height: 'auto' }}
        >
          <rect x="0" y="0" width="820" height="175" rx="10" fill="#f6f5ef" />

          {/* Directional arrows */}
          <line x1="145" y1="82" x2="180" y2="82" stroke="#154334" strokeWidth="2.5" strokeDasharray="4 4" />
          <polygon points="180,76 190,82 180,88" fill="#154334" />

          <line x1="312" y1="82" x2="347" y2="82" stroke="#154334" strokeWidth="3" />
          <polygon points="347,76 357,82 347,88" fill="#154334" />

          <line x1="478" y1="82" x2="512" y2="82" stroke="#154334" strokeWidth="3" />
          <polygon points="512,76 522,82 512,88" fill="#154334" />

          <line x1="644" y1="82" x2="678" y2="82" stroke="#265f48" strokeWidth="2.5" strokeDasharray="4 4" />
          <polygon points="678,76 688,82 678,88" fill="#265f48" />

          {/* Node 1 */}
          <rect x="20" y="42" width="125" height="80" rx="10" fill="#fbfbf7" stroke="#c5cac0" />
          <text x="82.5" y="75" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="13" fontWeight="600" fill="#1c2823">
            Power Plant
          </text>
          <text x="82.5" y="96" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="10" fill="#56635b">
            Generates AC
          </text>

          {/* Node 2 */}
          <rect x="190" y="34" width="122" height="96" rx="10" fill="#e2eee5" stroke="#154334" strokeWidth="1.5" />
          <text x="251" y="64" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="9.5" fill="#1b4c34">
            TRANSFORMER
          </text>
          <text x="251" y="84" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="13" fontWeight="700" fill="#154334">
            Step-Up
          </text>
          <text x="251" y="106" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="10.5" fill="#265f48">
            Raises voltage
          </text>

          {/* Node 3 */}
          <rect x="357" y="42" width="121" height="80" rx="10" fill="#fbfbf7" stroke="#c5cac0" />
          <text x="417.5" y="75" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="13" fontWeight="600" fill="#1c2823">
            Transmission
          </text>
          <text x="417.5" y="96" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="10" fill="#56635b">
            Lower line loss
          </text>

          {/* Node 4 */}
          <rect x="522" y="34" width="122" height="96" rx="10" fill="#faf0d8" stroke="#8f6019" strokeWidth="1.5" />
          <text x="583" y="64" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="9.5" fill="#6d490f">
            TRANSFORMER
          </text>
          <text x="583" y="84" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="13" fontWeight="700" fill="#6d490f">
            Step-Down
          </text>
          <text x="583" y="106" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="10.5" fill="#6d490f">
            Lowers voltage
          </text>

          {/* Node 5 */}
          <rect x="688" y="42" width="112" height="80" rx="10" fill="#fbfbf7" stroke="#c5cac0" />
          <text x="744" y="75" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="13" fontWeight="600" fill="#1c2823">
            End Users
          </text>
          <text x="744" y="96" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="10" fill="#56635b">
            Safe usable power
          </text>
        </svg>
      </div>

      {/* Mobile crisp vertical flow */}
      <ol className="grid-flow-mobile" aria-label="Power grid voltage flow steps">
        {FLOW_NODES.map((node, index) => (
          <li key={node.label} className={`grid-flow-step variant-${node.variant}`}>
            <span className="grid-flow-index" aria-hidden="true">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <div className="grid-flow-label">{node.label}</div>
              <div className="grid-flow-sub">{node.sub}</div>
            </div>
          </li>
        ))}
      </ol>

      <p className="visual-caption">
        <strong>What to understand from this diagram:</strong> Transformers do not create
        electricity — they sit at key handoff points along the grid to raise voltage for
        long-distance travel and lower it safely before reaching homes, hospitals, and factories.
      </p>
    </div>
  );
}
