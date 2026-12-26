export interface GridEquipmentItem {
  id: string;
  name: string;
  group: 'Grid & Substation' | 'Generation' | 'Storage & Smart Grid';
  whereUsed: string;
  whatItDoes: string;
  keyMaterials: string;
  whoMakesIt: string;
  demandDriver: string;
  deepLink?: { label: string; to: string };
}

export const GRID_EQUIPMENT: GridEquipmentItem[] = [
  {
    id: 'power-tx',
    name: 'Power Transformers',
    group: 'Grid & Substation',
    whereUsed: 'Generation step-up & 132–765 kV transmission substations',
    whatItDoes: 'Raises or lowers massive bulk voltages so power travels far with low heat loss.',
    keyMaterials: 'CRGO electrical steel, copper windings, mineral oil, bushings, OLTC',
    whoMakesIt: 'Hitachi Energy, Siemens Energy, GE Vernova T&D, BHEL, Voltamp, TRIL',
    demandDriver: 'New transmission corridors, renewable parks & replacement cycles',
    deepLink: { label: 'Open Transformer Guide', to: '/sectors/indian-transformer' },
  },
  {
    id: 'dist-tx',
    name: 'Distribution Transformers',
    group: 'Grid & Substation',
    whereUsed: 'Poles, residential colonies, commercial complexes & data centres',
    whatItDoes: 'Steps down 11–33 kV feeder power to safe 415 V / 230 V household supply.',
    keyMaterials: 'CRGO / amorphous steel core, copper or aluminium coils, insulating oil',
    whoMakesIt: 'Voltamp, Shilchar, Indo Tech, regional BEE-star rated OEMs',
    demandDriver: 'DISCOM feeder upgrades (RDSS), urbanization & EV charging stations',
  },
  {
    id: 'switchgear',
    name: 'Switchgear & Circuit Breakers',
    group: 'Grid & Substation',
    whereUsed: 'Inside every AIS/GIS substation and industrial electrical room',
    whatItDoes: 'Acts like giant safety switches that isolate short-circuit faults in milliseconds.',
    keyMaterials: 'SF6 or vacuum interrupters, copper contacts, precision steel enclosures',
    whoMakesIt: 'Siemens Energy, ABB, Schneider Electric, Hitachi Energy, CG Power',
    demandDriver: 'Grid automation, compact urban GIS substations & industrial capex',
  },
  {
    id: 'towers-conductors',
    name: 'Transmission Towers & Conductors',
    group: 'Grid & Substation',
    whereUsed: 'Long-distance overhead power highways across states',
    whatItDoes: 'Steel towers suspend high-voltage aluminium-core wires high above land and roads.',
    keyMaterials: 'Galvanized structural steel, aluminium strands, steel core (ACSR/HTLS)',
    whoMakesIt: 'KEC International, Kalpataru Projects, Sterlite Power, Skipper, Apar',
    demandDriver: 'Inter-state green-energy corridors & railway/industrial grid links',
  },
  {
    id: 'gen-turbines',
    name: 'Generators & Turbines',
    group: 'Generation',
    whereUsed: 'Thermal, hydro, gas, and nuclear power stations',
    whatItDoes: 'Converts steam, falling water, or hot gas rotation into alternating-current electricity.',
    keyMaterials: 'High-grade alloy steel rotors, copper stator coils, precision bearings',
    whoMakesIt: 'BHEL, GE Vernova, Siemens Energy, Mitsubishi Power, Voith Hydro',
    demandDriver: 'Baseload thermal additions, pumped hydro & plant modernization',
  },
  {
    id: 'solar-kit',
    name: 'Solar Modules, Inverters & Trackers',
    group: 'Generation',
    whereUsed: 'Utility solar parks, factory rooftops & home net-metering',
    whatItDoes: 'Panels make DC power from sunlight; inverters convert DC to AC; trackers follow the sun.',
    keyMaterials: 'Polysilicon wafers, solar glass, silver paste, aluminium frames, power electronics',
    whoMakesIt: 'Waaree, Premier Energies, Tata Power Solar, Sungrow, Enphase',
    demandDriver: 'Domestic manufacturing policy (PLI/ALMM) & falling module costs',
  },
  {
    id: 'wind-kit',
    name: 'Wind Turbines, Blades & Gearboxes',
    group: 'Generation',
    whereUsed: 'Coastal, plateau, and hybrid renewable wind corridors',
    whatItDoes: 'Tall rotors capture wind energy, gearboxes boost RPM, and nacelles generate grid power.',
    keyMaterials: 'Fibreglass/carbon-fibre blades, specialty cast iron, bearings, copper',
    whoMakesIt: 'Suzlon, Inox Wind, Vestas, Siemens Gamesa, Nordex',
    demandDriver: 'Hybrid solar-wind tenders & repowering old low-height wind sites',
  },
  {
    id: 'bess-kit',
    name: 'Battery Storage (BESS, BMS & PCS)',
    group: 'Storage & Smart Grid',
    whereUsed: 'Co-located with solar parks, substations & peak-shaving grids',
    whatItDoes: 'Stores cheap daytime solar in LFP battery packs and discharges during evening peaks.',
    keyMaterials: 'Lithium-iron-phosphate (LFP) cells, BMS software, PCS inverters, cooling racks',
    whoMakesIt: 'Global cell leaders + Indian integrators, Exide/Amara Raja, NTPC/Tata Power',
    demandDriver: 'Round-the-clock (RTC) renewable tenders & falling battery pack prices',
  },
  {
    id: 'smart-meters',
    name: 'Smart Meters & Protection Relays',
    group: 'Storage & Smart Grid',
    whereUsed: 'Homes, feeders, offices & substation control rooms',
    whatItDoes: 'Automates real-time billing, detects theft/outages, and enables time-of-day tariffs.',
    keyMaterials: 'Microcontrollers, cellular/RF comms chips, polycarbonate casings, CTs/PTs',
    whoMakesIt: 'Genus Power, Schneider, Landis+Gyr, HPL, Techno Electric (AMI EPC)',
    demandDriver: 'RDSS smart-metering rollout across state DISCOMs',
  },
];

