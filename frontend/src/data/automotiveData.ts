/**
 * Structured, research-backed Automotive Industry data for BizSamjho.
 * FY26 volume facts sourced from SIAM (Society of Indian Automobile Manufacturers).
 * Illustrative ₹100 cost splits and qualitative ratings are explicitly labeled.
 */

export const AUTO_RESEARCH_META = {
  periodLabel: 'FY 2025–26 (FY26)',
  lastVerifiedDate: '2026-12-26',
  primarySourceLabel: 'SIAM India',
  primarySourceUrl: 'https://www.siam.in/',
};

export const AUTO_FY26_HIGHLIGHTS = [
  {
    id: 'pv-sales',
    label: 'Passenger Vehicles (Domestic)',
    value: '46.43 lakh',
    note: '+7.9% YoY · Record FY26 (SIAM)',
  },
  {
    id: 'tw-sales',
    label: 'Two-Wheelers (Domestic)',
    value: '2.17 crore',
    note: '+10.7% YoY · New all-time peak (SIAM)',
  },
  {
    id: 'pv-exports',
    label: 'Passenger Vehicle Exports',
    value: '9.05 lakh',
    note: '+17.5% YoY · Record exports (SIAM)',
  },
  {
    id: 'ev-momentum',
    label: 'e-PV Registration Growth',
    value: '80%+',
    note: 'YoY surge reported by SIAM in FY26',
  },
];

export interface AutoSegmentItem {
  id: string;
  name: string;
  shortTag: string;
  plainSummary: string;
  whoBuys: string;
  demandDriver: string;
  evTransition: string;
  examples: string;
}

export const AUTO_SEGMENTS: AutoSegmentItem[] = [
  {
    id: 'pv',
    name: 'Passenger Vehicles (PV)',
    shortTag: 'Cars, SUVs & MPVs',
    plainSummary: 'Personal cars, hatchbacks, sedans, and SUVs — each vehicle sold brings in much more revenue than a two-wheeler.',
    whoBuys: 'Middle- and upper-income households, ride-hailing fleets, and company buyers.',
    demandDriver: 'Rising family incomes, growing preference for SUVs, loan interest rates, and tax changes.',
    evTransition: 'Electric cars (e-PVs) are growing quickly (80%+ YoY in FY26), alongside hybrid models.',
    examples: 'Maruti Suzuki, Tata Motors, Mahindra & Mahindra, Hyundai, Kia',
  },
  {
    id: '2w',
    name: 'Two-Wheelers (2W)',
    shortTag: 'Motorcycles & Scooters',
    plainSummary: 'India’s everyday workhorse — 2.17 crore bikes and scooters sold in FY26, powering daily commutes and delivery apps.',
    whoBuys: 'Rural families, city commuters, students, and food/grocery delivery riders.',
    demandDriver: 'Good monsoons (higher farm income), easy EMIs, petrol prices, and upgrade cycles.',
    evTransition: 'Electric scooters are taking off fastest in cities and delivery fleets.',
    examples: 'Hero MotoCorp, Honda, TVS Motor, Bajaj Auto, Ola Electric, Ather',
  },
  {
    id: 'cv',
    name: 'Commercial Vehicles (CV)',
    shortTag: 'Trucks, Buses & LCVs',
    plainSummary: 'Trucks and buses that move goods and passengers — sales rise when the economy builds more roads and ships more products.',
    whoBuys: 'Transport companies, fleet owners, city bus agencies, and construction builders.',
    demandDriver: 'Economic growth, freight demand, highway spending, and replacing older trucks.',
    evTransition: 'Strong early push in city e-buses and last-mile electric LCVs.',
    examples: 'Tata Motors, Ashok Leyland, Eicher Motors (VECV), Mahindra',
  },
  {
    id: '3w',
    name: 'Three-Wheelers (3W)',
    shortTag: 'Auto-rickshaws & Cargo',
    plainSummary: 'The cheapest way to move people and parcels through crowded Indian lanes — often a driver’s daily livelihood.',
    whoBuys: 'Self-employed drivers, small shopkeepers, and local delivery fleets.',
    demandDriver: 'City commuting, CNG availability, easy small-ticket loans, and e-commerce.',
    evTransition: 'Electric models already lead this category more than any other Indian vehicle segment.',
    examples: 'Bajaj Auto, TVS Motor, Mahindra Last Mile, Piaggio',
  },
];

