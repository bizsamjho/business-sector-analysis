export type BusinessActivity =
  | 'Energy & Utilities'
  | 'Manufacturing & Equipment'
  | 'Mobility & Components'
  | 'Financial Services'
  | 'Healthcare & Life Sciences'
  | 'Technology & Digital';

export const BUSINESS_ACTIVITIES: BusinessActivity[] = [
  'Energy & Utilities',
  'Manufacturing & Equipment',
  'Mobility & Components',
  'Financial Services',
  'Healthcare & Life Sciences',
  'Technology & Digital',
];

export interface TaxonomySubIndustry {
  id: string;
  name: string;
  parent_industry_id: string;
  slug?: string;
  status: 'published' | 'planned';
  summary?: string;
  business_segments?: string[];
  to?: string;
}

export interface TaxonomyIndustry {
  id: string;
  name: string;
  macro_sector_id: string;
  sector_id?: string;
  sector_name?: string;
  status: 'published' | 'planned';
  businessActivity: BusinessActivity;
  summary: string;
  subIndustries: TaxonomySubIndustry[];
  business_segments?: string[];
  upstream_ids?: string[];
  downstream_ids?: string[];
  related_industry_ids?: string[];
  officialClassificationNote?: string;
  company_slugs?: string[];
  to?: string;
  guideCount?: number;
}

export interface TaxonomyMacroSector {
  id: string;
  name: string;
  shortLabel: string;
  description: string;
  iconKey: 'zap' | 'factory' | 'car' | 'landmark' | 'flask' | 'cpu';
  accent: 'forest' | 'slate' | 'bronze' | 'teal' | 'sage' | 'charcoal';
  status: 'published' | 'planned';
  publishedGuides: number;
  publishedCompanies: number;
  officialNote?: string;
  industries: TaxonomyIndustry[];
  relatedMacroIds: string[];
  to?: string;
}

/**
 * Canonical illustrative Business Landscape hierarchy using stable IDs.
 * Official market classifications (AMFI/NSE, GICS, NIC-2008) are surfaced
 * separately inside each published guide's "Industry Structure" tab so
 * functional navigation paths are never conflated with reporting taxonomies.
 */
