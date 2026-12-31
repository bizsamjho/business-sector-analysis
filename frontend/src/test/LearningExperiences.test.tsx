import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, vi } from 'vitest';
import { FundamentalsVisualRouter } from '../components/learn/FundamentalsVisualRouter';
import { FollowTheMoney } from '../components/visuals/FollowTheMoney';
import { FollowTheProduct } from '../components/visuals/FollowTheProduct';
import { LearningCheckpoints } from '../components/visuals/LearningCheckpoints';
import { SegmentComparisonTable } from '../components/visuals/SegmentComparisonTable';

vi.mock('recharts', async (importOriginal) => {
  const charts = await importOriginal<typeof import('recharts')>();
  return {
    ...charts,
    ResponsiveContainer: (props: React.ComponentProps<typeof charts.ResponsiveContainer>) => (
      <charts.ResponsiveContainer {...props} width={640} />
    ),
  };
});

afterEach(() => vi.unstubAllGlobals());

describe('Business Fundamentals interactive visuals', () => {
  it('renders the EBITDA and net loss bars below the zero line', () => {
    const { container } = render(<FundamentalsVisualRouter visualKey="revenue-waterfall" config={{}} />);
    expect(screen.getByRole('slider', { name: /Selling Price/ })).toHaveValue('250');
    expect(screen.getByRole('slider', { name: /Direct COGS/ })).toHaveValue('60');
    expect(screen.getByText('Net: ₹1.09L (7.2%)')).toBeVisible();
    fireEvent.change(screen.getByRole('slider', { name: /Monthly Fixed OpEx/ }), { target: { value: '550000' } });
    fireEvent.change(screen.getByRole('slider', { name: /Selling Price/ }), { target: { value: '180' } });
    const zero = Number(container.querySelector('.recharts-reference-line-line')?.getAttribute('y1'));
    expect(zero).toBeGreaterThan(0);
    for (const className of ['.lv-pnl-ebitda', '.lv-pnl-net-profit']) {
      const bar = container.querySelector(`path${className}`);
      expect(bar).not.toBeNull();
      const start = bar?.getAttribute('d')?.match(/^M [^,]+,(-?[\d.]+)/);
      const height = bar?.getAttribute('d')?.match(/ v (-?[\d.]+)/);
      expect(Number(start?.[1])).toBeCloseTo(zero);
      expect(Number(height?.[1])).toBeGreaterThan(0);
    }
    const amount = screen.getByText('Net: ₹-1.73L (-16.0%)');
    fireEvent.change(screen.getByRole('slider', { name: /Share of Sales Collected/ }), { target: { value: '50' } });
    expect(amount).toBeVisible();
    expect(screen.getAllByText('₹5,40,000')).toHaveLength(2);
  });

  it('posts multiple transactions and preserves the balance equation', async () => {
    const user = userEvent.setup();
    render(<FundamentalsVisualRouter visualKey="balance-builder" config={{ presets: {
      shop: {
        label: 'Shop', summary: 'Illustrative shop.',
        assets: [{ label: 'Inventory', val: 100, color: 'var(--chart-1)' }],
        funding: [{ label: 'Equity', val: 100, color: 'var(--chart-2)' }],
      },
    } }} />);
    const totals = screen.getByRole('status');
    expect(totals).toHaveTextContent('Assets ₹100 = Liabilities + Equity ₹100');
    await user.click(screen.getByRole('button', { name: 'Post a Transaction' }));
    expect(totals).toHaveTextContent('Assets ₹110 = Liabilities + Equity ₹110');
    expect(totals).toHaveTextContent('Inventory and supplier payables both rise.');
    await user.selectOptions(screen.getByRole('combobox', { name: 'Transaction' }), 'profit');
    await user.click(screen.getByRole('button', { name: 'Post a Transaction' }));
    expect(totals).toHaveTextContent('Assets ₹120 = Liabilities + Equity ₹120');
    expect(totals).toHaveTextContent('Cash and equity both rise.');
    await user.click(screen.getByRole('button', { name: 'Reset Transactions' }));
    expect(totals).toHaveTextContent('Assets ₹100 = Liabilities + Equity ₹100');
  });

  it('shows corridor-specific FX and tariff outcomes on the map', async () => {
    const user = userEvent.setup();
    render(<FundamentalsVisualRouter visualKey="global-world-map" config={{ corridors: [
      { id: 'china', label: 'China', type: 'import', goods: 'Electronics', x: 510, y: 135 },
      { id: 'gulf', label: 'Middle East', type: 'import', goods: 'Crude oil', x: 365, y: 175 },
      { id: 'eu', label: 'Europe', type: 'export', goods: 'Medicine', x: 325, y: 95 },
    ] }} />);
    const map = within(screen.getByRole('group', { name: /Interactive world trade map/i }));
    await user.click(screen.getByRole('button', { name: '₹ Weakens' }));
    await user.click(map.getByRole('button', { name: 'Middle East: Higher rupee cost' }));
    expect(screen.getByRole('status')).toHaveTextContent('Fuel buyers pay more rupees');
    await user.click(map.getByRole('button', { name: 'Europe: Higher rupee receipts' }));
    expect(screen.getByRole('status')).toHaveTextContent('Dollar receipts from Europe convert to more rupees');
    await user.click(screen.getByRole('button', { name: 'Tariff Shock' }));
    expect(screen.getByRole('status')).toHaveTextContent('No direct duty change');
    await user.click(map.getByRole('button', { name: 'China: Higher landed cost' }));
    expect(screen.getByRole('status')).toHaveTextContent('duty on selected Chinese components');
  });

  it('keeps visual controls usable without SVG animation when reduced motion is requested', async () => {
    const user = userEvent.setup();
    vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() })));
    const { container } = render(<FundamentalsVisualRouter visualKey="supply-ecosystem" config={{ nodes: [
      { id: 'supplier', title: 'Producer', sub: 'Flour', share: '₹24', role: 'Ships flour.' },
      { id: 'retail', title: 'Retailer', sub: 'Store', share: '₹32', role: 'Stocks groceries.' },
    ] }} />);
    expect(container.querySelector('animateMotion')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Supplier Delay' }));
    expect(screen.getByRole('status')).toHaveTextContent('can leave the store short of stock');
    expect(screen.getByText('Stock runs low')).toBeVisible();
  });

  it('shows a readable fallback for an unknown visual key', () => {
    render(<FundamentalsVisualRouter visualKey="missing" config={{}} />);
    expect(screen.getByText(/interactive visual for this lesson is unavailable/i)).toBeVisible();
  });
});

