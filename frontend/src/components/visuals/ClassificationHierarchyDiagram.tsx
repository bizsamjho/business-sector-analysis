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

      {/* Dual-Perspective Note: Functional Ecosystem vs. Official Market Taxonomy */}
      <div className="dual-perspective-grid">
        <div className="dual-perspective-card is-functional">
          <span className="hierarchy-tier">Business &amp; Functional Route (Discovery)</span>
          <p className="dual-perspective-path">
            Energy &amp; Power → Power Transmission &amp; Distribution → <strong>Transformers</strong>
          </p>
          <p className="dual-perspective-desc">
            Where transformers actually operate in the real-world electricity grid.
          </p>
        </div>
        <div className="dual-perspective-card">
          <span className="hierarchy-tier">Official Industry Classification (Market Reporting)</span>
          <p className="dual-perspective-path">
            {classification.macro_sector} → {classification.parent_sector} → {classification.industry} →{' '}
            <strong>Transformers</strong>
          </p>
          <p className="dual-perspective-desc">
            How NSE/AMFI, MHI, NIC-2008 &amp; GICS typically classify electrical equipment manufacturers.
          </p>
        </div>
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

              {(active.source_name || active.verified_date) && (
                <p
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 'var(--text-xs)',
                    color: 'var(--text-muted)',
                    margin: '0.5rem 0 0',
                  }}
                >
                  {active.source_name && `Source: ${active.source_name}`}
                  {active.verified_date && ` · Verified ${active.verified_date}`}
                </p>
              )}
            </div>
          )}
        </div>
      )}

      {(classification.source_note || classification.conceptual_hierarchy_note) && (
        <div className="guide-callout amber" style={{ marginTop: '1rem', marginBottom: 0 }}>
          {classification.conceptual_hierarchy_note && (
            <p style={{ margin: '0 0 0.35rem', fontSize: '0.82rem' }}>
              <strong>Official vs. Conceptual:</strong> {classification.conceptual_hierarchy_note}
            </p>
          )}
          {classification.source_note && (
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              {classification.source_note}
              {classification.last_verified_date ? ` (Last verified ${classification.last_verified_date})` : ''}
            </p>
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