export const BUSINESS_LANDSCAPE: TaxonomyMacroSector[] = [
  {
    id: 'energy-power',
    name: 'Energy & Power',
    shortLabel: 'Energy & Power',
    description:
      'How electricity is generated, transmitted across high-voltage corridors, transformed, and delivered to consumers.',
    iconKey: 'zap',
    accent: 'forest',
    status: 'published',
    publishedGuides: 1,
    publishedCompanies: 1,
    officialNote:
      'Cross-reference: In official market taxonomies (GICS/AMFI), transformer OEMs sit under Industrials → Capital Goods → Electrical Equipment.',
    to: '/sectors/indian-transformer',
    relatedMacroIds: ['industrials', 'automotive', 'technology'],
    industries: [
      {
        id: 'power-generation',
        macro_sector_id: 'energy-power',
        sector_id: 'generation',
        sector_name: 'Power Generation',
        name: 'Power Generation',
        status: 'planned',
        businessActivity: 'Energy & Utilities',
        summary: 'Thermal, hydro, nuclear, solar, and wind electricity producers.',
        downstream_ids: ['transmission-distribution', 'transformers'],
        related_industry_ids: ['renewable-energy'],
        subIndustries: [
          {
            id: 'thermal-hydro',
            parent_industry_id: 'power-generation',
            name: 'Thermal & Hydro',
            status: 'planned',
            summary: 'Baseload coal, gas, and hydroelectric stations.',
          },
          {
            id: 'solar-wind-ipps',
            parent_industry_id: 'power-generation',
            name: 'Solar & Wind IPPs',
            status: 'planned',
            summary: 'Utility-scale independent renewable power producers.',
          },
        ],
      },
      {
        id: 'transmission-distribution',
        macro_sector_id: 'energy-power',
        sector_id: 'power-td',
        sector_name: 'Power Transmission & Distribution',
        name: 'Transmission & Distribution',
        status: 'planned',
        businessActivity: 'Energy & Utilities',
        summary: 'Grid operators, substations, and power EPC builders connecting plants to end users.',
        upstream_ids: ['power-generation', 'electrical-equipment', 'transformers'],
        downstream_ids: ['electric-vehicles', 'it-services'],
        related_industry_ids: ['transformers', 'electrical-equipment'],
        company_slugs: ['techno-electric'],
        subIndustries: [
          {
            id: 'grid-epc',
            parent_industry_id: 'transmission-distribution',
            name: 'Substation & Grid EPC',
            status: 'planned',
            summary: 'Turnkey AIS/GIS substations and transmission line construction.',
            to: '/companies/techno-electric',
          },
          {
            id: 'discoms',
            parent_industry_id: 'transmission-distribution',
            name: 'Distribution Utilities',
            status: 'planned',
            summary: 'State and private utilities delivering last-mile power.',
          },
        ],
      },
      {
        id: 'transformers',
        macro_sector_id: 'energy-power',
        sector_id: 'power-td',
        sector_name: 'Power Transmission & Distribution',
        name: 'Transformers',
        status: 'published',
        businessActivity: 'Manufacturing & Equipment',
        guideCount: 1,
        to: '/sectors/indian-transformer',
        company_slugs: ['techno-electric'],
        upstream_ids: ['industrial-manufacturing', 'electrical-equipment'],
        downstream_ids: ['transmission-distribution', 'renewable-energy', 'it-services'],
        related_industry_ids: ['electrical-equipment', 'transmission-distribution', 'renewable-energy'],
        officialClassificationNote: 'Official GICS 20104020 / NIC-2008 27102 under Industrials.',
        business_segments: ['Grid Backbone (>33 kV)', 'Distribution Feeders', 'Metering & Protection', 'Specialty & Dry-Type'],
        summary: 'Power, distribution, instrument, and dry-type voltage-conversion equipment.',
        subIndustries: [
          {
            id: 'power-transformers',
            parent_industry_id: 'transformers',
            name: 'Power Transformers',
            slug: 'indian-transformer',
            to: '/sectors/indian-transformer?tab=segments',
            status: 'published',
            summary: 'High-voltage (>33 kV) grid backbone units',
            business_segments: ['Generator Step-Up (GSU)', 'Auto-Transformers', 'HVDC Converter Units'],
          },
          {
            id: 'distribution-transformers',
            parent_industry_id: 'transformers',
            name: 'Distribution Transformers',
            slug: 'indian-transformer',
            to: '/sectors/indian-transformer?tab=segments',
            status: 'published',
            summary: 'Last-mile feeder and local step-down units',
            business_segments: ['Pole-Mounted', 'Pad-Mounted', 'BEE Star-Rated Units'],
          },
          {
            id: 'instrument-transformers',
            parent_industry_id: 'transformers',
            name: 'Instrument Transformers',
            slug: 'indian-transformer',
            to: '/sectors/indian-transformer?tab=segments',
            status: 'published',
            summary: 'CT/PT measurement & protection devices',
            business_segments: ['Current Transformers (CT)', 'Potential Transformers (PT)'],
          },
        ],
      },
      {
        id: 'renewable-energy',
        macro_sector_id: 'energy-power',
        sector_id: 'renewables',
        sector_name: 'Renewable Energy',
        name: 'Renewable Energy',
        status: 'planned',
        businessActivity: 'Energy & Utilities',
        summary: 'Clean generation assets driving demand for inverter-duty transformers and grid evacuation.',
        upstream_ids: ['transformers', 'electrical-equipment'],
        downstream_ids: ['transmission-distribution'],
        related_industry_ids: ['power-generation', 'transformers'],
        subIndustries: [
          { id: 'solar-energy', parent_industry_id: 'renewable-energy', name: 'Solar', status: 'planned' },
          { id: 'wind-energy', parent_industry_id: 'renewable-energy', name: 'Wind', status: 'planned' },
          { id: 'hydropower', parent_industry_id: 'renewable-energy', name: 'Hydropower', status: 'planned' },
        ],
      },
    ],
  },
  {
    id: 'industrials',
    name: 'Industrials',
    shortLabel: 'Industrials',
    description:
      'Capital goods, factory machinery, and electrical equipment manufacturers supplying infrastructure across the economy.',
    iconKey: 'factory',
    accent: 'slate',
    status: 'planned',
    publishedGuides: 0,
    publishedCompanies: 0,
    officialNote: 'Official taxonomy home for Electrical Equipment & Heavy Electrical OEMs (GICS 20104020).',
    relatedMacroIds: ['energy-power', 'automotive'],
    industries: [
      {
        id: 'industrial-machinery',
        macro_sector_id: 'industrials',
        sector_id: 'capital-goods',
        sector_name: 'Capital Goods',
        name: 'Industrial Machinery',
        status: 'planned',
        businessActivity: 'Manufacturing & Equipment',
        summary: 'CNC systems, turbines, compressors, and process plant hardware.',
        related_industry_ids: ['industrial-manufacturing', 'electrical-equipment'],
        subIndustries: [],
      },
      {
        id: 'electrical-equipment',
        macro_sector_id: 'industrials',
        sector_id: 'capital-goods',
        sector_name: 'Capital Goods',
        name: 'Electrical Equipment',
        status: 'planned',
        businessActivity: 'Manufacturing & Equipment',
        summary: 'Switchgear, cables, motors, bushings, and transformer manufacturing.',
        officialClassificationNote: 'Includes Transformers under official AMFI/NSE & GICS classifications.',
        downstream_ids: ['transformers', 'transmission-distribution'],
        related_industry_ids: ['transformers', 'transmission-distribution'],
        subIndustries: [
          {
            id: 'switchgear-relays',
            parent_industry_id: 'electrical-equipment',
            name: 'Switchgear & Protection',
            status: 'planned',
            summary: 'Circuit breakers, GIS panels, and protection relays.',
          },
          {
            id: 'cables-conductors',
            parent_industry_id: 'electrical-equipment',
            name: 'Cables & Conductors',
            status: 'planned',
            summary: 'HV power cables and overhead transmission conductors.',
          },
        ],
      },
      {
        id: 'industrial-manufacturing',
        macro_sector_id: 'industrials',
        sector_id: 'manufacturing',
        sector_name: 'Industrial Manufacturing',
        name: 'Industrial Manufacturing',
        status: 'planned',
        businessActivity: 'Manufacturing & Equipment',
        summary: 'Precision engineering, electrical steel processing, forgings, and fabrication.',
        downstream_ids: ['transformers', 'auto-components'],
        related_industry_ids: ['industrial-machinery', 'auto-components'],
        subIndustries: [],
      },
    ],
  },
  {
    id: 'automotive',
    name: 'Automotive',
    shortLabel: 'Automotive',
    description:
      'Vehicle OEMs, tier-1 component supply chains, and the structural shift toward electric mobility.',
    iconKey: 'car',
    accent: 'bronze',
    status: 'planned',
    publishedGuides: 0,
    publishedCompanies: 0,
    relatedMacroIds: ['industrials', 'energy-power', 'technology'],
    industries: [
      {
        id: 'passenger-vehicles',
        macro_sector_id: 'automotive',
        sector_id: 'vehicle-oems',
        sector_name: 'Vehicle Manufacturers',
        name: 'Passenger & Commercial Vehicles',
        status: 'planned',
        businessActivity: 'Mobility & Components',
        summary: 'Passenger cars, two-wheelers, trucks, and buses.',
        upstream_ids: ['auto-components', 'industrial-manufacturing'],
        related_industry_ids: ['electric-vehicles', 'auto-components'],
        subIndustries: [
          { id: 'pv-sub', parent_industry_id: 'passenger-vehicles', name: 'Passenger Vehicles', status: 'planned' },
          { id: 'cv-sub', parent_industry_id: 'passenger-vehicles', name: 'Commercial Vehicles', status: 'planned' },
        ],
      },
      {
        id: 'auto-components',
        macro_sector_id: 'automotive',
        sector_id: 'ancillaries',
        sector_name: 'Auto Ancillaries',
        name: 'Auto Components',
        status: 'planned',
        businessActivity: 'Mobility & Components',
        summary: 'Powertrain, braking, electronics, and structural suppliers.',
        downstream_ids: ['passenger-vehicles', 'electric-vehicles'],
        related_industry_ids: ['industrial-manufacturing', 'semiconductors'],
        subIndustries: [],
      },
      {
        id: 'electric-vehicles',
        macro_sector_id: 'automotive',
        sector_id: 'mobility-transition',
        sector_name: 'Electric Mobility',
        name: 'Electric Vehicles',
        status: 'planned',
        businessActivity: 'Mobility & Components',
        summary: 'EV platforms, battery packs, and fast-charging infrastructure linked to the grid.',
        upstream_ids: ['auto-components', 'transmission-distribution', 'semiconductors'],
        related_industry_ids: ['transmission-distribution', 'renewable-energy'],
        subIndustries: [],
      },
    ],
  },
  {
    id: 'banking-finance',
    name: 'Banking & Finance',
    shortLabel: 'Banking & Finance',
    description:
      'How lenders gather deposits, price credit risk, manage asset-liability cycles, and earn net interest spreads.',
    iconKey: 'landmark',
    accent: 'teal',
    status: 'published',
    publishedGuides: 1,
    publishedCompanies: 0,
    to: '/sectors/banking-finance',
    relatedMacroIds: ['energy-power', 'industrials'],
    industries: [
      {
        id: 'banking',
        macro_sector_id: 'banking-finance',
        sector_id: 'lending',
        sector_name: 'Credit & Lending',
        name: 'Banking',
        status: 'published',
        guideCount: 1,
        to: '/sectors/banking-finance',
        businessActivity: 'Financial Services',
        summary: 'Universal retail, SME, and corporate banks.',
        related_industry_ids: ['nbfcs', 'insurance'],
        subIndustries: [],
      },
      {
        id: 'nbfcs',
        macro_sector_id: 'banking-finance',
        sector_id: 'lending',
        sector_name: 'Credit & Lending',
        name: 'NBFCs',
        status: 'planned',
        businessActivity: 'Financial Services',
        summary: 'Non-banking lenders focused on housing, vehicles, infrastructure, and MSMEs.',
        related_industry_ids: ['banking', 'passenger-vehicles'],
        subIndustries: [],
      },
      {
        id: 'insurance',
        macro_sector_id: 'banking-finance',
        sector_id: 'protection-wealth',
        sector_name: 'Insurance & Asset Management',
        name: 'Insurance',
        status: 'planned',
        businessActivity: 'Financial Services',
        summary: 'Life, health, and general risk underwriting businesses.',
        related_industry_ids: ['banking'],
        subIndustries: [
          { id: 'asset-management', parent_industry_id: 'insurance', name: 'Asset Management', status: 'planned' },
        ],
      },
    ],
  },
  {
    id: 'pharmaceuticals',
    name: 'Pharmaceuticals',
    shortLabel: 'Pharmaceuticals',
    description:
      'From chemical active ingredients to regulated formulations, clinical trials, and global generic supply chains.',
    iconKey: 'flask',
    accent: 'sage',
    status: 'published',
    publishedGuides: 1,
    publishedCompanies: 0,
    to: '/sectors/pharmaceuticals',
    relatedMacroIds: ['industrials', 'technology'],
    industries: [
      {
        id: 'api-manufacturing',
        macro_sector_id: 'pharmaceuticals',
        sector_id: 'pharma-supply',
        sector_name: 'Pharma Manufacturing',
        name: 'API Manufacturing',
        status: 'planned',
        businessActivity: 'Healthcare & Life Sciences',
        summary: 'Bulk chemical and active pharmaceutical ingredient synthesis.',
        downstream_ids: ['formulations'],
        related_industry_ids: ['formulations', 'biotechnology'],
        subIndustries: [],
      },
      {
        id: 'formulations',
        macro_sector_id: 'pharmaceuticals',
        sector_id: 'pharma-supply',
        sector_name: 'Pharma Manufacturing',
        name: 'Formulations',
        status: 'planned',
        businessActivity: 'Healthcare & Life Sciences',
        summary: 'Branded generics, complex injectables, and specialty medicines.',
        upstream_ids: ['api-manufacturing'],
        related_industry_ids: ['api-manufacturing', 'biotechnology'],
        subIndustries: [],
      },
      {
        id: 'biotechnology',
        macro_sector_id: 'pharmaceuticals',
        sector_id: 'life-sciences-rd',
        sector_name: 'Biotech & R&D',
        name: 'Biotechnology',
        status: 'planned',
        businessActivity: 'Healthcare & Life Sciences',
        summary: 'Biosimilars, biologics R&D, and contract research (CDMO/CRO).',
        related_industry_ids: ['formulations'],
        subIndustries: [],
      },
    ],
  },
  {
    id: 'technology',
    name: 'Technology',
    shortLabel: 'Technology',
    description:
      'Enterprise software, IT services delivery models, cloud data centres, and semiconductor supply chains.',
    iconKey: 'cpu',
    accent: 'charcoal',
    status: 'planned',
    publishedGuides: 0,
    publishedCompanies: 0,
    relatedMacroIds: ['energy-power', 'banking-finance'],
    industries: [
      {
        id: 'it-services',
        macro_sector_id: 'technology',
        sector_id: 'software-cloud',
        sector_name: 'Software & Digital Infrastructure',
        name: 'IT Services & Data Centres',
        status: 'planned',
        businessActivity: 'Technology & Digital',
        summary: 'Systems integration, managed cloud services, and AI data-centre infrastructure.',
        upstream_ids: ['transmission-distribution', 'transformers'],
        related_industry_ids: ['software-products', 'semiconductors'],
        company_slugs: ['techno-electric'],
        subIndustries: [],
      },
      {
        id: 'software-products',
        macro_sector_id: 'technology',
        sector_id: 'software-cloud',
        sector_name: 'Software & Digital Infrastructure',
        name: 'Software Products',
        status: 'planned',
        businessActivity: 'Technology & Digital',
        summary: 'Subscription SaaS, enterprise platforms, and developer tools.',
        related_industry_ids: ['it-services'],
        subIndustries: [],
      },
      {
        id: 'semiconductors',
        macro_sector_id: 'technology',
        sector_id: 'hardware-silicon',
        sector_name: 'Semiconductors & Electronics',
        name: 'Semiconductors',
        status: 'planned',
        businessActivity: 'Technology & Digital',
        summary: 'Chip design, fabrication equipment, and assembly/testing.',
        downstream_ids: ['electric-vehicles', 'it-services', 'auto-components'],
        related_industry_ids: ['it-services', 'electric-vehicles'],
        subIndustries: [],
      },
    ],
  },
];

