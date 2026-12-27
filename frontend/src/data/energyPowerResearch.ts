/**
 * Research-backed Energy & Power sector data with explicit claim types,
 * reporting dates, and verified official sources (zero fabricated figures).
 */

export const ENERGY_RESEARCH_META = {
  capacityAsOf: 'November 30, 2026',
  lastVerifiedDate: '2026-12-26',
  primarySourceLabel: 'CEA / MNRE / PIB India',
  primarySourceUrl: 'https://www.pib.gov.in/',
};

export interface CapacitySlice {
  id: string;
  name: string;
  gw: number;
  group: 'fossil' | 'non_fossil';
  color: string;
}

/** Verified All-India installed electricity capacity as of November 30, 2026 (CEA / MNRE / PIB). */
export const INDIA_CAPACITY_SNAPSHOT = {
  totalGw: 569.35,
  nonFossilGw: 318.48,
  nonFossilSharePct: 55.94,
  thermalGw: 250.87,
  thermalSharePct: 44.06,
  reTotalIncludingHydroGw: 309.7,
  target2030Gw: 500,
  targetProgressPct: 63.7,
  pipelineAwardedGw: 162.21,
  pipelineTenderingGw: 47.47,
  asOf: 'November 30, 2026',
  breakdown: [
    { id: 'thermal', name: 'Thermal (Coal/Gas)', gw: 250.87, group: 'fossil', color: '#d9a04a' },
    { id: 'solar', name: 'Solar', gw: 180.54, group: 'non_fossil', color: '#e0ae57' },
    { id: 'wind', name: 'Wind', gw: 59.77, group: 'non_fossil', color: '#4fd193' },
    { id: 'large-hydro', name: 'Large Hydro', gw: 52.31, group: 'non_fossil', color: '#58a6c9' },
    { id: 'bio', name: 'Bioenergy', gw: 11.89, group: 'non_fossil', color: '#22b573' },
    { id: 'nuclear', name: 'Nuclear', gw: 8.78, group: 'non_fossil', color: '#a78bfa' },
    { id: 'small-hydro', name: 'Small Hydro', gw: 5.19, group: 'non_fossil', color: '#8ec1ec' },
  ] satisfies CapacitySlice[],
};

export interface PricingMechanism {
  id: string;
  name: string;
  shortLabel: string;
  plainSummary: string;
  howItWorks: string;
  whoUsesIt: string;
  priceStability: 'High' | 'Medium' | 'Low (Market-driven)';
  analogy: string;
  keyRisk: string;
}

export const POWER_PRICING_MECHANISMS: PricingMechanism[] = [
  {
    id: 'ppa',
    name: 'Power Purchase Agreement (PPA)',
    shortLabel: 'Long-Term PPA',
    plainSummary: 'Lock your customer and price for 25 years before spending a single rupee building the plant.',
    howItWorks: 'The generator promises electricity; the DISCOM or corporate buyer promises a fixed ₹/kWh price (thermal contracts usually pass coal bills straight through).',
    whoUsesIt: 'Solar & wind IPPs, NTPC, thermal plants, corporate renewable buyers.',
    priceStability: 'High',
    analogy: 'Like signing a 25-year lease with a trusted tenant before laying the first brick.',
    keyRisk: 'Even a great contract hurts if a state utility delays paying your monthly bill for months.',
  },
  {
    id: 'regulated',
    name: 'Regulated Cost-Plus Tariff',
    shortLabel: 'Cost-Plus (Regulated)',
    plainSummary: 'No wild jackpots, no nasty surprises — regulators cover approved costs and grant a steady profit on top.',
    howItWorks: 'CERC (central) or SERCs (state) check every major expense and let PSU utilities earn a fixed regulated return for keeping plants and lines ready.',
    whoUsesIt: 'PSU generators (NTPC, NHPC), regulated transmission utilities, state DISCOMs.',
    priceStability: 'High',
    analogy: 'Like a fair government-set toll fee that pays upkeep plus a reliable annual return.',
    keyRisk: 'If a plant runs over budget or slips below efficiency targets, regulators refuse to pass the extra cost on.',
  },
  {
    id: 'tbcb',
    name: 'TBCB Availability Annuity',
    shortLabel: 'TBCB Annuity',
    plainSummary: 'You get paid the same monthly rent whether 10 cars or 10,000 cars drive on your highway — as long as the road stays open.',
    howItWorks: 'Transmission companies bid the lowest fixed yearly fee to build a line. Once running, they earn steady income for line uptime — not electricity volume.',
    whoUsesIt: 'Power Grid, Adani Energy Solutions, private transmission developers.',
    priceStability: 'High',
    analogy: 'Like paying a fixed monthly fee to keep a fire lane clear and ready 24×7.',
    keyRisk: 'Land disputes, forest permits, and rising loan interest while the line is still being built.',
  },
  {
    id: 'exchange',
    name: 'Power Exchanges (DAM / RTM)',
    shortLabel: 'IEX / Spot Market',
    plainSummary: 'Surge pricing for electricity — cheap on sunny afternoons, pricey on hot humid evenings when every AC turns on.',
    howItWorks: 'Buyers and sellers trade power in 15-minute blocks across Day-Ahead (DAM), Green DAM, or Real-Time (RTM) markets at one Market Clearing Price (MCP).',
    whoUsesIt: 'DISCOMs plugging sudden evening gaps, large factories, and uncontracted generators.',
    priceStability: 'Low (Market-driven)',
    analogy: 'Like airline or cab surge pricing — supply and demand reset the price every 15 minutes.',
    keyRisk: 'Big profit swings: windfalls during heatwaves, slim margins when hydro and solar flood the grid.',
  },
];

