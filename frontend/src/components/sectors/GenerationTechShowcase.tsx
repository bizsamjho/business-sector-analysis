import { GENERATION_TECH_SHOWCASE, type GenerationTechCard } from '../../data/energyPowerData';

function TechIllustration({ id, accent }: { id: GenerationTechCard['id']; accent: string }) {
  return (
    <div className={`ep-tech-art ep-tech-${id}`} aria-hidden="true">
      {id === 'thermal' && (
        <svg viewBox="0 0 280 120" className="ep-tech-svg">
          <defs>
            <linearGradient id="epThermalGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={accent} stopOpacity="0.28" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="280" height="120" fill="url(#epThermalGlow)" />
          <path d="M40 104 L58 34 H88 L106 104 Z" fill="none" stroke={accent} strokeWidth="2.4" />
          <path d="M126 104 L138 46 H162 L174 104 Z" fill="none" stroke={accent} strokeWidth="2" />
          <rect x="188" y="60" width="54" height="44" rx="4" fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="2" />
          <path d="M68 26 C68 12, 84 12, 88 4" fill="none" stroke={accent} strokeWidth="2" strokeDasharray="4 4" className="ep-smoke" />
          <path d="M148 38 C150 22, 166 20, 174 10" fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.8" strokeDasharray="4 4" />
          <line x1="16" y1="104" x2="264" y2="104" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2" />
        </svg>
      )}
      {id === 'hydro' && (
        <svg viewBox="0 0 280 120" className="ep-tech-svg">
          <defs>
            <linearGradient id="epHydroGlow" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={accent} stopOpacity="0.26" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="280" height="120" fill="url(#epHydroGlow)" />
          <path d="M18 30 H120 L146 104 H18 Z" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="2.2" />
          <path d="M128 52 C164 52, 168 88, 210 88 C232 88, 248 80, 266 78" fill="none" stroke={accent} strokeWidth="2.8" />
          <path d="M138 68 C170 68, 176 100, 224 100" fill="none" stroke="#4fd193" strokeWidth="2" strokeDasharray="6 5" className="ep-flow-wire" />
          <circle cx="80" cy="70" r="16" fill="none" stroke="#4fd193" strokeWidth="2.2" />
          <path d="M80 54 V86 M64 70 H96" stroke="#4fd193" strokeWidth="1.8" />
        </svg>
      )}
      {id === 'solar' && (
        <svg viewBox="0 0 280 120" className="ep-tech-svg">
          <defs>
            <linearGradient id="epSolarGlow" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={accent} stopOpacity="0.32" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="280" height="120" fill="url(#epSolarGlow)" />
          <circle cx="222" cy="30" r="16" fill={accent} fillOpacity="0.28" stroke={accent} strokeWidth="2" />
          <polygon points="34,94 64,46 196,46 168,94" fill="#22b573" fillOpacity="0.15" stroke="#4fd193" strokeWidth="2.2" />
          <line x1="88" y1="46" x2="60" y2="94" stroke="#4fd193" strokeWidth="1.4" />
          <line x1="118" y1="46" x2="90" y2="94" stroke="#4fd193" strokeWidth="1.4" />
          <line x1="148" y1="46" x2="120" y2="94" stroke="#4fd193" strokeWidth="1.4" />
          <line x1="176" y1="46" x2="148" y2="94" stroke="#4fd193" strokeWidth="1.4" />
          <line x1="49" y1="70" x2="182" y2="70" stroke="#4fd193" strokeWidth="1.4" />
          <line x1="100" y1="94" x2="100" y2="106" stroke={accent} strokeWidth="3" />
          <line x1="20" y1="106" x2="260" y2="106" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2" />
        </svg>
      )}
      {id === 'wind' && (
        <svg viewBox="0 0 280 120" className="ep-tech-svg">
          <defs>
            <linearGradient id="epWindGlow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={accent} stopOpacity="0.24" />
              <stop offset="100%" stopColor={accent} stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="280" height="120" fill="url(#epWindGlow)" />
          <line x1="102" y1="44" x2="102" y2="106" stroke={accent} strokeWidth="2.8" />
          <circle cx="102" cy="44" r="5" fill={accent} />
          <path d="M102 44 L102 10 M102 44 L72 60 M102 44 L132 60" stroke={accent} strokeWidth="2.6" strokeLinecap="round" />
          <line x1="186" y1="56" x2="186" y2="106" stroke="#8ec1ec" strokeWidth="2.4" />
          <circle cx="186" cy="56" r="4" fill="#8ec1ec" />
          <path d="M186 56 L186 28 M186 56 L160 70 M186 56 L212 70" stroke="#8ec1ec" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M24 34 Q46 28 64 36" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M208 26 Q230 20 252 28" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="20" y1="106" x2="260" y2="106" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2" />
        </svg>
      )}
    </div>
  );
}

function MeterDots({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="ep-meter-row">
      <span>{label}</span>
      <div className="ep-meter-dots" aria-label={`${label}: ${value} out of 5`}>
        {[1, 2, 3, 4, 5].map((n) => (
          <span
            key={n}
            className="ep-meter-dot"
            style={{ background: n <= value ? color : 'var(--border-subtle)' }}
          />
        ))}
      </div>
    </div>
  );
}

/** Visual 4-panel comparison introducing Thermal, Hydro, Solar, and Wind generation. */
export function GenerationTechShowcase() {
  return (
    <div className="ep-tech-grid">
      {GENERATION_TECH_SHOWCASE.map((tech) => (
        <article key={tech.id} className="ep-tech-card">
          <TechIllustration id={tech.id} accent={tech.accent} />
          <div className="ep-tech-body">
            <div className="ep-tech-head">
              <h3>{tech.name}</h3>
              <span className="ep-tech-role" style={{ color: tech.accent }}>
                {tech.role}
              </span>
            </div>
            <p className="ep-tech-liner">{tech.oneLiner}</p>

            <div className="ep-tech-meters">
              <MeterDots label="24×7 Reliability" value={tech.reliability247} color={tech.accent} />
              <MeterDots label="Zero-Fuel Edge" value={tech.zeroFuelBenefit} color="#4fd193" />
              <MeterDots label="Build Speed" value={tech.buildSpeed} color="#8ec1ec" />
            </div>

            <div className="ep-tech-notes">
              <div>
                <strong>Best at:</strong> {tech.bestAt}
              </div>
              <div>
                <strong>Trade-off:</strong> {tech.limitation}
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
