import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { AutomotiveLandingPage } from '../pages/AutomotiveLandingPage';

describe('AutomotiveLandingPage', () => {
  it('renders FY26 SIAM highlights, assembly flow, EV vs ICE toggle, components, economics, and sources', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <AutomotiveLandingPage />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole('heading', { level: 1, name: /From Raw Steel to Electric Wheels\./i }),
    ).toBeInTheDocument();
    expect(screen.getAllByText(/46\.43 lakh/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/2\.17 crore/i).length).toBeGreaterThanOrEqual(1);

    // EV vs. ICE toggle
    expect(screen.getByText(/EV: Battery-to-Wheel/i)).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: /Petrol \/ Diesel \(ICE\)/i }));
    expect(screen.getByText(/ICE: Tank-to-Wheel/i)).toBeInTheDocument();

    // Component filter & selection
    await user.click(screen.getByRole('button', { name: /^EV-Specific$/i }));
    await user.click(screen.getByRole('option', { name: /EV Battery Pack & BMS/i }));
    expect(screen.getByText(/Entirely new value pool/i)).toBeInTheDocument();

    // Sources & cross-sector link
    expect(screen.getByText(/SIAM \(India\)/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Energy & Power/i })).toHaveAttribute(
      'href',
      '/sectors/energy-power',
    );

    // ACMA FY26 Trade Balance, China dependency, Rare Earths & Geopolitics
    expect(screen.getAllByText(/₹7\.60L Cr/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/\$24\.0B/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/36%/i).length).toBeGreaterThanOrEqual(1);
    await user.click(screen.getByRole('tab', { name: /China Rare Earth Export Restrictions/i }));
    expect(screen.getByText(/EV traction-motor cost climbs/i)).toBeInTheDocument();
    expect(screen.getByText(/How global forces map to Indian automotive businesses/i)).toBeInTheDocument();

    // Advanced Intel: FX/Financing, Dependency Map, What-If Stress Lab & Timeline
    expect(screen.getByText(/Retail Vehicle Financing & Interest Rates/i)).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: /Motherson \/ Sona Comstar/i }));
    expect(screen.getByText(/US\/EU auto tariffs/i)).toBeInTheDocument();
    expect(screen.getByText(/Test steel, FX, volume & interest-rate shocks interactively/i)).toBeInTheDocument();
    expect(screen.getByText(/Global Semiconductor Shortage Peak/i)).toBeInTheDocument();
  });
});
