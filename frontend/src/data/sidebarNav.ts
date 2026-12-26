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
    { id: 'value-chain', label: 'Electricity Value Chain', hash: '#ep-how-it-works' },
    { id: 'segments', label: 'Industry Segments', hash: '#ep-segments' },
    { id: 'business-models', label: 'Business Models', hash: '#ep-journey' },
    { id: 'economics', label: 'Revenue & Cost Economics', hash: '#ep-money' },
    { id: 'drivers', label: 'Industry Drivers & Risks', hash: '#ep-drivers' },
    { id: 'sub-industries', label: 'Sub-industries', hash: '#ep-sub-industries' },
  ],
  'automotive': [
    { id: 'overview', label: 'Overview & FY26 Scale', hash: '#auto-overview' },
    { id: 'segments', label: 'Vehicle Segments', hash: '#auto-segments' },
    { id: 'value-chain', label: 'Assembly & Value Chain', hash: '#auto-value-chain' },
    { id: 'ev-ice', label: 'EV vs. ICE Architecture', hash: '#auto-ev-ice' },
    { id: 'components', label: 'Components & Disruption', hash: '#auto-components' },
    { id: 'economics', label: 'Business Models & Costs', hash: '#auto-economics' },
    { id: 'regulations', label: 'Metrics & Regulations', hash: '#auto-regulations' },
  ],
};

/** Route overrides for macro-sectors with dedicated interactive landing pages. */
const SECTOR_ROUTES: Record<string, string> = {
  'energy-power': '/sectors/energy-power',
  'automotive': '/sectors/automotive',
};

/** Data-driven Business Sectors tree for the unified Sidebar navigation. */
export const SIDEBAR_SECTORS: SectorNavItem[] = BUSINESS_LANDSCAPE.map((macro) => ({
  id: macro.id,
  name: macro.name,
  to: SECTOR_ROUTES[macro.id] ?? `/sectors?macro_sector=${encodeURIComponent(macro.id)}`,
  status: SECTOR_ROUTES[macro.id] ? 'published' : macro.status,
  topics: SECTOR_TOPICS[macro.id],
}));
