import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SearchOverlay } from '../components/layout/SearchOverlay';
import { ConceptFlowDiagram } from '../components/learn/ConceptFlowDiagram';
import { getLessonGuide } from '../components/learn/lessonGuides';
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

function renderLearning(path: string, withSearch = false) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        {withSearch && <Route path="/" element={<SearchOverlay open onClose={() => {}} />} />}
        <Route path="/learn" element={<LearnPage />} />
        <Route path="/learn/:trackId" element={<LearnPage />} />
        <Route path="/learn/:trackId/:topicId" element={<LearnPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('LearnPage (API-driven visual documentary)', () => {
  afterEach(() => {
    clearApiCache();
    window.localStorage.removeItem('bizsamjho_learning_progress_v1');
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
    expect(within(screen.getByRole('region', { name: 'Guided interactive visual' })).getByText('₹2 lakh')).toBeInTheDocument();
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

  it('shows course details, persists progress, and recaps the final lesson', async () => {
    const user = userEvent.setup();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => MOCK_TRACK }));

    const course = renderLearning('/learn');
    const begin = await screen.findByRole('link', { name: 'Begin Lesson 1' });
    expect(screen.getByText('2 modules · 3 lessons')).toBeInTheDocument();
    expect(screen.getByText('About 12 min')).toBeInTheDocument();
    expect(screen.getByRole('progressbar', { name: 'Your Progress' })).toHaveAttribute('value', '0');

    await user.click(begin);
    await user.click(await screen.findByRole('button', { name: 'Mark Lesson Complete' }));
    const sidebar = screen.getByRole('navigation', { name: 'Fundamentals topics' });
    expect(within(sidebar).getByRole('link', { name: '01 Creating Value Completed' })).toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: /Next topic/i }));
    await user.click(await screen.findByRole('button', { name: 'Mark Lesson Complete' }));
    await user.click(screen.getByRole('link', { name: /Next topic/i }));
    expect(await screen.findByRole('heading', { name: 'End-of-Course Recap' })).toBeInTheDocument();
    expect(screen.getByText(/2 of 3 lessons completed/)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Mark Lesson Complete' }));
    expect(screen.getByText(/You completed the course/)).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Back to Course Overview' }));
    expect(await screen.findByRole('link', { name: 'Resume' })).toHaveAttribute(
      'href',
      '/learn/business-fundamentals/assets-liabilities-equity',
    );
    expect(screen.getByRole('progressbar', { name: 'Your Progress' })).toHaveAttribute('value', '3');
    expect(screen.getByRole('link', { name: /Creating Value.*Completed/ })).toBeInTheDocument();
    const hubSearch = screen.getByRole('searchbox', { name: 'Search topics and concepts' });
    await user.type(hubSearch, 'Operating Margin');
    expect(screen.getByText('1 matching topic')).toBeInTheDocument();
    await user.clear(hubSearch);
    await user.type(hubSearch, 'nomatchinglesson');
    expect(screen.getByText('0 matching topics')).toBeInTheDocument();

    course.unmount();
    renderLearning('/learn');
    expect(await screen.findByRole('link', { name: 'Resume' })).toHaveAttribute(
      'href',
      '/learn/business-fundamentals/assets-liabilities-equity',
    );
    expect(screen.getByRole('progressbar', { name: 'Your Progress' })).toHaveAttribute('value', '3');
  });

  it('finds lessons in global search by title, module, or key term and opens a direct lesson', async () => {
    const user = userEvent.setup();
    vi.stubGlobal('fetch', vi.fn((input: RequestInfo | URL) => {
      const url = String(input);
      const payload = url.includes('/api/learning') ? MOCK_TRACK : url.includes('/api/glossary') ? { items: [] } : [];
      return Promise.resolve({ ok: true, json: async () => payload });
    }));
    renderLearning('/', true);

    const search = screen.getByRole('searchbox');
    await user.type(search, 'Supply Chain Roles');
    expect(await screen.findByRole('button', { name: /Supply Chain Roles/ })).toBeInTheDocument();
    await user.clear(search);
    await user.type(search, 'How Businesses Work');
    const byModule = await screen.findAllByRole('button', { name: /How Businesses Work/ });
    expect(byModule).toHaveLength(2);
    await user.clear(search);
    await user.type(search, 'Operating Margin');
    await user.click(await screen.findByRole('button', { name: /Creating Value/ }));
    expect(await screen.findByRole('heading', { name: 'Creating Value' })).toBeInTheDocument();
  });

  it.each([
    ['/learn/unknown-track', 'That learning track isn’t available.'],
    ['/learn/business-fundamentals/unknown-lesson', 'That lesson isn’t part of Business Fundamentals.'],
  ])('shows a not-found state for %s instead of the first lesson', async (path, message) => {
    const fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => MOCK_TRACK });
    vi.stubGlobal('fetch', fetch);
    renderLearning(path);
    expect(await screen.findByText(message)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to Learning' })).toHaveAttribute('href', '/learn');
    expect(screen.queryByRole('heading', { name: 'Creating Value' })).not.toBeInTheDocument();
    if (path === '/learn/unknown-track') expect(fetch).not.toHaveBeenCalled();
  });

  it('handles a known track with only empty modules', async () => {
    const track = { ...MOCK_TRACK, total_topics: 0, modules: MOCK_TRACK.modules.map((mod) => ({ ...mod, topics: [] })) };
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => track }));
    renderLearning('/learn/business-fundamentals');
    expect(await screen.findByText('No learning topics found yet')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to Learning' })).toHaveAttribute('href', '/learn');
  });

  it('opens Lesson 1 at the course’s existing direct URL', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => MOCK_TRACK }));
    renderLearning('/learn/business-fundamentals');
    expect(await screen.findByRole('heading', { name: 'Creating Value' })).toBeInTheDocument();
  });

  it.each([
    ['stage', 'how-a-business-makes-money', 'grocery-journey'],
    ['lab', 'revenue-expenses-profit', 'revenue-waterfall'],
    ['compare', 'assets-liabilities-equity', 'balance-builder'],
    ['market', 'demand-supply-pricing', 'demand-supply-lab'],
  ])('shows the interactive visual immediately after the title and takeaway in the %s lesson', async (layout_variant, slug, visual_key) => {
    const user = userEvent.setup();
    const mod = MOCK_TRACK.modules[0];
    const topic = {
      ...mod.topics[0], layout_variant, slug, visual_key,
      sources: [{ label: 'Illustrative methodology', url: '/methodology' }],
    };
    const track = { ...MOCK_TRACK, total_topics: 1, modules: [{ ...mod, topics: [topic] }] };
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => track }));
    renderLearning(`/learn/business-fundamentals/${slug}`);
    const heading = await screen.findByRole('heading', { name: topic.title, level: 1 });
    const header = heading.closest('header');
    expect(header).toHaveTextContent(getLessonGuide(slug)!.takeaway);
    expect(header).not.toHaveTextContent(topic.summary);
    const lab = screen.getByRole('region', { name: 'Guided interactive visual' });
    expect(header?.nextElementSibling).toBe(lab);
    expect(lab.nextElementSibling).toContainElement(screen.getByRole('img', { name: 'Concept flow diagram' }));
    expect(screen.getByRole('region', { name: 'Concept definition' })).toBeVisible();
    expect(screen.getByRole('region', { name: 'Why it matters' })).toBeVisible();
    expect(screen.getByRole('region', { name: 'How it works' })).toBeVisible();
    const example = screen.getByRole('region', { name: 'Worked example' });
    expect(within(example).getByText(/Illustrative · Monthly/)).toBeVisible();
    expect(within(example).getByText(topic.example_payload.body)).not.toBeVisible();
    expect(within(example).getByText('Illustrative methodology')).not.toBeVisible();
    await user.click(within(example).getByText('Show full example & source'));
    expect(within(example).getByText(topic.example_payload.body)).toBeVisible();
    expect(within(example).getByRole('link', { name: 'Illustrative methodology' })).toHaveAttribute('href', '/methodology');
    expect(screen.getByText(topic.what_is_it)).not.toBeVisible();
    await user.click(screen.getByText('Read full notes'));
    expect(screen.getByText(topic.what_is_it)).toBeVisible();
    expect(screen.getByText(topic.why_it_matters)).toBeVisible();
    expect(screen.getByText(topic.how_it_works[0])).toBeVisible();
    expect(within(screen.getByRole('region', { name: 'Knowledge check' })).getAllByRole('button')).toHaveLength(3);
  });

  it('shows only the selected step note and starts the next lesson at its first step', async () => {
    const user = userEvent.setup();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => MOCK_TRACK }));
    renderLearning('/learn/business-fundamentals/how-a-business-makes-money');
    const flow = within(await screen.findByRole('region', { name: 'How it works' }));
    expect(flow.getByRole('button', { name: 'Buy stock' })).toHaveAttribute('aria-pressed', 'true');
    expect(flow.getByRole('status')).toHaveTextContent('Unsold groceries stay in inventory.');
    expect(flow.queryByText('Record revenue when the groceries arrive.')).not.toBeInTheDocument();
    await user.click(flow.getByRole('button', { name: 'Deliver' }));
    expect(flow.getByRole('button', { name: 'Deliver' })).toHaveAttribute('aria-pressed', 'true');
    expect(flow.getByRole('status')).toHaveTextContent('Record revenue when the groceries arrive.');
    expect(flow.queryByText('Unsold groceries stay in inventory.')).not.toBeInTheDocument();
    await user.click(screen.getByRole('link', { name: /Next topic/i }));
    const nextFlow = within(await screen.findByRole('region', { name: 'How it works' }));
    expect(nextFlow.getByRole('button', { name: 'Ship goods' })).toHaveAttribute('aria-pressed', 'true');
  });

  it('keeps reading usable when a lesson has no visual guide, written steps, or worked example', async () => {
    const mod = MOCK_TRACK.modules[0];
    const topic = { ...mod.topics[0], slug: 'new-lesson', visual_key: 'unavailable', example_payload: {}, how_it_works: [] };
    const track = { ...MOCK_TRACK, total_topics: 1, modules: [{ ...mod, topics: [topic] }] };
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => track }));
    renderLearning('/learn/business-fundamentals/new-lesson');
    expect(await screen.findByText(/interactive visual for this lesson is unavailable/i)).toBeVisible();
    expect(screen.queryByRole('img', { name: 'Concept flow diagram' })).not.toBeInTheDocument();
    expect(screen.queryByRole('region', { name: 'How it works' })).not.toBeInTheDocument();
    expect(screen.queryByRole('region', { name: 'Worked example' })).not.toBeInTheDocument();
  });

  it.each([
    'how-a-business-makes-money', 'suppliers-and-customers', 'business-models-revenue',
    'revenue-expenses-profit', 'fixed-vs-variable-costs', 'gross-margin-ebitda',
    'assets-liabilities-equity', 'working-capital', 'demand-supply-pricing',
    'demand-supply-barriers', 'imports-exports-supply-chains', 'capex-vs-opex',
    'margins-profitability-roi',
  ])('renders a described, directional concept diagram for %s', (slug) => {
    const guide = getLessonGuide(slug);
    expect(guide).toBeDefined();
    render(<ConceptFlowDiagram diagram={guide!.diagram} />);
    const diagram = screen.getByRole('img', { name: 'Concept flow diagram' });
    expect(diagram).toHaveAccessibleDescription(guide!.diagram.description);
    for (const layout of ['.is-wide', '.is-compact']) {
      expect(diagram.querySelectorAll(`${layout} rect`)).toHaveLength(guide!.diagram.nodes.length);
      expect(diagram.querySelectorAll(`${layout} line[marker-end]`).length).toBeGreaterThanOrEqual(2);
    }
  });

  it('explains wrong and correct answers immediately and resets the checkpoint on navigation', async () => {
    const user = userEvent.setup();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => MOCK_TRACK }));
    renderLearning('/learn/business-fundamentals/how-a-business-makes-money');
    const check = within(await screen.findByRole('region', { name: 'Knowledge check' }));
    expect(check.queryByRole('status')).not.toBeInTheDocument();
    await user.click(check.getByRole('button', { name: 'When the customer orders' }));
    expect(check.getByRole('status')).toHaveTextContent('Delivery fulfills the order in this example.');
    expect(check.getByRole('status')).toHaveTextContent('Good try');
    await user.click(check.getByRole('button', { name: 'When the groceries are delivered' }));
    expect(check.getByRole('status')).toHaveTextContent('Correct!');
    await user.click(screen.getByRole('link', { name: /Next topic/i }));
    const nextCheck = within(await screen.findByRole('region', { name: 'Knowledge check' }));
    expect(nextCheck.getByText(/if the raw supplier is late/i)).toBeVisible();
    expect(nextCheck.queryByRole('status')).not.toBeInTheDocument();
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