describe('Reusable Learning & Industry Intelligence Components', () => {
  it('navigates Follow the Product stages with tabs and Prev/Next buttons', async () => {
    const user = userEvent.setup();
    render(
      <FollowTheProduct
        stages={[
          {
            step: 1,
            name: 'Raw Materials',
            short_label: 'Metals & steel',
            what_happens: 'Sourcing CRGO steel and copper.',
            participants: ['Steel mills'],
            inputs_required: ['CRGO'],
            cost_and_quality_drivers: 'Commodity prices.',
            value_created: 'Core efficiency.',
          },
          {
            step: 2,
            name: 'Testing',
            short_label: 'Routine & type',
            what_happens: 'Factory dielectric tests.',
            participants: ['Test labs'],
            inputs_required: ['IS 1180'],
            cost_and_quality_drivers: 'Lab capacity.',
            value_created: 'Utility acceptance.',
          },
        ]}
      />,
    );

    expect(screen.getByText('Sourcing CRGO steel and copper.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Next product stage/i }));
    expect(screen.getByText('Factory dielectric tests.')).toBeInTheDocument();
  });

  it('switches Follow the Money commercial participants', async () => {
    const user = userEvent.setup();
    render(
      <FollowTheMoney
        data={{
          overview: 'Money flows vary by order type.',
          commercial_note: 'Industry-specific structure.',
          participants: [
            {
              id: 'oems',
              role: 'Core Maker',
              short_title: 'Transformer OEMs',
              sells_to: 'Utilities',
              provides: 'Tested units',
              paid_by: 'Utilities',
              revenue_drivers: 'Order book',
              profitability_drivers: 'PVC clauses',
              major_costs_and_risks: 'Metal swings',
            },
            {
              id: 'services',
              role: 'Aftermarket',
              short_title: 'Service Providers',
              sells_to: 'Asset owners',
              provides: 'DGA testing',
              paid_by: 'Utilities',
              revenue_drivers: 'Fleet age',
              profitability_drivers: 'Technician utilization',
              major_costs_and_risks: 'Skilled labour',
            },
          ],
        }}
      />,
    );

    expect(screen.getByText('PVC clauses')).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: /Service Providers/i }));
    expect(screen.getByText('DGA testing')).toBeInTheDocument();
  });

  it('toggles Segment Comparison columns while enforcing at least 2 columns', async () => {
    const user = userEvent.setup();
    render(
      <SegmentComparisonTable
        rows={[
          {
            id: 'power',
            name: 'Power Transformers',
            applications: 'Substations',
            typical_customers: 'Utilities',
            manufacturing_complexity: 'Very High',
            capital_requirements: 'Very High',
            technical_capabilities: 'Deep',
            testing_infrastructure: 'Impulse labs',
            customer_approvals: 'Multi-year',
            working_capital: 'High',
            new_entrant_opportunities: 'Low',
          },
          {
            id: 'dist',
            name: 'Distribution Transformers',
            applications: 'Neighbourhoods',
            typical_customers: 'DISCOMs',
            manufacturing_complexity: 'Moderate',
            capital_requirements: 'Moderate',
            technical_capabilities: 'BIS norms',
            testing_infrastructure: 'Routine bench',
            customer_approvals: 'BIS/BEE',
            working_capital: 'Medium',
            new_entrant_opportunities: 'Regional',
          },
          {
            id: 'inst',
            name: 'Instrument Transformers',
            applications: 'Metering',
            typical_customers: 'Switchgear OEMs',
            manufacturing_complexity: 'Moderate',
            capital_requirements: 'Moderate',
            technical_capabilities: 'Calibration',
            testing_infrastructure: 'Accuracy lab',
            customer_approvals: 'OEM',
            working_capital: 'Moderate',
            new_entrant_opportunities: 'Sensors',
          },
        ]}
      />,
    );

    await user.click(screen.getByRole('button', { name: 'Instrument' }));
    expect(screen.queryByRole('columnheader', { name: 'Instrument Transformers' })).not.toBeInTheDocument();
    // Attempt to remove one more (leaving 2 -> allowed blocked)
    await user.click(screen.getByRole('button', { name: 'Power' }));
    expect(screen.getByRole('columnheader', { name: 'Power Transformers' })).toBeInTheDocument();
  });

  it('scores optional Learning Checkpoints and reveals explanations', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <LearningCheckpoints
          items={[
            {
              id: 'q1',
              question: 'Can a transformer generate electricity?',
              options: ['Yes', 'No'],
              correct_index: 1,
              explanation: 'It only changes voltage levels.',
              related_term_slug: 'step-up-step-down',
            },
          ]}
        />
      </MemoryRouter>,
    );

    await user.click(screen.getByRole('button', { name: 'No' }));
    expect(screen.getByText(/Correct!/i)).toBeInTheDocument();
    expect(screen.getByText(/It only changes voltage levels\./i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Glossary/i })).toBeInTheDocument();
  });
});
