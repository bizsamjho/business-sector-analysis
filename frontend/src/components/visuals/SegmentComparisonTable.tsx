import { useState } from 'react';
import type { SegmentComparisonRow } from '../../types/api';

const DIMENSIONS: { key: keyof Omit<SegmentComparisonRow, 'id' | 'name'>; label: string }[] = [
  { key: 'applications', label: 'Product Applications' },
  { key: 'typical_customers', label: 'Typical Customers' },
  { key: 'manufacturing_complexity', label: 'Manufacturing Complexity' },
  { key: 'capital_requirements', label: 'Capital Requirements' },
  { key: 'technical_capabilities', label: 'Technical Capabilities' },
  { key: 'testing_infrastructure', label: 'Testing Infrastructure' },
  { key: 'customer_approvals', label: 'Customer Approvals' },
  { key: 'working_capital', label: 'Working Capital' },
  { key: 'new_entrant_opportunities', label: 'New-Entrant Opportunities' },
];

interface SegmentComparisonTableProps {
  rows: SegmentComparisonRow[];
}

export function SegmentComparisonTable({ rows }: SegmentComparisonTableProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>(() => rows.map((r) => r.id));

  const toggle = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 2 ? prev.filter((item) => item !== id) : prev;
      }
      return [...prev, id];
    });
  };

  const visibleCols = rows.filter((r) => selectedIds.includes(r.id));

  return (
    <div className="visual-frame" style={{ margin: 0 }}>
      <div
        className="card-top-row"
        style={{ flexWrap: 'wrap', gap: '0.75rem', marginBottom: '0.9rem' }}
      >
        <div className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Side-by-Side Segment Comparison (Toggle 2–{rows.length} columns)
        </div>
        <div className="chip-filters" style={{ marginBottom: 0 }} role="group" aria-label="Choose segments to compare">
          {rows.map((row) => {
            const active = selectedIds.includes(row.id);
            return (
              <button
                key={row.id}
                type="button"
                className={`filter-chip ${active ? 'active' : ''}`}
                aria-pressed={active}
                onClick={() => toggle(row.id)}
              >
                {row.name.replace(/ Transformers$/i, '')}
              </button>
            );
          })}
        </div>
      </div>

      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ minWidth: 160 }}>Dimension</th>
              {visibleCols.map((col) => (
                <th key={col.id} style={{ minWidth: 200 }}>
                  {col.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {DIMENSIONS.map((dim) => (
              <tr key={dim.key}>
                <td>
                  <strong>{dim.label}</strong>
                </td>
                {visibleCols.map((col) => (
                  <td key={col.id}>{col[dim.key]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
