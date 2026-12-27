export type EnergyStageId = 'generation' | 'transmission' | 'distribution' | 'consumers';

export type EnergySegmentCategory = 'generation' | 'grid' | 'equipment';

export type EnergySegmentId =
  | 'thermal'
  | 'hydro'
  | 'solar'
  | 'wind'
  | 'nuclear'
  | 'transmission'
  | 'distribution'
  | 'power-equipment';

export interface EnergyStage {
  id: EnergyStageId;
  step: string;
  title: string;
  shortRole: string;
  voltageRange: string;
  analogy: string;
  whatHappens: string;
  businesses: string[];
  howTheyEarn: string;
  keyChallenge: string;
  accent: string;
}

export interface EnergySegment {
  id: EnergySegmentId;
  name: string;
  category: EnergySegmentCategory;
  categoryLabel: string;
  tagline: string;
  plainSummary: string;
  revenueType: string;
  capexLevel: 'High' | 'Very High' | 'Medium';
  fuelRisk: string;
  strengths: string[];
  watchOuts: string[];
  deepLink?: { label: string; to: string };
  accent: string;
}

export interface MoneyPillar {
  id: string;
  title: string;
  shortTag: string;
  plainMeaning: string;
  analogy: string;
  example: string;
  watchFor: string;
}

export interface IllustrativeEconomics {
  id: string;
  label: string;
  note: string;
  bars: { name: string; value: number; color: string }[];
}

export interface IndustryDriver {
  id: string;
  title: string;
  direction: 'Tailwind' | 'Two-way' | 'Structural';
  summary: string;
  whoBenefits: string;
  whoFacesPressure: string;
  plainTakeaway: string;
}

export interface LearningTopic {
  id: string;
  step: string;
  title: string;
  beginnerSummary: string;
  analystInsight: string;
  keyTerms: string[];
  link?: { label: string; to: string };
}

export const ENERGY_STAGES: EnergyStage[] = [
  {
    id: 'generation',
    step: '01',
    title: 'Generation',
    shortRole: 'Makes electricity',
    voltageRange: '11 kV – 25 kV',
    analogy: 'Like a giant water pump that creates pressure in the pipe.',
    whatHappens:
      'Power plants convert primary energy — coal, sunlight, wind, falling water, or nuclear heat — into electrical energy.',
    businesses: ['NTPC', 'Tata Power', 'Adani Power', 'NHPC', 'Solar & Wind IPPs'],
    howTheyEarn:
      'Long-term contracts (Power Purchase Agreements, or PPAs) that lock in a price per unit (kWh), or selling power daily on electricity exchanges.',
    keyChallenge: 'Getting steady fuel, dealing with weather changes (for solar and wind), and the huge upfront cost to build a plant.',
    accent: '#22b573',
  },
  {
    id: 'transmission',
    step: '02',
    title: 'Transmission',
    shortRole: 'Moves power far',
    voltageRange: '132 kV – 765 kV / HVDC',
    analogy: 'Like express highways that carry bulk traffic cleanly between cities.',
    whatHappens:
      'Step-up transformers boost voltage dramatically so power travels hundreds of kilometres over high-voltage towers with low heat loss.',
    businesses: ['Power Grid (PGCIL)', 'Adani Energy Solutions', 'Sterlite Power', 'TBCB Developers'],
    howTheyEarn:
      'Regulated availability tariffs — paid for keeping the highway open and reliable, not just volume carried.',
    keyChallenge: 'Right-of-way land clearances, multi-year construction timelines, and grid stability.',
    accent: '#4fd193',
  },
  {
    id: 'distribution',
    step: '03',
    title: 'Distribution',
    shortRole: 'Delivers locally',
    voltageRange: '11 kV – 33 kV → 230 V / 415 V',
    analogy: 'Like city streets and neighborhood pipes delivering water to every home.',
    whatHappens:
      'Step-down substations and pole-mounted transformers lower voltage to safe household levels and bill end customers.',
    businesses: ['State DISCOMs', 'Tata Power Delhi', 'CESC', 'Torrent Power', 'Smart Metering AMI'],
    howTheyEarn:
      'Regulated retail tariffs charged to households, shops, and factories per unit of electricity consumed.',
    keyChallenge: 'Billing & collection losses (AT&C), delayed subsidies, and high working-capital cycles.',
    accent: '#d9a04a',
  },
  {
    id: 'consumers',
    step: '04',
    title: 'End Consumers',
    shortRole: 'Uses electricity',
    voltageRange: '230 V (Homes) · 415 V – 132 kV (Industry)',
    analogy: 'Every switch, AC, metro train, factory machine, and AI server rack.',
    whatHappens:
      'Homes, farms, railways, offices, factories, and hyperscale data centres turn electricity into comfort, transport, goods, and digital services.',
    businesses: ['Households', 'Manufacturing Plants', 'Railways & Metros', 'Data Centres', 'EV Charging'],
    howTheyEarn:
      'They pay electricity bills (or install captive solar/storage to lower energy costs).',
    keyChallenge: 'Peak evening demand spikes, power-quality reliability, and rising electricity costs.',
    accent: '#8ec1ec',
  },
];

