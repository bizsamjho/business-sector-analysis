import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

/** Starts at the classic illustrative ₹100 / ₹75 / ₹25 example */
export function RevenueProfitVisualizer() {
  const [revenue, setRevenue] = useState(100);
  const [expenses, setExpenses] = useState(75);

  const profit = revenue - expenses;
  const marginPct = revenue > 0 ? Math.round((profit / revenue) * 100) : 0;
  const maxVal = Math.max(revenue, expenses, 1);

  return (
    <figure className="lk-visual-card" aria-label="Interactive Revenue, Expenses and Profit visual">
      <div className="lk-visual-head">
        <span className="eyebrow">Revenue − Expenses = Profit</span>
        <span className="claim-badge claim-assumption">Illustrative Values</span>
      </div>

      <div className="lk-calc-grid">
        <div className="lk-calc-controls">
          <label className="lk-slider-row">
            <span>
              Sales revenue: <strong className="mono-figure">₹{revenue}</strong>
            </span>
            <input
              type="range"
              min={20}
              max={200}
              step={5}
              value={revenue}
              onChange={(e) => setRevenue(Number(e.target.value))}
            />
          </label>
          <label className="lk-slider-row">
            <span>
              Total expenses: <strong className="mono-figure">₹{expenses}</strong>
            </span>
            <input
              type="range"
              min={10}
              max={180}
              step={5}
              value={expenses}
              onChange={(e) => setExpenses(Number(e.target.value))}
            />
          </label>
        </div>

        <div className="lk-calc-output">
          <div className="lk-bar-row">
            <div className="lk-bar-meta">
              <span>Sales Revenue</span>
              <strong className="mono-figure">₹{revenue}</strong>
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
              <strong className="mono-figure">₹{expenses}</strong>
            </div>
            <div className="lk-bar-track">
              <div
                className="lk-bar-fill is-expense"
                style={{ width: `${Math.round((expenses / maxVal) * 100)}%` }}
              />
            </div>
          </div>

          <div className="lk-profit-summary">
            <span>
              {profit >= 0 ? 'Profit' : 'Loss'} ({marginPct}% margin)
            </span>
            <strong className={`mono-figure ${profit >= 0 ? 'is-positive' : 'is-negative'}`}>
              {profit >= 0 ? '' : '−'}₹{Math.abs(profit)}
            </strong>
          </div>
        </div>
      </div>

      <figcaption className="lk-visual-caption">
        Illustrative example only (starting at ₹100 revenue − ₹75 expenses = ₹25 profit). Move either slider to see how profit and margin change.
      </figcaption>
    </figure>
  );
}

/** Shows fixed cost per unit falling as output increases vs flat variable cost per unit */
export function FixedVariableInteractive() {
  const [units, setUnits] = useState(50);
  const fixedTotal = 1000;
  const variablePerUnit = 15;
  const fixedPerUnit = Math.round(fixedTotal / units);
  const totalPerUnit = fixedPerUnit + variablePerUnit;
  const maxBar = 100;

  return (
    <figure className="lk-visual-card" aria-label="Interactive Fixed vs Variable Costs">
      <div className="lk-visual-head">
        <span className="eyebrow">How Output Volume Affects Cost per Unit</span>
        <span className="claim-badge claim-assumption">Illustrative Example</span>
      </div>

      <label className="lk-slider-row">
        <span>
          Units produced: <strong className="mono-figure">{units} units</strong> (Fixed factory cost = ₹{fixedTotal}, Variable cost = ₹{variablePerUnit}/unit)
        </span>
        <input
          type="range"
          min={20}
          max={200}
          step={10}
          value={units}
          onChange={(e) => setUnits(Number(e.target.value))}
        />
      </label>

      <div className="lk-bridge-list">
        <div className="lk-bar-row">
          <div className="lk-bar-meta">
            <span>Fixed cost per unit (drops as volume rises)</span>
            <strong className="mono-figure">₹{fixedPerUnit}</strong>
          </div>
          <div className="lk-bar-track">
            <div
              className="lk-bar-fill is-expense"
              style={{ width: `${Math.min(100, Math.round((fixedPerUnit / maxBar) * 100))}%` }}
            />
          </div>
        </div>
        <div className="lk-bar-row">
          <div className="lk-bar-meta">
            <span>Variable cost per unit (stays constant)</span>
            <strong className="mono-figure">₹{variablePerUnit}</strong>
          </div>
          <div className="lk-bar-track">
            <div
              className="lk-bar-fill is-revenue"
              style={{ width: `${Math.min(100, Math.round((variablePerUnit / maxBar) * 100))}%` }}
            />
          </div>
        </div>
        <div className="lk-profit-summary">
          <span>Total Cost per Unit</span>
          <strong className="mono-figure">₹{totalPerUnit}</strong>
        </div>
      </div>

      <figcaption className="lk-visual-caption">
        This is operating leverage in action: higher factory output spreads fixed costs across more units, lowering unit cost.
      </figcaption>
    </figure>
  );
}

