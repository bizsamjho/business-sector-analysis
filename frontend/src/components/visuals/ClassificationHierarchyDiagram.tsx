import { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import type { IndustryClassification } from '../../types/api';

interface ClassificationHierarchyDiagramProps {
  classification: IndustryClassification;
}

export function ClassificationHierarchyDiagram({
  classification,
}: ClassificationHierarchyDiagramProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const active = classification.frameworks[selectedIndex] ?? classification.frameworks[0];

  return (
    <div className="visual-frame">
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.5rem',
          marginBottom: '1rem',
        }}
      >
        <div className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Taxonomy Tree · Where Transformers Sit
        </div>
        <span className="claim-badge claim-fact">
          {classification.is_standalone_sector ? 'Standalone Sector' : 'Sub-Sector Placement'}
        </span>
      </div>

      {/* Primary visual chain */}
      <div className="hierarchy-chain" aria-label="Industry classification chain">
        {[
          { tier: 'Macro Sector', value: classification.macro_sector },
          { tier: 'Parent Sector', value: classification.parent_sector },
          { tier: 'Industry', value: classification.industry },
          { tier: 'Sub-Sector', value: 'Transformers', highlight: true },
        ].map((node, idx, arr) => (
          <div key={node.tier} className="hierarchy-node-wrap">
            <div className={`hierarchy-node ${node.highlight ? 'is-target' : ''}`}>
              <span className="hierarchy-tier">{node.tier}</span>
              <span className="hierarchy-val">{node.value}</span>
            </div>
            {idx < arr.length - 1 && (
              <ArrowRight size={16} className="hierarchy-arrow" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>

      {/* Switcher across AMFI/NSE, GICS, NIC-2008 */}
      {classification.frameworks.length > 0 && (
        <div style={{ marginTop: '1.25rem' }}>
          <div className="chip-filters" role="tablist" aria-label="Classification standards">
            {classification.frameworks.map((fw, idx) => (
              <button
                key={fw.standard}
                type="button"
                role="tab"
                aria-selected={idx === selectedIndex}
                className={`filter-chip ${idx === selectedIndex ? 'active' : ''}`}
                onClick={() => setSelectedIndex(idx)}
              >
                {fw.standard}
              </button>
            ))}
          </div>

          {active && (
            <div className="framework-detail-box" role="tabpanel" aria-label={active.standard}>
              <div className="card-top-row" style={{ marginBottom: '0.65rem' }}>
                <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Layers size={15} color="var(--brand-primary)" aria-hidden="true" />
                  {active.standard}
                </strong>
                <span className="tag-chip" style={{ fontFamily: 'var(--font-mono)' }}>
                  Code: {active.code}
                </span>
              </div>

              <div className="table-scroll">
                <table className="data-table" style={{ minWidth: 520 }}>
                  <thead>
                    <tr>
                      <th>Level 1</th>
                      <th>Level 2</th>
                      <th>Level 3</th>
                      <th>Level 4 (Specific)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{active.level_1}</td>
                      <td>{active.level_2}</td>
                      <td>{active.level_3}</td>
                      <td>
                        <strong>{active.level_4}</strong>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {active.note && (
                <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', margin: '0.65rem 0 0' }}>
                  {active.note}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {classification.sibling_segments.length > 0 && (
        <div style={{ marginTop: '1rem' }}>
          <div className="eyebrow" style={{ marginBottom: '0.5rem' }}>
            Sibling sub-sectors inside Electrical Equipment
          </div>
          <div className="tag-row">
            {classification.sibling_segments.map((item) => (
              <span className="tag-chip" key={item}>
                {item}
              </span>
            ))}
          </div>
        </div>
      )}

      <p className="visual-caption">
        <strong>Why this classification matters:</strong> Grouping transformers under{' '}
        <em>Electrical Equipment (Capital Goods)</em> helps compare them fairly against related
        grid businesses like switchgear and substations rather than treating them in isolation.
      </p>
    </div>
  );
}
