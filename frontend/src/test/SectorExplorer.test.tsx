import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { vi } from 'vitest';
import { searchTaxonomy } from '../data/industryTaxonomy';
import { SectorsPage } from '../pages/SectorsPage';
import { clearApiCache } from '../services/apiClient';

const mockCatalog = {
  items: [
    {
      id: 'indian-transformer',
      name: 'Indian Transformer Industry',
      slug: 'indian-transformer',
      summary: 'Transformers adjust voltage across power grids.',
      tagline: 'Grid backbone.',
      macro_sector: 'Industrials',
      canonical_macro_sector: 'Energy & Power',
      parent_sector: 'Capital Goods',
      industry_group: 'Electrical Equipment',
      category: 'Heavy Electrical Equipment',
      region: 'India',
      status: 'published',
      research_type: 'qualitative_field_guide',
      reading_time_minutes: 18,
      last_reviewed_date: '2026-12-21',
      published_date: '2026-12-01',
      tags: ['power-grid'],
      highlights: ['Adjusts voltage'],
      what_it_does: 'Steps voltage up or down.',
      why_it_matters: 'Safe electricity delivery.',
      key_trends: ['Grid expansion'],
    },
  ],
  total: 1,
  offset: 0,
  limit: 50,
  has_more: false,
  categories: ['Heavy Electrical Equipment'],
  regions: ['India'],
  upcoming_sectors: [],
  insights: [],
};

describe('Interactive Sector Classification Explorer', () => {
  beforeEach(() => {
    clearApiCache();
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve(new Response(JSON.stringify(mockCatalog), { status: 200 }))),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('expands hierarchy tree, compares industries, and filters via macro-sector chips', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/sectors']}>
        <SectorsPage />
      </MemoryRouter>,
    );

    expect(await screen.findByText('Interactive Sector Explorer')).toBeInTheDocument();
    expect(screen.getByText('Power Transformers')).toBeInTheDocument();

    // Add Renewable Energy to comparison table
    await user.click(
      screen.getByRole('button', { name: /Add Renewable Energy to comparison/i }),
    );
    expect(screen.getByText('Compare Industries (2/3)')).toBeInTheDocument();

    // Filter using interactive Automotive macro-sector chip
    await user.click(screen.getByRole('button', { name: /^Automotive$/i }));
    expect(await screen.findByText(/Electric Vehicles/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Clear filters/i })).toBeInTheDocument();

    // Clear filters restores full view
    await user.click(screen.getByRole('button', { name: /Clear filters/i }));
    expect(screen.getByRole('button', { name: /Expand all/i })).toBeInTheDocument();

    // Switch to Branch map view
    await user.click(screen.getByRole('button', { name: /Branch map/i }));
    expect(screen.getByText('1. Macro Sector')).toBeInTheDocument();
    expect(screen.getByText('4. Sub-industry & Action')).toBeInTheDocument();
  });

  it('searches taxonomy across macro-sectors, industries, and sub-industries', () => {
    const solarHits = searchTaxonomy('Solar');
    expect(solarHits.some((hit) => hit.name === 'Solar' && hit.level === 'Sub-industry')).toBe(true);

    const nbfcHits = searchTaxonomy('NBFC');
    expect(nbfcHits.some((hit) => hit.name === 'NBFCs' && hit.level === 'Industry')).toBe(true);
  });
});