export const ENERGY_SEGMENTS: EnergySegment[] = [
  {
    id: 'thermal',
    name: 'Thermal',
    category: 'generation',
    categoryLabel: 'Generation',
    tagline: 'Coal & gas plants providing steady 24×7 baseload power',
    plainSummary:
      'Burns fuel to boil water into steam that spins giant turbines. Still the backbone of India’s round-the-clock electricity supply.',
    revenueType: 'Fixed capacity charge + variable fuel pass-through',
    capexLevel: 'Very High',
    fuelRisk: 'High (coal/gas prices & logistics)',
    strengths: ['Runs day and night regardless of weather', 'Handles sudden peak demand reliably'],
    watchOuts: ['Carbon emissions & tightening environmental rules', 'Fuel supply and water constraints'],
    accent: '#d9a04a',
  },
  {
    id: 'hydro',
    name: 'Hydro',
    category: 'generation',
    categoryLabel: 'Generation',
    tagline: 'Flowing water & pumped storage acting like giant batteries',
    plainSummary:
      'Uses gravity and river flow (or pumped reservoirs) to spin turbines. Pumped hydro can store daytime solar power for night use.',
    revenueType: 'Regulated long-term tariff',
    capexLevel: 'Very High',
    fuelRisk: 'Zero fuel cost (monsoon dependent)',
    strengths: ['Fast start-up for peak balancing', 'Very long asset life (40–50+ years)'],
    watchOuts: ['Long construction times & geological risks', 'Monsoon variability affects output'],
    accent: '#58a6c9',
  },
  {
    id: 'solar',
    name: 'Solar',
    category: 'generation',
    categoryLabel: 'Generation',
    tagline: 'Fastest-growing zero-fuel generation from sunlight',
    plainSummary:
      'Photovoltaic panels turn sunlight directly into DC electricity, converted to AC via inverters and stepped up to the grid.',
    revenueType: 'Fixed 25-year PPA per kWh',
    capexLevel: 'High',
    fuelRisk: 'None (sunlight is free; irradiance varies)',
    strengths: ['Quick 12–24 month build times', 'Low operating cost once commissioned'],
    watchOuts: ['No generation at night without battery storage', 'Grid curtailment & module price swings'],
    accent: '#e0ae57',
  },
  {
    id: 'wind',
    name: 'Wind',
    category: 'generation',
    categoryLabel: 'Generation',
    tagline: 'Tall turbines capturing strong coastal & corridor winds',
    plainSummary:
      'Moving air spins rotor blades connected to a generator inside the nacelle, often complementing solar with stronger evening/monsoon output.',
    revenueType: 'Fixed PPA or hybrid solar-wind contract',
    capexLevel: 'High',
    fuelRisk: 'None (wind speed varies seasonally)',
    strengths: ['Often generates when solar drops off', 'Pairs well with solar in hybrid parks'],
    watchOuts: ['Site/land constraints at windy locations', 'Higher maintenance on moving turbines'],
    accent: '#4fd193',
  },
  {
    id: 'nuclear',
    name: 'Nuclear',
    category: 'generation',
    categoryLabel: 'Generation',
    tagline: 'Compact, low-carbon baseload running continuously',
    plainSummary:
      'Controlled nuclear fission produces heat to generate steam without burning fossil fuels, delivering very high plant availability.',
    revenueType: 'Regulated long-term tariff',
    capexLevel: 'Very High',
    fuelRisk: 'Low-to-medium (uranium contracts)',
    strengths: ['Massive clean power from small land area', 'Steady 24×7 output for decades'],
    watchOuts: ['Strict safety licensing & long build cycles', 'High upfront capital and waste handling'],
    accent: '#a78bfa',
  },
  {
    id: 'transmission',
    name: 'Transmission',
    category: 'grid',
    categoryLabel: 'Grid & Delivery',
    tagline: 'High-voltage highways moving bulk power across states',
    plainSummary:
      'Owns and operates high-voltage lines, HVDC links, and substations connecting power plants to regional distribution networks.',
    revenueType: 'Regulated / TBCB availability annuity',
    capexLevel: 'Very High',
    fuelRisk: 'None (paid for line availability)',
    strengths: ['Highly predictable cash flows once built', 'Essential enabler of renewable parks'],
    watchOuts: ['Right-of-way and forest approval delays', 'High debt during asset construction'],
    deepLink: { label: 'See Techno Electric EPC case study', to: '/companies/techno-electric' },
    accent: '#22b573',
  },
  {
    id: 'distribution',
    name: 'Distribution',
    category: 'grid',
    categoryLabel: 'Grid & Delivery',
    tagline: 'Last-mile wires, transformers & smart meters reaching customers',
    plainSummary:
      'Manages local substations, poles, cables, smart meters, billing, and customer service across cities, towns, and rural feeders.',
    revenueType: 'Regulated retail tariff per kWh',
    capexLevel: 'Medium',
    fuelRisk: 'Pass-through lag in retail tariffs',
    strengths: ['Direct recurring customer relationship', 'Smart metering improves billing accuracy'],
    watchOuts: ['AT&C technical/commercial losses', 'Delayed subsidy reimbursements & politics'],
    accent: '#d9a04a',
  },
  {
    id: 'power-equipment',
    name: 'Power Equipment',
    category: 'equipment',
    categoryLabel: 'Equipment & EPC',
    tagline: 'Transformers, switchgear, cables & substation builders',
    plainSummary:
      'Manufactures the physical hardware (transformers, breakers, relays) and builds substations needed by every utility and renewable park.',
    revenueType: 'Order-book & tender contracts (often with PVC)',
    capexLevel: 'Medium',
    fuelRisk: 'Metal exposure (CRGO steel, copper, aluminium)',
    strengths: ['Benefits from both generation & grid capex', 'Strong technical barriers in EHV ratings'],
    watchOuts: ['Working-capital swings during fast growth', 'Long utility approval & testing cycles'],
    deepLink: { label: 'Open Transformer Deep Dive', to: '/sectors/indian-transformer' },
    accent: '#34d399',
  },
];