export interface AssemblyStage {
  id: string;
  step: string;
  name: string;
  shortRole: string;
  whatHappens: string;
  keyInputs: string;
  valueAdded: string;
  color: string;
}

export const VEHICLE_ASSEMBLY_STAGES: AssemblyStage[] = [
  {
    id: 'raw-materials',
    step: '01',
    name: 'Raw Materials',
    shortRole: 'Metals & polymers',
    whatHappens: 'Steel coils, aluminium ingots, rubber, glass, plastics, and battery minerals enter the supply chain.',
    keyInputs: 'Auto-grade steel, aluminium, copper, rubber, lithium/LFP cells',
    valueAdded: 'Commodity pricing swings directly move OEM gross margins every quarter.',
    color: '#d9a04a',
  },
  {
    id: 'components',
    step: '02',
    name: 'Tier 1/2/3 Components',
    shortRole: 'Sub-assemblies',
    whatHappens: 'Specialist suppliers build engines, axles, brakes, wiring harnesses, seats, airbags, semiconductors, and EV e-axles.',
    keyInputs: 'Forgings, castings, PCBs, precision tooling, embedded software',
    valueAdded: 'Multi-year platform locks create sticky relationships and high ROCE for top Tier 1 makers.',
    color: '#4fd193',
  },
  {
    id: 'stamping-weld',
    step: '03',
    name: 'Stamping & Body Welding',
    shortRole: 'Body-in-white',
    whatHappens: 'Giant presses stamp steel/aluminium sheets into doors and roofs; robots weld the structural safety frame.',
    keyInputs: 'High-strength steel sheets, robotic welding cells, dies & fixtures',
    valueAdded: 'Heavy upfront factory CAPEX creates huge operating leverage at high utilization.',
    color: '#22b573',
  },
  {
    id: 'paint-powertrain',
    step: '04',
    name: 'Paint & Powertrain',
    shortRole: 'Heart of the vehicle',
    whatHappens: 'Bodies receive anti-corrosion coating & paint, then meet the engine/gearbox (ICE) or battery pack & e-motor (EV).',
    keyInputs: 'Coatings, engines/transmissions or LFP/NMC battery packs & inverters',
    valueAdded: 'Powertrain + battery represent the single largest value slice inside the vehicle.',
    color: '#e0ae57',
  },
  {
    id: 'trim-test',
    step: '05',
    name: 'Trim, Software & Testing',
    shortRole: 'Safety & QA',
    whatHappens: 'Seats, dashboards, wiring, ADAS sensors, and software are installed, followed by leak, brake, and dyno tests.',
    keyInputs: 'Electronics, infotainment, sensors, calibration benches',
    valueAdded: 'Recall avoidance and Bharat NCAP safety ratings protect long-term brand trust.',
    color: '#58a6c9',
  },
  {
    id: 'dealer-aftersales',
    step: '06',
    name: 'Dealers, Service & Recycle',
    shortRole: 'Customer lifecycle',
    whatHappens: 'Vehicles move to showrooms with financing & insurance; OEMs earn recurring high-margin cash from spare parts and service.',
    keyInputs: 'Dealer networks, spare-parts logistics, authorized scrap/recycling yards',
    valueAdded: 'After-sales spares stabilize profits even when new-vehicle demand slows.',
    color: '#8ec1ec',
  },
];

export interface AutoComponentItem {
  id: string;
  name: string;
  system: 'ICE / Universal' | 'EV-Specific' | 'Electronics & Safety';
  whatItDoes: string;
  evImpact: string;
  keyMaterials: string;
  illustrativePlayers: string;
}

