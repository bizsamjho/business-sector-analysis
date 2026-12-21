export interface TaxonomySubIndustry {
  id: string;
  name: string;
  slug?: string;
  status: 'published' | 'planned';
  summary?: string;
}

export interface TaxonomyIndustry {
  id: string;
  name: string;
  status: 'published' | 'planned';
  summary: string;
  subIndustries: TaxonomySubIndustry[];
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
 * Illustrative Business Landscape taxonomy for intuitive exploration.
 * Official classifications (AMFI/NSE, GICS, NIC-2008) are surfaced separately
 * inside each published industry guide's "Industry Structure" view so conceptual
 * navigation paths are never presented as official market classifications.
 */
export const BUSINESS_LANDSCAPE: TaxonomyMacroSector[] = [
  {
    id: 'energy-power',
    name: 'Energy & Power',
    shortLabel: 'Energy & Power',
    description:
      'How electricity is generated, stepped up across transmission corridors, transformed, and delivered to homes and factories.',
    iconKey: 'zap',
    accent: 'forest',
    status: 'published',
    publishedGuides: 1,
    publishedCompanies: 1,
    officialNote: 'Note: In official market taxonomies (GICS/AMFI), transformer OEMs are classified under Industrials / Electrical Equipment.',
    to: '/sectors/indian-transformer',
    relatedMacroIds: ['industrials', 'automotive', 'technology'],
    industries: [
      {
        id: 'power-generation',
        name: 'Power Generation',
        status: 'planned',
        summary: 'Thermal, hydro, nuclear, solar, and wind electricity producers.',
        subIndustries: [
          { id: 'thermal-power', name: 'Thermal & Hydro', status: 'planned' },
          { id: 'renewables', name: 'Solar & Wind IPPs', status: 'planned' },
        ],
      },
      {
        id: 'transmission-distribution',
        name: 'Transmission & Distribution',
        status: 'planned',
        summary: 'Grid operators, substations, and power EPC builders connecting plants to end users.',
        subIndustries: [
          { id: 'grid-epc', name: 'Substation & Grid EPC', status: 'planned' },
          { id: 'discoms', name: 'Distribution Utilities', status: 'planned' },
        ],
      },
      {
        id: 'transformers',
        name: 'Transformers',
        status: 'published',
        guideCount: 1,
        to: '/sectors/indian-transformer',
        summary: 'Power, distribution, instrument, and dry-type voltage-conversion equipment.',
        subIndustries: [
          {
            id: 'power-transformers',
            name: 'Power Transformers',
            slug: 'indian-transformer',
            status: 'published',
            summary: 'High-voltage (>33 kV) grid backbone units',
          },
          {
            id: 'distribution-transformers',
            name: 'Distribution Transformers',
            slug: 'indian-transformer',
            status: 'published',
            summary: 'Last-mile feeder and local step-down units',
          },
          {
            id: 'instrument-transformers',
            name: 'Instrument Transformers',
            slug: 'indian-transformer',
            status: 'published',
            summary: 'CT/PT measurement & protection devices',
          },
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
        name: 'Industrial Machinery',
        status: 'planned',
        summary: 'CNC systems, turbines, compressors, and process plant hardware.',
        subIndustries: [],
      },
      {
        id: 'electrical-equipment',
        name: 'Electrical Equipment',
        status: 'planned',
        summary: 'Switchgear, cables, motors, and transformer manufacturing.',
        subIndustries: [],
      },
      {
        id: 'industrial-manufacturing',
        name: 'Industrial Manufacturing',
        status: 'planned',
        summary: 'Precision engineering, forgings, castings, and contract fabrication.',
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
        id: 'vehicle-oems',
        name: 'Vehicle Manufacturers',
        status: 'planned',
        summary: 'Passenger vehicles, two-wheelers, and commercial trucks.',
        subIndustries: [],
      },
      {
        id: 'auto-components',
        name: 'Auto Components',
        status: 'planned',
        summary: 'Powertrain, braking, electronics, and structural suppliers.',
        subIndustries: [],
      },
      {
        id: 'electric-vehicles',
        name: 'Electric Vehicles',
        status: 'planned',
        summary: 'EV platforms, battery packs, and charging infrastructure.',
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
    status: 'planned',
    publishedGuides: 0,
    publishedCompanies: 0,
    relatedMacroIds: ['energy-power', 'industrials'],
    industries: [
      {
        id: 'banking',
        name: 'Banking',
        status: 'planned',
        summary: 'Universal retail and corporate banks.',
        subIndustries: [],
      },
      {
        id: 'nbfcs',
        name: 'NBFCs',
        status: 'planned',
        summary: 'Non-banking lenders focused on housing, vehicles, and MSMEs.',
        subIndustries: [],
      },
      {
        id: 'insurance',
        name: 'Insurance',
        status: 'planned',
        summary: 'Life, health, and general risk underwriting businesses.',
        subIndustries: [],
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
    status: 'planned',
    publishedGuides: 0,
    publishedCompanies: 0,
    relatedMacroIds: ['industrials', 'technology'],
    industries: [
      {
        id: 'api-manufacturing',
        name: 'API Manufacturing',
        status: 'planned',
        summary: 'Bulk chemical and active pharmaceutical ingredient synthesis.',
        subIndustries: [],
      },
      {
        id: 'formulations',
        name: 'Formulations',
        status: 'planned',
        summary: 'Branded generics, complex injectables, and specialty medicines.',
        subIndustries: [],
      },
      {
        id: 'biotechnology',
        name: 'Biotechnology',
        status: 'planned',
        summary: 'Biosimilars, biologics R&D, and contract research (CDMO/CRO).',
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
        name: 'IT Services',
        status: 'planned',
        summary: 'Systems integration, managed services, and digital consulting.',
        subIndustries: [],
      },
      {
        id: 'software-products',
        name: 'Software Products',
        status: 'planned',
        summary: 'Subscription SaaS, enterprise platforms, and developer tools.',
        subIndustries: [],
      },
      {
        id: 'semiconductors',
        name: 'Semiconductors',
        status: 'planned',
        summary: 'Chip design, fabrication equipment, and assembly/testing.',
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
    summary: 'Follow a transformer from CRGO core lamination and copper winding to high-voltage dielectric testing.',
    to: '/sectors/indian-transformer?tab=how-it-works#manufacturing-process',
    iconKey: 'factory',
    badge: '9-Step Flow',
  },
  {
    id: 'revenue',
    title: 'How businesses generate revenue',
    question: 'Pricing, order books & margins',
    summary: 'Understand tenders, Price Variation Clauses (PVC), working capital cycles, and capacity utilization.',
    to: '/sectors/indian-transformer?tab=business#raw-materials-costs',
    iconKey: 'coins',
    badge: 'Economics',
  },
  {
    id: 'value-chain',
    title: 'How industry value chains work',
    question: 'From suppliers to end users',
    summary: 'See who earns money at each layer — from steel mills and component OEMs to utilities and EPCs.',
    to: '/sectors/indian-transformer?tab=business#value-chain',
    iconKey: 'network',
    badge: 'Interactive Map',
  },
  {
    id: 'raw-materials',
    title: 'How raw materials become products',
    question: 'Inputs & cost drivers',
    summary: 'Explore CRGO steel, copper, mineral oil, bushings, and why supply bottlenecks shape lead times.',
    to: '/sectors/indian-transformer?tab=how-it-works#components',
    iconKey: 'layers',
    badge: 'Cutaway Diagram',
  },
  {
    id: 'ecosystem',
    title: 'How companies interact',
    question: 'OEMs, EPCs, suppliers & buyers',
    summary: 'Trace real relationships between equipment manufacturers, contractors, utilities, and investors.',
    to: '/sectors/indian-transformer?tab=companies',
    iconKey: 'wrench',
    badge: 'Ecosystem',
  },
];

export function findMacroById(id: string): TaxonomyMacroSector | undefined {
  return BUSINESS_LANDSCAPE.find((sector) => sector.id === id);
}
