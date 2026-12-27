import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import {
  BankingEcosystemMap,
  BankingHeroVisual,
  GlobalFinancialLinkMap,
} from '../components/sectors/BankingInteractiveMaps';

describe('DirectionalFlow & Banking directional diagrams', () => {
  it('renders unique SVG marker IDs across multiple diagrams on the same page', () => {
    const { container } = render(
      <div>
        <BankingHeroVisual />
        <BankingEcosystemMap />
        <GlobalFinancialLinkMap />
      </div>,
    );

    const markers = Array.from(container.querySelectorAll('marker[id]'));
    const ids = markers.map((m) => m.id);
    expect(ids.length).toBeGreaterThanOrEqual(15); // 5 markers × 3 diagrams
    expect(new Set(ids).size).toBe(ids.length); // 100% unique!
  });

  it('shows distinct directional edges and separates incoming vs outgoing flows on selection', async () => {
    const user = userEvent.setup();
    const { container } = render(<BankingEcosystemMap />);

    // Two-way relationship between Households & Banks uses two separate edges
    expect(container.querySelector('[data-from="households"][data-to="banks"]')).not.toBeNull();
    expect(container.querySelector('[data-from="banks"][data-to="households"]')).not.toBeNull();
    expect(container.querySelector('[data-from="rbi"][data-to="banks"]')).not.toBeNull();
    expect(container.querySelector('[data-from="banks"][data-to="rbi"]')).not.toBeNull();

    // Selecting NBFCs separates incoming (1 from Banks) vs outgoing (1 to Households)
    await user.click(screen.getByRole('button', { name: 'NBFCs' }));
    const incSection = screen.getByLabelText('Incoming flows to NBFCs');
    const outSection = screen.getByLabelText('Outgoing flows from NBFCs');
    expect(incSection).toHaveTextContent('Commercial Banks');
    expect(incSection).toHaveTextContent('Wholesale Funding');
    expect(outSection).toHaveTextContent('Households');
    expect(outSection).toHaveTextContent('Auto & Gold Loans');

    // Clicking a counterparty row jumps smoothly to that participant
    await user.click(screen.getByRole('button', { name: /Households.*Auto & Gold Loans/i }));
    expect(screen.getByLabelText('Incoming flows to Households')).toBeInTheDocument();
  });
});