export const AUTO_COMPONENTS: AutoComponentItem[] = [
  {
    id: 'engine-tx',
    name: 'Engines & Transmissions',
    system: 'ICE / Universal',
    whatItDoes: 'Converts fuel combustion into rotational power and adjusts gear ratios for speed/torque.',
    evImpact: 'Phased out in pure BEVs (biggest disruption risk for ICE-only suppliers).',
    keyMaterials: 'Cast iron, aluminium alloys, precision forged steel gears',
    illustrativePlayers: 'Bosch, Bharat Forge, Schaeffler, Cummins, Endurance',
  },
  {
    id: 'brakes-susp',
    name: 'Braking, Suspension & Steering',
    system: 'ICE / Universal',
    whatItDoes: 'Controls stopping safety, ride comfort, and directional handling across all vehicles.',
    evImpact: 'EV-safe & growing — heavier EVs often need stronger suspension & regen-compatible brakes.',
    keyMaterials: 'High-carbon steel, aluminium knuckles, rubber bushings, electronics',
    illustrativePlayers: 'ZF, Brembo, Endurance, Uno Minda, Gabriel, Rane',
  },
  {
    id: 'tyres-wheels',
    name: 'Tyres & Alloy Wheels',
    system: 'ICE / Universal',
    whatItDoes: 'Provides road grip, rolling efficiency, and high-margin recurring replacement demand.',
    evImpact: 'Resilient & slightly positive (EVs need low-rolling-resistance, higher-load tyres).',
    keyMaterials: 'Natural/synthetic rubber, carbon black, steel cords, aluminium',
    illustrativePlayers: 'MRF, Apollo Tyres, CEAT, JK Tyre, Steel Strips Wheels',
  },
  {
    id: 'ev-battery',
    name: 'EV Battery Pack & BMS',
    system: 'EV-Specific',
    whatItDoes: 'Stores electrical energy (cells) while the Battery Management System tracks safety, heat & charge.',
    evImpact: 'Entirely new value pool — often the single costliest part of an electric vehicle.',
    keyMaterials: 'LFP / NMC cells, copper busbars, thermal cooling plates, BMS PCBs',
    illustrativePlayers: 'Global cell leaders + Indian pack/BMS integrators, Exide, Amara Raja',
  },
  {
    id: 'ev-motor-inv',
    name: 'E-Motor, Inverter & Power Electronics',
    system: 'EV-Specific',
    whatItDoes: 'Converts battery DC power into controlled AC torque for the wheels (and regenerates during braking).',
    evImpact: 'Core replacement value pool for ICE engine/gearbox makers pivoting to EVs.',
    keyMaterials: 'Permanent magnets / silicon-carbide MOSFETs, copper windings, aluminium housings',
    illustrativePlayers: 'Sona Comstar, Bosch, Delta, BorgWarner, Valeo, Uno Minda',
  },
  {
    id: 'electronics-adas',
    name: 'Sensors, Infotainment & ADAS',
    system: 'Electronics & Safety',
    whatItDoes: 'Powers digital cockpits, cameras, radar braking, connected-car telemetry & over-the-air updates.',
    evImpact: 'Content per vehicle rising sharply across both ICE and EV models.',
    keyMaterials: 'Automotive microcontrollers, displays, camera modules, wiring harnesses',
    illustrativePlayers: 'Samvardhana Motherson, Tata Elxsi, KPIT, Uno Minda, Bosch',
  },
  {
    id: 'seating-interiors',
    name: 'Seating, Interiors & Lighting',
    system: 'ICE / Universal',
    whatItDoes: 'Defines cabin comfort, noise insulation, LED lighting signatures, and perceived brand quality.',
    evImpact: 'Premiumization tailwind — higher content per car regardless of powertrain.',
    keyMaterials: 'Engineered plastics, foams, textiles, LED optics, sensors',
    illustrativePlayers: 'Samvardhana Motherson, Uno Minda, Lear, Gabriel, Fiem',
  },
];

