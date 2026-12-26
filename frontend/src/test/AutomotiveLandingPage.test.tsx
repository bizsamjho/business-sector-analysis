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
  });
});
