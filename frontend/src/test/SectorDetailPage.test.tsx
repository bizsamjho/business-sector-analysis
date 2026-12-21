import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { vi } from 'vitest';
import { SectorDetailPage } from '../pages/SectorDetailPage';
import { clearApiCache } from '../services/apiClient';

const mockDetail = {
  id: 'indian-transformer',
  name: 'Indian Transformer Industry',
  slug: 'indian-transformer',
  summary: 'Transformers adjust voltage across power grids.',
  tagline: 'Grid backbone.',
  macro_sector: 'Industrials',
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
  analysis: {
    how_it_works: 'Uses electromagnetic induction.',
    revenue_model: 'Supplies utilities through tenders.',
    costs: ['Copper'],
    growth_drivers: ['Grid capex'],
    risks: ['Metal price volatility'],
    opportunities: ['Efficiency upgrades'],
    players_note: 'No rankings published yet.',
    sources: [
      {
        title: 'CEA Reports',
        url: 'https://cea.nic.in/',
        organization: 'Central Electricity Authority',
        source_type: 'government_agency',
        note: 'Official reports.',
        verified_date: '2026-12-21',
      },
    ],
    data_note: 'Educational qualitative overview.',
    understand_industry: {
      title: 'What it does',
      summary: 'Moves power safely.',
      details: 'Two broad classes.',
      claim_type: 'fact',
      bullets: ['Power transformers'],
    },
    at_a_glance: [
      {
        id: 'what',
        label: 'What is it?',
        value: 'Voltage-control hardware',
        detail: 'Steps AC voltage up or down.',
        icon: 'factory',
      },
    ],
    hierarchy_tree: {
      id: 'industrials',
      name: 'Industrials',
      level_label: 'Macro-Sector',
      description: 'Broad sector',
      code: 'GICS 20',
      segment_ref: null,
      is_target: false,
      children: [
        {
          id: 'cat-power',
          name: 'Power Transformers',
          level_label: 'Product Category',
          description: 'High-voltage units',
          code: '> 33 kV',
          segment_ref: 'power-transformers',
          is_target: true,
          children: [],
        },
      ],
    },
    segment_profiles: [
      {
        id: 'power-transformers',
        name: 'Power Transformers',
        short_label: 'High-Voltage Grid Backbone',
        voltage_band: '> 33 kV',
        plain_summary: 'Moves bulk electricity across substations.',
        entry_barrier: 'very_high',
        subcategories: ['Substation Power'],
        applications: ['Transmission substations'],
        manufacturing_requirements: ['VPD autoclaves'],
        key_raw_materials: ['CRGO steel'],
        major_players: ['Hitachi Energy India Ltd.'],
        competitive_landscape: 'Concentrated among qualified OEMs.',
        new_entrant_opportunity: 'Tough greenfield entry.',
        time_to_credibility: 'Multi-year.',
      },
    ],
    entry_barriers_note: 'Qualitative framework.',
    entry_barriers: [
      {
        id: 'b-service',
        segment: 'Repair & Diagnostics',
        layer: 'service',
        overall_rating: 'low',
        rating_reason: 'Low fixed assets.',
        scores: {
          capital_and_machinery: 1,
          technical_expertise: 2,
          testing_and_certifications: 2,
          customer_approvals: 2,
          working_capital_and_scale: 1,
          raw_material_access: 1,
        },
        difficulty_summary: 'Easiest entry.',
        investments_and_capabilities: 'Mobile kits.',
        time_to_credibility: 'Short.',
        incumbent_advantages: 'Original drawings.',
        opportunity_for_new_entrants: 'Predictive monitoring.',
        segment_ref: null,
      },
      {
        id: 'b-power',
        segment: 'Power Transformers (132–765 kV)',
        layer: 'product_category',
        overall_rating: 'very_high',
        rating_reason: 'Massive capex and test bays.',
        scores: {
          capital_and_machinery: 4,
          technical_expertise: 4,
          testing_and_certifications: 4,
          customer_approvals: 4,
          working_capital_and_scale: 4,
          raw_material_access: 4,
        },
        difficulty_summary: 'Very hard.',
        investments_and_capabilities: 'Autoclaves and HV labs.',
        time_to_credibility: 'Very Long.',
        incumbent_advantages: 'Utility track record.',
        opportunity_for_new_entrants: 'Partnerships.',
        segment_ref: 'power-transformers',
      },
    ],
    cost_structure: [
      {
        name: 'Copper windings',
        category: 'Direct Materials',
        relative_importance: 'high',
        plain_explanation: 'Carries electrical current.',
        cost_driver: 'Copper prices.',
        volatility_note: 'High volatility.',
      },
    ],
    financial_metrics_guide: [
      {
        slug: 'roce',
        name: 'ROCE',
        short_label: 'Efficiency',
        simple_explanation: 'How efficiently capital generates profit.',
        detailed_definition: 'EBIT divided by Capital Employed.',
        why_it_matters_here: 'Capital-intensive plants.',
        what_to_watch: 'Across cycles.',
        data_status: 'framework_only',
      },
    ],
  },
};

