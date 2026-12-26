import type {
  CurrencyFinancingItem,
  DependencyNodeCompany,
  ScenarioArchetype,
  TimelineEvent,
} from '../components/intelligence/ScenarioAndTimelineSections';

export const AUTO_CURRENCY_FINANCING: CurrencyFinancingItem[] = [
  {
    label: 'Retail Vehicle Financing & Interest Rates',
    exposureLevel: 'High',
    detail: 'A large share of cars, SUVs, trucks, and two-wheelers are bought on EMIs — lower repo rates directly lift showroom footfalls and approvals.',
    whoFeelsIt: 'PV OEMs, 2W rural buyers & commercial-vehicle fleet operators.',
  },
  {
    label: 'USD / JPY / EUR Import Costs',
    exposureLevel: 'Moderate',
    detail: 'Foreign royalties, semiconductors, EV battery cells, and imported gearboxes expose OEMs and Tier 1 suppliers to currency depreciation.',
    whoFeelsIt: 'PV OEMs with overseas platforms, electronics Tier 1s & EV makers.',
  },
  {
    label: 'Export FX Tailwinds',
    exposureLevel: 'Moderate',
    detail: 'A weaker rupee improves rupee realizations for India’s $24B auto component exports and 9.05 lakh PV exports (plus strong 2W/3W exports).',
    whoFeelsIt: 'Bajaj Auto, TVS Motor, Maruti (exports), Sona Comstar, Motherson.',
  },
  {
    label: 'Dealer Inventory & Working Capital',
    exposureLevel: 'Moderate',
    detail: 'OEMs stay mostly net-cash, while dealerships rely on inventory funding lines — rising unsold stock triggers festive discounting.',
    whoFeelsIt: 'Dealership networks and mass-market entry-level OEMs.',
  },
];

export const AUTO_COMPANY_DEPENDENCIES: DependencyNodeCompany[] = [
  {
    id: 'maruti',
    name: 'Maruti Suzuki',
    segment: 'PV Market Leader',
    countries: ['India (Domestic)', 'Japan (Royalty/Tech)', 'Global (Exports)'],
    commodities: ['Auto Steel', 'Aluminium', 'Semiconductors'],
    riskEvents: ['Steel/metal cycles', 'Repo rate & GST shifts', 'SUV/hybrid mix'],
    note: 'Massive domestic scale and distribution network deliver steady operating leverage.',
  },
  {
    id: 'tata-auto',
    name: 'Tata Motors / M&M',
    segment: 'PV + EV + CV',
    countries: ['China (EV cells)', 'Taiwan/Korea (Chips)', 'India / Global'],
    commodities: ['Li-ion Cells', 'Steel', 'Copper'],
    riskEvents: ['Battery price swings', 'CV freight cycle', 'EV policy incentives'],
    note: 'Multi-segment exposure balances CV cyclicality with high-growth SUV/EV launches.',
  },
  {
    id: 'bajaj-tvs',
    name: 'Bajaj Auto / TVS',
    segment: '2W & 3W Exporters',
    countries: ['India (Rural/Urban)', 'Africa / LatAm / ASEAN'],
    commodities: ['Steel', 'Aluminium', 'EV Battery Packs'],
    riskEvents: ['Export-market FX crises', 'Rural income/monsoon', 'e-2W competition'],
    note: 'High export share and aftermarket spares support resilient margins & high ROCE.',
  },
  {
    id: 'sona-motherson',
    name: 'Motherson / Sona Comstar',
    segment: 'Global Tier 1 Suppliers',
    countries: ['USA (#1 export)', 'Europe', 'China (rare earths)'],
    commodities: ['Copper', 'Rare Earth Magnets', 'Semiconductors'],
    riskEvents: ['US/EU auto tariffs', 'China rare earth curbs', 'China+1 sourcing'],
    note: 'Global OEM diversification creates growth while raising tariff & mineral sensitivity.',
  },
];

export const AUTO_SCENARIO_ARCHETYPES: ScenarioArchetype[] = [
  {
    name: 'Mass-Market PV OEM',
    baseMarginPct: 11.5,
    commoditySensBps: -165,
    fxSensBps: -35,
    demandSensBps: 110,
    rateSensBps: -55,
  },
  {
    name: '2W Exporter',
    baseMarginPct: 18.0,
    commoditySensBps: -120,
    fxSensBps: 85,
    demandSensBps: 90,
    rateSensBps: -25,
  },
  {
    name: 'Tyre Maker',
    baseMarginPct: 13.0,
    commoditySensBps: -190,
    fxSensBps: -45,
    demandSensBps: 60,
    rateSensBps: -35,
  },
];

export const AUTO_TIMELINE_EVENTS: TimelineEvent[] = [
  {
    date: '2022',
    category: 'Commodity',
    title: 'Global Semiconductor Shortage Peak',
    summary: 'Chip bottlenecks disrupted vehicle production globally, driving long SUV waiting lists and higher electronics sourcing costs.',
    affected: 'PV OEMs, premium 2W makers & electronics Tier 1s',
    source: 'SIAM / Global Industry Reports',
  },
  {
    date: '2023–2024',
    category: 'Policy',
    title: 'Bharat NCAP & SUV Premiumization Wave',
    summary: 'Higher safety standards (airbags, ESC, crash ratings) and consumer preference for SUVs lifted Average Selling Prices (ASPs) and content per car.',
    affected: 'PV OEMs, safety/lighting/wiring Tier 1 suppliers',
    source: 'MoRTH / SIAM',
  },
  {
    date: 'FY26',
    category: 'Trade',
    title: 'China Auto-Part Share Surges to 36% & Rare Earth Headwind',
    summary: 'ACMA reported China’s share of India’s auto component imports rose from 29% to 36%, alongside export-curb friction on rare earth magnets.',
    affected: 'EV motor makers, electronics & Tier 1 importers',
    source: 'ACMA Industry Performance Review FY26',
  },
  {
    date: 'FY26',
    category: 'Milestone',
    title: 'Record Indian PV (46.43L), 2W (2.17Cr) & Export Volumes',
    summary: 'GST/tax reforms, lower interest rates, and rural recovery lifted PVs (+7.9%), 2Ws (+10.7%), PV exports (9.05L, +17.5%), and e-PVs (+80%+).',
    affected: 'Entire Indian automotive & component ecosystem',
    source: 'SIAM FY26 Annual Data',
  },
];
