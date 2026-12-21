import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { ConceptVisualKey } from '../../data/learningCurriculum';

interface ConceptVisualProps {
  visualKey: ConceptVisualKey;
}

function FlowDiagram({
  title,
  caption,
  steps,
}: {
  title: string;
  caption: string;
  steps: Array<{ label: string; detail: string; highlight?: boolean }>;
}) {
  return (
    <figure className="lk-visual-card">
      <div className="lk-visual-head">
        <span className="eyebrow">{title}</span>
        <span className="claim-badge claim-fact">Concept Flow</span>
      </div>
      <div className="lk-flow-strip" role="list" aria-label={title}>
        {steps.map((step, idx) => (
          <div key={step.label} className="lk-flow-item" role="listitem">
            <div className={`lk-flow-node ${step.highlight ? 'is-highlight' : ''}`}>
              <span className="lk-flow-label">{step.label}</span>
              <span className="lk-flow-detail">{step.detail}</span>
            </div>
            {idx < steps.length - 1 && (
              <ArrowRight size={15} className="lk-flow-arrow" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>
      <figcaption className="lk-visual-caption">{caption}</figcaption>
    </figure>
  );
}

function RevenueProfitInteractive() {
  const [price, setPrice] = useState(500);
  const [units, setUnits] = useState(120);
  const [expenses, setExpenses] = useState(42000);

  const revenue = price * units;
  const profit = revenue - expenses;
  const maxVal = Math.max(revenue, expenses, 1);

  return (
    <figure className="lk-visual-card">
      <div className="lk-visual-head">
        <span className="eyebrow">Revenue − Expenses = Profit</span>
        <span className="claim-badge claim-assumption">Illustrative Example</span>
      </div>

      <div className="lk-calc-grid">
        <div className="lk-calc-controls">
          <label className="lk-slider-row">
            <span>
              Selling price per unit: <strong className="mono-figure">₹{price.toLocaleString('en-IN')}</strong>
            </span>
            <input
              type="range"
              min={100}
              max={1000}
              step={50}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
            />
          </label>
          <label className="lk-slider-row">
            <span>
              Units sold: <strong className="mono-figure">{units}</strong>
            </span>
            <input
              type="range"
              min={20}
              max={250}
              step={10}
              value={units}
              onChange={(e) => setUnits(Number(e.target.value))}
            />
          </label>
          <label className="lk-slider-row">
            <span>
              Total expenses: <strong className="mono-figure">₹{expenses.toLocaleString('en-IN')}</strong>
            </span>
            <input
              type="range"
              min={10000}
              max={120000}
              step={2000}
              value={expenses}
              onChange={(e) => setExpenses(Number(e.target.value))}
            />
          </label>
        </div>

        <div className="lk-calc-output">
          <div className="lk-bar-row">
            <div className="lk-bar-meta">
              <span>Revenue (Price × Units)</span>
              <strong className="mono-figure">₹{revenue.toLocaleString('en-IN')}</strong>
            </div>
            <div className="lk-bar-track">
              <div
                className="lk-bar-fill is-revenue"
                style={{ width: `${Math.round((revenue / maxVal) * 100)}%` }}
              />
            </div>
          </div>

          <div className="lk-bar-row">
            <div className="lk-bar-meta">
              <span>Expenses</span>
              <strong className="mono-figure">₹{expenses.toLocaleString('en-IN')}</strong>
            </div>
            <div className="lk-bar-track">
              <div
                className="lk-bar-fill is-expense"
                style={{ width: `${Math.round((expenses / maxVal) * 100)}%` }}
              />
            </div>
          </div>

          <div className="lk-profit-summary">
            <span>{profit >= 0 ? 'Profit' : 'Loss'}</span>
            <strong
              className={`mono-figure ${profit >= 0 ? 'is-positive' : 'is-negative'}`}
            >
              {profit >= 0 ? '' : '−'}₹{Math.abs(profit).toLocaleString('en-IN')}
            </strong>
          </div>
        </div>
      </div>

      <figcaption className="lk-visual-caption">
        Illustrative numbers for learning only — adjust price, units, or expenses to see how profit responds.
      </figcaption>
    </figure>
  );
}

function ValueVsSupply() {
  return (
    <figure className="lk-visual-card">
      <div className="lk-visual-head">
        <span className="eyebrow">Supply Chain vs. Value Chain</span>
        <span className="claim-badge claim-fact">Comparison</span>
      </div>
      <div className="two-col-grid">
        <div className="lk-compare-box">
          <h4>Supply Chain</h4>
          <p className="lk-compare-sub">Focus: Physical flow &amp; reliability</p>
          <ul className="clean-list">
            <li>Sourcing raw materials on time</li>
            <li>Transporting parts between factories</li>
            <li>Managing warehouse inventory</li>
            <li>Delivering finished goods to customers</li>
          </ul>
        </div>
        <div className="lk-compare-box is-accent">
          <h4>Value Chain</h4>
          <p className="lk-compare-sub">Focus: Value added &amp; profit capture</p>
          <ul className="clean-list">
            <li>Engineering &amp; product design</li>
            <li>Specialized manufacturing &amp; testing</li>
            <li>Brand trust &amp; customer approvals</li>
            <li>After-sales service &amp; maintenance</li>
          </ul>
        </div>
      </div>
      <figcaption className="lk-visual-caption">
        A company can have an efficient supply chain yet earn thin margins if little unique value is added.
      </figcaption>
    </figure>
  );
}

function FixedVsVariableTable() {
  return (
    <figure className="lk-visual-card">
      <div className="lk-visual-head">
        <span className="eyebrow">How Costs Behave as Output Changes</span>
        <span className="claim-badge claim-fact">Comparison Table</span>
      </div>
      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>Cost Type</th>
              <th>When production rises</th>
              <th>Real-world examples</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Variable Costs</strong></td>
              <td>Total cost rises proportionally with each extra unit made.</td>
              <td>Copper windings, CRGO steel, packaging, transformer oil</td>
            </tr>
            <tr>
              <td><strong>Fixed Costs</strong></td>
              <td>Total cost stays broadly flat in the short term; cost per unit falls.</td>
              <td>Factory rent, permanent engineers, test-lab depreciation</td>
            </tr>
          </tbody>
        </table>
      </div>
      <figcaption className="lk-visual-caption">
        When fixed costs are spread across more units sold, operating profitability improves.
      </figcaption>
    </figure>
  );
}

function MarginBridgeVisual() {
  const rows = [
    { label: 'Revenue (Sales)', value: 100, note: '100% starting point', tone: 'is-revenue' },
    { label: '− Direct Costs', value: 65, note: 'Raw materials & direct inputs', tone: 'is-expense' },
    { label: '= Gross Profit', value: 35, note: 'Left after production inputs', tone: 'is-highlight' },
    { label: '− Operating Expenses', value: 20, note: 'Staff, admin & selling costs', tone: 'is-expense' },
    { label: '= EBITDA', value: 15, note: 'Core operating earnings', tone: 'is-highlight' },
  ];

  return (
    <figure className="lk-visual-card">
      <div className="lk-visual-head">
        <span className="eyebrow">From Revenue to EBITDA</span>
        <span className="claim-badge claim-assumption">Illustrative Example</span>
      </div>
      <div className="lk-bridge-list">
        {rows.map((row) => (
          <div key={row.label} className="lk-bar-row">
            <div className="lk-bar-meta">
              <span>
                <strong>{row.label}</strong> · <small style={{ color: 'var(--text-muted)' }}>{row.note}</small>
              </span>
              <strong className="mono-figure">₹{row.value}</strong>
            </div>
            <div className="lk-bar-track">
              <div className={`lk-bar-fill ${row.tone}`} style={{ width: `${row.value}%` }} />
            </div>
          </div>
        ))}
      </div>
      <figcaption className="lk-visual-caption">
        Illustrative ₹100 of sales showing how analysts step down to Gross Profit and EBITDA (not company data).
      </figcaption>
    </figure>
  );
}

export function ConceptVisual({ visualKey }: ConceptVisualProps) {
  if (visualKey === 'money-flow') {
    return (
      <FlowDiagram
        title="How a Business Creates & Captures Value"
        caption="Every business — small or industrial — converts inputs into customer value, earns revenue, covers expenses, and keeps profit."
        steps={[
          { label: 'Inputs', detail: 'Materials, people, capital' },
          { label: 'Operations', detail: 'Build or deliver' },
          { label: 'Product / Service', detail: 'Solves a need' },
          { label: 'Customers', detail: 'Buy & use it' },
          { label: 'Revenue', detail: 'Money coming in', highlight: true },
          { label: 'Expenses', detail: 'Operating costs' },
          { label: 'Profit', detail: 'What remains', highlight: true },
        ]}
      />
    );
  }

  if (visualKey === 'revenue-profit-calc') {
    return <RevenueProfitInteractive />;
  }

  if (visualKey === 'manufacturing-flow') {
    return (
      <FlowDiagram
        title="How a Manufacturing Business Works"
        caption="Physical goods move through sequential factory and quality gates before revenue is realized."
        steps={[
          { label: 'Raw Materials', detail: 'Steel, copper, inputs' },
          { label: 'Manufacturing', detail: 'Shaping & assembly', highlight: true },
          { label: 'Quality Control', detail: 'Testing & standards' },
          { label: 'Distribution', detail: 'Logistics & EPCs' },
          { label: 'Customer', detail: 'Final buyer', highlight: true },
        ]}
      />
    );
  }

  if (visualKey === 'value-vs-supply') {
    return <ValueVsSupply />;
  }

  if (visualKey === 'industry-hierarchy') {
    return (
      <FlowDiagram
        title="Industry Classification Hierarchy (Example: Transformers)"
        caption="Broad-to-specific grouping helps compare similar businesses accurately. Official systems place transformer OEMs under Industrials → Electrical Equipment."
        steps={[
          { label: 'Macro Sector', detail: 'Industrials' },
          { label: 'Sector', detail: 'Capital Goods' },
          { label: 'Industry', detail: 'Electrical Equipment', highlight: true },
          { label: 'Sub-industry', detail: 'Transformers', highlight: true },
        ]}
      />
    );
  }

  if (visualKey === 'fixed-variable-costs') {
    return <FixedVsVariableTable />;
  }

  if (visualKey === 'margin-bridge') {
    return <MarginBridgeVisual />;
  }

  return (
    <FlowDiagram
      title="Working Capital & Cash Conversion Cycle"
      caption="Faster movement from raw materials to customer cash collection keeps a business financially healthy."
      steps={[
        { label: 'Cash Out', detail: 'Pay suppliers' },
        { label: 'Inventory', detail: 'Materials & build' },
        { label: 'Delivery', detail: 'Ship & invoice' },
        { label: 'Receivables', detail: 'Await payment' },
        { label: 'Cash In', detail: 'Customer pays', highlight: true },
      ]}
    />
  );
}
