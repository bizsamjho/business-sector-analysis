import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { PharmaceuticalsLandingPage } from '../pages/PharmaceuticalsLandingPage';
import { PharmaBusinessModelsPage } from '../pages/PharmaBusinessModelsPage';
import { clearApiCache } from '../services/apiClient';

const MOCK_PAYLOAD = {
  sector_slug: 'pharmaceuticals',
  source_mode: 'database',
  metrics: [
    { metric_group: 'headline', metric_key: 'exports_fy26', label: 'Pharma Exports (FY26)', value_numeric: '$31.12B', unit: 'USD bn', reporting_period: 'FY26', data_classification: 'official_historical', source_label: 'Pharmexcil', source_url: 'https://pharmexcil.com/', note: '' },
    { metric_group: 'headline', metric_key: 'china_api_share', label: 'China Share of API Imports', value_numeric: '~73.7%', unit: '%', reporting_period: 'FY25–26', data_classification: 'official_historical', source_label: 'DoP', source_url: 'https://pharma-dept.gov.in/', note: '' },
  ],
  segments: [
    { segment_type: 'value_chain', item_key: 'ksm', title: 'Raw Materials & KSMs', subtitle: 'Chemical building blocks', summary: 'China KSM reliance.', source_label: 'DoP', sort_order: 1, details_payload: { players: 'PLI plants', revenue: 'Tonnage', risk: 'Concentration' } },
    { segment_type: 'value_chain', item_key: 'api', title: 'APIs (Bulk Drugs)', subtitle: 'The active medicine', summary: 'Active molecules.', source_label: 'DoP', sort_order: 2, details_payload: { players: 'Divi’s Labs', revenue: 'B2B', risk: 'Energy cost' } },
    {
      segment_type: 'segment',
      item_key: 'branded-generics',
      title: 'Branded Generics (India)',
      subtitle: 'Doctor loyalty',
      summary: 'Trusted India brands.',
      source_label: 'IBEF',
      sort_order: 1,
      details_payload: {
        margin: '22%–32%',
        margin_mid: 27,
        capex: 'Medium',
        edge: 'Doctors',
        model_group: 'Domestic Brands',
        who_pays: 'Patients & insurers',
        revenue_model: 'Branded refills',
        major_costs: 'Field force & APIs',
        rd_intensity: '2%–5% of sales',
        cash_cycle: '45–75 days',
        examples: 'Sun Pharma, Cipla',
        risk: 'NPPA price caps',
      },
    },
    { segment_type: 'shock_chain', item_key: 'fda-warning', title: 'US FDA Warning Letter vs. Import Alert', subtitle: 'Regulatory Escalation', summary: 'Warning Letter does NOT stop shipments.', source_label: 'US FDA', sort_order: 1, details_payload: { steps: ['Form 483 observations', 'Warning Letter issued'] } },
    { segment_type: 'market', item_key: 'us', title: 'United States', subtitle: '34–35% exports', summary: 'Volume powerhouse.', source_label: 'Pharmexcil', sort_order: 1, details_payload: {} },
    { segment_type: 'regulation', item_key: 'usfda', title: 'US FDA', subtitle: 'Global auditor', summary: 'Inspects export plants.', source_label: 'US FDA', sort_order: 1, details_payload: {} },
    { segment_type: 'metric_guide', item_key: 'rd_pct', title: 'R&D % of Revenue', subtitle: 'Future bets', summary: '8–15% for specialty.', source_label: 'Filings', sort_order: 1, details_payload: {} },
    { segment_type: 'source', item_key: 'pharmexcil', title: 'Pharmexcil', subtitle: 'Exports', summary: 'Official stats.', source_label: 'https://pharmexcil.com/', sort_order: 1, details_payload: { access: 'Portal', cadence: 'Annual' } },
  ],
  timeline_events: [
    { event_date_label: 'FY26', category: 'Milestone', title: 'Exports Climb Past $31.12B', summary: 'New peak.', affected_segments: 'Exporters', source_label: 'Pharmexcil' },
  ],
  entity_profiles: [
    { entity_slug: 'sun-pharma', name: 'Sun Pharmaceutical Industries', ticker: 'SUNPHARMA', category: 'Specialty & Branded', reporting_period: 'FY26', reporting_basis: 'Consolidated', source_label: 'Filings', profile_payload: { model: 'Specialty leader.', edge: 'Patents', risk: 'FDA' } },
    { entity_slug: 'divis-labs', name: 'Divi’s Laboratories', ticker: 'DIVISLAB', category: 'API & CDMO', reporting_period: 'FY26', reporting_basis: 'Consolidated', source_label: 'Filings', profile_payload: { model: 'Pure-play CDMO.', edge: 'Chemistry scale', risk: 'Concentration' } },
  ],
};

describe('PharmaceuticalsLandingPage (API-driven)', () => {
  afterEach(() => {
    clearApiCache();
    vi.unstubAllGlobals();
  });

  it('renders content strictly from backend DB API and handles interactive tabs', async () => {
    const user = userEvent.setup();
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => MOCK_PAYLOAD }));

    render(
      <MemoryRouter>
        <PharmaceuticalsLandingPage />
      </MemoryRouter>,
    );

    expect(await screen.findByRole('heading', { name: /Pharmacy of the World/i })).toBeInTheDocument();
    expect(screen.getByText('$31.12B')).toBeInTheDocument();
    expect(screen.getByText('~73.7%')).toBeInTheDocument();

    await user.click(screen.getByRole('tab', { name: /APIs \(Bulk Drugs\)/i }));
    expect(screen.getByText(/Active molecules/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Divi’s Laboratories/i }));
    expect(screen.getByText(/DIVISLAB · Consolidated · FY26/i)).toBeInTheDocument();

    // Ensure Global Supply Chain SVG uses self-contained pharma classes & fill="none" paths
    const mapSvg = screen.getByRole('img', { name: /Global pharmaceutical supply chain/i });
    expect(mapSvg.querySelectorAll('.bk-svg-node, .bk-svg-title, .bk-svg-sub').length).toBe(0);
    expect(mapSvg.querySelectorAll('.ph-map-node').length).toBeGreaterThanOrEqual(3);
    expect(mapSvg.querySelectorAll(':scope > path').length).toBe(4);
    mapSvg.querySelectorAll(':scope > path').forEach((path) => {
      expect(path.getAttribute('fill')).toBe('none');
    });

    // Verify CTA link to the dedicated visual Business Models sub-page
    expect(screen.getByRole('link', { name: /Explore Visual Deep Dive/i })).toHaveAttribute(
      'href',
      '/sectors/pharmaceuticals/business-models',
    );
  });

  it('renders PharmaBusinessModelsPage strictly from backend API', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => MOCK_PAYLOAD }));

    render(
      <MemoryRouter>
        <PharmaBusinessModelsPage />
      </MemoryRouter>,
    );

    expect(
      await screen.findByRole('heading', { name: /How Different Pharma Companies/i }),
    ).toBeInTheDocument();
    expect(screen.getByText('Branded Generics (India)')).toBeInTheDocument();
    expect(screen.getByText('Patients & insurers')).toBeInTheDocument();
    expect(screen.getByText('Sun Pharma, Cipla')).toBeInTheDocument();
  });

  it('renders error and retry UI when backend API fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('offline')));

    render(
      <MemoryRouter>
        <PharmaceuticalsLandingPage />
      </MemoryRouter>,
    );

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Retry/i })).toBeInTheDocument();
  });
});
