import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import { GlossaryPage } from '../pages/GlossaryPage';
import { clearApiCache } from '../services/apiClient';

const mockTerms = {
  items: [
    {
      id: 'working-capital',
      slug: 'working-capital',
      term: 'Working Capital',
      short_label: 'Operating money',
      category: 'Cash & Liquidity',
      simple_explanation: "The money available to run the company's day-to-day operations.",
      detailed_definition: 'Current Assets minus Current Liabilities.',
      why_it_matters: 'Prevents liquidity crunches during growth.',
      example: '',
      formula: 'Current Assets − Current Liabilities',
      related_sectors: ['indian-transformer'],
    },
  ],
  total: 1,
  categories: ['Cash & Liquidity'],
};

describe('GlossaryPage', () => {
  beforeEach(() => {
    clearApiCache();
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve(new Response(JSON.stringify(mockTerms), { status: 200 }))),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('displays plain-language explanation and financial formula', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/glossary']}>
        <AppWrapper />
      </MemoryRouter>,
    );

    expect(await screen.findByText('Working Capital')).toBeInTheDocument();
    expect(screen.getByText(/day-to-day operations/i)).toBeInTheDocument();
    expect(screen.getByText(/Current Assets − Current Liabilities/i)).toBeInTheDocument();

    const search = screen.getByRole('searchbox', { name: /Search glossary terms/i });
    await user.type(search, 'working');
    expect(screen.getByText('Working Capital')).toBeInTheDocument();
  });
});

function AppWrapper() {
  return <GlossaryPage />;
}
