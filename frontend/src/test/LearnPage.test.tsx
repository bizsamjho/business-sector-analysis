import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { LearnPage } from '../pages/LearnPage';

describe('LearnPage Structured Curriculum', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('marks lessons complete, answers quiz, and switches tracks', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/learn/business-fundamentals']}>
        <Routes>
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/learn/:trackId" element={<LearnPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole('heading', { name: /What is a business & how does it make money\?/i }),
    ).toBeInTheDocument();

    // Answer quiz correctly
    await user.click(screen.getByRole('button', { name: 'Revenue − Expenses' }));
    expect(screen.getByText(/Correct!/i)).toBeInTheDocument();

    // Mark lesson complete
    await user.click(screen.getByRole('button', { name: /Mark lesson complete/i }));
    expect(screen.getByRole('button', { name: /Marked complete/i })).toBeInTheDocument();

    // Switch to Intermediate track
    await user.click(screen.getByRole('tab', { name: /Financial Fundamentals/i }));
    expect(
      await screen.findByRole('heading', { name: /Gross margin & EBITDA in plain English/i }),
    ).toBeInTheDocument();
  });
});
