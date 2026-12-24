import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, RotateCcw } from 'lucide-react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceDot,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { SIMULATION_PRESETS } from '../../data/visualStudioData';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

function formatINR(val: number): string {
  const abs = Math.abs(val);
  const sign = val < 0 ? '-' : '';
  if (abs >= 100000) {
    return `${sign}₹${(abs / 100000).toFixed(2)}L`;
  }
  return `${sign}₹${Math.round(abs).toLocaleString('en-IN')}`;
}

export function SimulationLabPage() {
  useDocumentTitle('Business Simulation Lab');
  const [presetKey, setPresetKey] = useState<'factory' | 'saas'>('factory');
  const preset = SIMULATION_PRESETS[presetKey];

  const [price, setPrice] = useState(preset.price);
  const [varCost, setVarCost] = useState(preset.varCost);
  const [fixedCost, setFixedCost] = useState(preset.fixedCost);
  const [volume, setVolume] = useState(preset.volume);

  const applyPreset = (key: 'factory' | 'saas') => {
    const p = SIMULATION_PRESETS[key];
    setPresetKey(key);
    setPrice(p.price);
    setVarCost(p.varCost);
    setFixedCost(p.fixedCost);
    setVolume(p.volume);
  };

  const resetCurrent = () => applyPreset(presetKey);

  const contribution = price - varCost;
  const breakEvenUnits = contribution > 0 ? Math.ceil(fixedCost / contribution) : Infinity;
  const revenue = price * volume;
  const totalVarCost = varCost * volume;
  const operatingProfit = revenue - totalVarCost - fixedCost;
  const opMargin = revenue > 0 ? (operatingProfit / revenue) * 100 : 0;

  const chartData = useMemo(() => {
    const maxV = preset.volMax;
    const steps = 12;
    const data = [];
    for (let i = 0; i <= steps; i++) {
      const u = Math.round((maxV / steps) * i);
      data.push({
        units: u,
        revenue: u * price,
        totalCost: fixedCost + u * varCost,
      });
    }
    return data;
  }, [preset.volMax, price, varCost, fixedCost]);

  const breakEvenRevenue =
    Number.isFinite(breakEvenUnits) && breakEvenUnits <= preset.volMax
      ? breakEvenUnits * price
      : null;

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
        <span className="vs-badge is-amber">ILLUSTRATIVE SIMULATION · EDUCATIONAL ONLY</span>
      </div>

      <div className="vs-hero-row">
        <div>
          <h1 className="vs-hero-title">Business Simulation Lab</h1>
          <p className="vs-hero-subtitle">
            Move the sliders to test how selling price, raw material costs, fixed factory rent,
            and sales volume reshape profit, margin, and break-even in real time.
          </p>
        </div>

        <div className="vs-pills" role="tablist" aria-label="Choose business model preset">
          <button
            type="button"
            role="tab"
            aria-selected={presetKey === 'factory'}
            className={`vs-pill-btn ${presetKey === 'factory' ? 'is-active' : ''}`}
            onClick={() => applyPreset('factory')}
          >
            Factory Model
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={presetKey === 'saas'}
            className={`vs-pill-btn ${presetKey === 'saas' ? 'is-active' : ''}`}
            onClick={() => applyPreset('saas')}
          >
            Software / Asset-Light
          </button>
        </div>
      </div>

      <div className="vs-two-col">
        {/* Left: Sliders */}
        <div className="vs-card">
          <div className="vs-section-head">
            <span className="vs-section-label">DECISION VARIABLES</span>
            <button
              type="button"
              onClick={resetCurrent}
              className="vs-link-cta"
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            >
              <RotateCcw size={13} aria-hidden="true" /> Reset
            </button>
          </div>

          <div className="vs-slider-group">
            <div className="vs-slider-head">
              <label htmlFor="sim-price" className="vs-slider-label">Selling Price / Unit</label>
              <span className="vs-slider-value">₹{price.toLocaleString('en-IN')}</span>
            </div>
            <input
              id="sim-price"
              type="range"
              className="vs-range"
              min={preset.priceMin}
              max={preset.priceMax}
              step={preset.priceStep}
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
            />
            <p className="vs-slider-hint">Higher price boosts contribution per unit immediately.</p>
          </div>

          <div className="vs-slider-group">
            <div className="vs-slider-head">
              <label htmlFor="sim-var" className="vs-slider-label">Variable Cost / Unit (Materials)</label>
              <span className="vs-slider-value is-amber">₹{varCost.toLocaleString('en-IN')}</span>
            </div>
            <input
              id="sim-var"
              type="range"
              className="vs-range is-amber"
              min={preset.varMin}
              max={preset.varMax}
              step={preset.varStep}
              value={varCost}
              onChange={(e) => setVarCost(Number(e.target.value))}
            />
            <p className="vs-slider-hint">Raw materials, packaging &amp; shipping per unit sold.</p>
          </div>

          <div className="vs-slider-group">
            <div className="vs-slider-head">
              <label htmlFor="sim-fixed" className="vs-slider-label">Monthly Fixed Costs</label>
              <span className="vs-slider-value">₹{fixedCost.toLocaleString('en-IN')}</span>
            </div>
            <input
              id="sim-fixed"
              type="range"
              className="vs-range"
              min={preset.fixedMin}
              max={preset.fixedMax}
              step={preset.fixedStep}
              value={fixedCost}
              onChange={(e) => setFixedCost(Number(e.target.value))}
            />
            <p className="vs-slider-hint">Rent, salaries &amp; depreciation paid even at zero sales.</p>
          </div>

          <div className="vs-slider-group">
            <div className="vs-slider-head">
              <label htmlFor="sim-vol" className="vs-slider-label">Monthly Sales Volume</label>
              <span className="vs-slider-value">{volume.toLocaleString('en-IN')} {preset.unitLabel}</span>
            </div>
            <input
              id="sim-vol"
              type="range"
              className="vs-range"
              min={preset.volMin}
              max={preset.volMax}
              step={preset.volStep}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
            />
            <p className="vs-slider-hint">{preset.note}</p>
          </div>

          <div className="vs-impact-box">
            <span className="vs-kpi-label">LIVE BREAK-EVEN POINT</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', justifyContent: 'space-between', gap: 10 }}>
              <span className="vs-impact-value">
                {Number.isFinite(breakEvenUnits)
                  ? `${breakEvenUnits.toLocaleString('en-IN')} ${preset.unitLabel}`
                  : 'Never (Price ≤ Var Cost)'}
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', fontWeight: 600, color: operatingProfit >= 0 ? 'var(--status-positive-text)' : 'var(--status-danger-text)' }}>
                Operating Margin: {opMargin.toFixed(1)}%
              </span>
            </div>
          </div>
        </div>

        {/* Right: Real-Time Recharts Break-Even Graph */}
        <div className="vs-card" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div className="vs-section-head">
            <div>
              <span className="vs-section-label">REAL-TIME BREAK-EVEN CHART</span>
              <h2 className="vs-card-title" style={{ marginTop: 4 }}>Revenue vs. Total Costs</h2>
            </div>
            <div style={{ display: 'flex', gap: 14, fontSize: '0.8rem', fontWeight: 600 }}>
              <span style={{ color: '#22b573' }}>● Revenue</span>
              <span style={{ color: '#d9a04a' }}>● Total Cost</span>
            </div>
          </div>

          <div style={{ width: '100%', height: 290 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 16, left: 6, bottom: 8 }}>
                <CartesianGrid stroke="var(--border-subtle)" strokeDasharray="3 4" />
                <XAxis
                  dataKey="units"
                  stroke="var(--text-muted)"
                  fontSize={11}
                  tickFormatter={(v) => `${v}`}
                />
                <YAxis
                  stroke="var(--text-muted)"
                  fontSize={11}
                  tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`}
                />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (!active || !payload?.length) return null;
                    const rev = Number(payload[0]?.value ?? 0);
                    const cost = Number(payload[1]?.value ?? 0);
                    return (
                      <div className="vs-chart-tooltip">
                        <strong>Volume: {label} {preset.unitLabel}</strong>
                        <div style={{ color: '#22b573' }}>Revenue: {formatINR(rev)}</div>
                        <div style={{ color: '#d9a04a' }}>Total Cost: {formatINR(cost)}</div>
                        <div style={{ marginTop: 4, fontWeight: 600 }}>
                          Profit: {formatINR(rev - cost)}
                        </div>
                      </div>
                    );
                  }}
                />
                <ReferenceLine
                  x={volume}
                  stroke="var(--brand-primary)"
                  strokeDasharray="4 4"
                  strokeOpacity={0.7}
                />
                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#22b573"
                  strokeWidth={2.8}
                  dot={false}
                  activeDot={{ r: 5 }}
                />
                <Line
                  type="monotone"
                  dataKey="totalCost"
                  stroke="#d9a04a"
                  strokeWidth={2.4}
                  dot={false}
                  activeDot={{ r: 5 }}
                />
                {breakEvenRevenue !== null && (
                  <ReferenceDot
                    x={breakEvenUnits}
                    y={breakEvenRevenue}
                    r={6}
                    fill="#22b573"
                    stroke="var(--bg-surface)"
                    strokeWidth={2}
                  />
                )}
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="vs-four-col">
            <div className="vs-kpi-card">
              <span className="vs-kpi-label">MONTHLY REVENUE</span>
              <span className="vs-kpi-val">{formatINR(revenue)}</span>
            </div>
            <div className="vs-kpi-card">
              <span className="vs-kpi-label">VARIABLE COSTS</span>
              <span className="vs-kpi-val" style={{ color: 'var(--brand-accent)' }}>
                {formatINR(totalVarCost)}
              </span>
            </div>
            <div className="vs-kpi-card">
              <span className="vs-kpi-label">FIXED COSTS</span>
              <span className="vs-kpi-val">{formatINR(fixedCost)}</span>
            </div>
            <div className={`vs-kpi-card ${operatingProfit >= 0 ? 'is-highlight' : ''}`}>
              <span className="vs-kpi-label">OPERATING PROFIT</span>
              <span
                className="vs-kpi-val"
                style={{
                  color: operatingProfit >= 0 ? 'var(--status-positive-text)' : 'var(--status-danger-text)',
                }}
              >
                {operatingProfit >= 0 ? `+${formatINR(operatingProfit)}` : formatINR(operatingProfit)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