export interface LearningPathway {
  id: string;
  title: string;
  question: string;
  summary: string;
  to: string;
  iconKey: 'factory' | 'coins' | 'layers' | 'wrench' | 'network';
  badge: string;
}

export const HOW_BUSINESSES_WORK_PATHS: LearningPathway[] = [
  {
    id: 'manufacturing',
    title: 'How products are manufactured',
    question: 'Factory steps & quality gates',
    summary:
      'Follow a transformer from CRGO core lamination and copper winding to high-voltage dielectric testing.',
    to: '/sectors/indian-transformer?tab=how-it-works#manufacturing-process',
    iconKey: 'factory',
    badge: '9-Step Flow',
  },
  {
    id: 'revenue',
    title: 'How businesses generate revenue',
    question: 'Pricing, order books & margins',
    summary:
      'Understand tenders, Price Variation Clauses (PVC), working capital cycles, and capacity utilization.',
    to: '/sectors/indian-transformer?tab=business#raw-materials-costs',
    iconKey: 'coins',
    badge: 'Economics',
  },
  {
    id: 'value-chain',
    title: 'How industry value chains work',
    question: 'From suppliers to end users',
    summary:
      'See who earns money at each layer — from steel mills and component OEMs to utilities and EPCs.',
    to: '/sectors/indian-transformer?tab=business#value-chain',
    iconKey: 'network',
    badge: 'Interactive Map',
  },
  {
    id: 'raw-materials',
    title: 'How raw materials become products',
    question: 'Inputs & cost drivers',
    summary:
      'Explore CRGO steel, copper, mineral oil, bushings, and why supply bottlenecks shape lead times.',
    to: '/sectors/indian-transformer?tab=how-it-works#components',
    iconKey: 'layers',
    badge: 'Cutaway Diagram',
  },
  {
    id: 'ecosystem',
    title: 'How companies interact',
    question: 'OEMs, EPCs, suppliers & buyers',
    summary:
      'Trace real relationships between equipment manufacturers, contractors, utilities, and investors.',
    to: '/sectors/indian-transformer?tab=companies',
    iconKey: 'wrench',
    badge: 'Ecosystem',
  },
];

