import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { EnergyPowerLandingPage } from '../pages/EnergyPowerLandingPage';

describe('EnergyPowerLandingPage', () => {
  it('renders cinematic hero, 6-stage interactive flow, generation tech, 8 segments, money pillars, and learning toggle', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter>
        <EnergyPowerLandingPage />
      </MemoryRouter>,
    );

    // 1. Immersive Hero
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /Behind Every Switch Is an Entire Industry\./i,
      }),
    ).toBeInTheDocument();

    // 2. Interactive 6-stage connected Electricity Journey Map
    expect(screen.getByRole('tabpanel', { name: /Generation stage details/i })).toBeInTheDocument();
    const stageList = screen.getByRole('tablist', { name: /Electricity journey stages/i });
    await user.click(within(stageList).getByRole('tab', { name: /Substations/i }));
    expect(
      await screen.findByRole('tabpanel', { name: /Substations stage details/i }),
    ).toBeInTheDocument();

    // 3. Generation Technologies 4-panel showcase
    expect(screen.getByRole('heading', { name: /Four ways to turn nature into electricity/i })).toBeInTheDocument();
    expect(screen.getByText(/24×7 Baseload Anchor/i)).toBeInTheDocument();
    expect(screen.getByText(/Fastest Clean Growth/i)).toBeInTheDocument();

    // 4. Preserved 8 Core Segments + filtering + selection
    await user.click(screen.getByRole('button', { name: /Equipment \(1\)/i }));
    expect(screen.getByRole('button', { name: /Power Equipment/i })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Power Equipment/i }));
    expect(
      await screen.findByRole('link', { name: /Open Transformer Deep Dive/i }),
    ).toHaveAttribute('href', '/sectors/indian-transformer');

    // 5. Follow the Money pillars + illustrative chart model toggle
    await user.click(screen.getByRole('button', { name: /Working Capital/i }));
    expect(screen.getByText(/Paying grocery bills on day 1/i)).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: /Solar IPP/i }));
    expect(screen.getByText(/zero fuel cost creates very high EBITDA margin/i)).toBeInTheDocument();

    // 6. Unified Learning Journey (plain-language + expandable analyst insight)
    expect(screen.getByText(/Unlike shoes or rice/i)).toBeInTheDocument();
    expect(screen.getByText(/Grid frequency \(50 Hz in India\)/i)).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Beginner View/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Analyst View/i })).not.toBeInTheDocument();

    // 7. Verified India Capacity Snapshot (Nov 30, 2026)
    expect(screen.getAllByText(/569\.35 GW/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/318\.48 GW/i).length).toBeGreaterThanOrEqual(1);

    // 8. Pricing / PPAs switcher
    await user.click(screen.getByRole('tab', { name: /IEX \/ Spot Market/i }));
    expect(screen.getByText(/Market Clearing Price \(MCP\)/i)).toBeInTheDocument();

    // 9. Analyst Playbook switcher
    await user.click(screen.getByRole('tab', { name: /Renewable IPP/i }));
    expect(screen.getByText(/CUF \(Capacity Utilisation\)/i)).toBeInTheDocument();

    // 10. Official Sources & API Availability Matrix
    expect(screen.getByText(/World Bank Indicators API v2/i)).toBeInTheDocument();
    expect(screen.getByText(/Ember Data API \(v1\)/i)).toBeInTheDocument();

    // 11. Equipment & Emerging Tech Explorer
    await user.click(screen.getByRole('option', { name: /Battery Storage/i }));
    expect(screen.getByText(/LFP battery packs/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Green Hydrogen/i })).toBeInTheDocument();

    // 12. Interactive Metrics Decoder & Plant Simulator
    await user.click(screen.getByRole('tab', { name: /AT&C/i }));
    expect(screen.getByText(/never gets turned into collected cash/i)).toBeInTheDocument();
    expect(screen.getByText(/Illustrative Plant Revenue Simulator/i)).toBeInTheDocument();

    // 13. Global Trade, Commodity Impact, Geopolitical Shocks & Exposure Matrix
    expect(screen.getAllByText(/88\.7%/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/230 vs 49 GW/i).length).toBeGreaterThanOrEqual(1);
    await user.click(screen.getByRole('tab', { name: /Middle East \/ Crude Supply Disruption/i }));
    expect(screen.getByText(/India imports 88\.7% of crude/i)).toBeInTheDocument();
    expect(screen.getByText(/How global commodities & trade hit Indian power businesses/i)).toBeInTheDocument();

    // 14. Advanced Intel: FX/Financing, Dependency Map, What-If Stress Lab & Timeline
    expect(screen.getByText(/USD\/INR Import Bill Exposure/i)).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: /Solar Module \/ Cell Makers/i }));
    expect(screen.getByText(/ALMM cell deadlines/i)).toBeInTheDocument();
    expect(screen.getByText(/Test commodity, FX, demand & rate shocks interactively/i)).toBeInTheDocument();
    expect(screen.getByText(/India Crosses 318\.48 GW Non-Fossil Capacity/i)).toBeInTheDocument();
  }, 10000);
});