export const MONEY_PILLARS: MoneyPillar[] = [
  {
    id: 'revenue',
    title: 'Revenue',
    shortTag: 'Top line',
    plainMeaning: 'Money earned from selling electricity units, renting grid availability, or delivering equipment contracts.',
    analogy: 'Like rent paid every month for keeping a toll road open (transmission) or selling litres of water (generation).',
    example: 'A 100 MW solar plant sells electricity at a fixed ₹/unit rate under a 25-year PPA.',
    watchFor: 'Whether growth comes from higher volumes, higher prices, or new assets commissioning.',
  },
  {
    id: 'costs',
    title: 'Major Costs',
    shortTag: 'Operating',
    plainMeaning: 'Ongoing expenses to keep plants running or build equipment: coal/gas, copper, CRGO steel, staff, and maintenance.',
    analogy: 'Fuel and tyres for a delivery fleet — the recurring cost of making the service happen.',
    example: 'For thermal plants, fuel is the biggest cost; for solar plants, fuel is zero.',
    watchFor: 'Whether cost increases can be passed through to buyers via tariff or price-variation clauses.',
  },
  {
    id: 'capex',
    title: 'CAPEX',
    shortTag: 'Upfront build',
    plainMeaning: 'Big upfront spending on land, turbines, solar panels, transmission towers, or transformer factories.',
    analogy: 'Buying the house or factory before you can collect a single rupee of rent.',
    example: 'Power plants and grid lines require heavy multi-year CAPEX before revenue starts.',
    watchFor: 'Whether new projects finish on schedule and within budgeted cost.',
  },
  {
    id: 'margins',
    title: 'Margins',
    shortTag: 'Slice kept',
    plainMeaning: 'How much profit stays from every ₹100 of revenue after operating expenses (EBITDA margin) or all costs (net margin).',
    analogy: 'If you sell juice for ₹100 and spend ₹80 making it, your operating margin is 20%.',
    example: 'High-voltage transmission and solar IPPs often show high EBITDA margins because running costs are low.',
    watchFor: 'High EBITDA margin does not always mean high net profit if interest and depreciation are huge.',
  },
  {
    id: 'debt',
    title: 'Debt',
    shortTag: 'Borrowing',
    plainMeaning: 'Bank loans and bonds used to fund expensive long-life assets like plants and transmission corridors.',
    analogy: 'A home loan repaid steadily out of monthly salary (or contracted PPA cash flows).',
    example: 'Stable regulated utilities can comfortably carry more debt than cyclical EPC builders.',
    watchFor: 'Interest coverage and whether debt is tied to fixed, contracted cash flows.',
  },
  {
    id: 'working-capital',
    title: 'Working Capital',
    shortTag: 'Cash timing',
    plainMeaning: 'Cash tied up between paying suppliers/workers today and collecting bills from utilities later.',
    analogy: 'Paying grocery bills on day 1 while waiting 90 days for your customer to pay you back.',
    example: 'Fast-growing EPC contractors can report high profits yet negative operating cash flow if receivables pile up.',
    watchFor: 'Receivable days and Operating Cash Flow (OCF) vs. Net Profit (PAT).',
  },
];