export interface FlattenedTaxonomyHit {
  id: string;
  level: 'Macro Sector' | 'Industry' | 'Sub-industry';
  name: string;
  path: string;
  status: 'published' | 'planned';
  summary: string;
  to: string;
  macroId: string;
}

export function findMacroById(id: string): TaxonomyMacroSector | undefined {
  return BUSINESS_LANDSCAPE.find((sector) => sector.id === id);
}

export function findIndustryById(id: string): TaxonomyIndustry | undefined {
  for (const macro of BUSINESS_LANDSCAPE) {
    const found = macro.industries.find((ind) => ind.id === id);
    if (found) return found;
  }
  return undefined;
}

export function getAllIndustries(): TaxonomyIndustry[] {
  return BUSINESS_LANDSCAPE.flatMap((macro) => macro.industries);
}

export function countSubIndustries(macro: TaxonomyMacroSector): number {
  return macro.industries.reduce((acc, ind) => acc + ind.subIndustries.length, 0);
}

export function searchTaxonomy(query: string): FlattenedTaxonomyHit[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  const hits: FlattenedTaxonomyHit[] = [];

  for (const macro of BUSINESS_LANDSCAPE) {
    if (
      macro.name.toLowerCase().includes(needle) ||
      macro.description.toLowerCase().includes(needle)
    ) {
      hits.push({
        id: macro.id,
        level: 'Macro Sector',
        name: macro.name,
        path: `Business Landscape → ${macro.name}`,
        status: macro.status,
        summary: macro.description,
        to: `/sectors?macro_sector=${encodeURIComponent(macro.id)}`,
        macroId: macro.id,
      });
    }

    for (const ind of macro.industries) {
      if (
        ind.name.toLowerCase().includes(needle) ||
        ind.summary.toLowerCase().includes(needle) ||
        (ind.sector_name ?? '').toLowerCase().includes(needle) ||
        ind.businessActivity.toLowerCase().includes(needle)
      ) {
        hits.push({
          id: ind.id,
          level: 'Industry',
          name: ind.name,
          path: `${macro.name} → ${ind.sector_name ? `${ind.sector_name} → ` : ''}${ind.name}`,
          status: ind.status,
          summary: ind.summary,
          to:
            ind.to ??
            `/sectors?macro_sector=${encodeURIComponent(macro.id)}&industry=${encodeURIComponent(ind.id)}`,
          macroId: macro.id,
        });
      }

      for (const sub of ind.subIndustries) {
        if (
          sub.name.toLowerCase().includes(needle) ||
          (sub.summary ?? '').toLowerCase().includes(needle)
        ) {
          hits.push({
            id: sub.id,
            level: 'Sub-industry',
            name: sub.name,
            path: `${macro.name} → ${ind.name} → ${sub.name}`,
            status: sub.status,
            summary: sub.summary ?? `Part of ${ind.name} under ${macro.name}.`,
            to:
              sub.to ??
              (sub.slug
                ? `/sectors/${sub.slug}`
                : `/sectors?macro_sector=${encodeURIComponent(macro.id)}&industry=${encodeURIComponent(ind.id)}`),
            macroId: macro.id,
          });
        }
      }
    }
  }

  return hits;
}

export function getAdjacentIndustries(industryId: string): {
  prev?: TaxonomyIndustry;
  next?: TaxonomyIndustry;
} {
  const all = getAllIndustries();
  const idx = all.findIndex((item) => item.id === industryId);
  if (idx === -1) return {};
  return {
    prev: idx > 0 ? all[idx - 1] : undefined,
    next: idx < all.length - 1 ? all[idx + 1] : undefined,
  };
}