export interface StakeholderItem {
  code: string;
  name: string;
  role: string;
  whyItMatters: string;
}

export const POWER_STAKEHOLDERS: StakeholderItem[] = [
  {
    code: 'MoP',
    name: 'Ministry of Power',
    role: 'National Policy & Schemes',
    whyItMatters: 'Sets power-sector laws, DISCOM reform schemes (RDSS), and grid reliability policies.',
  },
  {
    code: 'MNRE',
    name: 'Ministry of New & Renewable Energy',
    role: 'Clean Energy Targets',
    whyItMatters: 'Drives solar, wind, bioenergy, green hydrogen, and India’s 500 GW 2030 non-fossil goal.',
  },
  {
    code: 'CEA',
    name: 'Central Electricity Authority',
    role: 'Technical Planning & Data',
    whyItMatters: 'Publishes installed capacity reports, demand forecasts, and national grid standards.',
  },
  {
    code: 'CERC / SERCs',
    name: 'Electricity Regulators',
    role: 'Tariffs & Market Rules',
    whyItMatters: 'Sets fair electricity tariffs, protects consumers, and oversees power-exchange rules.',
  },
  {
    code: 'Grid-India',
    name: 'Grid Controller (formerly POSOCO)',
    role: 'Real-Time Traffic Cop',
    whyItMatters: 'Acts like air-traffic control for electricity — keeping frequency steady at 50 Hz every second so the country doesn’t trip.',
  },
  {
    code: 'IEX / Exchanges',
    name: 'Power Exchanges',
    role: 'Live Electricity Marketplace',
    whyItMatters: 'Sets India’s live power price every 15 minutes — cheap during breezy afternoons, high during hot evening peaks.',
  },
];

export interface AnalystArchetype {
  id: string;
  name: string;
  businessType: string;
  keyMetrics: { label: string; plainWhy: string }[];
  redFlags: string[];
  deepLink?: { label: string; to: string };
}

export const ANALYST_PLAYBOOK: AnalystArchetype[] = [
  {
    id: 'thermal-genco',
    name: 'Thermal Generator',
    businessType: 'Capital-heavy fuel-to-power utility',
    keyMetrics: [
      { label: 'PLF (Plant Load Factor)', plainWhy: 'Shows what % of maximum capacity the plant actually ran.' },
      { label: 'Fuel Pass-Through / Linkage', plainWhy: 'Protects margins when coal or gas prices jump.' },
      { label: 'PPA Coverage %', plainWhy: 'Higher contracted % means steadier, predictable cash flow.' },
      { label: 'Receivable Days', plainWhy: 'Checks if DISCOM customers are paying bills on time.' },
    ],
    redFlags: ['Rising forced outages', 'Low fuel stock cover', 'Large uncontracted debt'],
  },
  {
    id: 're-ipp',
    name: 'Renewable IPP (Solar / Wind)',
    businessType: 'Long-term contracted infrastructure annuity',
    keyMetrics: [
      { label: 'CUF (Capacity Utilisation)', plainWhy: 'How much actual power a solar/wind site generated vs. rated capacity.' },
      { label: 'Average PPA Tariff & Tenure', plainWhy: 'Locks in predictable revenue for up to 25 years.' },
      { label: 'Net Debt / EBITDA', plainWhy: 'Safe leverage matters because upfront CAPEX is debt-heavy.' },
      { label: 'Counterparty Mix', plainWhy: 'Central agencies (SECI/NTPC) pay faster than weak state DISCOMs.' },
    ],
    redFlags: ['Grid curtailment without compensation', 'Aggressive bidding below return thresholds', 'High floating-rate debt'],
  },
  {
    id: 'transco',
    name: 'Transmission Utility',
    businessType: 'Regulated / annuity grid highway owner',
    keyMetrics: [
      { label: 'Line Availability %', plainWhy: 'Directly drives revenue — keeping lines ready earns the tariff.' },
      { label: 'Commissioning Pipeline', plainWhy: 'Shows when under-build assets start generating cash flow.' },
      { label: 'Interest Coverage Ratio', plainWhy: 'Measures comfort in servicing long-term project debt.' },
    ],
    redFlags: ['Multi-quarter right-of-way delays', 'Cost overruns in fixed TBCB bids'],
  },
  {
    id: 'oem-epc',
    name: 'Equipment OEM / EPC Builder',
    businessType: 'Engineering & project-execution business',
    keyMetrics: [
      { label: 'Order Book & Book-to-Bill', plainWhy: 'Measures multi-year revenue visibility from signed contracts.' },
      { label: 'EBITDA Margin & PVC Clauses', plainWhy: 'Shows whether metal spikes (copper, CRGO steel) hurt profit.' },
      { label: 'OCF vs. PAT Conversion', plainWhy: 'Ensures fast revenue growth is turning into real bank cash.' },
      { label: 'ROCE & Working Capital Days', plainWhy: 'Reveals how efficiently capital turns over inside factories/sites.' },
    ],
    redFlags: ['Big backlog with negative operating cash flow', 'Fixed-price bids in volatile metal markets'],
    deepLink: { label: 'See Techno Electric Case Study', to: '/companies/techno-electric' },
  },
];