export const ILLUSTRATIVE_ECONOMICS: IllustrativeEconomics[] = [
  {
    id: 'thermal-gen',
    label: 'Thermal Plant',
    note: 'Illustrative split of ₹100 revenue: heavy recurring fuel cost leaves moderate EBITDA margin.',
    bars: [
      { name: 'Fuel & O&M', value: 64, color: '#d9a04a' },
      { name: 'Depreciation', value: 11, color: '#8ec1ec' },
      { name: 'Interest', value: 10, color: '#c99738' },
      { name: 'Tax & Other', value: 5, color: '#8b9991' },
      { name: 'Net Profit', value: 10, color: '#22b573' },
    ],
  },
  {
    id: 'solar-ipp',
    label: 'Solar IPP',
    note: 'Illustrative split of ₹100 revenue: zero fuel cost creates very high EBITDA margin, balanced by debt & depreciation.',
    bars: [
      { name: 'O&M Costs', value: 16, color: '#d9a04a' },
      { name: 'Depreciation', value: 30, color: '#8ec1ec' },
      { name: 'Interest', value: 32, color: '#c99738' },
      { name: 'Tax & Other', value: 6, color: '#8b9991' },
      { name: 'Net Profit', value: 16, color: '#22b573' },
    ],
  },
  {
    id: 'transmission-util',
    label: 'Grid Transmission',
    note: 'Illustrative split of ₹100 revenue: availability-based annuity yields high operating margins and predictable debt service.',
    bars: [
      { name: 'Line O&M', value: 14, color: '#d9a04a' },
      { name: 'Depreciation', value: 28, color: '#8ec1ec' },
      { name: 'Interest', value: 31, color: '#c99738' },
      { name: 'Tax & Other', value: 7, color: '#8b9991' },
      { name: 'Net Profit', value: 20, color: '#22b573' },
    ],
  },
  {
    id: 'equipment-oem',
    label: 'Power Equipment OEM',
    note: 'Illustrative split of ₹100 revenue: raw materials (copper, CRGO steel) dominate costs, with lower debt intensity.',
    bars: [
      { name: 'Raw Materials', value: 68, color: '#d9a04a' },
      { name: 'Staff & Plant', value: 14, color: '#8ec1ec' },
      { name: 'Dep. & Fin.', value: 5, color: '#c99738' },
      { name: 'Tax', value: 3, color: '#8b9991' },
      { name: 'Net Profit', value: 10, color: '#22b573' },
    ],
  },
];

