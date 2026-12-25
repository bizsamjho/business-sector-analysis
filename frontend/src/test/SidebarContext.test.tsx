import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AppRoutes } from '../App';

describe('Contextual Business Sectors Sidebar', () => {
  it('auto-expands Energy & Power contextual learning topics on /sectors/energy-power', async () => {
    render(
      <MemoryRouter initialEntries={['/sectors/energy-power']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole(
        'heading',
        {
          level: 1,
          name: /How Electricity Powers Every Business & Home/i,
        },
        { timeout: 5000 },
      ),
    ).toBeInTheDocument();

    // Old overlapping nav groups are gone
    expect(screen.queryByRole('link', { name: /^Visual Learning$/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /^Learn$/i })).not.toBeInTheDocument();

    // Contextual topic navigation appears directly under Energy & Power
    expect(
      screen.getByRole('link', { name: 'Overview & Fundamentals' }),
    ).toHaveAttribute('href', '/sectors/energy-power#ep-overview');
    expect(
      screen.getByRole('link', { name: 'Electricity Value Chain' }),
    ).toHaveAttribute('href', '/sectors/energy-power#ep-how-it-works');
    expect(
      screen.getByRole('link', { name: 'Revenue & Cost Economics' }),
    ).toHaveAttribute('href', '/sectors/energy-power#ep-money');
    expect(
      screen.getByRole('link', { name: 'Sub-industries' }),
    ).toHaveAttribute('href', '/sectors/energy-power#ep-sub-industries');
  });
});
