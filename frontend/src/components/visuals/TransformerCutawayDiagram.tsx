import { useState } from 'react';
import type { AudienceMode, ComponentItem } from '../../types/api';

interface TransformerCutawayDiagramProps {
  components: ComponentItem[];
  audience: AudienceMode;
}

export function TransformerCutawayDiagram({
  components,
  audience,
}: TransformerCutawayDiagramProps) {
  const [activeId, setActiveId] = useState<string>(components[0]?.id ?? 'core');
  const active = components.find((item) => item.id === activeId) ?? components[0];

  if (!active) return null;

  const isHit = (zone: string) => active.svg_zone === zone;

  return (
    <div className="visual-frame">
      <div className="eyebrow" style={{ marginBottom: '0.8rem' }}>
        <span className="eyebrow-dot" aria-hidden="true" />
        Interactive Architecture Cutaway · Tap any part
      </div>

      <div className="cutaway-layout">
        <div className="cutaway-svg-wrap">
          <svg
            viewBox="0 0 460 320"
            role="img"
            aria-label="Simplified cross-section of an oil-immersed power transformer showing bushings, conservator tank, Buchholz relay, tap changer, CRGO steel core, copper windings, insulating oil, and cooling radiators."
            style={{ width: '100%', height: 'auto' }}
          >
            {/* Background */}
            <rect x="0" y="0" width="460" height="320" rx="10" fill="#f6f5ef" />

            {/* Base plinth */}
            <rect x="65" y="286" width="330" height="10" rx="4" fill="#c5cac0" />

            {/* Cooling Radiators (part of tank) */}
            <g
              onClick={() => setActiveId('tank')}
              style={{ cursor: 'pointer' }}
              role="button"
              tabIndex={0}
              aria-label="Inspect Main Tank and Cooling Radiators"
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveId('tank')}
            >
              <rect
                x="35"
                y="128"
                width="36"
                height="136"
                rx="4"
                fill={isHit('tank') ? '#265f48' : '#d5dad0'}
                stroke={isHit('tank') ? '#154334' : '#7f8c83'}
                strokeWidth={isHit('tank') ? 2.5 : 1.5}
              />
              <line x1="47" y1="136" x2="47" y2="256" stroke={isHit('tank') ? '#e2eee5' : '#9aa59d'} strokeWidth="2" />
              <line x1="59" y1="136" x2="59" y2="256" stroke={isHit('tank') ? '#e2eee5' : '#9aa59d'} strokeWidth="2" />

              <rect
                x="389"
                y="128"
                width="36"
                height="136"
                rx="4"
                fill={isHit('tank') ? '#265f48' : '#d5dad0'}
                stroke={isHit('tank') ? '#154334' : '#7f8c83'}
                strokeWidth={isHit('tank') ? 2.5 : 1.5}
              />
              <line x1="401" y1="136" x2="401" y2="256" stroke={isHit('tank') ? '#e2eee5' : '#9aa59d'} strokeWidth="2" />
              <line x1="413" y1="136" x2="413" y2="256" stroke={isHit('tank') ? '#e2eee5' : '#9aa59d'} strokeWidth="2" />

              {/* Main Tank Outline */}
              <rect
                x="78"
                y="108"
                width="304"
                height="178"
                rx="8"
                fill="none"
                stroke={isHit('tank') ? '#154334' : '#56635b'}
                strokeWidth={isHit('tank') ? 4.5 : 2.5}
              />
            </g>

            {/* Insulating Oil interior */}
            <rect
              x="81"
              y="114"
              width="298"
              height="169"
              rx="6"
              fill={isHit('oil') ? '#f6d57a' : '#f4ecd2'}
              stroke={isHit('oil') ? '#8f6019' : 'none'}
              strokeWidth={isHit('oil') ? 2.5 : 0}
              style={{ cursor: 'pointer' }}
              onClick={() => setActiveId('oil')}
            />
            <text
              x="92"
              y="272"
              fontFamily="DM Mono, monospace"
              fontSize="9"
              fill="#6d490f"
              style={{ pointerEvents: 'none' }}
            >
              INSULATING OIL
            </text>

            {/* Pipe to Conservator + Buchholz Relay */}
            <path d="M 332 108 L 332 62 L 296 62" fill="none" stroke="#56635b" strokeWidth="6" />
            <g
              onClick={() => setActiveId('buchholz')}
              style={{ cursor: 'pointer' }}
              role="button"
              tabIndex={0}
              aria-label="Inspect Buchholz Relay"
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveId('buchholz')}
            >
              <rect
                x="316"
                y="68"
                width="32"
                height="24"
                rx="4"
                fill={isHit('buchholz') ? '#154334' : '#e7edf4'}
                stroke={isHit('buchholz') ? '#154334' : '#22425e'}
                strokeWidth="2"
              />
              <text
                x="332"
                y="84"
                textAnchor="middle"
                fontFamily="DM Mono, monospace"
                fontSize="8"
                fontWeight="600"
                fill={isHit('buchholz') ? '#fff' : '#22425e'}
              >
                BR
              </text>
            </g>

            {/* Conservator Tank */}
            <g
              onClick={() => setActiveId('conservator')}
              style={{ cursor: 'pointer' }}
              role="button"
              tabIndex={0}
              aria-label="Inspect Conservator Tank and Breather"
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveId('conservator')}
            >
              <rect
                x="230"
                y="26"
                width="106"
                height="36"
                rx="18"
                fill={isHit('conservator') ? '#265f48' : '#e2eee5'}
                stroke={isHit('conservator') ? '#154334' : '#265f48'}
                strokeWidth={isHit('conservator') ? 2.5 : 1.5}
              />
              <text
                x="283"
                y="48"
                textAnchor="middle"
                fontFamily="DM Sans, sans-serif"
                fontSize="10"
                fontWeight="600"
                fill={isHit('conservator') ? '#fff' : '#154334'}
              >
                Conservator
              </text>
              {/* Breather */}
              <rect x="342" y="34" width="16" height="22" rx="3" fill="#faf0d8" stroke="#8f6019" strokeWidth="1.5" />
            </g>

            {/* HV / LV Bushings */}
            <g
              onClick={() => setActiveId('bushings')}
              style={{ cursor: 'pointer' }}
              role="button"
              tabIndex={0}
              aria-label="Inspect HV and LV Bushings"
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveId('bushings')}
            >
              <rect x="128" y="48" width="16" height="62" rx="3" fill={isHit('bushings') ? '#154334' : '#b7b9b0'} stroke="#415048" strokeWidth="1.5" />
              <line x1="123" y1="62" x2="149" y2="62" stroke="#415048" strokeWidth="3" />
              <line x1="123" y1="76" x2="149" y2="76" stroke="#415048" strokeWidth="3" />
              <line x1="123" y1="90" x2="149" y2="90" stroke="#415048" strokeWidth="3" />

              <rect x="180" y="64" width="14" height="46" rx="3" fill={isHit('bushings') ? '#154334' : '#b7b9b0'} stroke="#415048" strokeWidth="1.5" />
              <line x1="176" y1="78" x2="198" y2="78" stroke="#415048" strokeWidth="2.5" />
              <line x1="176" y1="90" x2="198" y2="90" stroke="#415048" strokeWidth="2.5" />
              <text x="157" y="40" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="9" fill="#415048">
                HV / LV BUSHINGS
              </text>
            </g>

            {/* CRGO Steel Core */}
            <g
              onClick={() => setActiveId('core')}
              style={{ cursor: 'pointer' }}
              role="button"
              tabIndex={0}
              aria-label="Inspect CRGO Electrical Steel Core"
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveId('core')}
            >
              <rect
                x="116"
                y="144"
                width="184"
                height="112"
                rx="4"
                fill="none"
                stroke={isHit('core') ? '#154334' : '#65736c'}
                strokeWidth={isHit('core') ? 22 : 18}
              />
              {/* Centre limb */}
              <line
                x1="208"
                y1="144"
                x2="208"
                y2="256"
                stroke={isHit('core') ? '#154334' : '#65736c'}
                strokeWidth={isHit('core') ? 22 : 18}
              />
            </g>

            {/* Copper Windings */}
            <g
              onClick={() => setActiveId('windings')}
              style={{ cursor: 'pointer' }}
              role="button"
              tabIndex={0}
              aria-label="Inspect Copper or Aluminium Windings"
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveId('windings')}
            >
              {[102, 194, 286].map((x) => (
                <rect
                  key={x}
                  x={x}
                  y="162"
                  width="28"
                  height="76"
                  rx="4"
                  fill={isHit('windings') ? '#b66a1d' : '#d6974c'}
                  stroke={isHit('windings') ? '#6d3b0b' : '#8f6019'}
                  strokeWidth={isHit('windings') ? 2.5 : 1.5}
                />
              ))}
            </g>

            {/* Tap Changer */}
            <g
              onClick={() => setActiveId('tap-changer')}
              style={{ cursor: 'pointer' }}
              role="button"
              tabIndex={0}
              aria-label="Inspect Tap Changer OLTC/OCTC"
              onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveId('tap-changer')}
            >
              <rect
                x="326"
                y="156"
                width="42"
                height="62"
                rx="6"
                fill={isHit('tap-changer') ? '#154334' : '#e7edf4'}
                stroke={isHit('tap-changer') ? '#154334' : '#22425e'}
                strokeWidth="2"
              />
              <text
                x="347"
                y="184"
                textAnchor="middle"
                fontFamily="DM Mono, monospace"
                fontSize="8.5"
                fontWeight="600"
                fill={isHit('tap-changer') ? '#fff' : '#22425e'}
              >
                OLTC
              </text>
              <text
                x="347"
                y="198"
                textAnchor="middle"
                fontFamily="DM Sans, sans-serif"
                fontSize="8"
                fill={isHit('tap-changer') ? '#e2eee5' : '#415048'}
              >
                Tap
              </text>
            </g>

            {/* Labels */}
            <text x="53" y="276" textAnchor="middle" fontFamily="DM Mono, monospace" fontSize="8" fill="#415048">
              Radiator
            </text>
          </svg>
        </div>

        <div className="cutaway-inspector">
          <div className="chip-filters" role="tablist" aria-label="Transformer components">
            {components.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={item.id === active.id}
                className={`filter-chip ${item.id === active.id ? 'active' : ''}`}
                onClick={() => setActiveId(item.id)}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="info-panel" role="tabpanel" aria-label={active.name}>
            <div className="eyebrow" style={{ marginBottom: '0.35rem' }}>
              Selected Component
            </div>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>{active.name}</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.6rem' }}>
              {active.role}
            </p>
            <div className="guide-callout" style={{ margin: '0.65rem 0', padding: '0.65rem 0.85rem' }}>
              <strong>Everyday analogy:</strong> {active.plain_analogy}
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginBottom: '0.45rem' }}>
              <strong>Material / construction:</strong> {active.material_or_type}
            </p>
            {audience === 'analyst' && (
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', margin: 0 }}>
                <strong>Cost / reliability lens:</strong> {active.cost_or_reliability_note}
              </p>
            )}
          </div>
        </div>
      </div>

      <p className="visual-caption">
        <strong>Schematic note:</strong> Simplified educational cutaway of an oil-immersed power
        transformer. Dry-type units replace mineral oil, conservator tanks, and Buchholz relays with
        solid cast-resin insulation for indoor safety.
      </p>
    </div>
  );
}