export const INDUSTRY_DRIVERS: IndustryDriver[] = [
  {
    id: 'demand',
    title: 'Electricity Demand',
    direction: 'Tailwind',
    summary: 'Rising incomes, air-conditioning, manufacturing, EV charging, and AI data centres lift total power consumption.',
    whoBenefits: 'Generators, transmission corridors, transformer & cable OEMs',
    whoFacesPressure: 'Weak DISCOMs managing expensive evening peak purchases',
    plainTakeaway: 'Every new factory, metro line, or data centre creates multi-year grid demand.',
  },
  {
    id: 'fuel',
    title: 'Fuel & Metal Prices',
    direction: 'Two-way',
    summary: 'Coal, gas, copper, aluminium, and imported CRGO steel swing costs sharply across power plants and equipment makers.',
    whoBenefits: 'Renewables (zero fuel) when coal/gas rises; OEMs with PVC clauses',
    whoFacesPressure: 'Fixed-price EPC bidders and unhedged equipment suppliers',
    plainTakeaway: 'Check whether contracts pass cost spikes through or lock the company in.',
  },
  {
    id: 'policy',
    title: 'Government Policy',
    direction: 'Structural',
    summary: 'Tariff norms, renewable targets, smart-metering schemes (RDSS), and mandatory efficiency standards (BEE/BIS) shape investment.',
    whoBenefits: 'Compliant manufacturers, smart-meter AMI operators, grid developers',
    whoFacesPressure: 'Unorganized low-efficiency players unable to pass strict testing',
    plainTakeaway: 'Policy decides both where capital flows and which standards win tenders.',
  },
  {
    id: 'renewables',
    title: 'Renewable Adoption',
    direction: 'Tailwind',
    summary: 'Rapid solar and wind buildout reshapes where power is produced — often in deserts and coasts far from cities.',
    whoBenefits: 'Solar/wind IPPs, HVDC links, inverter-duty transformer OEMs',
    whoFacesPressure: 'Old inflexible thermal plants forced to ramp down during sunny afternoons',
    plainTakeaway: 'Clean power needs new highways and transformers to reach urban load centres.',
  },
  {
    id: 'infra',
    title: 'Infrastructure CAPEX',
    direction: 'Tailwind',
    summary: 'National transmission expansion, railway electrification, and industrial corridors unlock large order books.',
    whoBenefits: 'Substation EPC builders, switchgear & EHV transformer manufacturers',
    whoFacesPressure: 'Highly leveraged bidders facing site or approval delays',
    plainTakeaway: 'CAPEX cycles create big backlogs — execution speed decides who turns orders into cash.',
  },
  {
    id: 'storage',
    title: 'Storage & Grid Modernisation',
    direction: 'Structural',
    summary: 'Battery storage (BESS), pumped hydro, and smart meters solve the evening mismatch between solar supply and peak demand.',
    whoBenefits: 'Pumped hydro, BESS integrators, grid-automation & AMI software firms',
    whoFacesPressure: 'Legacy systems relying on manual metering and slow dispatch',
    plainTakeaway: 'The next phase of power isn’t just making clean energy — it’s storing and managing it.',
  },
];

