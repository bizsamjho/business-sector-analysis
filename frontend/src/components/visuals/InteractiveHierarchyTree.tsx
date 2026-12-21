import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronRight } from 'lucide-react';
import type { HierarchyNode } from '../../types/api';

interface InteractiveHierarchyTreeProps {
  root: HierarchyNode;
  onInspectSegment?: (segmentId: string) => void;
}

function collectDefaultExpanded(node: HierarchyNode, depth = 0, out = new Set<string>()): Set<string> {
  // Expand down to the 4 core Product Categories so the initial view shows the big picture cleanly,
  // while letting users click to expand individual Subcategories on demand.
  if (depth < 5) {
    out.add(node.id);
    for (const child of node.children) {
      collectDefaultExpanded(child, depth + 1, out);
    }
  }
  return out;
}

export function InteractiveHierarchyTree({ root, onInspectSegment }: InteractiveHierarchyTreeProps) {
  const [expanded, setExpanded] = useState<Set<string>>(() => collectDefaultExpanded(root));

  const toggle = (id: string) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => {
    const all = new Set<string>();
    const walk = (node: HierarchyNode) => {
      if (node.children.length > 0) {
        all.add(node.id);
        node.children.forEach(walk);
      }
    };
    walk(root);
    setExpanded(all);
  };

  const collapseToCategories = () => setExpanded(collectDefaultExpanded(root));

  const renderNode = (node: HierarchyNode, depth: number) => {
    const hasChildren = node.children.length > 0;
    const isOpen = expanded.has(node.id);
    const levelSlug = node.level_label.toLowerCase().replace(/[^a-z]+/g, '-');

    return (
      <li key={node.id} className="tree-item">
        <div
          className={`tree-row ${node.is_target ? 'is-target' : ''} level-${levelSlug}`}
          style={{ marginLeft: depth > 0 ? undefined : 0 }}
        >
          <div className="tree-row-main">
            {hasChildren ? (
              <button
                type="button"
                className="tree-toggle-btn"
                aria-expanded={isOpen}
                aria-label={`${isOpen ? 'Collapse' : 'Expand'} ${node.name}`}
                onClick={() => toggle(node.id)}
              >
                {isOpen ? (
                  <ChevronDown size={15} aria-hidden="true" />
                ) : (
                  <ChevronRight size={15} aria-hidden="true" />
                )}
              </button>
            ) : (
              <span className="tree-leaf-dot" aria-hidden="true" />
            )}

            <div className="tree-node-content">
              <div className="tree-node-top">
                <span className={`tree-level-pill level-${levelSlug}`}>{node.level_label}</span>
                {node.code && <span className="tree-code">{node.code}</span>}
              </div>
              <div className="tree-node-name">{node.name}</div>
              {node.description && <p className="tree-node-desc">{node.description}</p>}
            </div>
          </div>

          {node.segment_ref && onInspectSegment && (
            <button
              type="button"
              className="btn btn-secondary tree-inspect-btn"
              onClick={() => onInspectSegment(node.segment_ref!)}
            >
              Explore segment <ArrowUpRight size={14} aria-hidden="true" />
            </button>
          )}
        </div>

        {hasChildren && isOpen && (
          <ul className="tree-children" role="group">
            {node.children.map((child) => renderNode(child, depth + 1))}
          </ul>
        )}
      </li>
    );
  };

  return (
    <div className="visual-frame">
      <div className="card-top-row" style={{ flexWrap: 'wrap', marginBottom: '1rem' }}>
        <div className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          Interactive Industry Tree · Click to expand or explore
        </div>
        <div style={{ display: 'flex', gap: '0.45rem' }}>
          <button type="button" className="filter-chip" onClick={expandAll}>
            Expand all
          </button>
          <button type="button" className="filter-chip" onClick={collapseToCategories}>
            Reset view
          </button>
        </div>
      </div>

      <ul className="tree-root" role="tree" aria-label="Transformer industry classification hierarchy">
        {renderNode(root, 0)}
      </ul>

      <p className="visual-caption">
        <strong>Strict separation of layers:</strong> This tree maps <em>industry taxonomy and product categories only</em>.
        Components (CRGO, bushings, OLTC), manufacturing processes, and end-user industries are kept in separate ecosystem views so levels are never mixed.
      </p>
    </div>
  );
}
