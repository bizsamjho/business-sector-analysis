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
    tagline: 'Why India still leans on coal when the sun goes down',
    plainSummary:
      'Think of coal plants as the workhorse you call at 9 PM when millions of ACs run and solar panels sleep. Because regulated plants like NTPC pass coal bills straight to buyers, profits depend far more on staying ready to run — and getting paid on time — than on coal prices.',
    revenueType: 'Fixed capacity charge + variable fuel pass-through',
    capexLevel: 'Very High',
    fuelRisk: 'High (if not passed through in the contract)',
    strengths: ['Runs 24×7 regardless of clouds or calm winds', 'Regulated plants earn steady returns for staying available'],
    watchOuts: ['Imported-coal plants without pass-through get squeezed when prices spike', 'Stricter emission rules add extra upgrade spending'],
    accent: '#d9a04a',
  },
  {
    id: 'hydro',
    name: 'Hydro',
    category: 'generation',
    categoryLabel: 'Generation',
    tagline: 'Nature’s giant rechargeable battery — with a 10-year build wait',
    plainSummary:
      'No fuel bill at all — falling water spins the turbine. Pumped hydro takes it further: use cheap daytime solar to pump water uphill, then release it at night when electricity prices peak. The catch? Moving mountains and clearing forests takes years.',
    revenueType: 'Regulated long-term tariff',
    capexLevel: 'Very High',
    fuelRisk: 'Zero fuel cost (monsoon sets yearly output)',
    strengths: ['Starts up in seconds to rescue sudden evening peaks', 'Once built, plants run for 40–50+ years at tiny running cost'],
    watchOuts: ['Floods, landslides, and delays regularly stretch project budgets', 'A weak monsoon immediately lowers units generated that year'],
    accent: '#58a6c9',
  },
  {
    id: 'solar',
    name: 'Solar',
    category: 'generation',
    categoryLabel: 'Generation',
    tagline: 'Cheapest power on a sunny afternoon — zero at 8 PM',
    plainSummary:
      'Solar parks behave less like factories and more like fixed-deposit bonds: spend big upfront, lock a 25-year buyer price, and sunlight is free. The real business risk isn’t fuel — it’s interest rates, panel costs, and whether the grid can actually carry the power away.',
    revenueType: 'Fixed 25-year PPA per kWh',
    capexLevel: 'High',
    fuelRisk: 'None (sunlight is free; weather varies slightly)',
    strengths: ['Fastest to build (12–24 months) from land to cash flow', 'Cheapest electricity per unit during daylight hours'],
    watchOuts: ['Generates nothing after sunset without batteries or hydro backup', 'Aggressive bidding leaves almost zero cushion if borrowing costs rise'],
    accent: '#e0ae57',
  },
  {
    id: 'wind',
    name: 'Wind',
    category: 'generation',
    categoryLabel: 'Generation',
    tagline: 'Often picks up right when the afternoon sun fades',
    plainSummary:
      'Wind farms pair naturally with solar: coastal and desert breezes often blow hardest during evenings and monsoons. Smart developers now bundle solar + wind into hybrid parks to sell steadier power at better prices than either source alone.',
    revenueType: 'Fixed PPA or hybrid solar-wind contract',
    capexLevel: 'High',
    fuelRisk: 'None (wind speeds vary season to season)',
    strengths: ['Balances solar’s daytime-only gap in hybrid tenders', 'No fuel risk once turbines are turning'],
    watchOuts: ['Best windy sites are already crowded, pushing up land costs', 'Giant spinning blades and gearboxes need more upkeep than solar'],
    accent: '#4fd193',
  },
  {
    id: 'nuclear',
    name: 'Nuclear',
    category: 'generation',
    categoryLabel: 'Generation',
    tagline: 'Massive round-the-clock clean power on a tiny patch of land',
    plainSummary:
      'Unlike solar (which sprawls across thousands of acres), one nuclear station delivers steady carbon-free power 24×7 from a compact site. The trade-off is steep: decade-long build times, heavy upfront cash, and strict sovereign safety oversight.',
    revenueType: 'Regulated long-term tariff',
    capexLevel: 'Very High',
    fuelRisk: 'Low-to-medium (long-term uranium supply treaties)',
    strengths: ['Huge zero-carbon output from minimal land', 'Decades of predictable baseload running hours'],
    watchOuts: ['Very slow licensing and construction timelines', 'Small share today (8.78 GW of 569.35 GW as of Nov 2026)'],
    accent: '#a78bfa',
  },
  {
    id: 'transmission',
    name: 'Transmission',
    category: 'grid',
    categoryLabel: 'Grid & Delivery',
    tagline: 'The toll highway that gets paid just for staying open',
    plainSummary:
      'Think of Power Grid or private TBCB developers like highway owners paid a fixed monthly rent just for keeping the road open 99.8% of the time — regardless of traffic. Every new desert solar park creates urgent demand for these bulk highways to reach cities.',
    revenueType: 'Regulated / TBCB availability annuity',
    capexLevel: 'Very High',
    fuelRisk: 'None (paid for line uptime, not power volume)',
    strengths: ['Among the steadiest, bond-like cash flows in Indian power', 'Direct winner of every new solar, wind, and data-centre buildout'],
    watchOuts: ['Land right-of-way disputes and forest permits stall projects', 'Heavy debt piles up before the line switches on and earns a rupee'],
    deepLink: { label: 'See Techno Electric EPC case study', to: '/companies/techno-electric' },
    accent: '#22b573',
  },
  {
    id: 'distribution',
    name: 'Distribution',
    category: 'grid',
    categoryLabel: 'Grid & Delivery',
    tagline: 'The middleman selling power at prices politics often caps',
    plainSummary:
      'DISCOMs buy electricity at real wholesale prices, deliver it to millions of homes, and collect the bills. When power leaks out unpaid (AT&C losses) or tariffs lag behind rising fuel costs, even booming demand can push a state utility deep into loss.',
    revenueType: 'Regulated retail tariff per kWh',
    capexLevel: 'Medium',
    fuelRisk: 'High pass-through lag in retail electricity bills',
    strengths: ['Essential daily service — customers always need the switch on', 'Prepaid smart meters are cutting theft and speeding up cash collection'],
    watchOuts: ['High AT&C billing & theft losses drain cash before it reaches generators', 'Delayed state government subsidies choke working capital'],
    accent: '#d9a04a',
  },
  {
    id: 'power-equipment',
    name: 'Power Equipment',
    category: 'equipment',
    categoryLabel: 'Equipment & EPC',
    tagline: 'Sells the picks and shovels of the entire grid boom',
    plainSummary:
      'Before a single watt leaves a new solar park, factory, or AI data centre, someone must buy transformers, switchgear, and cables. Firms like Siemens Energy, Hitachi Energy, CG Power, and GE Vernova T&D profit from the capex wave itself — without owning power plants.',
    revenueType: 'Order-book & tender contracts (often with PVC)',
    capexLevel: 'Medium',
    fuelRisk: 'Metal exposure (CRGO steel, copper, aluminium)',
    strengths: ['Multi-year order books across generation, grid & industrial upgrades', 'Strict high-voltage testing keeps cheap new rivals out'],
    watchOuts: ['Fixed-price bids get crushed if copper or CRGO steel spikes suddenly', 'Fast order growth locks cash inside unfinished factory inventory'],
    deepLink: { label: 'Open Transformer Deep Dive', to: '/sectors/indian-transformer' },
    accent: '#34d399',
  },
];

