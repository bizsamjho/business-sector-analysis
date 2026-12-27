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
    { id: 'ecosystem', label: 'Interactive Ecosystem Map', hash: '#bank-ecosystem' },
    { id: 'balance-sheet', label: 'Balance Sheet X-Ray', hash: '#bank-balance-sheet' },
    { id: 'money', label: 'Money Flow & Profit Lab', hash: '#bank-money' },
    { id: 'rbi', label: 'RBI Rate Simulator', hash: '#bank-rbi' },
    { id: 'npa', label: 'NPA & Stress Simulator', hash: '#bank-npa' },
    { id: 'pulse', label: 'Banking Pulse Charts', hash: '#bank-pulse' },
    { id: 'credit', label: 'Sector Credit Exposure', hash: '#bank-credit' },
    { id: 'global', label: 'Global Dependency Map', hash: '#bank-global' },
    { id: 'companies', label: '9-Bank FY26 Studio', hash: '#bank-companies' },
    { id: 'timeline', label: 'Timeline & Sources', hash: '#bank-timeline' },
  ],
  'pharmaceuticals': [
    { id: 'overview', label: 'Overview & FY26 Exports', hash: '#pharma-overview' },
    { id: 'chain', label: '7-Stage Value Chain', hash: '#pharma-chain' },
    { id: 'rd', label: 'R&D & Clinical Journey', hash: '#pharma-rd' },
    { id: 'segments', label: '9 Business Models', hash: '#pharma-segments' },
    { id: 'shocks', label: 'FDA & API Shock Stories', hash: '#pharma-shocks' },
    { id: 'global', label: 'Global Markets & Rules', hash: '#pharma-global' },
    { id: 'companies', label: '12 Indian Companies', hash: '#pharma-companies' },
    { id: 'metrics', label: '12 Analyst Metrics', hash: '#pharma-metrics' },
    { id: 'sources', label: 'Timeline & Sources', hash: '#pharma-sources' },
  ],
};

/** Route overrides for macro-sectors with dedicated interactive landing pages. */
const SECTOR_ROUTES: Record<string, string> = {
  'energy-power': '/sectors/energy-power',
  'automotive': '/sectors/automotive',
  'banking-finance': '/sectors/banking-finance',
  'pharmaceuticals': '/sectors/pharmaceuticals',
};

/** Data-driven Business Sectors tree for the unified Sidebar navigation. */
export const SIDEBAR_SECTORS: SectorNavItem[] = BUSINESS_LANDSCAPE.map((macro) => ({
  id: macro.id,
  name: macro.name,
  to: SECTOR_ROUTES[macro.id] ?? `/sectors?macro_sector=${encodeURIComponent(macro.id)}`,
  status: SECTOR_ROUTES[macro.id] ? 'published' : macro.status,
  topics: SECTOR_TOPICS[macro.id],
}));