export const LEARNING_JOURNEY_TOPICS: LearningTopic[] = [
  {
    id: 'basics',
    step: '01',
    title: 'Why electricity can’t just be stored in a warehouse',
    beginnerSummary:
      'Unlike shoes or rice, electricity must usually be produced and consumed at the exact same instant. That’s why the grid needs constant balancing every second.',
    analystInsight:
      'Grid frequency (50 Hz in India) acts as the real-time balance gauge between supply and load. Deviation penalties (DSM) and ancillary reserves incentivize flexible hydro, gas, and BESS assets.',
    keyTerms: ['Grid Frequency', 'Baseload', 'Peak Demand'],
  },
  {
    id: 'voltage',
    step: '02',
    title: 'Why we boost voltage to travel long distances',
    beginnerSummary:
      'Raising voltage lowers current in the wire, drastically reducing heat losses — letting power travel hundreds of kilometres before stepping down safely near your home.',
    analystInsight:
      'Transmission losses scale with I²R. Stepping up to 400–765 kV AC or HVDC cuts losses sharply, making EHV transformers, bushings, and switchgear critical choke points with high entry barriers.',
    keyTerms: ['Step-Up / Step-Down', 'HVDC', 'Transmission Loss'],
    link: { label: 'Explore Transformer Guide', to: '/sectors/indian-transformer' },
  },
  {
    id: 'ppa-vs-merchant',
    step: '03',
    title: 'Contracted steady tariffs vs. spot market swings',
    beginnerSummary:
      'Some plants lock in a fixed buyer for 25 years (safe, predictable). Others sell on daily exchanges (big upside in shortages, big risk when supply is plentiful).',
    analystInsight:
      'Compare regulated RoE / TBCB annuity assets (lower beta, higher leverage capacity) against merchant generation portfolios exposed to exchange price caps and fuel spread volatility.',
    keyTerms: ['PPA', 'TBCB', 'Merchant Power'],
  },
  {
    id: 'cash-conversion',
    step: '04',
    title: 'Why big profits don’t always mean cash in the bank',
    beginnerSummary:
      'Power utilities and contractors often bill customers months after completing work. Always check if reported profit actually turned into real operating cash flow.',
    analystInsight:
      'Evaluate receivables days, contract assets/unbilled revenue, DISCOM payment discipline, and OCF/EBITDA conversion before taking headline PAT growth at face value.',
    keyTerms: ['Working Capital', 'Operating Cash Flow', 'Receivable Days'],
    link: { label: 'See Techno Electric Case Study', to: '/companies/techno-electric' },
  },
  {
    id: 'grid-capex',
    step: '05',
    title: 'How government capex flows into real companies',
    beginnerSummary:
      'When public agencies approve new power corridors or smart-meter programs, money flows from budgets → tenders → EPC contractors → equipment makers.',
    analystInsight:
      'Track order inflows, L1 pipeline, book-to-bill ratio, and execution pacing rather than announcement headlines alone — distinguishing budgeted allocations from awarded tenders.',
    keyTerms: ['Order Book', 'L1 Bidder', 'Book-to-Bill'],
    link: { label: 'Open Govt. Capex Flow Visual', to: '/visuals/govt-capex' },
  },
  {
    id: 'valuation-lens',
    step: '06',
    title: 'Why analysts evaluate each segment differently',
    beginnerSummary:
      'A solar park acts like a bond with predictable payouts. A transformer factory acts like a precision engineering business. You shouldn’t judge both with the same yardstick.',
    analystInsight:
      'Pair EV/EBITDA and cash yield for long-life regulated/PPA assets with ROCE, working-capital turns, margin resilience, and cycle-adjusted order-book quality for OEMs and EPC firms.',
    keyTerms: ['EBITDA', 'ROCE', 'CAPEX Cycle'],
    link: { label: 'Browse Business Glossary', to: '/glossary' },
  },
];

export type JourneyStageId =
  | 'sources'
  | 'generation'
  | 'transmission'
  | 'substations'
  | 'distribution'
  | 'consumers';