export interface EmergingPillar {
  id: string;
  name: string;
  stage: 'Scaling rapidly' | 'Early commercial' | 'Active rollout';
  whatItDoes: string;
  whyItMatters: string;
  keyBottleneck: string;
}

export const EMERGING_TRANSITION_PILLARS: EmergingPillar[] = [
  {
    id: 'bess',
    name: 'Battery Energy Storage (BESS)',
    stage: 'Scaling rapidly',
    whatItDoes: 'Acts like a fast-response sponge absorbing excess afternoon solar and discharging at night.',
    whyItMatters: 'Unlocks clean 24×7 electricity without relying purely on coal or gas peaking plants.',
    keyBottleneck: 'Cell manufacturing localization and viability-gap economics on standalone storage.',
  },
  {
    id: 'green-h2',
    name: 'Green Hydrogen',
    stage: 'Early commercial',
    whatItDoes: 'Uses renewable electricity to split water into hydrogen fuel for steel, fertilizer & heavy freight.',
    whyItMatters: 'Decarbonizes “hard-to-abate” industries where batteries alone cannot replace molecules.',
    keyBottleneck: 'High electrolyser cost and needing abundant cheap round-the-clock clean power.',
  },
  {
    id: 'smart-grids',
    name: 'Smart Grids & Automation',
    stage: 'Active rollout',
    whatItDoes: 'Connects sensors, smart meters, SCADA, and software to balance rooftop solar, EVs & peaks automatically.',
    whyItMatters: 'Cuts DISCOM billing losses, prevents blackouts, and prepares old grids for two-way power flow.',
    keyBottleneck: 'Legacy IT systems, cybersecurity hardening, and utility adoption speed.',
  },
];

