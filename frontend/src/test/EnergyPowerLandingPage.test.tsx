import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { EnergyPowerLandingPage } from '../pages/EnergyPowerLandingPage';

describe('EnergyPowerLandingPage', () => {
  it('renders hero, interactive 4-stage flow, 8 segments, money pillars, drivers, and learning toggle', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <EnergyPowerLandingPage />
      </MemoryRouter>,
    );

    // 1. Hero
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /How Electricity Powers Every Business & Home/i,
      }),
    ).toBeInTheDocument();

    // 2. Interactive 4-stage flow switching
    expect(screen.getByRole('tabpanel', { name: /Generation stage details/i })).toBeInTheDocument();
    const stageList = screen.getByRole('tablist', { name: /Electricity value-chain stages/i });
    await user.click(within(stageList).getByRole('tab', { name: /Transmission/i }));
    expect(
      await screen.findByRole('tabpanel', { name: /Transmission stage details/i }),
    ).toBeInTheDocument();

    // 3. 8 segments + filtering + selection
    await user.click(screen.getByRole('button', { name: /Equipment \(1\)/i }));
    expect(screen.getByRole('button', { name: /Power Equipment/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Power Equipment/i }));
    expect(
      await screen.findByRole('link', { name: /Open Transformer Deep Dive/i }),
    ).toHaveAttribute('href', '/sectors/indian-transformer');

    // 4. Follow the Money pillars + illustrative chart model toggle
    await user.click(screen.getByRole('button', { name: /Working Capital/i }));
    expect(screen.getByText(/Paying grocery bills on day 1/i)).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: /Solar IPP/i }));
    expect(screen.getByText(/zero fuel cost creates very high EBITDA margin/i)).toBeInTheDocument();

    // 5. Industry Drivers
    await user.click(screen.getByRole('button', { name: /Renewable Adoption/i }));
    expect(screen.getByText(/old inflexible thermal plants/i)).toBeInTheDocument();

    // 6. Beginner ↔ Analyst toggle
    expect(screen.getByText(/Unlike shoes or rice/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Analyst View/i }));
    expect(screen.getByText(/Grid frequency \(50 Hz in India\)/i)).toBeInTheDocument();
  });
});
