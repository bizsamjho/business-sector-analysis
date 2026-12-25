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
};

/** Route overrides for macro-sectors with dedicated interactive landing pages. */
const SECTOR_ROUTES: Record<string, string> = {
  'energy-power': '/sectors/energy-power',
};

/** Data-driven Business Sectors tree for the unified Sidebar navigation. */
export const SIDEBAR_SECTORS: SectorNavItem[] = BUSINESS_LANDSCAPE.map((macro) => ({
  id: macro.id,
  name: macro.name,
  to: SECTOR_ROUTES[macro.id] ?? `/sectors?macro_sector=${encodeURIComponent(macro.id)}`,
  status: macro.status,
  topics: SECTOR_TOPICS[macro.id],
}));
