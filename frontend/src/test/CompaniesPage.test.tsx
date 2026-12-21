import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CompaniesPage } from '../pages/CompaniesPage';
import { clearApiCache } from '../services/apiClient';
import type { CompanySummary } from '../types/company';

const mockCompanies: CompanySummary[] = [
  {
    id: 'techno-electric',
    slug: 'techno-electric',
    name: 'Techno Electric & Engineering Company Limited',
    ticker: 'TECHNOE',
    exchange: 'NSE',
    tagline: 'Power infrastructure EPC, smart metering & data centres.',
    summary: 'Builds high-voltage substations using OEM transformers.',
    ecosystem_role: 'Power T&D EPC Contractor',
    related_sector_slug: 'indian-transformer',
    last_reported_period: 'Q2 FY27',
    last_verified_date: '2026-12-21',
  },
];

describe('CompaniesPage', () => {
  afterEach(() => {
    clearApiCache();
    vi.restoreAllMocks();
  });

  it('renders company directory and filters by search query', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify(mockCompanies), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }),
    );

    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <CompaniesPage />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(
        screen.getByText(/Techno Electric & Engineering Company Limited/i),
      ).toBeInTheDocument();
    });

    const input = screen.getByLabelText(/Search companies/i);
    await user.type(input, 'no-such-ticker');
    expect(screen.getByText(/No company case studies match your search/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Clear search/i }));
    expect(screen.getByRole('link', { name: /Open case study/i })).toHaveAttribute(
      'href',
      '/companies/techno-electric',
    );
  });
});