export interface AutoEconomicsModel {
  id: string;
  label: string;
  note: string;
  bars: { name: string; value: number; color: string }[];
}

export const AUTO_ILLUSTRATIVE_ECONOMICS: AutoEconomicsModel[] = [
  {
    id: 'pv-oem',
    label: 'Mass-Market PV OEM',
    note: 'Illustrative split of ₹100 car revenue: bought-out components & raw materials dominate cost; scale drives profit.',
    bars: [
      { name: 'Materials/Parts', value: 70, color: '#d9a04a' },
      { name: 'Staff & Plant', value: 9, color: '#8ec1ec' },
      { name: 'Mktg & Other', value: 9, color: '#c99738' },
      { name: 'Dep. & Tax', value: 5, color: '#8b9991' },
      { name: 'Net Profit', value: 7, color: '#22b573' },
    ],
  },
  {
    id: '2w-oem',
    label: 'Two-Wheeler OEM',
    note: 'Illustrative split of ₹100 2W revenue: strong cash conversion, higher ROCE, and lean working capital.',
    bars: [
      { name: 'Materials/Parts', value: 66, color: '#d9a04a' },
      { name: 'Staff & Plant', value: 8, color: '#8ec1ec' },
      { name: 'Mktg & Other', value: 9, color: '#c99738' },
      { name: 'Dep. & Tax', value: 5, color: '#8b9991' },
      { name: 'Net Profit', value: 12, color: '#22b573' },
    ],
  },
  {
    id: 'tier1',
    label: 'Tier 1 Component Maker',
    note: 'Illustrative split of ₹100 revenue: specialized engineering adds margin above commodity metal prices.',
    bars: [
      { name: 'Raw Materials', value: 56, color: '#d9a04a' },
      { name: 'Plant & Labour', value: 18, color: '#8ec1ec' },
      { name: 'Other Opex', value: 11, color: '#c99738' },
      { name: 'Dep. & Tax', value: 6, color: '#8b9991' },
      { name: 'Net Profit', value: 9, color: '#22b573' },
    ],
  },
  {
    id: 'ev-challenger',
    label: 'Scaling EV OEM',
    note: 'Illustrative split: battery pack costs + heavy R&D and launch spending keep early margins thin until scale arrives.',
    bars: [
      { name: 'Battery & Parts', value: 76, color: '#d9a04a' },
      { name: 'R&D & Software', value: 14, color: '#8ec1ec' },
      { name: 'Plant & Mktg', value: 12, color: '#c99738' },
      { name: 'Dep. & Fin.', value: 6, color: '#8b9991' },
      { name: 'Net Profit', value: -8, color: '#f28b82' },
    ],
  },
];

export const AUTO_BUSINESS_MODELS = [
  { name: 'OEMs (Vehicle Makers)', role: 'Design, brand, assemble & sell vehicles via dealers. Profit hinges on scale, SUV/premium mix & raw materials.' },
  { name: 'Tier 1 Suppliers', role: 'Ship complete modules (brakes, axles, dashboards) directly to OEM assembly lines on multi-year contracts.' },
  { name: 'Tier 2 & Tier 3 Suppliers', role: 'Supply precision parts, castings, forgings & raw sub-components to Tier 1 makers.' },
  { name: 'Dealerships & Financing', role: 'Operate showrooms, earn slim vehicle margins, and make steadier money on finance, insurance & servicing.' },
  { name: 'After-Sales & Spares', role: 'High-margin recurring revenue from wear-and-tear parts (tyres, brakes, filters) long after a vehicle is sold.' },
  { name: 'EV, Battery & Charging', role: 'New value pools across LFP/NMC battery packs, motors, BMS software & public fast-charging networks.' },
];

