import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BankingLandingPage } from '../pages/BankingLandingPage';

describe('BankingLandingPage', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          fetch_status: 'fallback',
          cached: false,
          metrics: [
            {
              id: 'india-private-credit-gdp',
              label: 'Domestic Credit to Private Sector',
              value: 52.4,
              unit: '% of GDP',
              data_period: '2024',
              source_name: 'World Bank Indicators API v2',
              status: 'live',
            },
          ],
        }),
      }),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders verified RBI data, Banking Pulse, credit exposure, 9-bank dossier, global risks, and sources', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <BankingLandingPage />
      </MemoryRouter>,
    );

    // Hero & verified RBI / FSR figures
    expect(screen.getByRole('heading', { name: /Where Money Moves/i })).toBeInTheDocument();
    expect(screen.getAllByText('6.00%').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('1.8%').length).toBeGreaterThanOrEqual(1);

    // Banking Pulse dashboard tabs
    expect(screen.getByRole('heading', { name: /Banking Pulse Dashboard/i })).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: /Repo vs\. 10Y G-Sec/i }));
    expect(screen.getByText(/RBI MPC statements & FBIL/i)).toBeInTheDocument();

    // Live API strip resolves cleanly
    expect(await screen.findByText('52.4')).toBeInTheDocument();

    // Interactive ₹100 bank profit simulator
    expect(screen.getByText(/Interactive Bank Profit Simulator/i)).toBeInTheDocument();

    // Credit exposure explorer
    await user.click(screen.getByRole('button', { name: 'MSME' }));
    expect(screen.getByText(/Working-capital squeezes/i)).toBeInTheDocument();

    // Interactive RBI transmission chain toggle
    await user.click(screen.getByRole('tab', { name: /Rate Cut/i }));
    expect(screen.getByText(/RBI Cuts Repo Rate/i)).toBeInTheDocument();

    // Interactive NPA lifecycle stage click
    await user.click(screen.getByRole('button', { name: /SMA-0 \/ 1 \/ 2/i }));
    expect(screen.getByText(/Active stage \(SMA-0 \/ 1 \/ 2\):/i)).toBeInTheDocument();

    // 9-bank comparison studio switching to SBI
    await user.click(screen.getByRole('button', { name: /State Bank of India/i }));
    expect(screen.getByText(/SBIN · Standalone · FY26/i)).toBeInTheDocument();

    // Global drivers & metrics decoder
    expect(screen.getByText(/USD\/INR Exchange Rate/i)).toBeInTheDocument();
    expect(screen.getByText(/Price-to-Book Ratio/i)).toBeInTheDocument();

    // Verified sources & API matrix
    expect(screen.getByText('RBI DBIE')).toBeInTheDocument();
    expect(screen.getByText('FRED (St. Louis Fed)')).toBeInTheDocument();
    expect(screen.getByText('BIS Data Portal')).toBeInTheDocument();
  });
});
