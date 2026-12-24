export interface HubCardItem {
  id: string;
  eyebrow: string;
  badge: string;
  title: string;
  description: string;
  cta: string;
  to: string;
  accent: 'emerald' | 'slate' | 'amber' | 'teal';
  previewType: 'story' | 'process' | 'simulator' | 'cutaway' | 'ecosystem' | 'capex' | 'atlas';
}

export const HUB_JOURNEY_STAGES = [
  {
    step: '1 · STORY',
    title: 'Understand Concept',
    description: 'Illustrated business stories from raw input to net profit.',
    to: '/visuals/stories',
    accent: 'emerald' as const,
  },
  {
    step: '2 · PROCESS',
    title: 'See How It Works',
    description: 'Animated flow diagrams of grids, logistics, and banking.',
    to: '/visuals/processes',
    accent: 'teal' as const,
  },
  {
    step: '3 · CUTAWAY',
    title: 'Explore Components',
    description: 'Interactive product blueprints, materials, and BOM cost.',
    to: '/visuals/cutaways',
    accent: 'slate' as const,
  },
  {
    step: '4 · SIMULATOR',
    title: 'Test Economics',
    description: 'Live sliders for price, variable cost, fixed cost, and profit.',
    to: '/visuals/simulator',
    accent: 'amber' as const,
  },
  {
    step: '5 · ECOSYSTEM',
    title: 'Map Industries',
    description: 'Connect suppliers, companies, govt. capex, and value pools.',
    to: '/visuals/ecosystems',
    accent: 'emerald' as const,
  },
];

export const HUB_FEATURED_CARDS: HubCardItem[] = [
  {
    id: 'car-story',
    eyebrow: 'VISUAL BUSINESS STORYTELLING',
    badge: '8 Stages',
    title: 'How a Car Manufacturer Makes Money',
    description: 'Follow a ₹10L car price from steel coils & stamping to showroom sale and leftover net margin.',
    cta: 'Open Story',
    to: '/visuals/stories',
    accent: 'emerald',
    previewType: 'story',
  },
  {
    id: 'electricity-grid',
    eyebrow: 'ANIMATED PROCESS EXPLORER',
    badge: 'Live Flow',
    title: 'How Electricity Reaches Our Homes',
    description: 'Click any grid node to inspect voltage step-downs, line losses, and who earns at each stage.',
    cta: 'Explore Flow',
    to: '/visuals/processes',
    accent: 'teal',
    previewType: 'process',
  },
  {
    id: 'simulation-lab',
    eyebrow: 'INTERACTIVE SIMULATION LAB',
    badge: 'Simulator',
    title: 'Factory Break-Even & Margin Lab',
    description: 'Adjust price, raw material cost, and monthly volume to see operating leverage in real time.',
    cta: 'Launch Lab',
    to: '/visuals/simulator',
    accent: 'amber',
    previewType: 'simulator',
  },
  {
    id: 'transformer-cutaway',
    eyebrow: 'TECHNICAL CUTAWAY EXPLORER',
    badge: '6 Parts',
    title: 'Inside a Power Transformer',
    description: 'Inspect CRGO core steel, copper windings, engineering purpose, and cost share per part.',
    cta: 'Inspect Cutaway',
    to: '/visuals/cutaways',
    accent: 'slate',
    previewType: 'cutaway',
  },
  {
    id: 'govt-capex',
    eyebrow: 'POLICY & CAPITAL FLOWS',
    badge: 'New · Flow Map',
    title: 'Govt. Capex & Sector Policy Flows',
    description: 'Trace public capex & PLI allocations into sectors, order books, and beneficiary business layers.',
    cta: 'Follow the Money',
    to: '/visuals/govt-capex',
    accent: 'amber',
    previewType: 'capex',
  },
  {
    id: 'sector-atlas',
    eyebrow: 'SECTOR SEGREGATION ATLAS',
    badge: '6 Macro Sectors',
    title: 'How the Economy Splits Visually',
    description: 'Zoom from 6 macro sectors into industries, sub-industries, treemaps, and cross-sector links.',
    cta: 'Open Visual Atlas',
    to: '/sectors/atlas',
    accent: 'emerald',
    previewType: 'atlas',
  },
];

/* ------------------------------------------------------------------ */
/* 02 · Visual Business Story: How a Car Manufacturer Makes Money      */
/* ------------------------------------------------------------------ */
export interface CarStoryStage {
  id: string;
  num: string;
  shortTitle: string;
  subLabel: string;
  metric: string;
  fullTitle: string;
  category: string;
  summary: string;
  economicImpact: string;
  impactDetail: string;
  investorLens: string;
  highlightColor: 'emerald' | 'amber' | 'slate';
}