export interface VerifiedDataSource {
  name: string;
  scope: string;
  accessType: 'Open REST API' | 'API (Free Key)' | 'Portal / PDF / XLS' | 'Restricted API';
  cost: string;
  cadence: string;
  url: string;
  note: string;
}

export const DATA_SOURCES_AND_APIS: VerifiedDataSource[] = [
  {
    name: 'World Bank Indicators API v2',
    scope: 'Electricity access & per-capita consumption (IND)',
    accessType: 'Open REST API',
    cost: 'Free (no key)',
    cadence: 'Annual',
    url: 'https://api.worldbank.org/v2/country/IND/indicator/EG.USE.ELEC.KH.PC?format=json',
    note: 'Best zero-friction live API for global macro benchmarking.',
  },
  {
    name: 'Ember Data API (v1)',
    scope: 'India generation mix, demand, CO₂ intensity',
    accessType: 'API (Free Key)',
    cost: 'Free (open source)',
    cadence: 'Monthly / Yearly',
    url: 'https://ember-energy.org/data/api/',
    note: 'Recommended backend integration for clean monthly generation trends.',
  },
  {
    name: 'data.gov.in (OGD Platform)',
    scope: 'CEA power generation, coal stock & MNRE catalogs',
    accessType: 'API (Free Key)',
    cost: 'Free (govt. key)',
    cadence: 'Monthly / Periodic',
    url: 'https://data.gov.in/',
    note: 'Official Indian open-data REST hooks; verify catalog schema stability.',
  },
  {
    name: 'CEA & National Power Portal (NPP)',
    scope: 'Official installed capacity & station generation',
    accessType: 'Portal / PDF / XLS',
    cost: 'Free',
    cadence: 'Daily / Monthly',
    url: 'https://npp.gov.in/',
    note: 'Authoritative Indian baseline; no documented open public REST API.',
  },
  {
    name: 'MNRE / PIB Press Releases',
    scope: 'Non-fossil capacity & 2030 renewable targets',
    accessType: 'Portal / PDF / XLS',
    cost: 'Free',
    cadence: 'Monthly',
    url: 'https://www.pib.gov.in/',
    note: 'Primary source used for the verified Nov 30, 2026 capacity snapshot.',
  },
  {
    name: 'Grid-India (NLDC)',
    scope: 'Daily PSP demand, energy met & frequency reports',
    accessType: 'Portal / PDF / XLS',
    cost: 'Free',
    cadence: 'Daily',
    url: 'https://grid-india.in/',
    note: 'Publishes authoritative PDF/XLS logs; no official open REST API.',
  },
  {
    name: 'CERC',
    scope: 'Tariff orders & market monitoring reports',
    accessType: 'Portal / PDF / XLS',
    cost: 'Free',
    cadence: 'Monthly / Event',
    url: 'https://cercind.gov.in/',
    note: 'Primary regulatory reference for tariffs and exchange rules.',
  },
  {
    name: 'IEX (Indian Energy Exchange)',
    scope: 'DAM, G-DAM & RTM clearing prices (MCP)',
    accessType: 'Restricted API',
    cost: 'Archives free; API licensed',
    cadence: '15-min / Daily',
    url: 'https://www.iexindia.com/',
    note: 'Trading/live API requires membership or authorized ISV licensing.',
  },
];
