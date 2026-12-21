import type {
  CashFlowComparisonItem,
  OrderBookSlice,
  QuarterlySnapshot,
} from '../../types/company';

interface FinancialTrendChartsProps {
  quarterlyHistory: QuarterlySnapshot[];
  orderBookAsOf: string;
  orderBookTotalCr: number | null;
  orderBookBreakdown: OrderBookSlice[];
  cashFlowComparison: CashFlowComparisonItem[];
}

const SLICE_COLORS = [
  '#14532d',
  '#2d6a4f',
  '#b45309',
  '#475569',
  '#64748b',
];

function formatCr(value: number | null | undefined): string {
  if (value === null || value === undefined) return 'N/A';
  const sign = value < 0 ? '−' : '';
  return `${sign}₹${Math.abs(value).toLocaleString('en-IN', { maximumFractionDigits: 1 })} Cr`;
}

export function FinancialTrendCharts({
  quarterlyHistory,
  orderBookAsOf,
  orderBookTotalCr,
  orderBookBreakdown,
  cashFlowComparison,
}: FinancialTrendChartsProps) {
  const maxRevenue = Math.max(
    1,
    ...quarterlyHistory.map((row) => row.revenue_cr ?? 0),
  );

  const cfValues = cashFlowComparison.flatMap((row) => [
    row.pat_cr ?? 0,
    row.operating_cash_flow_cr ?? 0,
  ]);
  const maxAbsCf = Math.max(100, ...cfValues.map((v) => Math.abs(v)));

  return (
    <div className="company-charts-grid">
      {/* 1. Revenue, EBITDA & PAT snapshot bars */}
      {quarterlyHistory.length > 0 && (
        <div className="visual-frame">
          <div className="eyebrow" style={{ marginBottom: '0.35rem' }}>
            Profit &amp; Loss Trend (Consolidated, ₹ Crore)
          </div>
          <h3 style={{ marginTop: 0, marginBottom: '0.75rem', fontSize: '1.05rem' }}>
            Revenue vs. EBITDA &amp; PAT
          </h3>
          <div className="company-bar-list" role="img" aria-label="Consolidated revenue, EBITDA, and net profit bar chart">
            {quarterlyHistory.map((row) => {
              const revW = Math.max(2, ((row.revenue_cr ?? 0) / maxRevenue) * 100);
              const ebitdaW = Math.max(2, ((row.ebitda_cr ?? 0) / maxRevenue) * 100);
              const patW = Math.max(2, ((row.pat_cr ?? 0) / maxRevenue) * 100);
              return (
                <div className="company-bar-group" key={row.period}>
                  <div className="company-bar-group-head">
                    <strong>{row.period}</strong>
                    <span>
                      Margin:{' '}
                      {row.ebitda_margin_pct !== null
                        ? `${row.ebitda_margin_pct.toFixed(1)}%`
                        : 'N/A'}
                    </span>
                  </div>
                  <div className="company-bar-track-row">
                    <span className="company-bar-label">Revenue</span>
                    <div className="company-bar-track">
                      <div
                        className="company-bar-fill fill-revenue"
                        style={{ width: `${revW}%` }}
                      />
                    </div>
                    <span className="company-bar-val">{formatCr(row.revenue_cr)}</span>
                  </div>
                  <div className="company-bar-track-row">
                    <span className="company-bar-label">EBITDA</span>
                    <div className="company-bar-track">
                      <div
                        className="company-bar-fill fill-ebitda"
                        style={{ width: `${ebitdaW}%` }}
                      />
                    </div>
                    <span className="company-bar-val">{formatCr(row.ebitda_cr)}</span>
                  </div>
                  <div className="company-bar-track-row">
                    <span className="company-bar-label">PAT</span>
                    <div className="company-bar-track">
                      <div
                        className="company-bar-fill fill-pat"
                        style={{ width: `${patW}%` }}
                      />
                    </div>
                    <span className="company-bar-val">{formatCr(row.pat_cr)}</span>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="visual-caption">
            <strong>What to notice:</strong> Compare full-year FY26 against individual quarters
            (Q4 FY26, Q2 FY27). Revenue grew sharply, while EBITDA margin moved from 14.2% (FY26)
            to 16.4% (Q2 FY27) depending on project mix.
          </p>
        </div>
      )}

      {/* 2. Order Book Mix Stacked Bar */}
      {orderBookBreakdown.length > 0 && (
        <div className="visual-frame">
          <div className="eyebrow" style={{ marginBottom: '0.35rem' }}>
            Unexecuted Order Book Mix · {orderBookAsOf}
          </div>
          <h3 style={{ marginTop: 0, marginBottom: '0.75rem', fontSize: '1.05rem' }}>
            {orderBookTotalCr !== null
              ? `${formatCr(orderBookTotalCr)} across business verticals`
              : 'Order book breakdown'}
          </h3>
          <div
            className="stacked-mix-bar"
            role="img"
            aria-label="Order book mix stacked bar chart"
          >
            {orderBookBreakdown.map((slice, idx) => (
              <div
                key={slice.segment}
                style={{
                  width: `${slice.share_pct}%`,
                  background: SLICE_COLORS[idx % SLICE_COLORS.length],
                }}
                title={`${slice.segment}: ${slice.share_pct}%`}
              />
            ))}
          </div>
          <div className="stacked-mix-legend">
            {orderBookBreakdown.map((slice, idx) => (
              <div className="stacked-mix-item" key={slice.segment}>
                <span
                  className="stacked-mix-dot"
                  style={{ background: SLICE_COLORS[idx % SLICE_COLORS.length] }}
                  aria-hidden="true"
                />
                <div>
                  <strong>
                    {slice.segment} · {slice.share_pct}%
                  </strong>
                  {slice.note && <small>{slice.note}</small>}
                </div>
              </div>
            ))}
          </div>
          <p className="visual-caption">
            <strong>What to notice:</strong> An order book represents signed future work — not
            revenue already earned or profit already collected.
          </p>
        </div>
      )}

      {/* 3. Profit vs Operating Cash Flow Reality Check */}
      {cashFlowComparison.length > 0 && (
        <div className="visual-frame company-chart-wide">
          <div className="eyebrow" style={{ marginBottom: '0.35rem' }}>
            Cash Conversion Reality Check (Consolidated, ₹ Crore)
          </div>
          <h3 style={{ marginTop: 0, marginBottom: '0.75rem', fontSize: '1.05rem' }}>
            Reported Profit (PAT) vs. Operating Cash Flow (OCF)
          </h3>
          <div className="cf-comparison-grid">
            {cashFlowComparison.map((row) => {
              const patVal = row.pat_cr ?? null;
              const ocfVal = row.operating_cash_flow_cr ?? null;
              const ocfPct = ocfVal !== null ? Math.min(100, (Math.abs(ocfVal) / maxAbsCf) * 100) : 0;
              const patPct = patVal !== null ? Math.min(100, (Math.abs(patVal) / maxAbsCf) * 100) : 0;
              const isNeg = (ocfVal ?? 0) < 0;
              return (
                <div className="cf-period-card" key={row.period}>
                  <strong>{row.period}</strong>
                  <div className="company-bar-track-row">
                    <span className="company-bar-label">PAT</span>
                    <div className="company-bar-track">
                      <div
                        className="company-bar-fill fill-pat"
                        style={{ width: `${patPct}%` }}
                      />
                    </div>
                    <span className="company-bar-val">{formatCr(patVal)}</span>
                  </div>
                  <div className="company-bar-track-row">
                    <span className="company-bar-label">OCF</span>
                    <div className="company-bar-track">
                      <div
                        className={`company-bar-fill ${isNeg ? 'fill-negative' : 'fill-revenue'}`}
                        style={{ width: `${ocfPct}%` }}
                      />
                    </div>
                    <span className={`company-bar-val ${isNeg ? 'is-negative' : ''}`}>
                      {formatCr(ocfVal)}
                    </span>
                  </div>
                  {row.note && <p className="cf-note">{row.note}</p>}
                </div>
              );
            })}
          </div>
          <p className="visual-caption">
            <strong>Why this chart matters most for EPC companies:</strong> Profits can rise while
            cash flow turns negative if rapid project execution ties up money in unbilled work and
            customer receivables. Always check cash collection alongside reported profit.
          </p>
        </div>
      )}
    </div>
  );
}