export interface JourneyStage {
  id: JourneyStageId;
  step: string;
  title: string;
  shortTag: string;
  voltage: string;
  analogy: string;
  whatHappens: string;
  infrastructure: string[];
  businesses: string[];
  howTheyEarn: string;
  color: string;
  /** SVG center coordinates on the 1000×300 interactive ecosystem canvas. */
  x: number;
  y: number;
}

export const ELECTRICITY_JOURNEY_6: JourneyStage[] = [
  {
    id: 'sources',
    step: '01',
    title: 'Energy Sources',
    shortTag: 'Raw energy',
    voltage: 'Primary fuel',
    analogy: 'Ingredients before cooking — coal, sunlight, moving wind, falling water, or uranium.',
    whatHappens:
      'Raw natural energy is mined, captured, or channeled to power plants. Its price and reliability quietly decide how expensive electricity becomes.',
    infrastructure: ['Coal mines & rail links', 'Solar irradiance corridors', 'Hydro river basins', 'Gas pipelines'],
    businesses: ['Coal India', 'Upstream Oil & Gas', 'Uranium Suppliers', 'Land Aggregators'],
    howTheyEarn: 'Long-term fuel supply agreements (FSAs), royalties, or commodity pricing per tonne/unit.',
    color: '#d9a04a',
    x: 86,
    y: 162,
  },
  {
    id: 'generation',
    step: '02',
    title: 'Generation',
    shortTag: 'Makes power',
    voltage: '11–25 kV',
    analogy: 'The giant pump that turns raw energy into flowing electrical pressure.',
    whatHappens:
      'Turbines or photovoltaic panels convert fuel or sunlight into electricity, running round-the-clock (thermal/hydro/nuclear) or during sunny/windy hours (solar/wind).',
    infrastructure: ['Boilers & steam turbines', 'Solar PV modules', 'Wind nacelles', 'Generator step-up units'],
    businesses: ['NTPC', 'Tata Power', 'Adani Power', 'NHPC', 'Solar & Wind IPPs'],
    howTheyEarn: 'Fixed 25-year PPAs, regulated tariffs, or daily spot prices on power exchanges (₹/kWh).',
    color: '#22b573',
    x: 254,
    y: 120,
  },
  {
    id: 'transmission',
    step: '03',
    title: 'Transmission',
    shortTag: 'Bulk highways',
    voltage: '132–765 kV / HVDC',
    analogy: 'Express highways carrying electricity across states with minimal heat loss.',
    whatHappens:
      'High-voltage steel towers and HVDC corridors transport huge volumes of electricity hundreds of kilometres from remote plants and desert solar parks toward cities.',
    infrastructure: ['Lattice steel towers', 'HVDC converter links', 'ACSR conductors', 'Optical ground wires'],
    businesses: ['Power Grid (PGCIL)', 'Adani Energy Solutions', 'Sterlite Power', 'TBCB Developers'],
    howTheyEarn: 'Availability-based annuity tariffs — paid for keeping the highway open and reliable.',
    color: '#4fd193',
    x: 422,
    y: 168,
  },
  {
    id: 'substations',
    step: '04',
    title: 'Substations',
    shortTag: 'Voltage control',
    voltage: 'Step-up / Step-down',
    analogy: 'Highway interchanges & traffic signals that switch, protect, and step down voltage.',
    whatHappens:
      'Transformers safely raise or lower voltage while switchgear, breakers, and relays isolate faults in milliseconds so a single tree fall doesn’t black out an entire city.',
    infrastructure: ['Power transformers', 'GIS/AIS switchgear', 'Circuit breakers', 'Protection relays'],
    businesses: ['Transformer OEMs', 'Hitachi Energy / Siemens', 'Techno Electric (EPC)', 'Switchgear Makers'],
    howTheyEarn: 'Competitive tenders & turnkey EPC contracts (often with metal price-variation clauses).',
    color: '#e0ae57',
    x: 590,
    y: 120,
  },
  {
    id: 'distribution',
    step: '05',
    title: 'Distribution',
    shortTag: 'Local streets',
    voltage: '11–33 kV → 230/415 V',
    analogy: 'Neighborhood water pipes delivering safe flow to every street, shop, and home.',
    whatHappens:
      'Local wires, pole-mounted transformers, and smart digital meters bring safe voltage to millions of accounts — handling billing, maintenance, and outage repair.',
    infrastructure: ['Feeder lines & cables', 'Distribution transformers', 'Smart meters (AMI)', 'Billing software'],
    businesses: ['State DISCOMs', 'Tata Power Delhi', 'CESC', 'Torrent Power', 'AMI Operators'],
    howTheyEarn: 'Regulated retail tariffs billed per unit (kWh) consumed across homes and businesses.',
    color: '#58a6c9',
    x: 758,
    y: 168,
  },
  {
    id: 'consumers',
    step: '06',
    title: 'End Consumers',
    shortTag: 'Powers life',
    voltage: '230 V · 415 V · 132 kV',
    analogy: 'Every switch, factory machine, metro train, EV charger, and AI server rack.',
    whatHappens:
      'Households, farms, railways, factories, offices, and hyperscale data centres turn electricity into comfort, transport, physical goods, and cloud computing.',
    infrastructure: ['Home & office panels', 'Factory motors', 'EV fast chargers', 'Data-centre UPS racks'],
    businesses: ['Households', 'Steel & Cement Plants', 'Railways & Metros', 'Hyperscale Data Centres'],
    howTheyEarn: 'They are the demand engine — paying electricity bills that fund the entire chain upstream.',
    color: '#8ec1ec',
    x: 916,
    y: 132,
  },
];

