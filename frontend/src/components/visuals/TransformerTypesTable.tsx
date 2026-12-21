import { useState } from 'react';
import type { AudienceMode, TransformerTypeItem } from '../../types/api';

const GROUP_FILTERS = [
  { id: 'all', label: 'All Types' },
  { id: 'grid', label: 'Grid & Utility' },
  { id: 'renewables_data', label: 'Renewables & Data' },
  { id: 'industrial_safety', label: 'Industrial & Safety' },
] as const;

interface TransformerTypesTableProps {
  items: TransformerTypeItem[];
  audience: AudienceMode;
}

export function TransformerTypesTable({ items, audience }: TransformerTypesTableProps) {
  const [group, setGroup] = useState<'all' | 'grid' | 'renewables_data' | 'industrial_safety'>('all');

  const visible = group === 'all' ? items : items.filter((item) => item.group === group);

  return (
    <div className="visual-frame">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.75rem',
          marginBottom: '0.9rem',
        }}
      >
        <div className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Side-by-Side Comparison · {visible.length} types
        </div>
        <div className="chip-filters" style={{ marginBottom: 0 }} role="group" aria-label="Filter transformer types">
          {GROUP_FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`filter-chip ${group === f.id ? 'active' : ''}`}
              aria-pressed={group === f.id}
              onClick={() => setGroup(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Voltage / Role</th>
              <th>Cooling / Insulation</th>
              <th>Where It Is Used</th>
              <th>{audience === 'analyst' ? 'Key Engineering Differentiator' : 'In Simple Words'}</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((item) => (
              <tr key={item.id}>
                <td>
                  <strong>{item.name}</strong>
                </td>
                <td>{item.voltage_role}</td>
                <td>{item.cooling_insulation}</td>
                <td>{item.typical_applications}</td>
                <td>{audience === 'analyst' ? item.key_differentiator : item.beginner_note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="visual-caption">
        <strong>Tip:</strong> Switch between <em>Beginner View</em> and <em>Analyst View</em> at the
        top of this guide to toggle the right-most column between plain-language analogies and
        engineering/business differentiators.
      </p>
    </div>
  );
}
