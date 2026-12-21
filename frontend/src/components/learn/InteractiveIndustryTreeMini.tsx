import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import type { MiniTreeNode } from '../../data/learnVisuals';

interface InteractiveIndustryTreeMiniProps {
  root: MiniTreeNode;
}

export function InteractiveIndustryTreeMini({ root }: InteractiveIndustryTreeMiniProps) {
  const [expanded, setExpanded] = useState<Set<string>>(
    () => new Set(['economy', 'industrials', 'capital-goods', 'electrical-eq', 'transformers', 'energy-power']),
  );

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const renderNode = (node: MiniTreeNode) => {
    const hasChildren = Boolean(node.children?.length);
    const isOpen = expanded.has(node.id);
    const isHighlight = node.id === 'transformers' || node.id === 'electrical-eq';

    return (
      <li key={node.id} className="lk-tree-item">
        <div className={`lk-tree-row ${isHighlight ? 'is-highlight' : ''}`}>
          {hasChildren ? (
            <button
              type="button"
              className="lk-tree-toggle"
              aria-expanded={isOpen}
              aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${node.name}`}
              onClick={() => toggle(node.id)}
            >
              {isOpen ? <ChevronDown size={14} aria-hidden="true" /> : <ChevronRight size={14} aria-hidden="true" />}
            </button>
          ) : (
            <span className="lk-tree-leaf-dot" aria-hidden="true" />
          )}

          <div className="lk-tree-content">
            <div className="lk-tree-meta">
              <span className="lk-tree-tier">{node.tier}</span>
              <strong>{node.name}</strong>
            </div>
            <p>{node.note}</p>
          </div>
        </div>

        {hasChildren && isOpen && (
          <ul className="lk-tree-children" role="group">
            {node.children!.map(renderNode)}
          </ul>
        )}
      </li>
    );
  };

  return (
    <figure className="lk-visual-card" aria-label="Interactive Industry Classification Tree">
      <div className="lk-visual-head">
        <span className="eyebrow">Interactive Classification Tree</span>
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          <button
            type="button"
            className="filter-chip"
            onClick={() =>
              setExpanded(
                new Set(['economy', 'industrials', 'capital-goods', 'electrical-eq', 'transformers', 'energy-power']),
              )
            }
          >
            Expand all
          </button>
          <button type="button" className="filter-chip" onClick={() => setExpanded(new Set(['economy']))}>
            Collapse
          </button>
        </div>
      </div>

      <ul className="lk-tree-root" role="tree" aria-label="Industry classification hierarchy">
        {renderNode(root)}
      </ul>

      <figcaption className="lk-visual-caption">
        Official market taxonomies (Industrials → Electrical Equipment) are kept distinct from the functional end-user ecosystem (Energy &amp; Power).
      </figcaption>
    </figure>
  );
}
