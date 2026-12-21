import { useState } from 'react';

/** Interactive 7-stage Electricity Ecosystem explorer:
 * Power Generation → Step-up Transformer → High-voltage Transmission → Substation →
 * Step-down Transformer → Distribution → End Users
 */

interface EcosystemStage {
  id: string;
  step: number;
  shortTitle: string;
  title: string;
  badge: string;
  whatHappens: string;
  whyTransformerNeeded: string;
  voltageEffect: string;
  participants: string;
}

const STAGES: EcosystemStage[] = [
  {
    id: 'generation',
    step: 1,
    shortTitle: 'Power Generation',
    title: 'Power Generation Plants',
    badge: 'Source',
    whatHappens: 'Thermal, hydro, nuclear, solar, or wind stations generate electricity at medium plant voltages.',
    whyTransformerNeeded: 'Raw generator voltage is too low to travel hundreds of kilometres without losing large amounts of energy as heat.',
    voltageEffect: 'Prepares electricity to enter a Step-Up Transformer immediately outside the plant.',
    participants: 'Power generators (Gencos), solar/wind IPPs, captive plants.',
  },
  {
    id: 'step-up',
    step: 2,
    shortTitle: 'Step-Up Transformer',
    title: 'Step-Up Power Transformer',
    badge: 'Transformer',
    whatHappens: 'Generator Step-Up (GSU) or Inverter-Duty Transformers boost voltage sharply using electromagnetic induction.',
    whyTransformerNeeded: 'Higher voltage lets the same power flow with much lower electrical current, slashing heat loss in overhead lines.',
    voltageEffect: 'Voltage rises sharply (e.g., into 132 kV–765 kV transmission range).',
    participants: 'Power transformer OEMs, solar IDT makers, testing labs.',
  },
  {
    id: 'transmission',
    step: 3,
    shortTitle: 'HV Transmission',
    title: 'High-Voltage Transmission Lines',
    badge: 'Corridor',
    whatHappens: 'Electricity travels across states and regions on tall steel towers or HVDC bulk corridors.',
    whyTransformerNeeded: 'Without step-up transformers at the start and step-down units ahead, long-distance transmission would be uneconomical.',
    voltageEffect: 'Maintains extra-high voltage across long distances to keep losses low.',
    participants: 'Central & state transmission utilities (PGCIL, STUs), EPC contractors.',
  },
  {
    id: 'substation',
    step: 4,
    shortTitle: 'Substation',
    title: 'Regional Grid Substation',
    badge: 'Hub',
    whatHappens: 'Auto-transformers, switchgear, and instrument transformers (CT/PT) interconnect corridors and monitor faults.',
    whyTransformerNeeded: 'Bridges different transmission voltage tiers and safely measures current/voltage for protection relays.',
    voltageEffect: 'Interconnects and begins stepping transmission voltages down toward regional levels.',
    participants: 'Grid OEMs, switchgear & CT/PT makers, substation EPCs.',
  },
  {
    id: 'step-down',
    step: 5,
    shortTitle: 'Step-Down Transformer',
    title: 'Step-Down Distribution Transformer',
    badge: 'Transformer',
    whatHappens: 'Pole-mounted, pad-mounted, or indoor dry-type units drop medium voltage down to safe everyday levels.',
    whyTransformerNeeded: 'High-voltage lines would destroy household appliances and create severe safety hazards inside buildings.',
    voltageEffect: 'Voltage drops cleanly to usable local levels (e.g., 11 kV / 33 kV → 415 V / 230 V).',
    participants: 'Distribution & dry-type transformer manufacturers, DISCOMs.',
  },
  {
    id: 'distribution',
    step: 6,
    shortTitle: 'Distribution',
    title: 'Local Distribution Network',
    badge: 'Last Mile',
    whatHappens: 'Overhead feeders and underground cables carry safe stepped-down power across neighbourhoods and industrial parks.',
    whyTransformerNeeded: 'Distribution transformers sit along every feeder; BEE star ratings help utilities cut continuous no-load losses.',
    voltageEffect: 'Delivers regulated low-voltage power stabilized by tap changers (OCTC/OLTC).',
    participants: 'State DISCOMs, private utilities, electrical contractors.',
  },
  {
    id: 'end-users',
    step: 7,
    shortTitle: 'End Users',
    title: 'Homes, Data Centres, Rail & Industry',
    badge: 'Demand',
    whatHappens: 'Electricity powers household sockets, hospital equipment, AI data halls, steel furnaces, and electric trains.',
    whyTransformerNeeded: 'Different end users require specialized transformers — fire-safe dry-type indoors, traction units for rail, furnace units for steel.',
    voltageEffect: 'Consumed safely at exact application-specific voltage and current.',
    participants: 'Consumers, data-centre operators, Indian Railways, factories.',
  },
];

export function GridVoltageDiagram() {
  const [selectedId, setSelectedId] = useState<string>('step-up');
  const active = STAGES.find((s) => s.id === selectedId) ?? STAGES[1];

  return (
    <div className="visual-frame" style={{ margin: 0 }}>
      <div className="card-top-row" style={{ flexWrap: 'wrap', marginBottom: '0.85rem' }}>
        <div className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Electricity Ecosystem · Select any stage to explore
        </div>
        <span className="claim-badge claim-fact">Interactive Diagram</span>
      </div>

      {/* Interactive 7-Stage Visual Flow */}
      <div className="ecosystem-rail" role="tablist" aria-label="Electricity ecosystem stages">
        {STAGES.map((stage) => {
          const isSelected = stage.id === active.id;
          const isTransformer = stage.badge === 'Transformer';
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`eco-stage-pill ${isTransformer ? 'is-transformer' : ''} ${isSelected ? 'active' : ''}`}
              onClick={() => setSelectedId(stage.id)}
            >
              <span className="eco-stage-num">0{stage.step}</span>
              <span className="eco-stage-title">{stage.shortTitle}</span>
              <span className="eco-stage-badge">{stage.badge}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Stage Deep Explanation */}
      <div className="vc-detail-box" role="tabpanel" aria-label={active.title}>
        <div className="card-top-row" style={{ flexWrap: 'wrap', marginBottom: '0.6rem' }}>
          <h3 style={{ margin: 0, fontSize: '1.1rem' }}>
            0{active.step}. {active.title}
          </h3>
          <span className="tag-chip">{active.badge}</span>
        </div>

        <div className="two-col-grid" style={{ gap: 'var(--space-3)' }}>
          <div className="barrier-qa-card">
            <h4>What happens here</h4>
            <p>{active.whatHappens}</p>
          </div>
          <div className="barrier-qa-card">
            <h4>Why the transformer is needed</h4>
            <p>{active.whyTransformerNeeded}</p>
          </div>
          <div className="barrier-qa-card">
            <h4>What voltage change achieves</h4>
            <p>{active.voltageEffect}</p>
          </div>
          <div className="barrier-qa-card">
            <h4>Who participates</h4>
            <p>{active.participants}</p>
          </div>
        </div>
      </div>

      <p className="visual-caption">
        <strong>Beginner takeaway:</strong> Transformers do not create electricity — they act as
        essential voltage gateways at multiple points between power plants and your wall socket.
      </p>
    </div>
  );
}
