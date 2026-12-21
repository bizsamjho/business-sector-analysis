import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { LearnPage } from '../pages/LearnPage';

describe('Learn Section — Business Knowledge Hub & Articles', () => {
  it('renders the Learn hub with 5 categories, working search, and zero course/gamification labels', async () => {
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
      await screen.findByRole('heading', { name: /Understand the Fundamentals of Business/i }),
    ).toBeInTheDocument();

    expect(screen.getByRole('heading', { name: 'Business Fundamentals' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'How Businesses Work' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Industry Fundamentals' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Business Economics' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Financial Fundamentals' })).toBeInTheDocument();

    // Ensure no course/gamification elements remain
    expect(screen.queryByText(/Beginner/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Developing/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Intermediate/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Mark lesson complete/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/Progress:/i)).not.toBeInTheDocument();

    // Search topics
    const searchInput = screen.getByLabelText(/Search topics and concepts/i);
    await user.type(searchInput, 'EBITDA');
    expect(await screen.findByText(/Gross margin & EBITDA explained simply/i)).toBeInTheDocument();
  });

  it('navigates between knowledge articles with concept visuals and next-topic link', async () => {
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
      await screen.findByRole('heading', { name: /How does a business make money\?/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/How a Business Creates & Captures Value/i)).toBeInTheDocument();
    expect(screen.queryByText(/Mark lesson complete/i)).not.toBeInTheDocument();

    // Follow Next topic link to interactive Revenue & Profit article
    await user.click(screen.getByRole('link', { name: /Next topic/i }));
    expect(
      await screen.findByRole('heading', { name: /Understanding revenue, expenses & profit/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Revenue − Expenses = Profit/i)).toBeInTheDocument();
  });
});
