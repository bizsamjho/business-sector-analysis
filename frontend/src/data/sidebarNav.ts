import { BUSINESS_LANDSCAPE } from './industryTaxonomy';

export interface SectorNavTopic {
  id: string;
  label: string;
  hash: string;
}

export interface SectorNavItem {
  id: string;
  name: string;
  to: string;
  status: 'published' | 'planned';
  topics?: SectorNavTopic[];
}

/** Contextual learning topics for published sectors (add new sectors here as they launch). */
const SECTOR_TOPICS: Record<string, SectorNavTopic[]> = {
  'energy-power': [
    { id: 'overview', label: 'Overview & Fundamentals', hash: '#ep-overview' },
    { id: 'global-trade', label: 'Global Trade & Imports', hash: '#ep-global-trade' },
    { id: 'commodities', label: 'Commodity Economics', hash: '#ep-commodities' },
    { id: 'geopolitics', label: 'Geopolitics & Trade Risk', hash: '#ep-geopolitics' },
    { id: 'value-chain', label: 'Electricity Value Chain', hash: '#ep-how-it-works' },
    { id: 'segments', label: 'Industry Segments', hash: '#ep-segments' },
    { id: 'economics', label: 'Revenue & Cost Economics', hash: '#ep-money' },
    { id: 'sub-industries', label: 'Sub-industries', hash: '#ep-sub-industries' },
  ],
  'automotive': [
    { id: 'overview', label: 'Overview & FY26 Scale', hash: '#auto-overview' },
    { id: 'global-trade', label: 'Global Trade & China Share', hash: '#auto-global-trade' },
    { id: 'commodities', label: 'Commodities & Minerals', hash: '#auto-commodities' },
    { id: 'geopolitics', label: 'Geopolitics & Tariffs', hash: '#auto-geopolitics' },
    { id: 'segments', label: 'Vehicle Segments', hash: '#auto-segments' },
    { id: 'value-chain', label: 'Supply & Value Chain', hash: '#auto-value-chain' },
    { id: 'economics', label: 'Business Models & Costs', hash: '#auto-economics' },
    { id: 'regulations', label: 'Metrics & Regulations', hash: '#auto-regulations' },
  ],
  'banking-finance': [
    { id: 'overview', label: 'Overview & RBI Rates', hash: '#bank-overview' },
    { id: 'ecosystem', label: 'Banks & Institutions', hash: '#bank-ecosystem' },
    { id: 'money', label: 'How Banks Make Money', hash: '#bank-money' },
    { id: 'rbi', label: 'RBI Policy Transmission', hash: '#bank-rbi' },
    { id: 'npa', label: 'Asset Quality & NPAs', hash: '#bank-npa' },
    { id: 'metrics', label: '12 Metrics Decoded', hash: '#bank-metrics' },
    { id: 'compare', label: 'Banks & Scenario Lab', hash: '#bank-compare' },
    { id: 'timeline', label: 'Timeline & Sources', hash: '#bank-timeline' },
  ],
};

/** Route overrides for macro-sectors with dedicated interactive landing pages. */
const SECTOR_ROUTES: Record<string, string> = {
  'energy-power': '/sectors/energy-power',
  'automotive': '/sectors/automotive',
  'banking-finance': '/sectors/banking-finance',
};

/** Data-driven Business Sectors tree for the unified Sidebar navigation. */
export const SIDEBAR_SECTORS: SectorNavItem[] = BUSINESS_LANDSCAPE.map((macro) => ({
  id: macro.id,
  name: macro.name,
  to: SECTOR_ROUTES[macro.id] ?? `/sectors?macro_sector=${encodeURIComponent(macro.id)}`,
  status: SECTOR_ROUTES[macro.id] ? 'published' : macro.status,
  topics: SECTOR_TOPICS[macro.id],
}));
