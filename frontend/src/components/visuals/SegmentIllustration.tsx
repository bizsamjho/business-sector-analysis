/** Reusable technical SVG illustrations for transformer hero and 4 core product segments.
 * Custom SVGs guarantee technical accuracy, crisp scaling, and zero broken external URLs.
 */

interface SegmentIllustrationProps {
  variant: string;
  compact?: boolean;
}

export function SegmentIllustration({ variant, compact = false }: SegmentIllustrationProps) {
  const height = compact ? 110 : 190;

  if (variant === 'power-transformers') {
    return (
      <svg
        viewBox="0 0 280 150"
        role="img"
        aria-label="Illustration of an extra-high-voltage power transformer with tall condenser bushings, conservator tank, and radiator cooling banks."
        style={{ width: '100%', height, display: 'block' }}
      >
        <rect width="280" height="150" rx="8" fill="#f6f5ef" />
        {/* Ground */}
        <rect x="28" y="130" width="224" height="7" rx="3" fill="#cfd4ca" />
        {/* Left & Right Radiators */}
        <rect x="44" y="58" width="24" height="68" rx="3" fill="#dce4dc" stroke="#5a6b60" strokeWidth="1.5" />
        <line x1="52" y1="64" x2="52" y2="120" stroke="#7d8f83" strokeWidth="1.5" />
        <line x1="60" y1="64" x2="60" y2="120" stroke="#7d8f83" strokeWidth="1.5" />
        <rect x="212" y="58" width="24" height="68" rx="3" fill="#dce4dc" stroke="#5a6b60" strokeWidth="1.5" />
        <line x1="220" y1="64" x2="220" y2="120" stroke="#7d8f83" strokeWidth="1.5" />
        <line x1="228" y1="64" x2="228" y2="120" stroke="#7d8f83" strokeWidth="1.5" />
        {/* Main Tank */}
        <rect x="72" y="52" width="136" height="78" rx="5" fill="#e5eee6" stroke="#143f31" strokeWidth="2" />
        {/* Tall HV Bushings */}
        {[98, 134, 170].map((x) => (
          <g key={x}>
            <rect x={x - 4} y="16" width="8" height="36" rx="2" fill="#c9cdc3" stroke="#43524a" strokeWidth="1.3" />
            <line x1={x - 7} y1="24" x2={x + 7} y2="24" stroke="#43524a" strokeWidth="2" />
            <line x1={x - 7} y1="33" x2={x + 7} y2="33" stroke="#43524a" strokeWidth="2" />
            <line x1={x - 7} y1="42" x2={x + 7} y2="42" stroke="#43524a" strokeWidth="2" />
          </g>
        ))}
        {/* Conservator */}
        <rect x="184" y="20" width="52" height="18" rx="9" fill="#fbf3df" stroke="#8b5c14" strokeWidth="1.5" />
        <path d="M 196 38 L 196 52" stroke="#5a6660" strokeWidth="3" />
        <text x="140" y="95" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="10" fontWeight="600" fill="#143f31">
          132–765 kV+ MVA
        </text>
      </svg>
    );
  }

  if (variant === 'distribution-transformers') {
    return (
      <svg
        viewBox="0 0 280 150"
        role="img"
        aria-label="Illustration of a compact distribution transformer with cooling fins stepping down voltage for local use."
        style={{ width: '100%', height, display: 'block' }}
      >
        <rect width="280" height="150" rx="8" fill="#f6f5ef" />
        <rect x="52" y="128" width="176" height="7" rx="3" fill="#cfd4ca" />
        {/* Finned Compact Tank */}
        <rect x="86" y="48" width="108" height="80" rx="6" fill="#eef2f6" stroke="#2c5f94" strokeWidth="2" />
        {[98, 114, 130, 146, 162, 178].map((x) => (
          <line key={x} x1={x} y1="58" x2={x} y2="118" stroke="#9db5ce" strokeWidth="2" />
        ))}
        {/* Medium/Low Bushings */}
        {[114, 140, 166].map((x) => (
          <g key={x}>
            <rect x={x - 3.5} y="24" width="7" height="24" rx="2" fill="#c9cdc3" stroke="#43524a" strokeWidth="1.2" />
            <line x1={x - 6} y1="32" x2={x + 6} y2="32" stroke="#43524a" strokeWidth="1.8" />
            <line x1={x - 6} y1="40" x2={x + 6} y2="40" stroke="#43524a" strokeWidth="1.8" />
          </g>
        ))}
        <text x="140" y="94" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="10" fontWeight="600" fill="#1e4268">
          ≤ 33 kV · kVA
        </text>
      </svg>
    );
  }

  if (variant === 'instrument-transformers') {
    return (
      <svg
        viewBox="0 0 280 150"
        role="img"
        aria-label="Illustration of an instrument transformer column and toroidal current sensor used for metering and protection."
        style={{ width: '100%', height, display: 'block' }}
      >
        <rect width="280" height="150" rx="8" fill="#f6f5ef" />
        <rect x="64" y="128" width="152" height="7" rx="3" fill="#cfd4ca" />
        {/* Porcelain CT/PT Column */}
        <rect x="92" y="96" width="44" height="32" rx="4" fill="#e5eee6" stroke="#143f31" strokeWidth="1.6" />
        <rect x="104" y="42" width="20" height="54" rx="3" fill="#dce4dc" stroke="#43524a" strokeWidth="1.4" />
        {[50, 60, 70, 80].map((y) => (
          <line key={y} x1="99" y1={y} x2="129" y2={y} stroke="#43524a" strokeWidth="2" />
        ))}
        <rect x="94" y="24" width="40" height="18" rx="6" fill="#fbf3df" stroke="#8b5c14" strokeWidth="1.5" />
        {/* Toroidal Meter Ring */}
        <circle cx="192" cy="76" r="28" fill="none" stroke="#2c5f94" strokeWidth="11" />
        <circle cx="192" cy="76" r="14" fill="#f6f5ef" />
        <line x1="176" y1="106" x2="176" y2="128" stroke="#43524a" strokeWidth="2" />
        <line x1="208" y1="106" x2="208" y2="128" stroke="#43524a" strokeWidth="2" />
        <text x="192" y="142" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="9" fill="#43524a">
          CT / PT METERING
        </text>
      </svg>
    );
  }

  // Special-purpose & Hero substation default
  return (
    <svg
      viewBox="0 0 360 220"
      role="img"
      aria-label="Technical illustration of a power transformer substation unit with step-up coils, condenser bushings, cooling radiators, and conservator tank."
      style={{ width: '100%', height: compact ? height : 'auto', display: 'block' }}
    >
      <rect width="360" height="220" rx="12" fill="#f1f0ea" />
      {/* Subtle architectural blueprint grid */}
      <line x1="0" y1="184" x2="360" y2="184" stroke="#d5d7ce" strokeWidth="1" />
      <line x1="40" y1="188" x2="320" y2="188" stroke="#b9beb2" strokeWidth="5" strokeLinecap="round" />

      {/* Radiator Banks */}
      <rect x="52" y="88" width="38" height="96" rx="4" fill="#e2eae2" stroke="#245b44" strokeWidth="1.6" />
      {[62, 71, 80].map((x) => (
        <line key={x} x1={x} y1="96" x2={x} y2="176" stroke="#7d9688" strokeWidth="1.8" />
      ))}
      <rect x="270" y="88" width="38" height="96" rx="4" fill="#e2eae2" stroke="#245b44" strokeWidth="1.6" />
      {[280, 289, 298].map((x) => (
        <line key={x} x1={x} y1="96" x2={x} y2="176" stroke="#7d9688" strokeWidth="1.8" />
      ))}

      {/* Main Tank */}
      <rect x="94" y="78" width="172" height="106" rx="7" fill="#e8f0ea" stroke="#143f31" strokeWidth="2.2" />

      {/* Internal Schematic Core & Coils preview */}
      <rect x="116" y="98" width="128" height="66" rx="4" fill="none" stroke="#5a6b60" strokeWidth="8" />
      {[110, 174, 238].map((x) => (
        <rect key={x} x={x} y="108" width="14" height="46" rx="3" fill="#d6974c" stroke="#8b5c14" strokeWidth="1.2" />
      ))}

      {/* Condenser Bushings */}
      {[128, 174, 220].map((x) => (
        <g key={x}>
          <rect x={x - 5} y="24" width="10" height="54" rx="2" fill="#d5d8cf" stroke="#43524a" strokeWidth="1.4" />
          {[36, 48, 60].map((y) => (
            <line key={y} x1={x - 9} y1={y} x2={x + 9} y2={y} stroke="#43524a" strokeWidth="2.2" />
          ))}
        </g>
      ))}

      {/* Conservator Expansion Tank */}
      <rect x="242" y="26" width="76" height="26" rx="13" fill="#fbf3df" stroke="#8b5c14" strokeWidth="1.6" />
      <path d="M 258 52 L 258 78" stroke="#43524a" strokeWidth="4" />

      {/* Caption pill inside diagram */}
      <rect x="108" y="194" width="144" height="18" rx="9" fill="#ffffff" stroke="#d5d7ce" />
      <text x="180" y="206" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="9" fontWeight="600" fill="#143f31">
        ELECTROMAGNETIC CORE · OIL TANK
      </text>
    </svg>
  );
}
