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

  it('renders interactive ecosystem map, balance sheet X-ray, simulators, charts, global map, and 9-bank studio', async () => {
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

    // 1. Interactive Ecosystem Map
    await user.click(screen.getAllByRole('button', { name: 'NBFCs' })[0]);
    expect(screen.getByText(/Cannot accept CASA deposits/i)).toBeInTheDocument();

    // 2. Interactive Balance Sheet X-Ray
    await user.click(screen.getAllByRole('tab', { name: 'SFB' })[0]);
    expect(screen.getByText(/Small Finance Bank \(Illustrative\): Sources of Funds/i)).toBeInTheDocument();

    // 3. Animated ₹100 profit pipeline & simulator
    expect(screen.getByText(/Interactive Bank Profit Simulator/i)).toBeInTheDocument();

    // 4. Interactive RBI Repo-Rate Slider preset
    await user.click(screen.getByRole('tab', { name: /Rate Cut \(5\.25%\)/i }));
    expect(screen.getByText(/-75 bps easing cycle/i)).toBeInTheDocument();

    // 5. NPA Lifecycle stage click + stress slider
    await user.click(screen.getByRole('button', { name: /SMA-0 \/ 1 \/ 2/i }));
    expect(screen.getByText(/Active stage \(SMA-0 \/ 1 \/ 2\):/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Simulate GNPA Stress Ratio/i)).toBeInTheDocument();

    // 6. Banking Pulse dashboard & live API strip
    await user.click(screen.getByRole('tab', { name: /Repo vs\. 10Y G-Sec/i }));
    expect(screen.getByText(/RBI MPC statements & FBIL/i)).toBeInTheDocument();
    expect(await screen.findByText('52.4')).toBeInTheDocument();

    // 7. Credit exposure explorer
    await user.click(screen.getByRole('button', { name: 'MSME' }));
    expect(screen.getByText(/Working-capital squeezes/i)).toBeInTheDocument();

    // 8. Global Financial Dependency Map
    await user.click(screen.getByRole('button', { name: /Gulf & Energy/i }));
    expect(screen.getByText(/Crude spike or shipping shock/i)).toBeInTheDocument();

    // 9. 9-bank comparison studio switching to SBI
    await user.click(screen.getByRole('button', { name: /State Bank of India/i }));
    expect(screen.getByText(/SBIN · Standalone · FY26/i)).toBeInTheDocument();

    // Sources & API provenance
    expect(screen.getByText('RBI DBIE')).toBeInTheDocument();
    expect(screen.getByText('FRED (St. Louis Fed)')).toBeInTheDocument();
    expect(screen.getByText('BIS Data Portal')).toBeInTheDocument();
  }, 10000);
});