/** Interactive click-to-inspect Margin Bridge */
export function MarginBridgeInteractive() {
  const rows = [
    {
      id: 'rev',
      label: 'Revenue (Sales)',
      value: 100,
      tone: 'is-revenue',
      explain: 'Total sales earned from delivering products or services.',
    },
    {
      id: 'direct',
      label: '− Direct Costs',
      value: 65,
      tone: 'is-expense',
      explain: 'Raw materials and direct production costs required to build each unit.',
    },
    {
      id: 'gross',
      label: '= Gross Profit',
      value: 35,
      tone: 'is-highlight',
      explain: 'Gross Margin (35%) shows pricing strength above direct input costs.',
    },
    {
      id: 'opex',
      label: '− Operating Expenses',
      value: 20,
      tone: 'is-expense',
      explain: 'Salaries, office rent, logistics, marketing, and admin costs.',
    },
    {
      id: 'ebitda',
      label: '= EBITDA',
      value: 15,
      tone: 'is-highlight',
      explain: 'Core operating earnings before interest, taxes, depreciation, and amortisation.',
    },
  ];
  const [selectedId, setSelectedId] = useState('ebitda');
  const active = rows.find((r) => r.id === selectedId) ?? rows[0];

  return (
    <figure className="lk-visual-card" aria-label="Interactive Revenue to EBITDA Bridge">
      <div className="lk-visual-head">
        <span className="eyebrow">From Revenue to EBITDA · Click any row</span>
        <span className="claim-badge claim-assumption">Illustrative ₹100</span>
      </div>

      <div className="lk-bridge-list">
        {rows.map((row) => (
          <button
            key={row.id}
            type="button"
            className={`lk-bridge-btn ${selectedId === row.id ? 'is-selected' : ''}`}
            onClick={() => setSelectedId(row.id)}
            aria-pressed={selectedId === row.id}
          >
            <div className="lk-bar-meta">
              <strong>{row.label}</strong>
              <strong className="mono-figure">₹{row.value}</strong>
            </div>
            <div className="lk-bar-track">
              <div className={`lk-bar-fill ${row.tone}`} style={{ width: `${row.value}%` }} />
            </div>
          </button>
        ))}
      </div>

      <div className="lk-pf-finance-note">
        <strong>{active.label.replace(/^[-=]\s*/, '')}:</strong> {active.explain}
      </div>

      <figcaption className="lk-visual-caption">
        Illustrative breakdown of ₹100 in sales showing how analysts read Gross Margin and EBITDA (not actual company figures).
      </figcaption>
    </figure>
  );
}

/** Shows how the 3 core financial statements connect */
export function ThreeStatementsMap() {
  return (
    <figure className="lk-visual-card" aria-label="How the three financial statements connect">
      <div className="lk-visual-head">
        <span className="eyebrow">How the 3 Financial Statements Connect</span>
        <span className="claim-badge claim-fact">Concept Map</span>
      </div>

      <div className="lk-statements-grid">
        <div className="lk-compare-box">
          <h4>Income Statement</h4>
          <p className="lk-compare-sub">Over a period (quarter / year)</p>
          <p style={{ fontSize: '0.84rem', margin: 0, color: 'var(--text-secondary)' }}>
            Shows <strong>Revenue − Expenses = Profit</strong>. Tells you whether operations earned a surplus.
          </p>
        </div>

        <div className="lk-stmt-arrow" aria-hidden="true">
          <ArrowRight size={16} />
        </div>

        <div className="lk-compare-box is-accent">
          <h4>Balance Sheet</h4>
          <p className="lk-compare-sub">Snapshot on a single date</p>
          <p style={{ fontSize: '0.84rem', margin: 0, color: 'var(--text-secondary)' }}>
            Shows <strong>Assets = Liabilities + Equity</strong>. Tracks inventory, receivables, debt, and net worth.
          </p>
        </div>

        <div className="lk-stmt-arrow" aria-hidden="true">
          <ArrowRight size={16} />
        </div>

        <div className="lk-compare-box">
          <h4>Cash Flow Statement</h4>
          <p className="lk-compare-sub">Real bank cash movement</p>
          <p style={{ fontSize: '0.84rem', margin: 0, color: 'var(--text-secondary)' }}>
            Shows whether accounting profit actually turned into cash in the bank.
          </p>
        </div>
      </div>

      <figcaption className="lk-visual-caption">
        Working capital sits right where these three statements meet: changes in inventory and receivables explain why profit and bank cash can differ.
      </figcaption>
    </figure>
  );
}
