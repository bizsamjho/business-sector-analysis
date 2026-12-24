import type { SectorArtworkId } from '../../data/visualStudioData';

interface ArtworkProps {
  sectorId: SectorArtworkId;
  className?: string;
}

/**
 * Theme-aware editorial flat-isometric vector artwork for each of the 6 BizSamjho macro sectors.
 * Uses CSS variables so illustrations look crisp in both dark and warm editorial light modes.
 */
export function SectorArtwork({ sectorId, className = '' }: ArtworkProps) {
  switch (sectorId) {
    case 'energy-power':
      return (
        <svg viewBox="0 0 280 120" className={`vs-sector-art ${className}`} role="img" aria-label="Energy and Power grid illustration">
          <defs>
            <linearGradient id="art-ep-glow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#22b573" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#22b573" stopOpacity="0.03" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="280" height="120" rx="10" fill="url(#art-ep-glow)" />
          {/* Subtle grid horizon */}
          <path d="M0 96 H280 M0 108 H280" stroke="var(--border-subtle)" strokeWidth="1" strokeDasharray="3 4" />
          {/* Solar panel array */}
          <g transform="translate(22, 62)">
            <polygon points="0,24 22,8 56,8 34,24" fill="var(--bg-surface)" stroke="#22b573" strokeWidth="1.5" />
            <path d="M11,16 H45 M22,8 L11,24 M39,8 L23,24" stroke="#22b573" strokeOpacity="0.6" strokeWidth="1" />
            <line x1="28" y1="24" x2="28" y2="34" stroke="var(--text-muted)" strokeWidth="2" />
          </g>
          {/* Animated power line */}
          <path d="M74 72 Q 108 42, 134 54" fill="none" stroke="#22b573" strokeWidth="2" className="vs-flow-line" />
          {/* Transformer station center */}
          <g transform="translate(122, 34)">
            <rect x="0" y="24" width="44" height="38" rx="4" fill="var(--bg-surface)" stroke="#22b573" strokeWidth="1.8" />
            <rect x="8" y="32" width="12" height="22" rx="2" fill="#d9a04a" fillOpacity="0.28" stroke="#d9a04a" strokeWidth="1.2" />
            <rect x="24" y="32" width="12" height="22" rx="2" fill="#22b573" fillOpacity="0.28" stroke="#22b573" strokeWidth="1.2" />
            <line x1="12" y1="8" x2="12" y2="24" stroke="var(--text-secondary)" strokeWidth="2" />
            <line x1="32" y1="8" x2="32" y2="24" stroke="var(--text-secondary)" strokeWidth="2" />
            <circle cx="12" cy="8" r="3.5" fill="#22b573" className="vs-pulse-node" />
            <circle cx="32" cy="8" r="3.5" fill="#d9a04a" />
          </g>
          {/* Animated line to tower */}
          <path d="M166 54 Q 192 40, 218 50" fill="none" stroke="#d9a04a" strokeWidth="2" className="vs-flow-line" />
          {/* High-voltage lattice tower */}
          <g transform="translate(208, 18)">
            <polygon points="20,4 36,78 4,78" fill="none" stroke="var(--text-secondary)" strokeWidth="1.6" />
            <line x1="4" y1="26" x2="36" y2="26" stroke="#22b573" strokeWidth="1.8" />
            <line x1="0" y1="42" x2="40" y2="42" stroke="#22b573" strokeWidth="1.5" />
            <path d="M12,42 L28,60 M28,42 L12,60 M15,26 L25,42 M25,26 L15,42" stroke="var(--text-muted)" strokeWidth="1" />
            <circle cx="20" cy="4" r="3" fill="#22b573" className="vs-pulse-node" />
          </g>
        </svg>
      );
    case 'industrials':
      return (
        <svg viewBox="0 0 280 120" className={`vs-sector-art ${className}`} role="img" aria-label="Industrials robotic factory illustration">
          <defs>
            <linearGradient id="art-ind-glow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#d9a04a" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#d9a04a" stopOpacity="0.03" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="280" height="120" rx="10" fill="url(#art-ind-glow)" />
          <path d="M0 96 H280" stroke="var(--border-subtle)" strokeWidth="1.2" />
          {/* Factory silhouette */}
          <g transform="translate(24, 38)">
            <polygon points="0,58 0,24 24,10 24,24 48,10 48,24 72,10 72,58" fill="var(--bg-surface)" stroke="#d9a04a" strokeWidth="1.5" />
            <rect x="14" y="34" width="12" height="10" rx="1.5" fill="#d9a04a" fillOpacity="0.4" />
            <rect x="34" y="34" width="12" height="10" rx="1.5" fill="#d9a04a" fillOpacity="0.4" />
            <rect x="54" y="34" width="12" height="10" rx="1.5" fill="#22b573" fillOpacity="0.4" />
          </g>
          {/* Conveyor + Robotic arm */}
          <g transform="translate(126, 28)">
            <rect x="0" y="54" width="120" height="12" rx="6" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
            <circle cx="16" cy="60" r="2.5" fill="#d9a04a" />
            <circle cx="60" cy="60" r="2.5" fill="#22b573" />
            <circle cx="104" cy="60" r="2.5" fill="#d9a04a" />
            {/* Moving block */}
            <rect x="26" y="40" width="20" height="14" rx="2" fill="#22b573" fillOpacity="0.3" stroke="#22b573" strokeWidth="1.4" />
            {/* Robotic arm */}
            <path d="M84,54 L84,32 L62,14 L42,26" fill="none" stroke="#d9a04a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="84" cy="32" r="4.5" fill="var(--bg-surface)" stroke="#d9a04a" strokeWidth="2" />
            <circle cx="62" cy="14" r="4.5" fill="var(--bg-surface)" stroke="#d9a04a" strokeWidth="2" />
            <circle cx="42" cy="26" r="3" fill="#22b573" className="vs-pulse-node" />
          </g>
        </svg>
      );
    case 'automotive':
      return (
        <svg viewBox="0 0 280 120" className={`vs-sector-art ${className}`} role="img" aria-label="Automotive EV silhouette illustration">
          <defs>
            <linearGradient id="art-auto-glow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4fd193" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#8ec1ec" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="280" height="120" rx="10" fill="url(#art-auto-glow)" />
          {/* Speed lines */}
          <path d="M18 54 H52 M12 64 H44 M22 74 H50" stroke="#4fd193" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" />
          {/* Stylized EV car cutaway */}
          <g transform="translate(64, 34)">
            <path d="M16 48 L36 22 Q46 12, 70 12 H122 Q144 12, 160 28 L182 34 Q190 36, 190 48 Z" fill="var(--bg-surface)" stroke="#4fd193" strokeWidth="1.8" />
            {/* Cabin glass */}
            <path d="M44 26 L68 18 H118 L142 28 Z" fill="#8ec1ec" fillOpacity="0.2" stroke="#8ec1ec" strokeWidth="1.2" />
            {/* Battery pack floor highlight */}
            <rect x="52" y="38" width="90" height="8" rx="3" fill="#22b573" fillOpacity="0.38" stroke="#22b573" strokeWidth="1.2" />
            <path d="M64 42 H130" stroke="#22b573" strokeWidth="1.5" className="vs-flow-line" />
            {/* Wheels */}
            <circle cx="42" cy="52" r="14" fill="var(--bg-canvas)" stroke="#4fd193" strokeWidth="2.2" />
            <circle cx="42" cy="52" r="5" fill="#4fd193" />
            <circle cx="152" cy="52" r="14" fill="var(--bg-canvas)" stroke="#4fd193" strokeWidth="2.2" />
            <circle cx="152" cy="52" r="5" fill="#4fd193" />
            {/* Headlight glow */}
            <circle cx="186" cy="40" r="3" fill="#e9be6e" className="vs-pulse-node" />
          </g>
        </svg>
      );
    case 'banking-finance':
      return (
        <svg viewBox="0 0 280 120" className={`vs-sector-art ${className}`} role="img" aria-label="Banking and Finance ledger flow illustration">
          <defs>
            <linearGradient id="art-bank-glow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8ec1ec" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#22b573" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="280" height="120" rx="10" fill="url(#art-bank-glow)" />
          {/* Rising ledger columns */}
          <g transform="translate(26, 28)">
            <rect x="0" y="42" width="18" height="28" rx="3" fill="#8ec1ec" fillOpacity="0.28" stroke="#8ec1ec" strokeWidth="1.2" />
            <rect x="26" y="28" width="18" height="42" rx="3" fill="#8ec1ec" fillOpacity="0.4" stroke="#8ec1ec" strokeWidth="1.2" />
            <rect x="52" y="14" width="18" height="56" rx="3" fill="#22b573" fillOpacity="0.38" stroke="#22b573" strokeWidth="1.4" />
          </g>
          {/* Animated spread connector */}
          <path d="M104 60 C 128 60, 128 38, 152 38" fill="none" stroke="#8ec1ec" strokeWidth="2" className="vs-flow-line" />
          <path d="M104 60 C 128 60, 128 82, 152 82" fill="none" stroke="#22b573" strokeWidth="2" className="vs-flow-line" />
          {/* Vault / institution card */}
          <g transform="translate(152, 22)">
            <rect x="0" y="0" width="98" height="76" rx="10" fill="var(--bg-surface)" stroke="#8ec1ec" strokeWidth="1.6" />
            <circle cx="30" cy="38" r="16" fill="none" stroke="#8ec1ec" strokeWidth="1.6" />
            <circle cx="30" cy="38" r="5" fill="#22b573" className="vs-pulse-node" />
            <path d="M56 26 H86 M56 38 H82 M56 50 H76" stroke="var(--text-secondary)" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      );
    case 'pharmaceuticals':
      return (
        <svg viewBox="0 0 280 120" className={`vs-sector-art ${className}`} role="img" aria-label="Pharmaceuticals molecule illustration">
          <defs>
            <linearGradient id="art-ph-glow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#63d4c2" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#22b573" stopOpacity="0.03" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="280" height="120" rx="10" fill="url(#art-ph-glow)" />
          {/* Hex molecular lattice */}
          <g transform="translate(52, 24)" stroke="#63d4c2" strokeWidth="1.6" fill="var(--bg-surface)">
            <polygon points="30,4 54,18 54,46 30,60 6,46 6,18" fillOpacity="0.8" />
            <polygon points="78,18 102,32 102,60 78,74 54,60 54,32" fillOpacity="0.7" />
            <polygon points="126,4 150,18 150,46 126,60 102,46 102,18" fillOpacity="0.8" />
            <circle cx="30" cy="4" r="4" fill="#22b573" />
            <circle cx="54" cy="18" r="4" fill="#63d4c2" className="vs-pulse-node" />
            <circle cx="78" cy="74" r="4" fill="#d9a04a" />
            <circle cx="126" cy="4" r="4" fill="#63d4c2" />
            <circle cx="150" cy="46" r="4" fill="#22b573" className="vs-pulse-node" />
            <circle cx="102" cy="32" r="4.5" fill="var(--bg-canvas)" stroke="#22b573" strokeWidth="2" />
          </g>
        </svg>
      );
    case 'technology':
      return (
        <svg viewBox="0 0 280 120" className={`vs-sector-art ${className}`} role="img" aria-label="Technology chip and cloud illustration">
          <defs>
            <linearGradient id="art-tech-glow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#9ed48a" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#8ec1ec" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="280" height="120" rx="10" fill="url(#art-tech-glow)" />
          {/* Circuit traces */}
          <path d="M22 40 H96 M22 60 H96 M22 80 H96 M184 40 H258 M184 60 H258 M184 80 H258" stroke="#9ed48a" strokeOpacity="0.55" strokeWidth="1.5" className="vs-flow-line" />
          {/* Central silicon die */}
          <g transform="translate(96, 22)">
            <rect x="0" y="0" width="88" height="76" rx="12" fill="var(--bg-surface)" stroke="#9ed48a" strokeWidth="1.8" />
            <rect x="16" y="16" width="56" height="44" rx="6" fill="#22b573" fillOpacity="0.16" stroke="#22b573" strokeWidth="1.4" />
            <path d="M28 32 H60 M28 40 H52 M28 48 H44" stroke="#8ec1ec" strokeWidth="2" strokeLinecap="round" />
            <circle cx="72" cy="14" r="3" fill="#22b573" className="vs-pulse-node" />
          </g>
          {/* Endpoint nodes */}
          <circle cx="22" cy="40" r="3.5" fill="#8ec1ec" />
          <circle cx="22" cy="60" r="3.5" fill="#22b573" />
          <circle cx="258" cy="40" r="3.5" fill="#d9a04a" />
          <circle cx="258" cy="80" r="3.5" fill="#22b573" className="vs-pulse-node" />
        </svg>
      );
  }
}