export interface GenerationTechCard {
  id: 'thermal' | 'hydro' | 'solar' | 'wind';
  name: string;
  role: string;
  oneLiner: string;
  bestAt: string;
  limitation: string;
  accent: string;
  /** Visual 1–5 comparison ratings (illustrative qualitative comparison). */
  reliability247: number;
  zeroFuelBenefit: number;
  buildSpeed: number;
}

export const GENERATION_TECH_SHOWCASE: GenerationTechCard[] = [
  {
    id: 'thermal',
    name: 'Thermal',
    role: '24×7 Baseload Anchor',
    oneLiner: 'Burns coal or gas to boil steam and spin turbines — steady output day and night.',
    bestAt: 'Covering peak evening demand and powering heavy industry reliably.',
    limitation: 'Ongoing fuel cost, water use, and carbon emissions.',
    accent: '#d9a04a',
    reliability247: 5,
    zeroFuelBenefit: 1,
    buildSpeed: 2,
  },
  {
    id: 'hydro',
    name: 'Hydro',
    role: 'Grid Stabilizer & Storage',
    oneLiner: 'Gravity pulls river or reservoir water through turbines — ramping up in seconds.',
    bestAt: 'Balancing sudden spikes and storing daytime solar via pumped hydro.',
    limitation: 'Long build times and monsoon dependence.',
    accent: '#58a6c9',
    reliability247: 4,
    zeroFuelBenefit: 5,
    buildSpeed: 1,
  },
  {
    id: 'solar',
    name: 'Solar',
    role: 'Fastest Clean Growth',
    oneLiner: 'Silent silicon panels convert sunlight straight into power with zero fuel burned.',
    bestAt: 'Cheapest daytime electricity and fastest 12–24 month deployment.',
    limitation: 'Stops at sunset unless paired with batteries or pumped hydro.',
    accent: '#e0ae57',
    reliability247: 2,
    zeroFuelBenefit: 5,
    buildSpeed: 5,
  },
  {
    id: 'wind',
    name: 'Wind',
    role: 'Complementary Clean Power',
    oneLiner: 'Coastal and corridor breezes spin giant blades — often strongest when sun fades.',
    bestAt: 'Pairing with solar in hybrid parks for smoother round-the-clock output.',
    limitation: 'Site-specific wind speeds and higher mechanical maintenance.',
    accent: '#4fd193',
    reliability247: 3,
    zeroFuelBenefit: 5,
    buildSpeed: 4,
  },
];
