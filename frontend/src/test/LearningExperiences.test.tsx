import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { FollowTheMoney } from '../components/visuals/FollowTheMoney';
import { FollowTheProduct } from '../components/visuals/FollowTheProduct';
import { LearningCheckpoints } from '../components/visuals/LearningCheckpoints';
import { SegmentComparisonTable } from '../components/visuals/SegmentComparisonTable';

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
