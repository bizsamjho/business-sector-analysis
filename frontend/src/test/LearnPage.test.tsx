import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { LearnPage } from '../pages/LearnPage';

describe('Business Fundamentals — Redesigned Visual Learning Experience', () => {
  it('renders the Learn hub with 4 module groups, working search, and zero gamification labels', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/learn']}>
        <Routes>
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/learn/:trackId" element={<LearnPage />} />
          <Route path="/learn/:trackId/:topicId" element={<LearnPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole('heading', { name: /^Business Fundamentals$/i }),
    ).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'How Businesses Work' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Costs, Profits & Money' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Markets & Strategy' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Trade, Capital & Returns' })).toBeInTheDocument();

    expect(screen.queryByText(/Mark lesson complete/i)).not.toBeInTheDocument();

    const searchInput = screen.getByLabelText(/Search topics and concepts/i);
    await user.type(searchInput, 'CAPEX');
    expect(await screen.findByText(/CAPEX vs\. OPEX/i)).toBeInTheDocument();
  });

  it('supports persistent 13-topic sidebar, interactive diagrams, and Previous/Next navigation', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/learn/business-fundamentals/how-a-business-makes-money']}>
        <Routes>
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/learn/:trackId" element={<LearnPage />} />
          <Route path="/learn/:trackId/:topicId" element={<LearnPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole('heading', { name: /How Businesses Work & Create Value/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('Topic 01 of 13')).toBeInTheDocument();
    expect(screen.getByText('13 Visual Topics')).toBeInTheDocument();

    // Active topic highlighted in left sidebar
    const firstLink = screen.getByRole('link', { name: /01.*Creating Value/i });
    expect(firstLink).toHaveAttribute('aria-current', 'page');

    // Interactive ProcessFlowDiagram stage switch
    await user.click(screen.getByRole('tab', { name: /Sales Revenue/i }));
    expect(await screen.findByRole('heading', { name: /5\. Sales Revenue/i })).toBeInTheDocument();

    // Next topic navigation -> Topic 02
    await user.click(screen.getByRole('link', { name: /Next topic/i }));
    expect(
      await screen.findByRole('heading', { name: /Suppliers, Manufacturers, Distributors & Customers/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('Topic 02 of 13')).toBeInTheDocument();

    // Jump directly via sidebar -> Topic 07 (Assets, Liabilities & Equity)
    await user.click(screen.getByRole('link', { name: /07.*Balance Sheet/i }));
    expect(
      await screen.findByRole('heading', { name: /Assets, Liabilities & Equity/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('Topic 07 of 13')).toBeInTheDocument();

    // Previous topic button works
    expect(screen.getByRole('link', { name: /Previous topic/i })).toBeInTheDocument();
  });
});