export const CAR_STORY_STAGES: CarStoryStage[] = [
  {
    id: 'raw-materials',
    num: '01',
    shortTitle: 'Raw Materials',
    subLabel: 'Steel, Al, Glass',
    metric: '₹1.90L / car',
    fullTitle: 'Steel Coils, Aluminium, Rubber & Specialty Glass',
    category: 'STAGE 01 · UPSTREAM INPUTS',
    summary:
      'Every passenger vehicle begins as flat-rolled automotive steel, aluminium castings, plastics, and toughened glass. Commodity swings directly compress OEM gross margins until price hikes pass through.',
    economicImpact: '₹1.90L / car',
    impactDetail: '19% of final showroom price before supplier machining.',
    investorLens: 'Watch steel & aluminium price trends—OEM margins lag commodity moves by 1–2 quarters.',
    highlightColor: 'slate',
  },
  {
    id: 'components',
    num: '02',
    shortTitle: 'Components',
    subLabel: '30,000+ Parts',
    metric: '₹4.70L / car',
    fullTitle: 'Tier-1 & Tier-2 Auto Ancillary Ecosystem',
    category: 'STAGE 02 · PARTS & SUB-ASSEMBLIES',
    summary:
      'Modern OEMs outsource engines parts, braking systems, wiring harnesses, seats, airbags, and infotainment screens to specialized suppliers who win multi-year model contracts.',
    economicImpact: '₹4.70L / car',
    impactDetail: 'Together with raw inputs, bought-out parts represent ~66% of the price.',
    investorLens: 'Premiumization (sunroofs, ADAS, EV packs) lifts content-per-vehicle for Tier-1 suppliers.',
    highlightColor: 'slate',
  },
  {
    id: 'manufacturing',
    num: '03',
    shortTitle: 'Manufacturing',
    subLabel: 'Stamp & Paint',
    metric: '₹1.10L / car',
    fullTitle: 'Stamping, Welding, Painting & Final Assembly',
    category: 'STAGE 03 · MANUFACTURING & ASSEMBLY',
    summary:
      'Steel coils are pressed into body panels, welded by robotic arms, dipped in anti-rust paint, and fitted with engines and electronics. Because a factory costs ₹3,000+ Cr to build, running two shifts at 85%+ capacity is what makes each car profitable.',
    economicImpact: '₹1.10L / car',
    impactDetail: 'Fixed factory cost per car drops sharply as utilization rises.',
    investorLens: 'Plant utilization above 80% triggers strong operating leverage and margin expansion.',
    highlightColor: 'emerald',
  },
  {
    id: 'quality-test',
    num: '04',
    shortTitle: 'Quality Test',
    subLabel: 'Safety & Dyno',
    metric: 'Zero Defect',
    fullTitle: 'Road Simulation, Leak Tests & Crash Certification',
    category: 'STAGE 04 · QUALITY ASSURANCE',
    summary:
      'Finished vehicles undergo braking dyno tests, monsoon water-leak chambers, ADAS calibration, and regulatory emissions checks before clearing the factory gate.',
    economicImpact: 'Warranty Shield',
    impactDetail: 'Prevents costly fleet recalls that can wipe out a full year of profit.',
    investorLens: 'Low warranty provisions & strong safety ratings protect brand resale value.',
    highlightColor: 'emerald',
  },
  {
    id: 'dealerships',
    num: '05',
    shortTitle: 'Dealerships',
    subLabel: 'Showroom Network',
    metric: '₹0.85L margin',
    fullTitle: 'Logistics, Financing Partners & Dealer Distribution',
    category: 'STAGE 05 · CHANNEL & LOGISTICS',
    summary:
      'Car carriers haul inventory to regional dealers who earn commission on new cars, insurance cross-sells, and high-margin service bays after the sale.',
    economicImpact: '₹0.85L / car',
    impactDetail: 'Dealer margin, freight, and showroom financing enablement.',
    investorLens: 'Channel inventory days warn of slowing demand before headline sales drop.',
    highlightColor: 'amber',
  },
  {
    id: 'customers',
    num: '06',
    shortTitle: 'Customers',
    subLabel: 'Cash + Auto Loan',
    metric: '5–7 Yr Ownership',
    fullTitle: 'Consumer Purchase, Marketing & Auto Credit',
    category: 'STAGE 06 · DEMAND & MARKETING',
    summary:
      'Roughly 75–80% of cars are financed through auto loans. Interest rates, festive discounts, and waiting lists govern how quickly cars leave dealer lots.',
    economicImpact: '₹0.60L / car',
    impactDetail: 'Marketing, brand launches, and seasonal promotional discounts.',
    investorLens: 'Rising discount levels per vehicle are an early warning sign of pricing fatigue.',
    highlightColor: 'amber',
  },
  {
    id: 'revenue',
    num: '07',
    shortTitle: 'Revenue',
    subLabel: '₹10.0L Ex-Showroom',
    metric: '+ Service Parts',
    fullTitle: 'Core Vehicle Revenue Plus High-Margin Spares',
    category: 'STAGE 07 · TOP-LINE REALIZATION',
    summary:
      'The OEM books wholesale revenue when the car leaves the plant gate—and continues earning high-margin spare-part revenue for the next 7–10 years.',
    economicImpact: '₹10.0L Base',
    impactDetail: 'Illustrative ex-showroom equivalent excluding variable state road taxes.',
    investorLens: 'Aftermarket spares often carry 2–3× the margin of the original vehicle.',
    highlightColor: 'emerald',
  },
  {
    id: 'net-profit',
    num: '08',
    shortTitle: 'Net Profit',
    subLabel: '₹85,000 (8.5%)',
    metric: 'After Tax & R&D',
    fullTitle: 'Leftover Profit After Every Input, Plant & Tax',
    category: 'STAGE 08 · BOTTOM LINE',
    summary:
      'After raw materials, outsourced parts, plant depreciation, logistics, marketing, R&D, and taxes, a strong mass-market automaker keeps roughly ₹85,000 on a ₹10L car.',
    economicImpact: '₹85,000 (8.5%)',
    impactDetail: 'Illustrative net margin; SUV/luxury mixes can lift this higher.',
    investorLens: 'Track free cash flow after capex—EV & platform transitions require heavy R&D.',
    highlightColor: 'amber',
  },
];

export const CAR_PRICE_BREAKDOWN = [
  { label: 'Bought-out Components & Raw Steel', share: 66, amount: '₹6,60,000', value: 6.6, color: '#22b573' },
  { label: 'Factory Ops, Labor & Depreciation', share: 11, amount: '₹1,10,000', value: 1.1, color: '#8ec1ec' },
  { label: 'Dealer Margin, Freight & Marketing', share: 14.5, amount: '₹1,45,000', value: 1.45, color: '#d9a04a' },
  { label: 'Manufacturer Net Profit', share: 8.5, amount: '₹85,000', value: 0.85, color: '#4fd193' },
];

/* ------------------------------------------------------------------ */
/* 03 · Animated Process Explorer (3 Interactive Systems)              */
/* ------------------------------------------------------------------ */
export interface ProcessNode {
  id: string;
  num: string;
  title: string;
  subValue: string;
  caption: string;
  detailHeading: string;
  detailCategory: string;
  explanation: string;
  takeawayTitle: string;
  takeawayText: string;
  investorMetric: string;
  accent: 'emerald' | 'teal' | 'amber' | 'slate';
}

export interface ProcessFlowDef {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  badge: string;
  nodes: ProcessNode[];
}

