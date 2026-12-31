import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import { AppRoutes } from '../App';
import { clearApiCache } from '../services/apiClient';

const mockCatalog = {
  items: [
    {
      id: 'indian-transformer',
      name: 'Indian Transformer Sector',
      slug: 'indian-transformer',
      summary: 'Transformers move electrical energy between voltage levels.',
      tagline: 'Grid backbone.',
      category: 'Power & Electrical Equipment',
      region: 'India',
      status: 'published',
      research_type: 'qualitative_field_guide',
      reading_time_minutes: 12,
      last_reviewed_date: '2026-12-20',
      published_date: '2026-12-01',
      tags: ['power-grid', 'transmission'],
      highlights: ['Does not generate electricity — adjusts voltage.'],
      what_it_does: 'Steps voltage up or down.',
      why_it_matters: 'Enables safe power delivery.',
      key_trends: ['Grid expansion'],
    },
  ],
  total: 1,
  offset: 0,
  limit: 6,
  has_more: false,
  categories: ['Power & Electrical Equipment'],
  regions: ['India'],
  upcoming_sectors: [
    {
      id: 'indian-automotive',
      name: 'Automotive',
      category: 'Mobility',
      region: 'India',
      summary: 'Planned automotive sector guide.',
      status: 'planned',
    },
  ],
  insights: [
    {
      id: 'ins-1',
      title: 'Transformers enable delivery',
      summary: 'Demand follows grid expansion.',
      section_anchor: 'how-it-works',
      audience: 'beginner',
      claim_type: 'fact',
    },
  ],
};

const mockGlossary = {
  items: [
    {
      id: 'ebitda',
      slug: 'ebitda',
      term: 'EBITDA',
      short_label: 'Core operating earnings',
      category: 'Profitability',
      simple_explanation: 'What the business earns from its operations.',
      detailed_definition: 'Earnings before interest, taxes, depreciation, and amortisation.',
      why_it_matters: 'Compares operating profitability.',
      example: 'Hypothetical example.',
      formula: 'EBIT + D + A',
      related_sectors: ['indian-transformer'],
    },
  ],
  total: 1,
  categories: ['Profitability'],
};

describe('BizSamjho app navigation and home experience', () => {
  beforeEach(() => {
    clearApiCache();
    window.localStorage.removeItem('bizsamjho_learning_progress_v1');
    vi.stubGlobal(
      'fetch',
      vi.fn((input: RequestInfo | URL) => {
        const url = String(input);
        if (url.includes('/api/sectors/catalog')) {
          return Promise.resolve(new Response(JSON.stringify(mockCatalog), { status: 200 }));
        }
        if (url.includes('/api/sectors')) {
          return Promise.resolve(new Response(JSON.stringify(mockCatalog.items), { status: 200 }));
        }
        if (url.includes('/api/companies')) {
          return Promise.resolve(new Response(JSON.stringify([]), { status: 200 }));
        }
        if (url.includes('/api/glossary')) {
          return Promise.resolve(new Response(JSON.stringify(mockGlossary), { status: 200 }));
        }
        return Promise.resolve(new Response(JSON.stringify({ detail: 'Not found' }), { status: 404 }));
      }),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders minimal business learning home with sidebar, start learning, and theme toggle', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole('heading', {
        level: 1,
        name: /Understand How Businesses Really Work\./i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/New to Business\? Start Here\./i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Start Learning/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Start Learning/i })).toHaveAttribute('href', '/learn');
    expect(screen.getByRole('link', { name: 'Learn' })).toHaveAttribute('href', '/learn');
    expect(screen.getAllByText('Energy & Power').length).toBeGreaterThanOrEqual(1);
    expect(screen.queryByText(/Flagship guide/i)).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Business Sectors/i })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Visual Learning/i })).not.toBeInTheDocument();

    // Theme selector allows choosing Light and Dark explicitly
    const lightBtn = screen.getByRole('button', { name: /^Light$/i });
    const darkBtn = screen.getByRole('button', { name: /^Dark$/i });
    expect(darkBtn).toHaveAttribute('aria-pressed', 'true');
    await user.click(lightBtn);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(lightBtn).toHaveAttribute('aria-pressed', 'true');
    await user.click(darkBtn);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

    // Sidebar collapse works
    const collapseBtn = screen.getByRole('button', { name: /Collapse sidebar/i });
    await user.click(collapseBtn);
    expect(screen.getByRole('button', { name: /Expand sidebar/i })).toBeInTheDocument();
  });

  it('opens search overlay and displays sector & glossary results', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    const searchBtn = await screen.findByRole('button', {
      name: /Search industries, companies, and glossary/i,
    });
    await user.click(searchBtn);

    const dialog = await screen.findByRole('dialog', { name: /Search BizSamjho/i });
    expect(dialog).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getAllByText('Indian Transformer Sector').length).toBeGreaterThanOrEqual(1);
    });
    const search = screen.getByRole('searchbox', { name: /learning lessons/i });
    await user.type(search, 'grocery');
    expect(await screen.findByText('Learning lessons are temporarily unavailable.')).toBeInTheDocument();
    expect(screen.getAllByText('Indian Transformer Sector').length).toBeGreaterThanOrEqual(1);
  });

  it('links the Home CTA to the last visited lesson when progress is saved', async () => {
    window.localStorage.setItem('bizsamjho_learning_progress_v1', JSON.stringify({
      completedSlugs: [],
      lastVisitedSlug: 'suppliers-and-customers',
    }));
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>,
    );
    expect(await screen.findByRole('link', { name: 'Resume Learning' })).toHaveAttribute(
      'href',
      '/learn/business-fundamentals/suppliers-and-customers',
    );
  });

  it('renders 404 page for unknown routes', async () => {
    render(
      <MemoryRouter initialEntries={['/does-not-exist']}>
        <AppRoutes />
      </MemoryRouter>,
    );

    expect(await screen.findByText(/couldn’t find that page/i)).toBeInTheDocument();
  });
});