const mockGlossary = {
  items: [
    {
      id: 'roce',
      slug: 'roce',
      term: 'ROCE',
      short_label: 'Efficiency',
      category: 'Returns',
      simple_explanation: 'How efficiently capital generates profit.',
      detailed_definition: 'EBIT ÷ Capital Employed × 100.',
      why_it_matters: 'Checks value creation.',
      example: '',
      formula: 'EBIT ÷ Capital Employed',
      related_sectors: ['indian-transformer'],
    },
  ],
  total: 1,
  categories: ['Returns'],
};

describe('SectorDetailPage Interactive Explorer', () => {
  beforeEach(() => {
    clearApiCache();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('supports overview drawer drill-down, hierarchy tab, barrier heatmap, and Analyst View', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn((input: RequestInfo | URL) => {
        const url = String(input);
        if (url.includes('/api/companies')) {
          return Promise.resolve(new Response(JSON.stringify([]), { status: 200 }));
        }
        if (url.includes('/api/glossary')) {
          return Promise.resolve(new Response(JSON.stringify(mockGlossary), { status: 200 }));
        }
        return Promise.resolve(new Response(JSON.stringify(mockDetail), { status: 200 }));
      }),
    );

    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={['/sectors/indian-transformer']}>
        <Routes>
          <Route path="/sectors/:slug" element={<SectorDetailPage />} />
        </Routes>
      </MemoryRouter>,
    );

    // Big picture visible immediately
    expect(
      await screen.findByRole('heading', { name: 'Indian Transformer Industry' }),
    ).toBeInTheDocument();
    expect(screen.getByText(/01 · What is this industry\?/i)).toBeInTheDocument();

    // Clicking a segment row on Understand opens the in-context drawer
    await user.click(screen.getByRole('button', { name: /Power Transformers/i }));
    const drawer = await screen.findByRole('dialog', { name: /Power Transformers detailed profile/i });
    expect(drawer).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Close segment details/i }));

    // Switch to Explore the industry (Hierarchy tab)
    await user.click(screen.getByRole('tab', { name: /Explore the industry/i }));
    expect(await screen.findByRole('tree')).toBeInTheDocument();

    // Switch to Discover opportunities (Entry Barriers heatmap tab and filter)
    await user.click(screen.getByRole('tab', { name: /Discover opportunities/i }));
    expect(
      await screen.findByRole('heading', { name: 'Repair & Diagnostics' }),
    ).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Very High' }));
    expect(screen.queryByRole('heading', { name: 'Repair & Diagnostics' })).not.toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Power Transformers (132–765 kV)' }),
    ).toBeInTheDocument();

    // Switch to Understand the business & toggle Analyst View
    await user.click(screen.getByRole('tab', { name: /Understand the business/i }));
    expect(screen.queryByText(/EBIT divided by Capital Employed/i)).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Analyst View/i }));
    expect(screen.getByText(/EBIT divided by Capital Employed/i)).toBeInTheDocument();
    expect(screen.getByText(/Cost driver:/i)).toBeInTheDocument();
  });

  it('shows accessible error state when API fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() =>
        Promise.resolve(new Response(JSON.stringify({ detail: 'Sector not found' }), { status: 404 })),
      ),
    );

    render(
      <MemoryRouter initialEntries={['/sectors/missing']}>
        <Routes>
          <Route path="/sectors/:slug" element={<SectorDetailPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(screen.getByText(/Sector not found/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Try again/i })).toBeInTheDocument();
  });
});
