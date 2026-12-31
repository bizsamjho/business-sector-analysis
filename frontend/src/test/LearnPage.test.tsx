import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { LearnPage } from '../pages/LearnPage';
import { clearApiCache } from '../services/apiClient';

const MOCK_TRACK = {
  track_slug: 'business-fundamentals',
  source_mode: 'database',
  total_topics: 3,
  modules: [
    {
      slug: 'core-mechanics',
      title: 'How Businesses Work',
      description: 'Core loop.',
      sort_order: 1,
      topics: [
        {
          slug: 'how-a-business-makes-money',
          module_slug: 'core-mechanics',
          lesson_number: '01',
          title: 'Creating Value',
          short_title: 'Creating Value',
          summary: 'Online grocery journey from supplier to profit.',
          reading_minutes: 4,
          layout_variant: 'stage',
          visual_key: 'grocery-journey',
          what_is_it: 'A business adds value above cost.',
          why_it_matters: 'Sales without margin fail.',
          how_it_works: ['Buy products', 'Store & prepare', 'Sell', 'Keep profit'],
          business_impact: ['Strong value protects price.'],
          example_payload: {
            sector_tag: 'Online Grocery',
            classification: 'illustrative',
            reporting_period: 'Monthly',
            title: 'Monthly Online Grocery View',
            body: '₹30 lakh sales − ₹24 lakh groceries − ₹4 lakh operating costs = ₹2 lakh profit (6.67%).',
          },
          key_terms: [{ term: 'Operating Margin', definition: 'Profit divided by sales.' }],
          visual_config: {
            defaultSalesLakh: 30,
            defaultGoodsCostLakh: 24,
            defaultOpexLakh: 4,
            steps: [
              { id: 'buy', label: 'Buy Products', amount: 'Stock In', note: 'Buys groceries from suppliers.' },
              { id: 'store', label: 'Store & Prepare', amount: 'Warehouse', note: 'Stores and packs orders.' },
              { id: 'sell', label: 'Sell Products', amount: '₹30L', note: 'Orders placed online.' },
              { id: 'pay', label: 'Receive Payment', amount: 'UPI / Card', note: 'Customer pays.' },
              { id: 'costs', label: 'Pay Costs', amount: '−₹28L', note: 'Stock and running bills.' },
              { id: 'profit', label: 'Keep the Profit', amount: '₹2L', note: '₹2 lakh profit left.' },
            ],
          },
          sources: [],
          sort_order: 1,
        },
        {
          slug: 'suppliers-and-customers',
          module_slug: 'core-mechanics',
          lesson_number: '02',
          title: 'Supply Chain Roles',
          short_title: 'Supply Chain Roles',
          summary: 'Goods forward, money backward.',
          reading_minutes: 4,
          layout_variant: 'stage',
          visual_key: 'supply-ecosystem',
          what_is_it: 'Connected chain of businesses.',
          why_it_matters: 'Delays ripple downstream.',
          how_it_works: ['Goods move right', 'Money moves left'],
          business_impact: ['Single supplier risk.'],
          example_payload: { sector_tag: 'Pharma', title: 'Lab to Shelf', body: 'APIs to tablets.' },
          key_terms: [],
          visual_config: {
            nodes: [
              { id: 'supplier', title: 'Raw Suppliers', sub: 'Farms', share: '₹18', role: 'Extract materials.' },
              { id: 'customer', title: 'Customers', sub: 'Homes', share: 'Pays ₹100', role: 'Final buyer.' },
            ],
          },
          sources: [],
          sort_order: 2,
        },
      ],
    },
    {
      slug: 'money-and-statements',
      title: 'Costs, Profits & Money',
      description: 'Financials.',
      sort_order: 2,
      topics: [
        {
          slug: 'assets-liabilities-equity',
          module_slug: 'money-and-statements',
          lesson_number: '07',
          title: 'Balance Sheet',
          short_title: 'Balance Sheet',
          summary: 'Assets equal liabilities plus equity.',
          reading_minutes: 4,
          layout_variant: 'compare',
          visual_key: 'balance-builder',
          what_is_it: 'Single-day financial snapshot.',
          why_it_matters: 'Spots heavy debt risk.',
          how_it_works: ['Assets left', 'Funding right'],
          business_impact: ['Equity cushions shocks.'],
          example_payload: { sector_tag: 'Bank', title: 'Loans vs Plants', body: 'Banks own loans.' },
          key_terms: [],
          visual_config: {
            presets: {
              factory: {
                label: 'Auto Factory',
                summary: 'Plants dominate assets.',
                assets: [{ label: 'Plants', val: 100, color: 'var(--chart-1)' }],
                funding: [{ label: 'Equity', val: 100, color: 'var(--chart-2)' }],
              },
              bank: {
                label: 'Commercial Bank',
                summary: 'Loans dominate assets.',
                assets: [{ label: 'Loans', val: 100, color: 'var(--chart-3)' }],
                funding: [{ label: 'Deposits', val: 100, color: 'var(--chart-4)' }],
              },
            },
          },
          sources: [],
          sort_order: 7,
        },
      ],
    },
  ],
};

describe('LearnPage (API-driven visual documentary)', () => {
  afterEach(() => {
    clearApiCache();
    vi.unstubAllGlobals();
  });

  it('renders hub, search, interactive grocery journey, navigation, and balance sheet switcher from API', async () => {
    const user = userEvent.setup();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => MOCK_TRACK }));

    render(
      <MemoryRouter initialEntries={['/learn/business-fundamentals/how-a-business-makes-money']}>
        <Routes>
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/learn/:trackId" element={<LearnPage />} />
          <Route path="/learn/:trackId/:topicId" element={<LearnPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(await screen.findByRole('heading', { name: 'Creating Value' })).toBeInTheDocument();
    expect(screen.getByText('Topic 01 of 3')).toBeInTheDocument();
    expect(screen.getByText('Database')).toBeInTheDocument();

    // Interactive online grocery monthly calculation (₹30L − ₹24L − ₹4L = ₹2L, 6.67%)
    expect(screen.getByText('₹2 lakh')).toBeInTheDocument();
    expect(screen.getByText('6.67%')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /Keep the Profit/i }));
    expect(screen.getByText(/₹2 lakh stays as operating profit/i)).toBeInTheDocument();

    // Next topic navigation -> Supply Chain Roles
    await user.click(screen.getByRole('link', { name: /Next topic/i }));
    expect(await screen.findByRole('heading', { name: 'Supply Chain Roles' })).toBeInTheDocument();

    // Jump directly to Balance Sheet via sidebar
    const sidebar = screen.getByRole('navigation', { name: 'Fundamentals topics' });
    await user.click(within(sidebar).getByRole('link', { name: /07.*Balance Sheet/i }));
    expect(await screen.findByRole('heading', { name: 'Balance Sheet' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Commercial Bank' }));
    expect(screen.getByText('Loans dominate assets.')).toBeInTheDocument();
  });

  it('renders error and retry state when backend learning API fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));

    render(
      <MemoryRouter initialEntries={['/learn/business-fundamentals']}>
        <Routes>
          <Route path="/learn/:trackId" element={<LearnPage />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Retry/i })).toBeInTheDocument();
  });
});
