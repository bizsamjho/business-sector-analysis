import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BatteryCharging, Cpu, Flame } from 'lucide-react';
import { EMERGING_TRANSITION_PILLARS, GRID_EQUIPMENT } from '../../data/energyDeepDiveData';

const GROUPS = ['All', 'Grid & Substation', 'Generation', 'Storage & Smart Grid'] as const;

const PILLAR_ICONS: Record<string, typeof Cpu> = {
  bess: BatteryCharging,
  'green-h2': Flame,
  'smart-grids': Cpu,
};

/** Interactive Products, Equipment & Emerging Grid Technologies Explorer. */
export function EquipmentAndTransitionSection() {
  const [group, setGroup] = useState<(typeof GROUPS)[number]>('All');
  const [selectedId, setSelectedId] = useState(GRID_EQUIPMENT[0].id);

  const items =
    group === 'All' ? GRID_EQUIPMENT : GRID_EQUIPMENT.filter((item) => item.group === group);
  const selected = GRID_EQUIPMENT.find((item) => item.id === selectedId) ?? GRID_EQUIPMENT[0];

  return (
    <section id="ep-equipment" className="ep-section" aria-labelledby="ep-equipment-heading">
      <div className="ep-section-head">
        <div>
          <span className="ep-eyebrow">Products, Equipment &amp; Emerging Tech</span>
          <h2 id="ep-equipment-heading">The physical hardware powering every watt</h2>
          <p className="ep-section-sub">
            Equipment makers are distinct from power generators — they earn money selling the
            machines that utilities, renewable parks, and factories must buy.
          </p>
        </div>

        <div className="ep-filter-pills" role="group" aria-label="Filter grid equipment">
          {GROUPS.map((g) => (
            <button
              key={g}
              type="button"
              className={`ep-pill ${group === g ? 'is-active' : ''}`}
              onClick={() => setGroup(g)}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="ep-equipment-layout">
        <div className="ep-equipment-list" role="listbox" aria-label="Grid equipment list">
          {items.map((item) => {
            const active = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={active}
                className={`ep-equip-row ${active ? 'is-active' : ''}`}
                onClick={() => setSelectedId(item.id)}
              >
                <strong>{item.name}</strong>
                <span>{item.group}</span>
              </button>
            );
          })}
        </div>

        <div className="ep-story-panel ep-equip-detail">
          <div className="ep-story-lead">
            <span className="ep-eyebrow">{selected.group}</span>
            <h3>{selected.name}</h3>
            <p className="ep-story-copy">{selected.whatItDoes}</p>
            {selected.deepLink && (
              <div style={{ marginTop: 14 }}>
                <Link to={selected.deepLink.to} className="btn btn-primary">
                  {selected.deepLink.label} <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            )}
          </div>

          <div className="ep-story-pillars">
            <div className="ep-story-item">
              <div className="ep-story-item-head">Where It Is Used</div>
              <p>{selected.whereUsed}</p>
            </div>
            <div className="ep-story-item">
              <div className="ep-story-item-head">Key Materials &amp; Sub-Components</div>
              <p>{selected.keyMaterials}</p>
            </div>
            <div className="ep-story-item">
              <div className="ep-story-item-head">Notable Manufacturers (Illustrative)</div>
              <p>{selected.whoMakesIt}</p>
            </div>
            <div className="ep-pros-box">
              <span className="ep-mini-label">Primary Demand Driver</span>
              <p>{selected.demandDriver}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Emerging Transition Pillars: BESS, Green Hydrogen, Smart Grids */}
      <div className="ep-drivers-grid" style={{ marginTop: 6 }}>
        {EMERGING_TRANSITION_PILLARS.map((pillar) => {
          const Icon = PILLAR_ICONS[pillar.id] ?? Cpu;
          return (
            <article key={pillar.id} className="ep-journey-card">
              <div className="ep-driver-top">
                <Icon size={17} aria-hidden="true" />
                <span className="ep-driver-badge">{pillar.stage}</span>
              </div>
              <h3>{pillar.name}</h3>
              <p>{pillar.whatItDoes}</p>
              <p className="ep-small-line" style={{ color: 'var(--text-primary)' }}>
                <strong>Why it matters:</strong> {pillar.whyItMatters}
              </p>
              <p className="ep-small-line">
                <strong>Key hurdle:</strong> {pillar.keyBottleneck}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
