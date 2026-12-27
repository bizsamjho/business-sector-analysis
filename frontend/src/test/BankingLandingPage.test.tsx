import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { BankingLandingPage } from '../pages/BankingLandingPage';

describe('BankingLandingPage', () => {
  it('renders verified RBI data, interactive bank visuals, metrics decoder, and sources', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <BankingLandingPage />
      </MemoryRouter>,
    );

    // Hero headline
    expect(screen.getByRole('heading', { name: /Where Money Moves/i })).toBeInTheDocument();

    // Verified RBI Dec 2026 Repo Rate & Mar 2026 FSR GNPA
    expect(screen.getAllByText('6.00%').length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText('1.8%').length).toBeGreaterThanOrEqual(1);

    // Interactive ₹100 bank profit simulator
    expect(screen.getByText(/Interactive Bank Profit Simulator/i)).toBeInTheDocument();

    // Interactive RBI transmission chain toggle
    await user.click(screen.getByRole('tab', { name: /Rate Cut/i }));
    expect(screen.getByText(/RBI Cuts Repo Rate/i)).toBeInTheDocument();

    // Interactive NPA lifecycle stage click
    await user.click(screen.getByRole('button', { name: /SMA-0 \/ 1 \/ 2/i }));
    expect(screen.getByText(/Active stage \(SMA-0 \/ 1 \/ 2\):/i)).toBeInTheDocument();

    // Metrics decoder includes Price-to-Book
    expect(screen.getByText(/Price-to-Book Ratio/i)).toBeInTheDocument();

    // Verified sources & API matrix
    expect(screen.getByText('RBI DBIE')).toBeInTheDocument();
    expect(screen.getByText('FRED (St. Louis Fed)')).toBeInTheDocument();
    expect(screen.getByText('ECB Data Portal')).toBeInTheDocument();
    expect(screen.getByText('BIS Data Portal')).toBeInTheDocument();
  });
});
