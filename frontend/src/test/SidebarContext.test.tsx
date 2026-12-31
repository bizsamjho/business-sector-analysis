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
          name: /Behind Every Switch Is an Entire Industry\./i,
        },
        { timeout: 9000 },
      ),
    ).toBeInTheDocument();

    // Keep the global course link without the old overlapping visual navigation.
    expect(screen.queryByRole('link', { name: /^Visual Learning$/i })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /^Learn$/i })).toHaveAttribute('href', '/learn');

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
  }, 10000);

  it('auto-expands Banking & Finance contextual topic links matching real section IDs', async () => {
    render(
      <MemoryRouter initialEntries={['/sectors/banking-finance']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole(
        'heading',
        { level: 1, name: /Where Money Moves/i },
        { timeout: 9000 },
      ),
    ).toBeInTheDocument();

    // Banking & Finance is marked active (published) and shows its own contextual topics
    const bankingNavLink = screen.getByRole('link', { name: 'Banking & Finance' });
    expect(bankingNavLink).toHaveAttribute('aria-current', 'page');

    const expectedTopics = [
      ['Overview & RBI Rates', 'bank-overview'],
      ['Interactive Ecosystem Map', 'bank-ecosystem'],
      ['Balance Sheet X-Ray', 'bank-balance-sheet'],
      ['Money Flow & Profit Lab', 'bank-money'],
      ['RBI Rate Simulator', 'bank-rbi'],
      ['NPA & Stress Simulator', 'bank-npa'],
      ['Banking Pulse Charts', 'bank-pulse'],
      ['Sector Credit Exposure', 'bank-credit'],
      ['Global Dependency Map', 'bank-global'],
      ['9-Bank FY26 Studio', 'bank-companies'],
      ['Timeline & Sources', 'bank-timeline'],
    ];

    for (const [label, id] of expectedTopics) {
      expect(screen.getByRole('link', { name: label })).toHaveAttribute(
        'href',
        `/sectors/banking-finance#${id}`,
      );
      expect(document.getElementById(id)).not.toBeNull();
    }

    // Energy & Power topics must not leak into Banking
    expect(
      screen.queryByRole('link', { name: 'Electricity Value Chain' }),
    ).not.toBeInTheDocument();
  }, 10000);
});