export interface SectorMetricDefinition {
  id: string;
  name: string;
  shortCode: string;
  unit: string;
  plainMeaning: string;
  formula: string;
  goodSignal: string;
  example: string;
}

export const POWER_METRICS_DECODER: SectorMetricDefinition[] = [
  {
    id: 'plf',
    name: 'Plant Load Factor (PLF)',
    shortCode: 'PLF',
    unit: '%',
    plainMeaning: 'Out of 100% possible output if a coal/gas plant ran non-stop all year, how much did it actually produce?',
    formula: 'Actual Generation ÷ (Capacity × Hours in Period)',
    goodSignal: 'Higher PLF spreads fixed costs over more units, improving profitability.',
    example: 'A 100 MW thermal plant running at 70% PLF produces ~613 MU per year.',
  },
  {
    id: 'cuf',
    name: 'Capacity Utilisation Factor (CUF)',
    shortCode: 'CUF',
    unit: '%',
    plainMeaning: 'The renewable equivalent of PLF — how much sunshine or wind a site actually captured.',
    formula: 'Actual RE Generation ÷ (DC/AC Capacity × Hours)',
    goodSignal: 'Solar typically lands ~19–25% AC CUF; strong wind sites can reach 30–40%.',
    example: 'Even 100% healthy solar panels sit idle at night, so CUF is naturally lower than thermal PLF.',
  },
  {
    id: 'atc',
    name: 'AT&C Losses',
    shortCode: 'AT&C',
    unit: '%',
    plainMeaning: 'How much electricity enters a local DISCOM grid but never gets turned into collected cash.',
    formula: 'Combines technical wire loss + theft/unbilled power + unpaid bills',
    goodSignal: 'Lower AT&C means healthier utility finances and faster payments to generators.',
    example: 'Smart meters target commercial theft and billing leaks directly.',
  },
  {
    id: 'availability',
    name: 'Availability Factor',
    shortCode: 'Avail.',
    unit: '%',
    plainMeaning: 'Was the plant or transmission line ready and able to run when the grid asked for it?',
    formula: 'Available Hours ÷ Total Hours in Period',
    goodSignal: 'Transmission companies typically need >98%–99% availability to earn full fixed tariffs.',
    example: 'A line gets paid for staying ready even during hours when power flow is light.',
  },
  {
    id: 'heat-rate',
    name: 'Station Heat Rate',
    shortCode: 'SHR',
    unit: 'kcal / kWh',
    plainMeaning: 'How much fuel heat a thermal plant burns to produce 1 unit (kWh) of electricity.',
    formula: 'Total Fuel Heat Input ÷ Net Electricity Output',
    goodSignal: 'Lower heat rate = more efficient plant = less coal burned per rupee of revenue.',
    example: 'Modern supercritical boilers achieve lower heat rates than older subcritical units.',
  },
  {
    id: 'tx-loss',
    name: 'Transmission Loss',
    shortCode: 'T-Loss',
    unit: '%',
    plainMeaning: 'The slice of electricity lost as heat while travelling across high-voltage wires.',
    formula: '(Energy Injected − Energy Delivered) ÷ Energy Injected',
    goodSignal: 'Stepping up to 400–765 kV AC or HVDC keeps losses low across long distances.',
    example: 'Losses scale with current squared (I²R), which is why ultra-high voltage matters.',
  },
  {
    id: 'receivables',
    name: 'Receivable Days',
    shortCode: 'DSO',
    unit: 'Days',
    plainMeaning: 'How many days a company waits to collect cash after billing a utility or EPC client.',
    formula: '(Trade Receivables ÷ Annual Revenue) × 365',
    goodSignal: 'Shorter, falling receivable days protect cash flow and lower borrowing needs.',
    example: 'Rising receivable days during fast sales growth can turn profit into negative cash flow.',
  },
];
