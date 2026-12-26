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
    plainSummary: 'A long-term contract (often 15–25 years) locking in a buyer and tariff per unit of electricity.',
    howItWorks: 'The power plant commits to supply power; the DISCOM or corporate buyer pays the agreed ₹/kWh rate (often with fixed capacity + fuel pass-through for thermal).',
    whoUsesIt: 'Solar & wind IPPs, NTPC, thermal plants, corporate renewable buyers.',
    priceStability: 'High',
    analogy: 'Like signing a 25-year rent agreement with a reliable tenant before building a house.',
    keyRisk: 'Buyer payment delays (receivables) or renegotiation pressure if market tariffs drop.',
  },
  {
    id: 'regulated',
    name: 'Regulated Cost-Plus Tariff',
    shortLabel: 'Cost-Plus (Regulated)',
    plainSummary: 'Regulators approve a fair return on equity on top of approved costs and depreciation.',
    howItWorks: 'CERC (central) or SERCs (state) review prudent plant costs, fuel expenses, and interest, allowing a regulated return for keeping assets available.',
    whoUsesIt: 'PSU generators (NTPC, NHPC), regulated transmission utilities, state DISCOMs.',
    priceStability: 'High',
    analogy: 'Like a government-set toll fee calculated to cover highway upkeep plus a capped return.',
    keyRisk: 'Regulatory disallowances if a project goes over budget or misses efficiency norms.',
  },
  {
    id: 'tbcb',
    name: 'TBCB Availability Annuity',
    shortLabel: 'TBCB Annuity',
    plainSummary: 'Competitive bidding awards transmission lines to whoever quotes the lowest fixed yearly fee.',
    howItWorks: 'Once the transmission line is ready, the owner gets paid every month for line availability (uptime) — regardless of how much power flows through it.',
    whoUsesIt: 'Power Grid, Adani Energy Solutions, private transmission developers.',
    priceStability: 'High',
    analogy: 'Like paying a fixed monthly fee to keep a fire lane open and ready 24×7.',
    keyRisk: 'Construction delays, land right-of-way hurdles, and interest-rate swings during build.',
  },
  {
    id: 'exchange',
    name: 'Power Exchanges (DAM / RTM)',
    shortLabel: 'IEX / Spot Market',
    plainSummary: 'An online stock-exchange-style marketplace where electricity is traded in 15-minute blocks.',
    howItWorks: 'Buyers and sellers submit bids for the Day-Ahead Market (DAM), Green DAM, or Real-Time Market (RTM). One Market Clearing Price (MCP) matches supply and demand.',
    whoUsesIt: 'DISCOMs covering sudden peaks, industrial buyers, merchant generators.',
    priceStability: 'Low (Market-driven)',
    analogy: 'Like airline or hotel pricing — cheap during quiet afternoons, pricey during hot evening peaks.',
    keyRisk: 'Big profit swings: high upside in shortages, lower prices when solar/hydro flood the grid.',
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
    role: 'Real-Time System Operator',
    whyItMatters: 'Keeps grid frequency balanced at 50 Hz every second and publishes daily demand reports.',
  },
  {
    code: 'IEX / Exchanges',
    name: 'Power Exchanges',
    role: 'Short-Term Price Discovery',
    whyItMatters: 'Matches buyers and sellers across 15-minute blocks (DAM, G-DAM, RTM).',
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