export const MONEY_PILLARS: MoneyPillar[] = [
  {
    id: 'revenue',
    title: 'Revenue',
    shortTag: 'Top line',
    plainMeaning: 'A power company gets paid in three very different ways: per unit sold, monthly rent for keeping a wire open, or building hardware.',
    analogy: 'Think of selling bottles of water (generation), charging a highway toll (transmission), or selling the pipes (equipment OEMs).',
    example: 'A 100 MW solar park locks one buyer for 25 years — almost like renting a flat to a tenant who never moves out.',
    watchFor: 'Is growth coming from new plants switching on, higher power prices, or a bigger factory order book?',
  },
  {
    id: 'costs',
    title: 'Major Costs',
    shortTag: 'Operating',
    plainMeaning: 'What eats up cash every day? For a coal plant it’s fuel; for a transformer maker it’s copper and steel; for solar it’s almost nothing.',
    analogy: 'Fuel and tyres for a taxi fleet — the bill that arrives every single week whether you like it or not.',
    example: 'Once a solar park is built, sunlight is free for 25 years. Coal plants must buy fuel every single day.',
    watchFor: 'When costs jump, does the company pass the bill to its customer — or eat the loss itself?',
  },
  {
    id: 'capex',
    title: 'CAPEX',
    shortTag: 'Upfront build',
    plainMeaning: 'Power businesses spend thousands of crores upfront before earning their very first rupee — patience and budgets decide who wins.',
    analogy: 'Building an entire apartment block with your own cash before collecting a single month of rent.',
    example: 'A hydro dam or transmission line can soak up cash for 3–7 years before it flips the switch and starts billing.',
    watchFor: 'Does the company finish projects on time, or do delays quietly eat up all the expected profit?',
  },
  {
    id: 'margins',
    title: 'Margins',
    shortTag: 'Slice kept',
    plainMeaning: 'Out of every ₹100 collected, how much stays in the pocket? High operating margin doesn’t always mean huge profit after loans.',
    analogy: 'If you sell juice for ₹100 and spend ₹80 on fruit and rent, you keep ₹20 — unless you still have a big loan EMI to pay.',
    example: 'Solar parks show ~80%+ EBITDA margins because fuel is zero, yet loan interest and depreciation eat most of that slice.',
    watchFor: 'Always check Net Profit alongside EBITDA margin — interest and depreciation tell the rest of the story.',
  },
  {
    id: 'debt',
    title: 'Debt',
    shortTag: 'Borrowing',
    plainMeaning: 'Nobody builds a 1,000 MW power plant with pocket change. Debt helps companies grow fast — as long as customer payments arrive reliably.',
    analogy: 'A safe home loan backed by a steady monthly salary is manageable; the same loan with unpredictable income is risky.',
    example: 'A transmission utility with guaranteed monthly annuities can carry far more debt safely than a cyclical contractor.',
    watchFor: 'Compare debt against steady, locked-in cash flows — not optimistic future promises.',
  },
  {
    id: 'working-capital',
    title: 'Working Capital',
    shortTag: 'Cash timing',
    plainMeaning: 'Why can a company show ₹100 Cr profit on paper and still struggle to pay salaries? Because bills take months to clear.',
    analogy: 'Paying grocery bills on day 1 while waiting 90–180 days for your customer to pay you back.',
    example: 'Fast-growing EPC contractors can report high profits yet negative operating cash flow if DISCOM payments pile up.',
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
    summary: 'A giant solar park in Rajasthan can’t light a flat in Mumbai until new transmission highways carry that power across states.',
    whoBenefits: 'Solar/wind IPPs, HVDC transmission owners, and inverter-duty transformer OEMs',
    whoFacesPressure: 'Older coal plants forced to slow down during sunny afternoons when cheap solar floods the grid',
    plainTakeaway: 'Every new gigawatt of clean power quietly triggers huge spending on wires, transformers, and storage.',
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
    title: 'Why electricity can’t just sit in a warehouse',
    beginnerSummary:
      'Unlike shoes or rice, electricity has to be made at the exact instant you flip the switch. Too little power causes blackouts; too much trips the grid — so engineers balance supply and demand every single second.',
    analystInsight:
      'Grid frequency (50 Hz in India) acts as the real-time balance gauge between supply and load. Deviation penalties (DSM) and ancillary reserves incentivize flexible hydro, gas, and BESS assets.',
    keyTerms: ['Grid Frequency', 'Baseload', 'Peak Demand'],
  },
  {
    id: 'voltage',
    step: '02',
    title: 'Why we crank voltage sky-high to travel far',
    beginnerSummary:
      'If power travelled straight at 230 V, most of it would turn into wasted heat along the way. Boosting it to 765 kV lets bulk electricity cross entire states cleanly — then neighborhood transformers step it back down for your phone charger.',
    analystInsight:
      'Transmission losses scale with I²R. Stepping up to 400–765 kV AC or HVDC cuts losses sharply, making EHV transformers, bushings, and switchgear critical choke points with high entry barriers.',
    keyTerms: ['Step-Up / Step-Down', 'HVDC', 'Transmission Loss'],
    link: { label: 'Explore Transformer Guide', to: '/sectors/indian-transformer' },
  },
  {
    id: 'ppa-vs-merchant',
    step: '03',
    title: 'Steady 25-year rent vs. daily surge pricing',
    beginnerSummary:
      'Most plants prefer a 25-year buyer agreement — calm, predictable income. Others gamble on daily electricity exchanges: huge windfalls during scorching heatwaves, slim paydays when hydro and solar flood the grid.',
    analystInsight:
      'Compare regulated RoE / TBCB annuity assets (lower beta, higher leverage capacity) against merchant generation portfolios exposed to exchange price caps and fuel spread volatility.',
    keyTerms: ['PPA', 'TBCB', 'Merchant Power'],
  },
  {
    id: 'cash-conversion',
    step: '04',
    title: 'Why big profits don’t always reach the bank',
    beginnerSummary:
      'A contractor can finish a substation, book a ₹50 Cr profit on paper, and still wait 120 days for the cheque. In power, real cash flow matters way more than headline profit.',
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
    analogy: 'The kitchen ingredients — coal, sunlight, wind, river water, or uranium.',
    whatHappens:
      'Every power bill starts here. Before a single bulb turns on, someone has to mine coal, pipe gas, lease desert land for sunlight, or secure uranium — and any surprise cost here ripples through the whole chain.',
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
    analogy: 'The heart pumping electricity into India’s giant grid every second.',
    whatHappens:
      'Power plants turn fuel or sunlight into flowing electricity — and because power can’t sit on a warehouse shelf, plants constantly speed up or slow down to match what India needs right this second.',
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
      'India’s sunniest deserts and windiest coasts are far from its biggest cities. These giant towers act like non-stop freight highways moving bulk electricity hundreds of kilometres so clean power actually reaches your city.',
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
    analogy: 'Traffic junctions and airbags that stop one short circuit from blacking out a city.',
    whatHappens:
      'Transformers step voltage safely up or down, while breakers and relays react in milliseconds. If a tree branch falls on a line during a storm, the substation cuts just that lane so millions of other homes stay lit.',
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
    analogy: 'The last-mile shopkeeper delivering safe power to every flat, shop, and farm.',
    whatHappens:
      'This is the only part of the grid most people ever notice — street transformers, electric meters, and monthly bills. It’s also where the system’s cash flow wins or leaks, depending on how cleanly bills get collected.',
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
    analogy: 'Every AC on a hot night, every metro train, factory motor, and AI server rack.',
    whatHappens:
      'One switch flip at home feels tiny — until 140 crore people flip switches together on a 44°C evening. Our monthly bills are the single paycheck that funds every mine, plant, tower, and substation behind us.',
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
    oneLiner: 'The midnight backup — boils steam day and night so lights never flicker when the sun sets.',
    bestAt: 'Keeping ACs, metros, and steel furnaces running through scorching evening peaks.',
    limitation: 'Buys fuel every single day and carries the heaviest carbon footprint.',
    accent: '#d9a04a',
    reliability247: 5,
    zeroFuelBenefit: 1,
    buildSpeed: 2,
  },
  {
    id: 'hydro',
    name: 'Hydro',
    role: 'Grid Stabilizer & Storage',
    oneLiner: 'Nature’s battery — falling water spins turbines up in seconds whenever demand suddenly jumps.',
    bestAt: 'Soaking up cheap daytime solar (pumped hydro) and releasing it at night.',
    limitation: 'Takes years to clear mountains and depends on a strong monsoon.',
    accent: '#58a6c9',
    reliability247: 4,
    zeroFuelBenefit: 5,
    buildSpeed: 1,
  },
  {
    id: 'solar',
    name: 'Solar',
    role: 'Fastest Clean Growth',
    oneLiner: 'No smoke, no moving parts, zero fuel — turns desert sunlight into India’s cheapest daytime unit.',
    bestAt: 'Fast 12–24 month rollouts and rock-bottom afternoon power costs.',
    limitation: 'Shuts off completely at sunset unless paired with batteries or hydro.',
    accent: '#e0ae57',
    reliability247: 2,
    zeroFuelBenefit: 5,
    buildSpeed: 5,
  },
  {
    id: 'wind',
    name: 'Wind',
    role: 'Complementary Clean Power',
    oneLiner: 'Catches strong coastal and night breezes — stepping up right when solar begins to dip.',
    bestAt: 'Teaming up with solar in hybrid parks for steadier power across the day.',
    limitation: 'Needs specific windy corridors and regular upkeep on giant spinning blades.',
    accent: '#4fd193',
    reliability247: 3,
    zeroFuelBenefit: 5,
    buildSpeed: 4,
  },
];