export const PROCESS_FLOWS: ProcessFlowDef[] = [
  {
    id: 'electricity-grid',
    label: 'Electricity Grid',
    title: 'How Electricity Reaches Our Homes',
    subtitle: 'Watch how voltage is stepped up for long-distance travel and stepped down safely before reaching your wall socket—and who earns money at each step.',
    badge: 'VERIFIED PHYSICS & GRID',
    nodes: [
      {
        id: 'power-plant',
        num: '01 · GENERATION',
        title: 'Power Plant',
        subValue: '11–25 kV Output',
        caption: 'Coal / Solar / Hydro',
        detailHeading: 'Converting Fuel or Sunlight Into AC Power',
        detailCategory: 'STAGE 01 · GENERATION ASSET',
        explanation: 'Generators spin via steam turbines, flowing water, or convert sunlight via solar PV inverters. Output voltage starts relatively low (11–25 kV) for generator safety and insulation limits.',
        takeawayTitle: 'BUSINESS TAKEAWAY',
        takeawayText: 'IPPs earn steady returns via long-term Power Purchase Agreements (PPAs) locking in tariff per unit (kWh) over 15–25 years.',
        investorMetric: 'PLF (Plant Load Factor) & Fuel Pass-Through',
        accent: 'slate',
      },
      {
        id: 'step-up-substation',
        num: '02 · STEP-UP',
        title: 'Grid Substation',
        subValue: '400 kV – 765 kV',
        caption: 'Cuts Heat Loss',
        detailHeading: 'Why Grids Boost Voltage Before Travel',
        detailCategory: 'STAGE 02 · STEP-UP SUBSTATION',
        explanation: 'Power loss in a wire rises with the square of current (I²R). Stepping voltage up 20× cuts current by 20×, slashing energy lost as heat across long distances.',
        takeawayTitle: 'BUSINESS TAKEAWAY',
        takeawayText: 'Switchgear and high-voltage substation EPC contractors capture booming grid-expansion capex.',
        investorMetric: 'Tender Win Rate & Order-Book Ratio',
        accent: 'teal',
      },
      {
        id: 'hv-towers',
        num: '03 · LONG HAUL',
        title: 'HV Towers',
        subValue: '100s of km',
        caption: 'Transmission Rail',
        detailHeading: 'High-Voltage Interstate Highways for Power',
        detailCategory: 'STAGE 03 · TRANSMISSION CORRIDOR',
        explanation: 'Steel lattice towers carry aluminum-conductor cables across states from remote solar parks and coal belts directly toward dense city load centers.',
        takeawayTitle: 'BUSINESS TAKEAWAY',
        takeawayText: 'Transmission utilities enjoy regulated ROE or tariff-based competitive bidding with very low demand risk.',
        investorMetric: 'Grid Availability (>99.5%) & Capex Pipeline',
        accent: 'slate',
      },
      {
        id: 'transformer',
        num: '04 · STEP-DOWN',
        title: 'Transformer',
        subValue: '33 kV → 11 kV',
        caption: 'Grid Bottleneck',
        detailHeading: 'Why Transformers Are Essential to the Grid',
        detailCategory: 'STAGE 04 · STEP-DOWN TRANSFORMER',
        explanation: 'High-voltage 400 kV lines prevent energy loss over long distances, but would instantly destroy home appliances. Distribution transformers step voltage down cleanly using electromagnetic induction inside oil-cooled copper windings.',
        takeawayTitle: 'BUSINESS TAKEAWAY',
        takeawayText: 'Transformer makers (Hitachi Energy, Voltamp, CG Power) enjoy 12–18 month order backlogs as renewable grids expand.',
        investorMetric: 'CRGO Steel Supply & Delivery Lead Times',
        accent: 'emerald',
      },
      {
        id: 'distribution',
        num: '05 · LOCAL',
        title: 'Distribution',
        subValue: '415V / 230V',
        caption: 'Street Feeders',
        detailHeading: 'Last-Mile Poles, Cables & Smart Meters',
        detailCategory: 'STAGE 05 · DISCOM NETWORK',
        explanation: 'Local distribution companies (DISCOMs) route power through underground cables and street-side pole transformers while smart meters measure real-time usage and curb theft.',
        takeawayTitle: 'BUSINESS TAKEAWAY',
        takeawayText: 'Smart-metering rollouts under RDSS drive multi-year recurring revenue for electronics & meter vendors.',
        investorMetric: 'AT&C Losses & Billing Collection Efficiency',
        accent: 'slate',
      },
      {
        id: 'meter',
        num: '06 · HOME',
        title: 'Meter',
        subValue: '230V AC',
        caption: '₹6–₹8 / kWh',
        detailHeading: 'Wall Socket Delivery & Tariff Settlement',
        detailCategory: 'STAGE 06 · END CONSUMER',
        explanation: 'Every unit consumed by homes, factories, and AI data centers is billed here—funding the entire upstream chain from generator to transformer.',
        takeawayTitle: 'BUSINESS TAKEAWAY',
        takeawayText: 'Industrial & data center tariffs cross-subsidize residential rates, creating predictable peak-load demand.',
        investorMetric: 'Peak Demand Growth & Industrial Tariff Share',
        accent: 'amber',
      },
    ],
  },
  {
    id: 'ecommerce-fulfillment',
    label: 'E-Commerce Fulfillment',
    title: 'How One Online Order Reaches Your Door',
    subtitle: 'See how a single checkout click triggers warehouse picking, automated sorting, line-haul trucks, and last-mile delivery—and where margins are won or lost.',
    badge: 'UNIT ECONOMICS FLOW',
    nodes: [
      {
        id: 'checkout',
        num: '01 · ORDER',
        title: 'App Checkout',
        subValue: '₹1,000 Cart',
        caption: 'Payment & Promise',
        detailHeading: 'Marketplace Captures Demand & Commission',
        detailCategory: 'STAGE 01 · DIGITAL STOREFRONT',
        explanation: 'The platform matches buyer intent with seller inventory, earns a marketplace fee or ad spend, and triggers an instant pick-slip at the nearest node.',
        takeawayTitle: 'BUSINESS TAKEAWAY',
        takeawayText: 'High-margin sponsored ads increasingly generate more operating profit than product commissions alone.',
        investorMetric: 'Take Rate (%) & Ad Revenue Share',
        accent: 'emerald',
      },
      {
        id: 'warehouse',
        num: '02 · PICK & PACK',
        title: 'Fulfillment',
        subValue: 'Dark Store / FC',
        caption: 'Inventory Buffer',
        detailHeading: 'Automated Storage, Picking & Packaging',
        detailCategory: 'STAGE 02 · WAREHOUSING',
        explanation: 'Fast-moving SKUs are pre-positioned near metro demand zones. Higher inventory turns shrink working capital and cut delivery promise times.',
        takeawayTitle: 'BUSINESS TAKEAWAY',
        takeawayText: 'Warehouse REITs and automation vendors earn predictable lease and capex income from e-commerce growth.',
        investorMetric: 'Inventory Turns & Cost Per Shipped Box',
        accent: 'slate',
      },
      {
        id: 'sort-hub',
        num: '03 · SORTATION',
        title: 'Sortation Hub',
        subValue: 'Pin-Code Route',
        caption: 'Automated Belts',
        detailHeading: 'Conveyor Sorting Consolidates Parcel Density',
        detailCategory: 'STAGE 03 · HUB & SPOKE',
        explanation: 'Barcode scanners route thousands of parcels per hour into city-specific cages so long-haul trucks depart full rather than half-empty.',
        takeawayTitle: 'BUSINESS TAKEAWAY',
        takeawayText: 'Route density is the #1 moat in logistics—more parcels per truck slashes unit freight cost.',
        investorMetric: 'Truck Load Factor & Hub Throughput',
        accent: 'teal',
      },
      {
        id: 'line-haul',
        num: '04 · TRANSPORT',
        title: 'Line-Haul',
        subValue: 'Air / Express',
        caption: 'City-to-City',
        detailHeading: 'Overnight Express Corridors Between Metros',
        detailCategory: 'STAGE 04 · LONG-HAUL FREIGHT',
        explanation: 'Dedicated express trucks and belly-cargo flights connect regional hubs overnight to satisfy next-day and 2-day delivery SLAs.',
        takeawayTitle: 'BUSINESS TAKEAWAY',
        takeawayText: 'Diesel price swings and toll efficiencies heavily determine quarterly EBITDA margins for 3PL players.',
        investorMetric: 'Diesel % of Revenue & On-Time SLA',
        accent: 'slate',
      },
      {
        id: 'last-mile',
        num: '05 · DOORSTEP',
        title: 'Last-Mile',
        subValue: '25–40% of Cost',
        caption: 'Delivery Rider',
        detailHeading: 'The Most Expensive Mile in Commerce',
        detailCategory: 'STAGE 05 · LAST-MILE DELIVERY',
        explanation: 'A single rider delivering to individual doorsteps incurs high labor cost and failed-attempt risk (especially for Cash-on-Delivery orders).',
        takeawayTitle: 'BUSINESS TAKEAWAY',
        takeawayText: 'Returns (RTO) on COD orders can flip a profitable shipment into a loss—prepaid share is crucial.',
        investorMetric: 'Cost Per Drop & COD Return Rate (RTO)',
        accent: 'amber',
      },
    ],
  },
  {
    id: 'bank-earns',
    label: 'How a Bank Earns',
    title: 'How a Bank Turns Deposits Into Profit',
    subtitle: 'Follow ₹100 of customer deposits through RBI reserve locks, lending spreads, fees, and bad-loan provisions.',
    badge: 'SPREAD & RISK ENGINE',
    nodes: [
      {
        id: 'deposits',
        num: '01 · FUNDING',
        title: 'Deposits',
        subValue: '3.5–5.5% Cost',
        caption: 'CASA + Term',
        detailHeading: 'Low-Cost CASA Deposits Are a Bank’s Raw Material',
        detailCategory: 'STAGE 01 · LIABILITY FRANCHISE',
        explanation: 'Savings and current accounts (CASA) pay low interest compared to fixed deposits. Sticky branch & app relationships keep funding costs low.',
        takeawayTitle: 'BUSINESS TAKEAWAY',
        takeawayText: 'Banks with higher CASA ratios protect margins even when competition for fixed deposits intensifies.',
        investorMetric: 'CASA Ratio (%) & Cost of Funds',
        accent: 'slate',
      },
      {
        id: 'rbi-buffer',
        num: '02 · RESERVES',
        title: 'CRR & SLR',
        subValue: '~22% Locked',
        caption: 'Safety Buffer',
        detailHeading: 'Mandatory Liquidity & Central Bank Reserves',
        detailCategory: 'STAGE 02 · REGULATION',
        explanation: 'Banks must keep a fraction as cash with the central bank (CRR, zero interest) and another chunk in government bonds (SLR) to guarantee depositor safety.',
        takeawayTitle: 'BUSINESS TAKEAWAY',
        takeawayText: 'A strong capital adequacy ratio lets banks grow loans rapidly without diluting shareholders.',
        investorMetric: 'CET-1 Capital Ratio & LCR Buffer',
        accent: 'teal',
      },
      {
        id: 'loans',
        num: '03 · LENDING',
        title: 'Loan Book',
        subValue: '8.5–13% Yield',
        caption: 'Home / Corp / MSME',
        detailHeading: 'Deploying Money Into Interest-Earning Assets',
        detailCategory: 'STAGE 03 · ASSET ENGINE',
        explanation: 'Remaining funds are lent out across secured home loans, corporate credit, auto loans, and higher-yield unsecured personal/MSME credit.',
        takeawayTitle: 'BUSINESS TAKEAWAY',
        takeawayText: 'The gap between loan yield and deposit cost—Net Interest Margin (NIM)—drives 70%+ of bank revenue.',
        investorMetric: 'Net Interest Margin (NIM) & Credit Growth',
        accent: 'emerald',
      },
      {
        id: 'credit-cost',
        num: '04 · RISK',
        title: 'Provisions',
        subValue: 'Bad Loan Buffer',
        caption: 'GNPA / NNPA',
        detailHeading: 'Setting Aside Profit for Borrowers Who Default',
        detailCategory: 'STAGE 04 · CREDIT QUALITY',
        explanation: 'Because banks operate with 8–10× leverage, even a small spike in bad loans (NPAs) can consume a massive share of annual operating profit.',
        takeawayTitle: 'BUSINESS TAKEAWAY',
        takeawayText: 'Great banks win across cycles not by lending fastest, but by keeping credit costs predictably low.',
        investorMetric: 'Slippage Ratio & Provision Coverage (PCR)',
        accent: 'amber',
      },
      {
        id: 'roe',
        num: '05 · RETURN',
        title: 'ROA & ROE',
        subValue: '1.5–2.2% ROA',
        caption: 'Net Profit',
        detailHeading: 'Thin Asset Returns Multiplied Into Strong Equity Returns',
        detailCategory: 'STAGE 05 · SHAREHOLDER RETURN',
        explanation: 'Earning ~1.8% net profit on total assets translates into ~15–18% Return on Equity thanks to prudent financial leverage.',
        takeawayTitle: 'BUSINESS TAKEAWAY',
        takeawayText: 'Consistent 1.5%+ ROA paired with clean asset quality commands premium valuation multiples (P/B).',
        investorMetric: 'Return on Assets (ROA) & Price-to-Book',
        accent: 'emerald',
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* 04 · Business Simulation Lab Presets                                */
/* ------------------------------------------------------------------ */
export interface SimulationPreset {
  id: 'factory' | 'saas';
  label: string;
  price: number;
  priceMin: number;
  priceMax: number;
  priceStep: number;
  varCost: number;
  varMin: number;
  varMax: number;
  varStep: number;
  fixedCost: number;
  fixedMin: number;
  fixedMax: number;
  fixedStep: number;
  volume: number;
  volMin: number;
  volMax: number;
  volStep: number;
  unitLabel: string;
  note: string;
}

export const SIMULATION_PRESETS: Record<'factory' | 'saas', SimulationPreset> = {
  factory: {
    id: 'factory',
    label: 'Factory Model',
    price: 1200,
    priceMin: 500,
    priceMax: 2500,
    priceStep: 50,
    varCost: 650,
    varMin: 200,
    varMax: 1500,
    varStep: 25,
    fixedCost: 220000,
    fixedMin: 50000,
    fixedMax: 600000,
    fixedStep: 10000,
    volume: 600,
    volMin: 0,
    volMax: 1200,
    volStep: 20,
    unitLabel: 'units',
    note: 'Asset-heavy manufacturing: high material cost per unit, moderate fixed factory cost, strong volume leverage above break-even.',
  },
  saas: {
    id: 'saas',
    label: 'Software / Asset-Light',
    price: 2000,
    priceMin: 500,
    priceMax: 5000,
    priceStep: 100,
    varCost: 250,
    varMin: 50,
    varMax: 1000,
    varStep: 25,
    fixedCost: 525000,
    fixedMin: 150000,
    fixedMax: 1200000,
    fixedStep: 25000,
    volume: 500,
    volMin: 0,
    volMax: 1000,
    volStep: 20,
    unitLabel: 'seats',
    note: 'Asset-light software: high upfront engineering fixed cost, near-zero variable cost per extra user, explosive operating margin at scale.',
  },
};

/* ------------------------------------------------------------------ */
/* 05 · Industry Ecosystem Explorer (Energy & Power)                   */
/* ------------------------------------------------------------------ */
export interface EcosystemStage {
  id: string;
  num: string;
  group: 'upstream' | 'grid' | 'downstream';
  title: string;
  shortDesc: string;
  tag: string;
  badge: string;
  fullTitle: string;
  summary: string;
  suppliers: string[];
  manufacturers: string[];
  keyCompanies: string[];
  marginRange: string;
  businessModel: string;
  cutawayLink?: string;
}

export const ECOSYSTEM_STAGES: EcosystemStage[] = [
  {
    id: 'generation',
    num: '01',
    group: 'upstream',
    title: 'Power Generation',
    shortDesc: 'Thermal, Solar, Wind, Hydro',
    tag: '11–25 kV output',
    badge: 'CAPACITY ENGINE',
    fullTitle: 'Power Generation Assets',
    summary: 'Converts coal, gas, sunlight, wind, or hydro energy into electricity under long-term PPAs or merchant exchange rates.',
    suppliers: ['Coal & natural gas miners', 'Polysilicon & solar module makers', 'Wind turbine blade suppliers'],
    manufacturers: ['Boilers & steam turbines', 'PV modules & string inverters', 'Hydroelectric runners'],
    keyCompanies: ['NTPC', 'Tata Power', 'Adani Green', 'JSW Energy'],
    marginRange: '28% – 42%',
    businessModel: 'Capital-intensive utility; stable regulated or PPA-backed cash flows.',
  },
  {
    id: 'transmission',
    num: '02',
    group: 'grid',
    title: 'Transmission',
    shortDesc: 'High-voltage grid corridors',
    tag: '220–765 kV lines',
    badge: 'GRID SPINE',
    fullTitle: 'High-Voltage Transmission Lines',
    summary: 'Bulk interstate highways moving gigawatts of renewable and thermal power cleanly across India with minimal line losses.',
    suppliers: ['Aluminium wire rod suppliers', 'Galvanized steel tower mills', 'Glass & composite insulators'],
    manufacturers: ['Transmission towers & monopoles', 'ACSR / HTLS conductors', 'OPGW fiber optic lines'],
    keyCompanies: ['Power Grid Corp', 'Sterlite Power', 'KEC International', 'Kalpataru Projects'],
    marginRange: '12% – 18%',
    businessModel: 'Regulated annuity (Power Grid) or fixed-price EPC execution (KEC).',
  },
  {
    id: 'substations',
    num: '03',
    group: 'grid',
    title: 'Substations',
    shortDesc: 'Switchgear & grid protection',
    tag: 'Routing & safety',
    badge: 'PROTECTION NODE',
    fullTitle: 'Switchgear & Grid Substations',
    summary: 'Automated switching yards that isolate faults in milliseconds, balance frequency, and route power across interconnected zones.',
    suppliers: ['Vacuum interrupters', 'SF6-free insulation housings', 'Copper busbars & relays'],
    manufacturers: ['GIS / AIS switchgear bays', 'Circuit breakers & lightning arresters', 'SCADA protection panels'],
    keyCompanies: ['Siemens', 'ABB India', 'GE Vernova T&D', 'Hitachi Energy'],
    marginRange: '14% – 20%',
    businessModel: 'Technology-moat engineering + recurring digital grid software.',
  },
  {
    id: 'transformers',
    num: '04',
    group: 'grid',
    title: 'Transformers',
    shortDesc: 'Step-up & step-down voltage',
    tag: 'Grid bottleneck',
    badge: 'INDUSTRY MODEL',
    fullTitle: 'Power & Distribution Transformers',
    summary: 'Steps voltage up for long-distance travel and steps it down safely near cities. Global lead times have stretched due to CRGO steel shortages.',
    suppliers: ['CRGO silicon steel laminations', 'Electrolytic copper windings', 'Mineral & ester insulating oil'],
    manufacturers: ['Power transformers (100+ MVA)', 'On-load tap changers & bushings', 'Distribution transformers'],
    keyCompanies: ['Hitachi Energy', 'CG Power', 'Voltamp Transformers', 'Bharat Bijlee'],
    marginRange: '14% – 21%',
    businessModel: 'Order-book driven manufacturing; pricing power rises during grid capex cycles.',
    cutawayLink: '/visuals/cutaways',
  },
  {
    id: 'distribution',
    num: '05',
    group: 'downstream',
    title: 'Distribution',
    shortDesc: 'DISCOMs & smart meters',
    tag: '11 kV → 415/230 V',
    badge: 'LAST MILE',
    fullTitle: 'Distribution Utilities & Smart Metering',
    summary: 'Local grid operators delivering electricity to streets, factories, and homes while cutting AT&C losses through prepaid smart meters.',
    suppliers: ['Smart meter PCB & IC chips', 'LT/HT underground cables', 'RF / cellular comms modules'],
    manufacturers: ['AMI smart energy meters', 'Ring main units (RMUs)', 'XLPE armored power cables'],
    keyCompanies: ['Torrent Power', 'CESC', 'Genus Power', 'Polycab India'],
    marginRange: '10% – 16%',
    businessModel: 'Volume-linked tariff margin + smart-meter lease annuity contracts.',
  },
  {
    id: 'consumers',
    num: '06',
    group: 'downstream',
    title: 'End Consumers',
    shortDesc: 'Factories, data centers, homes',
    tag: 'Tariff payers',
    badge: 'DEMAND POOL',
    fullTitle: 'Industrial, Commercial & Residential Load',
    summary: 'AI data centers, EV charging depots, railways, factories, and homes—every rupee paid here funds the entire power value chain.',
    suppliers: ['Captive rooftop solar EPCs', 'Battery storage (BESS) packs', 'Power quality inverters'],
    manufacturers: ['Industrial HVAC & motors', 'EV fast chargers', 'Backup UPS systems'],
    keyCompanies: ['Data Center Operators', 'Indian Railways', 'Commercial Malls', 'SMEs & Homes'],
    marginRange: 'Tariff Payer',
    businessModel: 'Demand growth driver; commercial/industrial users subsidize rural supply.',
  },
];

export const TARIFF_SPLIT = [
  { label: 'Generation', amount: 58, color: '#22b573' },
  { label: 'Transmission', amount: 14, color: '#4fd193' },
  { label: 'Distribution', amount: 18, color: '#d9a04a' },
  { label: 'Losses & Duties', amount: 10, color: '#64748b' },
];

/* ------------------------------------------------------------------ */
/* 06 · Technical Cutaway (Inside a Power Transformer)                 */
/* ------------------------------------------------------------------ */
export interface CutawayPart {
  id: string;
  num: string;
  name: string;
  category: string;
  badge: string;
  whatItIs: string;
  whatItDoes: string;
  whyNeeded: string;
  rawMaterial: string;
  costShare: string;
  costPct: number;
  costNote: string;
}

export const TRANSFORMER_PARTS: CutawayPart[] = [
  {
    id: 'crgo-core',
    num: '01',
    name: 'CRGO Silicon Steel Core',
    category: 'PART 01 · MAGNETIC CIRCUIT',
    badge: 'COST DRIVER',
    whatItIs: 'Hundreds of paper-thin, insulated Cold-Rolled Grain-Oriented (CRGO) steel sheets stacked tightly into a closed magnetic loop.',
    whatItDoes: 'Channels alternating magnetic flux from the primary copper coil to the secondary copper coil with minimal energy wasted as heat.',
    whyNeeded: 'Ordinary steel heats up violently under 50 Hz magnetic reversal; grain-oriented silicon steel cuts no-load core losses by over 70%.',
    rawMaterial: 'Cold-Rolled Grain-Oriented (CRGO) Silicon Steel (mostly imported specialty grade).',
    costShare: '28% – 34%',
    costPct: 31,
    costNote: 'Single largest BOM cost alongside copper. Global CRGO supply bottlenecks directly extend transformer delivery times.',
  },
  {
    id: 'copper-windings',
    num: '02',
    name: 'Copper Windings',
    category: 'PART 02 · CONDUCTOR COILS',
    badge: 'CORE COST',
    whatItIs: 'Paper-insulated electrolytic copper coils wrapped concentrically around the vertical core limbs (HV outer, LV inner).',
    whatItDoes: 'Creates the magnetic field on the primary side and induces stepped-down voltage on the secondary side proportional to turns ratio.',
    whyNeeded: 'High electrical conductivity reduces resistive heating (I²R load losses) under heavy peak factory loads.',
    rawMaterial: 'Oxygen-free electrolytic copper strips & thermally upgraded Kraft insulating paper.',
    costShare: '24% – 30%',
    costPct: 27,
    costNote: 'OEMs hedge copper volatility using Price Variation Clauses (PVC) in utility orders.',
  },
  {
    id: 'conservator-tank',
    num: '03',
    name: 'Conservator Tank',
    category: 'PART 03 · EXPANSION VESSEL',
    badge: 'RELIABILITY',
    whatItIs: 'Elevated cylindrical steel reservoir mounted above the main transformer tank and connected via a breather pipe.',
    whatItDoes: 'Absorbs oil volume expansion when the transformer heats up during peak afternoon loads and contracts cleanly overnight.',
    whyNeeded: 'Prevents dangerous internal tank pressure spikes while keeping air moisture away from the insulating oil via silica gel breathers.',
    rawMaterial: 'Fabricated mild steel plate, nitrile rubber diaphragm, silica gel desiccant.',
    costShare: '6% – 8%',
    costPct: 7,
    costNote: 'Essential for outdoor grid life exceeding 25–30 years.',
  },
  {
    id: 'bushings',
    num: '04',
    name: 'HV / LV Bushings',
    category: 'PART 04 · INSULATED TERMINALS',
    badge: 'SAFETY CRITICAL',
    whatItIs: 'Tall ribbed porcelain or composite condenser cylinders emerging from the tank roof to bring live cables inside.',
    whatItDoes: 'Safely carries ultra-high voltages (up to 765 kV) right through the grounded steel tank wall without arcing or flashover.',
    whyNeeded: 'Without precision condenser grading, rain, dust, or surges would short-circuit live lines straight into the tank body.',
    rawMaterial: 'Electro-porcelain / silicone rubber sheds, copper/aluminium stud conductors.',
    costShare: '7% – 10%',
    costPct: 8.5,
    costNote: 'Specialized domestic & global suppliers control high-voltage bushing supply.',
  },
  {
    id: 'radiators',
    num: '05',
    name: 'Cooling Radiators & Oil',
    category: 'PART 05 · THERMAL MANAGEMENT',
    badge: 'LIFE EXTENDER',
    whatItIs: 'Fin banks of pressed steel radiator panels filled with dielectric mineral or biodegradable ester oil plus optional cooling fans.',
    whatItDoes: 'Circulates hot oil upward and cooler oil downward by natural thermosiphon action to reject internal core & copper heat.',
    whyNeeded: 'Every 6–8 °C above rated temperature cuts paper insulation life in half—thermal design dictates real MVA rating.',
    rawMaterial: 'Naphthenic mineral / synthetic ester oil, cold-rolled radiator steel fins.',
    costShare: '12% – 16%',
    costPct: 14,
    costNote: 'Fire-safe ester oils command premium pricing for metro rail & data center units.',
  },
  {
    id: 'tap-changer',
    num: '06',
    name: 'On-Load Tap Changer',
    category: 'PART 06 · VOLTAGE REGULATOR',
    badge: 'PRECISION TECH',
    whatItIs: 'Motorized electromechanical switchbox attached to the tank side that taps into extra coil turns under live load.',
    whatItDoes: 'Dynamically adjusts output voltage ±10% in tiny steps to keep consumer voltage steady as grid demand swings.',
    whyNeeded: 'Solar surges and evening AC loads constantly move grid voltage; automated tap changers prevent brownouts.',
    rawMaterial: 'Silver-alloy contacts, vacuum interrupter bottles, precision gearbox steel.',
    costShare: '8% – 12%',
    costPct: 10,
    costNote: 'High-margin specialized component dominated by only a handful of global makers.',
  },
];

/* ------------------------------------------------------------------ */
/* 07 · Govt. Capex & Policy Flows (India Illustrative)                */
/* ------------------------------------------------------------------ */
export type CapexViewMode = 'fy' | 'trend' | 'pli';

export interface CapexSector {
  id: string;
  name: string;
  shortName: string;
  fyOutlay: number; // ₹ Lakh Cr
  yoyGrowth: string;
  pliPool: string;
  color: string;
  whySpending: string;
  bottlenecks: string;
  beneficiaries: string[];
  ecosystemLink: string;
  cutawayLink?: string;
  orderHorizon: string;
  trend: { year: string; amount: number }[];
}

export const GOVT_CAPEX_SECTORS: CapexSector[] = [
  {
    id: 'power-grid',
    name: 'Power & Renewables Grid',
    shortName: 'Power & Grid',
    fyOutlay: 2.35,
    yoyGrowth: '+22%',
    pliPool: '₹24,000 Cr',
    color: '#22b573',
    whySpending: 'Integrating 500 GW of solar & wind requires massive high-voltage interstate lines, step-up transformers, and smart-meter upgrades.',
    bottlenecks: 'CRGO silicon steel import dependence, right-of-way delays on transmission corridors, and stretched 12–18 month transformer lead times.',
    beneficiaries: ['Transformer OEMs', 'Transmission EPC', 'Smart Meter Makers', 'Solar Module Mfg'],
    ecosystemLink: '/visuals/ecosystems',
    cutawayLink: '/visuals/cutaways',
    orderHorizon: '24–36 months',
    trend: [
      { year: 'FY22', amount: 1.1 },
      { year: 'FY23', amount: 1.38 },
      { year: 'FY24', amount: 1.68 },
      { year: 'FY25', amount: 1.93 },
      { year: 'FY26E', amount: 2.35 },
    ],
  },
  {
    id: 'transport',
    name: 'Transport, Roads & Rail',
    shortName: 'Roads & Rail',
    fyOutlay: 5.45,
    yoyGrowth: '+14%',
    pliPool: '—',
    color: '#4fd193',
    whySpending: 'Cutting India’s logistics cost from ~13–14% toward ~8% of GDP via expressways, dedicated freight corridors, and railway electrification.',
    bottlenecks: 'Land acquisition timelines, monsoon construction slowdowns, and high working-capital cycles for mid-sized EPC players.',
    beneficiaries: ['Highway EPC', 'Cement & Steel', 'Rolling Stock', 'Signalling & Kavach'],
    ecosystemLink: '/sectors/atlas',
    orderHorizon: '30–48 months',
    trend: [
      { year: 'FY22', amount: 2.65 },
      { year: 'FY23', amount: 3.55 },
      { year: 'FY24', amount: 4.28 },
      { year: 'FY25', amount: 4.78 },
      { year: 'FY26E', amount: 5.45 },
    ],
  },
  {
    id: 'defence',
    name: 'Defence Indigenisation',
    shortName: 'Defence',
    fyOutlay: 1.82,
    yoyGrowth: '+18%',
    pliPool: 'Import Ban Lists',
    color: '#d9a04a',
    whySpending: 'Shifting 75%+ of domestic capital procurement to Indian manufacturers for aircraft, radars, missiles, naval vessels, and drones.',
    bottlenecks: 'Long certification cycles, dependency on imported jet engines, and concentrated single-customer (MoD) payment schedules.',
    beneficiaries: ['Aerospace PSUs', 'Defence Electronics', 'Shipbuilders', 'Precision Forgings'],
    ecosystemLink: '/sectors/atlas',
    orderHorizon: '48–72 months',
    trend: [
      { year: 'FY22', amount: 1.15 },
      { year: 'FY23', amount: 1.28 },
      { year: 'FY24', amount: 1.42 },
      { year: 'FY25', amount: 1.54 },
      { year: 'FY26E', amount: 1.82 },
    ],
  },
  {
    id: 'electronics',
    name: 'Electronics & Semiconductors',
    shortName: 'Electronics PLI',
    fyOutlay: 0.78,
    yoyGrowth: '+34%',
    pliPool: '₹76,000 Cr',
    color: '#8ec1ec',
    whySpending: 'Building domestic assembly, PCB, display, and semiconductor fab capacity to replace large electronics import bills and join global supply chains.',
    bottlenecks: 'Thin initial EMS assembly margins, ultra-high fab capex, and reliance on imported wafer/chip design IP.',
    beneficiaries: ['EMS Assemblers', 'OSAT / ATMP Units', 'Specialty Chemicals', 'PCB Makers'],
    ecosystemLink: '/sectors/atlas',
    orderHorizon: '18–30 months',
    trend: [
      { year: 'FY22', amount: 0.2 },
      { year: 'FY23', amount: 0.34 },
      { year: 'FY24', amount: 0.48 },
      { year: 'FY25', amount: 0.58 },
      { year: 'FY26E', amount: 0.78 },
    ],
  },
  {
    id: 'urban-water',
    name: 'Urban Infra, Metro & Water',
    shortName: 'Urban & Water',
    fyOutlay: 1.48,
    yoyGrowth: '+12%',
    pliPool: '—',
    color: '#63d4c2',
    whySpending: 'Expanding tier-1/2 metro rail networks, municipal water pipelines, sewage treatment, and affordable housing ecosystems.',
    bottlenecks: 'State co-funding delays, dense-city utility shifting, and receivables cycles from municipal bodies.',
    beneficiaries: ['Ductile Pipe Makers', 'Metro EPC', 'Water Pumps', 'Building Materials'],
    ecosystemLink: '/sectors/atlas',
    orderHorizon: '24–36 months',
    trend: [
      { year: 'FY22', amount: 0.88 },
      { year: 'FY23', amount: 1.05 },
      { year: 'FY24', amount: 1.2 },
      { year: 'FY25', amount: 1.32 },
      { year: 'FY26E', amount: 1.48 },
    ],
  },
  {
    id: 'telecom-digital',
    name: 'Telecom & Digital Infra',
    shortName: 'Digital Infra',
    fyOutlay: 0.62,
    yoyGrowth: '+16%',
    pliPool: '₹12,195 Cr',
    color: '#9ed48a',
    whySpending: 'Rural optical-fiber broadband (BharatNet), 5G backhaul equipment localization, and sovereign AI compute clusters.',
    bottlenecks: 'Price-sensitive rural monetization and fast hardware obsolescence cycles.',
    beneficiaries: ['Optical Fiber Cable', 'Tower Cos', 'AI Data Centers', 'Telecom Gear'],
    ecosystemLink: '/sectors/atlas',
    orderHorizon: '12–24 months',
    trend: [
      { year: 'FY22', amount: 0.36 },
      { year: 'FY23', amount: 0.42 },
      { year: 'FY24', amount: 0.47 },
      { year: 'FY25', amount: 0.53 },
      { year: 'FY26E', amount: 0.62 },
    ],
  },
];

export const PLI_SCHEME_BARS = [
  { scheme: 'Semiconductors & Display', pool: 76000, status: 'Fab + OSAT' },
  { scheme: 'Large-Scale Electronics', pool: 40951, status: 'Mobile & EMS' },
  { scheme: 'Automobile & EV ACC', pool: 44038, status: 'Batteries & EV' },
  { scheme: 'Solar PV Modules', pool: 24000, status: 'Polysilicon' },
  { scheme: 'Pharma & Bulk Drugs', pool: 15000, status: 'APIs & Formulations' },
  { scheme: 'Telecom & Networking', pool: 12195, status: '4G / 5G Gear' },
];

export const POLICY_PLAYBOOKS = [
  {
    id: 'defence-playbook',
    title: 'Defence Indigenisation',
    budgetBadge: '₹1.82L Cr',
    steps: ['Positive Import Ban', 'Domestic Tender', 'Multi-Year Delivery'],
    note: 'Order books stretch 4–6 years, giving high revenue visibility once R&D qualifications clear.',
    color: '#d9a04a',
  },
  {
    id: 'rail-playbook',
    title: 'Rail & Metro Electrification',
    budgetBadge: '₹2.60L Cr',
    steps: ['Dedicated Freight Line', 'Signalling & Power', 'Rolling Stock Annuity'],
    note: 'Track, overhead traction, and Kavach safety upgrades drive multi-vendor capital goods demand.',
    color: '#22b573',
  },
  {
    id: 'electronics-playbook',
    title: 'Electronics & Semi PLI',
    budgetBadge: '₹76,000 Cr',
    steps: ['Capital Subsidy', 'Local Assembly Plant', 'Component Localization'],
    note: 'Subsidies lower factory payback risk, letting EMS players scale exports before lifting margins.',
    color: '#8ec1ec',
  },
];

/* ------------------------------------------------------------------ */
/* 08 · Visual Sector Segregation Atlas                                */
/* ------------------------------------------------------------------ */
export type SectorArtworkId =
  | 'energy-power'
  | 'industrials'
  | 'automotive'
  | 'banking-finance'
  | 'pharmaceuticals'
  | 'technology';

export interface AtlasSectorMeta {
  id: SectorArtworkId;
  name: string;
  accentColor: string;
  ebitdaRange: string;
  marginBarPct: number;
  capitalIntensity: 'High' | 'Medium' | 'Low';
  investorLens: string;
  moneyFlow: [string, string, string, string];
  subOpportunity: { name: string; size: number; growth: string; intensity: string }[];
}

export const ATLAS_SECTOR_META: AtlasSectorMeta[] = [
  {
    id: 'energy-power',
    name: 'Energy & Power',
    accentColor: '#22b573',
    ebitdaRange: '14% – 38%',
    marginBarPct: 76,
    capitalIntensity: 'High',
    investorLens: 'Capex-cycle & order-book driven',
    moneyFlow: ['Fuel / Solar Input', 'Generation & Grid', 'Industrial / Home Tariff', 'PPA & Capex Annuity'],
    subOpportunity: [
      { name: 'Power Transformers', size: 28, growth: '+22%', intensity: 'High' },
      { name: 'Solar & Wind IPPs', size: 32, growth: '+26%', intensity: 'Very High' },
      { name: 'Grid & Substation EPC', size: 22, growth: '+19%', intensity: 'Medium' },
      { name: 'Distribution Utilities', size: 18, growth: '+11%', intensity: 'High' },
      { name: 'Smart Metering', size: 14, growth: '+31%', intensity: 'Low' },
    ],
  },
  {
    id: 'industrials',
    name: 'Industrials',
    accentColor: '#d9a04a',
    ebitdaRange: '11% – 20%',
    marginBarPct: 54,
    capitalIntensity: 'High',
    investorLens: 'Backlog quality & working capital',
    moneyFlow: ['Metals & Bearings', 'Plant / EPC Build', 'Govt & Private Buyers', 'Milestone Cash Flow'],
    subOpportunity: [
      { name: 'Defence Systems', size: 26, growth: '+21%', intensity: 'High' },
      { name: 'Industrial Automation', size: 20, growth: '+17%', intensity: 'Medium' },
      { name: 'Highway & Rail EPC', size: 30, growth: '+14%', intensity: 'High' },
      { name: 'Capital Goods', size: 22, growth: '+18%', intensity: 'High' },
      { name: 'Cables & Wires', size: 16, growth: '+15%', intensity: 'Medium' },
    ],
  },
  {
    id: 'automotive',
    name: 'Automotive',
    accentColor: '#4fd193',
    ebitdaRange: '8% – 15%',
    marginBarPct: 44,
    capitalIntensity: 'High',
    investorLens: 'Plant utilization & mix premiumization',
    moneyFlow: ['Steel & Electronics', 'Stamp, Paint & Build', 'Dealers & Auto Loans', 'Volume + Spares'],
    subOpportunity: [
      { name: 'Passenger SUVs', size: 34, growth: '+13%', intensity: 'High' },
      { name: 'EV Powertrains', size: 20, growth: '+38%', intensity: 'Very High' },
      { name: 'Two-Wheelers', size: 24, growth: '+9%', intensity: 'Medium' },
      { name: 'Tier-1 Ancillaries', size: 22, growth: '+16%', intensity: 'Medium' },
      { name: 'Aftermarket Spares', size: 12, growth: '+12%', intensity: 'Low' },
    ],
  },
  {
    id: 'banking-finance',
    name: 'Banking & Finance',
    accentColor: '#8ec1ec',
    ebitdaRange: '1.5% – 2.2% ROA',
    marginBarPct: 68,
    capitalIntensity: 'Medium',
    investorLens: 'CASA ratio, NIM spread & clean NPAs',
    moneyFlow: ['Customer Deposits', 'RBI Reserve Buffer', 'Secured & Retail Loans', 'Net Interest Spread'],
    subOpportunity: [
      { name: 'Private Retail Banks', size: 36, growth: '+15%', intensity: 'Medium' },
      { name: 'NBFCs & Housing', size: 26, growth: '+18%', intensity: 'Medium' },
      { name: 'Life & General Insurance', size: 18, growth: '+14%', intensity: 'Low' },
      { name: 'Asset Management (AMC)', size: 14, growth: '+22%', intensity: 'Low' },
      { name: 'Payments & Fintech', size: 12, growth: '+28%', intensity: 'Low' },
    ],
  },
  {
    id: 'pharmaceuticals',
    name: 'Pharmaceuticals',
    accentColor: '#63d4c2',
    ebitdaRange: '18% – 28%',
    marginBarPct: 72,
    capitalIntensity: 'Medium',
    investorLens: 'R&D pipeline, USFDA clean plants',
    moneyFlow: ['Chemistry & APIs', 'Formulation & Trials', 'Hospitals & Export', 'Patent & Brand Margin'],
    subOpportunity: [
      { name: 'Domestic Branded Rx', size: 30, growth: '+11%', intensity: 'Low' },
      { name: 'CDMO / CRAMS', size: 22, growth: '+24%', intensity: 'Medium' },
      { name: 'Specialty Generics', size: 24, growth: '+15%', intensity: 'Medium' },
      { name: 'APIs & Bulk Drugs', size: 18, growth: '+13%', intensity: 'High' },
      { name: 'Diagnostics & Hospitals', size: 16, growth: '+17%', intensity: 'High' },
    ],
  },
  {
    id: 'technology',
    name: 'Technology',
    accentColor: '#9ed48a',
    ebitdaRange: '18% – 30%',
    marginBarPct: 82,
    capitalIntensity: 'Low',
    investorLens: 'Recurring revenue, pricing & AI adoption',
    moneyFlow: ['Engineers & Cloud', 'Software / Chip IP', 'Enterprise Clients', 'High-ROE Subscription'],
    subOpportunity: [
      { name: 'AI & Data Engineering', size: 28, growth: '+32%', intensity: 'Low' },
      { name: 'Enterprise SaaS', size: 24, growth: '+21%', intensity: 'Low' },
      { name: 'IT Services & ER&D', size: 32, growth: '+10%', intensity: 'Low' },
      { name: 'Semiconductors & EMS', size: 22, growth: '+34%', intensity: 'Very High' },
      { name: 'Cybersecurity', size: 14, growth: '+25%', intensity: 'Low' },
    ],
  },
];

export const CROSS_SECTOR_LINKS = [
  { from: 'energy-power', to: 'technology', label: 'Data Center Power', angle: 'Powering AI compute clusters' },
  { from: 'energy-power', to: 'automotive', label: 'EV Charging', angle: 'Grid load & fast chargers' },
  { from: 'banking-finance', to: 'industrials', label: 'Project Debt', angle: 'Capex & EPC working capital' },
  { from: 'technology', to: 'pharmaceuticals', label: 'AI Discovery', angle: 'Faster molecule trials & QA' },
  { from: 'technology', to: 'industrials', label: 'Factory Robotics', angle: 'Smart automation & SCADA' },
  { from: 'automotive', to: 'industrials', label: 'Specialty Steel', angle: 'Stamped panels & forgings' },
];
