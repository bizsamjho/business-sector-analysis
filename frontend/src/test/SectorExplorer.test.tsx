import { render, screen, within } from '@testing-library/react';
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

describe('Industry Explorer UI/UX', () => {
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

  it('switches sectors via TopSectorNav, keeps detail panel in sync, toggles filters and optional compare', async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/sectors']}>
        <SectorsPage />
      </MemoryRouter>,
    );

    const sectorNav = await screen.findByRole('navigation', { name: /Sector navigation/i });
    expect(within(sectorNav).getByRole('button', { name: /Energy & Power/i })).toBeInTheDocument();
    expect(within(sectorNav).getByRole('button', { name: /Industrials/i })).toBeInTheDocument();
    expect(within(sectorNav).getByRole('button', { name: /Automotive/i })).toBeInTheDocument();
    expect(within(sectorNav).getByRole('button', { name: /Banking & Finance/i })).toBeInTheDocument();
    expect(within(sectorNav).getByRole('button', { name: /Pharmaceuticals/i })).toBeInTheDocument();
    expect(within(sectorNav).getByRole('button', { name: /Technology/i })).toBeInTheDocument();

    // Comparison table is hidden by default until user adds an industry
    expect(screen.queryByRole('heading', { name: /Compare Industries/i })).not.toBeInTheDocument();

    // Collapsible advanced filters toggle
    expect(screen.queryByLabelText(/Filter by business activity/i)).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Filters/i }));
    expect(screen.getByLabelText(/Filter by business activity/i)).toBeInTheDocument();

    // Switch to Automotive via top sector bar — heading AND detail panel sync immediately
    await user.click(within(sectorNav).getByRole('button', { name: /Automotive/i }));
    expect(await screen.findByRole('heading', { level: 1, name: 'Automotive' })).toBeInTheDocument();
    expect(
      screen.getByRole('complementary', { name: /Details for Passenger & Commercial Vehicles/i }),
    ).toBeInTheDocument();

    // Add Electric Vehicles to optional comparison -> reveals table cleanly
    await user.click(
      screen.getByRole('button', { name: /Add Electric Vehicles to comparison/i }),
    );
    expect(screen.getByRole('heading', { name: /Compare Industries \(1\/3\)/i })).toBeInTheDocument();

    // Return to All Sectors & verify Map toggle
    await user.click(within(sectorNav).getByRole('button', { name: /All Sectors/i }));
    await user.click(screen.getByRole('button', { name: /^Map$/i }));
    expect(screen.getByText('1. Macro Sector')).toBeInTheDocument();
    expect(screen.getByText('4. Sub-industry')).toBeInTheDocument();
  });

  it('searches taxonomy across macro-sectors, industries, and sub-industries', () => {
    const solarHits = searchTaxonomy('Solar');
    expect(solarHits.some((hit) => hit.name === 'Solar' && hit.level === 'Sub-industry')).toBe(true);

    const nbfcHits = searchTaxonomy('NBFC');
    expect(nbfcHits.some((hit) => hit.name === 'NBFCs' && hit.level === 'Industry')).toBe(true);
  });
});
