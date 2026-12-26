import type {
  CurrencyFinancingItem,
  DependencyNodeCompany,
  ScenarioArchetype,
  TimelineEvent,
} from '../components/intelligence/ScenarioAndTimelineSections';

export const ENERGY_CURRENCY_FINANCING: CurrencyFinancingItem[] = [
  {
    label: 'USD/INR Import Bill Exposure',
    exposureLevel: 'High',
    detail: 'Crude oil (88.7% imported), LNG, solar cells, and CRGO steel are priced largely in US dollars — rupee depreciation raises landed costs immediately.',
    whoFeelsIt: 'OMCs, gas buyers, solar module assemblers & unhedged transformer OEMs.',
  },
  {
    label: 'Project Debt & Interest Rates',
    exposureLevel: 'High',
    detail: 'Power plants, solar parks, and transmission lines carry heavy long-term project loans; higher interest rates squeeze equity IRR and free cash flow.',
    whoFeelsIt: 'Renewable IPPs, TBCB transmission developers & leveraged thermal plants.',
  },
  {
    label: 'Working Capital & DISCOM Credit',
    exposureLevel: 'Moderate',
    detail: 'Delays in state utility payments stretch receivable days, forcing EPC contractors and equipment makers to rely on working-capital lines or cash buffers.',
    whoFeelsIt: 'Substation EPC builders, smart-meter AMI SPVs & regional OEMs.',
  },
  {
    label: 'Natural Export Hedge',
    exposureLevel: 'Low',
    detail: 'Electrical equipment and cable exporters earning in USD/EUR partially offset imported copper, insulation, and CRGO steel costs.',
    whoFeelsIt: 'Export-oriented transformer, switchgear & cable manufacturers.',
  },
];

export const ENERGY_COMPANY_DEPENDENCIES: DependencyNodeCompany[] = [
  {
    id: 'ntpc',
    name: 'NTPC',
    segment: 'Regulated Generator',
    countries: ['India (Coal)', 'Indonesia (Blend)', 'Qatar (LNG)'],
    commodities: ['Thermal Coal', 'Natural Gas', 'Solar Modules'],
    riskEvents: ['Peak summer demand spikes', 'RE capacity targets', 'Fuel supply logistics'],
    note: 'Cost-plus regulated tariffs shield RoE on core thermal capacity while expanding renewables.',
  },
  {
    id: 'hitachi',
    name: 'Hitachi Energy / Voltamp',
    segment: 'Transformer OEMs',
    countries: ['China', 'Japan', 'South Korea', 'USA / EU (Exports)'],
    commodities: ['CRGO Steel', 'Copper', 'Bushings / OLTC'],
    riskEvents: ['DGTR CRGO anti-dumping probe', 'HVDC grid tenders', 'LME copper volatility'],
    note: 'High technical barriers support strong backlogs; PVC clauses help pass metal moves.',
  },
  {
    id: 'technoe',
    name: 'Techno Electric',
    segment: 'EPC + AMI + Data Centres',
    countries: ['India (PGCIL/DISCOMs)', 'Nepal (Regional)'],
    commodities: ['Power Transformers', 'Steel & Cables', 'Smart Meters'],
    riskEvents: ['Working-capital absorption', 'RDSS meter rollouts', 'Data-centre capex'],
    note: 'Asset-light balance sheet cushions fast execution cycles when receivables rise.',
  },
  {
    id: 'waaree',
    name: 'Solar Module / Cell Makers',
    segment: 'Clean-Energy Manufacturing',
    countries: ['China', 'Vietnam', 'Thailand', 'USA (Exports)'],
    commodities: ['Polysilicon Wafers', 'Solar Cells', 'Solar Glass'],
    riskEvents: ['ALMM cell deadlines', 'US solar tariffs', 'Upstream price swings'],
    note: 'Integrated cell-to-module players enjoy stronger margins than pure module assemblers.',
  },
];

export const ENERGY_SCENARIO_ARCHETYPES: ScenarioArchetype[] = [
  {
    name: 'Thermal (Regulated)',
    baseMarginPct: 24.0,
    commoditySensBps: -15,
    fxSensBps: -10,
    demandSensBps: 45,
    rateSensBps: -40,
  },
  {
    name: 'Transformer OEM',
    baseMarginPct: 14.5,
    commoditySensBps: -120,
    fxSensBps: -60,
    demandSensBps: 75,
    rateSensBps: -25,
  },
  {
    name: 'Solar IPP',
    baseMarginPct: 82.0,
    commoditySensBps: -10,
    fxSensBps: -35,
    demandSensBps: 20,
    rateSensBps: -95,
  },
];

export const ENERGY_TIMELINE_EVENTS: TimelineEvent[] = [
  {
    date: '2022',
    category: 'Commodity',
    title: 'Global Coal & LNG Price Surge',
    summary: 'Post-pandemic demand and geopolitical conflict drove record imported coal and spot LNG prices, raising India’s energy import bill.',
    affected: 'Gas utilities, imported-coal power plants, OMCs',
    source: 'PPAC / Global Market Benchmarks',
  },
  {
    date: '2023–2024',
    category: 'Policy',
    title: 'ALMM Solar Localization & RDSS Smart Metering',
    summary: 'Policy mandates accelerated domestic solar module assembly (now 230+ GW) and nationwide smart-meter rollouts for DISCOM loss reduction.',
    affected: 'Solar manufacturers, AMI/EPC players (incl. Techno Electric)',
    source: 'MNRE / Ministry of Power',
  },
  {
    date: '2025–2026',
    category: 'Trade',
    title: 'DGTR CRGO Electrical Steel Anti-Dumping Probe',
    summary: 'Trade investigation initiated on CRGO & amorphous metal imports from China, Japan, South Korea, and Russia to support local electrical steel.',
    affected: 'Transformer OEMs, substation EPC builders',
    source: 'DGTR / Steel Industry Disclosures',
  },
  {
    date: 'Nov 2026',
    category: 'Milestone',
    title: 'India Crosses 318.48 GW Non-Fossil Capacity',
    summary: 'Non-fossil fuel sources reached 55.94% of India’s 569.35 GW total installed electricity capacity (~64% of the 500 GW 2030 goal).',
    affected: 'Solar/wind IPPs, HVDC transmission & BESS storage',
    source: 'CEA / MNRE / PIB India',
  },
];