export const AUTO_METRICS = [
  { code: 'ASP', name: 'Average Selling Price', meaning: 'Revenue divided by units sold — rises when buyers shift from hatchbacks to SUVs or feature-packed trims.' },
  { code: 'Cap. Util.', name: 'Capacity Utilisation', meaning: 'Actual vehicles built ÷ factory capacity. Higher utilisation spreads fixed plant costs and lifts margins.' },
  { code: 'Op. Lev.', name: 'Operating Leverage', meaning: 'Because plant & R&D costs are fixed, a small jump in sales volume can drive a much larger jump in profit.' },
  { code: 'Inv. Turn', name: 'Inventory Turnover', meaning: 'Shows how fast vehicles & dealer stock convert to cash — slow inventory signals weak demand or excess discounting.' },
  { code: 'ROCE', name: 'Return on Capital Employed', meaning: 'Measures how efficiently a manufacturer earns operating profit on factories, dies, and working capital.' },
  { code: 'Mix / Export', name: 'Product & Export Mix', meaning: 'High-margin SUVs, premium bikes, and exports diversify earnings away from domestic entry-level cycles.' },
];

export const AUTO_REGULATIONS = [
  { code: 'BS-VI', title: 'Emission Norms', detail: 'Stricter tailpipe limits lift demand for sensors, fuel injection, catalytic converters & cleaner powertrains.' },
  { code: 'CAFE', title: 'Fuel Efficiency Rules', detail: 'Fleet-average CO₂ targets push OEMs toward hybrids, lighter materials & electric vehicles.' },
  { code: 'PM E-DRIVE / PLI', title: 'EV & Auto Incentives', detail: 'Supports domestic EV adoption, advanced chemistry cells (ACC), and local component manufacturing.' },
  { code: 'Bharat NCAP', title: 'Safety Standards', detail: 'Crash-test ratings raise content per vehicle: more airbags, stronger steel, ESC & ADAS features.' },
  { code: 'ELV Policy', title: 'Vehicle Scrappage', detail: 'Incentivizes retiring ageing polluting vehicles — supporting replacement demand & metal recycling.' },
];

export const AUTO_DATA_SOURCES = [
  {
    name: 'SIAM (India)',
    scope: 'Monthly & annual PV, 2W, 3W, CV production, sales & exports',
    access: 'Reports / Press Releases',
    cost: 'Public summaries free; detailed DB paid',
    url: 'https://www.siam.in/',
    note: 'Primary source for FY26 PV (46.43 lakh) & 2W (2.17 crore) highlights.',
  },
  {
    name: 'Vahan Dashboard (MoRTH)',
    scope: 'Real-time vehicle registrations by fuel type (EV/ICE), state & OEM',
    access: 'Public Dashboard (no open REST)',
    cost: 'Dashboard free; RC APIs gated via API Setu',
    url: 'https://vahan.parivahan.gov.in/vahan4dashboard/',
    note: 'Best proxy for actual retail deliveries & EV penetration.',
  },
  {
    name: 'ACMA',
    scope: 'Indian auto-component turnover, exports & aftermarket trends',
    access: 'Reports / Member Portal',
    cost: 'Public summaries free; granular paid',
    url: 'https://www.acma.in/',
    note: 'Tracks Tier 1/2/3 localization & component export growth.',
  },
  {
    name: 'OICA & IEA',
    scope: 'Global vehicle production & EV sales outlook',
    access: 'CSV / Excel / Open Reports',
    cost: 'Free public datasets',
    url: 'https://www.iea.org/data-and-statistics',
    note: 'Ideal for comparing India’s EV share & global auto output.',
  },
  {
    name: 'data.gov.in (OGD Platform)',
    scope: 'Aggregated transport & registration open catalogs',
    access: 'REST API (free key)',
    cost: 'Free',
    url: 'https://data.gov.in/',
    note: 'Official machine-readable gateway where catalogs exist.',
  },
  {
    name: 'NSE / BSE Company Filings',
    scope: 'Audited standalone vs. consolidated financials & monthly dispatches',
    access: 'Exchange Filings / PDFs',
    cost: 'Free',
    url: 'https://www.nseindia.com/',
    note: 'Authoritative source for OEM margins, capex & order books.',
  },
];
