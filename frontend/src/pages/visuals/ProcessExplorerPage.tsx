import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Lightbulb, Zap } from 'lucide-react';
import { PROCESS_FLOWS } from '../../data/visualStudioData';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

export function ProcessExplorerPage() {
  useDocumentTitle('Animated Process Explorer');
  const [flowId, setFlowId] = useState(PROCESS_FLOWS[0].id);
  const currentFlow = PROCESS_FLOWS.find((f) => f.id === flowId) ?? PROCESS_FLOWS[0];
  const [selectedNodeId, setSelectedNodeId] = useState(currentFlow.nodes[3]?.id ?? currentFlow.nodes[0].id);

  const selectedNode =
    currentFlow.nodes.find((n) => n.id === selectedNodeId) ?? currentFlow.nodes[0];

  const handleSelectFlow = (id: string) => {
    setFlowId(id);
    const next = PROCESS_FLOWS.find((f) => f.id === id) ?? PROCESS_FLOWS[0];
    setSelectedNodeId(next.nodes[Math.min(2, next.nodes.length - 1)].id);
  };

  return (
    <motion.div
      className="vs-page"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div className="vs-topbar-meta">
        <Link to="/visuals" className="vs-breadcrumb">
          <ArrowLeft size={14} aria-hidden="true" />
          <span>Visual Learning Hub</span>
        </Link>
        <div className="vs-pills" role="tablist" aria-label="Choose process explorer flow">
          {PROCESS_FLOWS.map((flow) => (
            <button
              key={flow.id}
              type="button"
              role="tab"
              aria-selected={flow.id === flowId}
              className={`vs-pill-btn ${flow.id === flowId ? 'is-active' : ''}`}
              onClick={() => handleSelectFlow(flow.id)}
            >
              {flow.label}
            </button>
          ))}
        </div>
      </div>

      <div className="vs-hero-row">
        <div>
          <h1 className="vs-hero-title">{currentFlow.title}</h1>
          <p className="vs-hero-subtitle">{currentFlow.subtitle}</p>
        </div>
        <span className="vs-badge is-emerald">
          <Zap size={12} aria-hidden="true" />
          {currentFlow.badge}
        </span>
      </div>

      <div className="vs-card">
        <div className="vs-section-head">
          <span className="vs-section-label">ANIMATED SYSTEM FLOW · CLICK ANY STAGE</span>
          <span className="vs-section-label">LIVE SIGNAL DIRECTION →</span>
        </div>

        <div className="vs-pipeline-wrap">
          <div className="vs-pipeline" role="tablist" aria-label="Process flow stages">
            {currentFlow.nodes.map((node, idx) => {
              const isActive = node.id === selectedNode.id;
              return (
                <div key={node.id} style={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`vs-node-btn ${isActive ? 'is-active' : ''} ${
                      node.accent === 'amber' ? 'is-amber' : ''
                    }`}
                    onClick={() => setSelectedNodeId(node.id)}
                    style={{ width: '100%' }}
                  >
                    <span className="vs-node-num">{node.num}</span>
                    <span className="vs-node-title">{node.title}</span>
                    <span className="vs-node-sub">{node.subValue}</span>
                    <span className="vs-node-metric">{node.caption}</span>
                  </button>
                  {idx < currentFlow.nodes.length - 1 && (
                    <svg width="26" height="16" viewBox="0 0 26 16" aria-hidden="true" style={{ flexShrink: 0 }}>
                      <line
                        x1="0"
                        y1="8"
                        x2="20"
                        y2="8"
                        stroke={isActive ? 'var(--brand-primary)' : 'var(--border-strong)'}
                        strokeWidth="2.2"
                        className="vs-flow-line"
                      />
                      <polygon
                        points="19,4 26,8 19,12"
                        fill={isActive ? 'var(--brand-primary)' : 'var(--border-strong)'}
                      />
                    </svg>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedNode.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="vs-detail-grid"
          >
            <div>
              <span className="vs-badge is-emerald">{selectedNode.detailCategory}</span>
              <h2 className="vs-card-title" style={{ fontSize: '1.4rem', marginTop: 10 }}>
                {selectedNode.detailHeading}
              </h2>
              <p className="vs-card-sub" style={{ fontSize: '0.96rem', lineHeight: 1.65 }}>
                {selectedNode.explanation}
              </p>
              <div className="vs-investor-strip">
                <Lightbulb size={18} style={{ flexShrink: 0, marginTop: 2, color: 'var(--brand-accent)' }} aria-hidden="true" />
                <div>
                  <strong>Key Metric Investors Watch:</strong> {selectedNode.investorMetric}
                </div>
              </div>
            </div>

            <div className="vs-impact-box">
              <span className="vs-kpi-label">{selectedNode.takeawayTitle}</span>
              <p className="vs-card-sub" style={{ color: 'var(--text-primary)', fontSize: '0.9rem' }}>
                {selectedNode.takeawayText}
              </p>
              {currentFlow.id === 'electricity-grid' && (
                <Link to="/visuals/cutaways" className="vs-btn-primary" style={{ marginTop: 8 }}>
                  <span>Inspect Transformer Cutaway</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              )}
              {currentFlow.id === 'bank-earns' && (
                <Link to="/sectors/atlas" className="vs-btn-primary" style={{ marginTop: 8 }}>
                  <span>Explore Banking Ecosystem</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
