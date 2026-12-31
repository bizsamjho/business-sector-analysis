export interface ProcessStageConfig {
  id: string;
  label: string;
  shortDesc: string;
  roleTag: 'Input' | 'Process' | 'Output' | 'Market' | 'Money In' | 'Money Out' | 'Result';
  whatHappens: string;
  whyImportant: string;
  everydayExample: string;
  industryExample: string;
  financialRole?: string;
}

export const MONEY_FLOW_STAGES: ProcessStageConfig[] = [
  {
    id: 'inputs',
    label: 'Raw Materials / Inputs',
    shortDesc: 'Materials, people & capital',
    roleTag: 'Input',
    whatHappens:
      'A business gathers the building blocks it needs: physical raw materials, skilled employees, machinery, software, energy, and money to fund operations.',
    whyImportant:
      'Input quality and price directly shape final product reliability and profit potential before a single unit is sold.',
    everydayExample: 'Online grocery: buys vegetables, milk, and packaged food from suppliers.',
    industryExample:
      'Transformer OEM: buys CRGO electrical steel, copper wire, insulation paper, mineral oil, and bushings.',
    financialRole: 'Creates upfront cash outflow and inventory on the balance sheet.',
  },
  {
    id: 'operations',
    label: 'Business Operations',
    shortDesc: 'Transform inputs into value',
    roleTag: 'Process',
    whatHappens:
      'Teams, machines, and processes convert raw inputs into something more useful than the individual ingredients sitting on a shelf.',
    whyImportant:
      'Efficient operations reduce waste, protect quality, and determine how quickly orders turn into deliverable goods.',
    everydayExample: 'Online grocery: stores items in a warehouse and packs orders as they arrive.',
    industryExample:
      'Transformer OEM: cuts CRGO laminations, winds copper coils, dries insulation in vacuum autoclaves, and runs HV tests.',
    financialRole: 'Incurs labour, power, maintenance, and factory overhead expenses.',
  },
  {
    id: 'product-service',
    label: 'Products or Services',
    shortDesc: 'Solves a real customer need',
    roleTag: 'Output',
    whatHappens:
      'The finished product (tangible good) or service (work, expertise, or access) is now ready to deliver value to buyers.',
    whyImportant:
      'Customers do not pay for effort — they pay for reliable solutions that save time, lower risk, or solve an important problem.',
    everydayExample: 'Online grocery: packed bags of daily essentials ready for fast delivery.',
    industryExample:
      'Transformer OEM: certified power, distribution, or instrument transformers ready for substation installation.',
    financialRole: 'Held as finished goods inventory until sold and dispatched.',
  },
  {
    id: 'customers',
    label: 'Customers',
    shortDesc: 'Choose & pay for value',
    roleTag: 'Market',
    whatHappens:
      'Individuals, businesses, or government utilities decide to buy because the value they receive exceeds the price they pay.',
    whyImportant:
      'Without repeat demand and satisfied customers, even the best factory or product cannot survive.',
    everydayExample: 'Online grocery: families ordering weekly essentials from the app.',
    industryExample:
      'Transformer OEM: power utilities, solar developers, industrial plants, railways, and data centres.',
    financialRole: 'Drives order books, sales volume, and future cash inflows.',
  },
  {
    id: 'revenue',
    label: 'Sales Revenue',
    shortDesc: 'Total money earned',
    roleTag: 'Money In',
    whatHappens:
      'Once products or services are delivered under agreed terms, the company records sales revenue (Price × Units Sold).',
    whyImportant:
      'Revenue shows the scale of customer demand, though high revenue alone does not guarantee profitability.',
    everydayExample: 'Online grocery: 6,000 orders at ₹500 avg bill = ₹30 lakh monthly sales.',
    industryExample:
      'Transformer OEM: bills utilities after factory acceptance tests and dispatch.',
    financialRole: 'Top line of the Income Statement.',
  },
  {
    id: 'expenses',
    label: 'Expenses',
    shortDesc: 'All costs to run business',
    roleTag: 'Money Out',
    whatHappens:
      'Every cost required to build, sell, and support the business is deducted: raw materials, wages, rent, transport, interest, and taxes.',
    whyImportant:
      'Small cost leaks or sudden raw-material price spikes can erase profit even when sales are growing.',
    everydayExample: 'Online grocery: ₹24 lakh for groceries sold + ₹4 lakh for staff, warehouse, and delivery.',
    industryExample:
      'Transformer OEM: CRGO steel, copper, testing fees, freight, engineer salaries, and financing costs.',
    financialRole: 'Reduces revenue down toward operating profit and net profit.',
  },
  {
    id: 'profit',
    label: 'Profit',
    shortDesc: 'What remains after costs',
    roleTag: 'Result',
    whatHappens:
      'Profit is the surplus left after subtracting all expenses from revenue. It can be reinvested into growth, used to repay debt, or shared with owners.',
    whyImportant:
      'Consistent profit lets a business survive downturns, upgrade technology, hire talent, and compound value over time.',
    everydayExample: 'Online grocery: ₹30 lakh sales − ₹28 lakh costs = ₹2 lakh operating profit (6.67%).',
    industryExample:
      'Transformer OEM: healthy profits fund new testing labs, automation, and capacity expansion.',
    financialRole: 'Bottom line — feeds retained earnings and equity on the Balance Sheet.',
  },
];

export const MANUFACTURING_STAGES: ProcessStageConfig[] = [
  {
    id: 'raw-materials',
    label: 'Raw Materials',
    shortDesc: 'Procure & inspect inputs',
    roleTag: 'Input',
    whatHappens: 'Factories source steel, copper, chemicals, polymers, or electronic components from qualified suppliers.',
    whyImportant: 'Material shortages or poor incoming quality halt the entire production line.',
    everydayExample: 'Auto plant: sheet steel, glass, tyres, and wiring harnesses arrive at the dock.',
    industryExample: 'Transformer plant: CRGO coils, enamelled copper, pressboard, and mineral oil.',
    financialRole: 'Locks cash in raw-material inventory.',
  },
  {
    id: 'manufacturing',
    label: 'Manufacturing',
    shortDesc: 'Shape, assemble & finish',
    roleTag: 'Process',
    whatHappens: 'Machines and technicians cut, form, wind, weld, and assemble raw inputs into finished equipment.',
    whyImportant: 'Production throughput and scrap rates determine unit cost and delivery reliability.',
    everydayExample: 'Auto plant: stamping, welding, painting, and engine assembly lines.',
    industryExample: 'Transformer plant: core stacking, coil winding, vacuum drying, and tank assembly.',
    financialRole: 'Adds conversion value while absorbing labour and machine overhead.',
  },
  {
    id: 'quality-control',
    label: 'Quality Control',
    shortDesc: 'Test against standards',
    roleTag: 'Process',
    whatHappens: 'Finished products undergo mandatory routine and prototype tests to verify safety, efficiency, and durability.',
    whyImportant: 'In critical infrastructure, one defective unit can cause outages, safety hazards, or heavy warranty claims.',
    everydayExample: 'Auto plant: braking, crash-safety, and road-test checks.',
    industryExample: 'Transformer plant: IS 1180 / IS 2026 routine and impulse dielectric tests.',
    financialRole: 'Testing bay capacity can act as a key bottleneck before billing.',
  },
  {
    id: 'distribution',
    label: 'Distribution',
    shortDesc: 'Pack, ship & install',
    roleTag: 'Market',
    whatHappens: 'Approved units move through warehouses, heavy-haul logistics, dealers, or EPC contractors to the buyer site.',
    whyImportant: 'Heavy equipment requires specialized transport and timely site coordination.',
    everydayExample: 'Auto plant: car carriers deliver vehicles to regional dealerships.',
    industryExample: 'Transformer plant: hydraulic trailers carry power transformers to grid substations.',
    financialRole: 'Triggers dispatch milestones and customer invoicing.',
  },
  {
    id: 'customer',
    label: 'Customer',
    shortDesc: 'Use & service lifecycle',
    roleTag: 'Result',
    whatHappens: 'End buyers install and operate the product for years, often purchasing maintenance and spare parts.',
    whyImportant: 'Reliable field performance builds reputation and unlocks future repeat orders.',
    everydayExample: 'Auto owner drives the car and returns for periodic servicing.',
    industryExample: 'Utility energizes the substation and schedules oil diagnostics (DGA) over decades.',
    financialRole: 'Generates recurring aftermarket service opportunities.',
  },
];

export const WORKING_CAPITAL_STAGES: ProcessStageConfig[] = [
  {
    id: 'cash-out',
    label: 'Cash Out',
    shortDesc: 'Pay suppliers',
    roleTag: 'Money Out',
    whatHappens: 'The business spends cash (or uses supplier credit) to purchase raw materials and pay workers.',
    whyImportant: 'This marks the start of the cash conversion cycle.',
    everydayExample: 'Paying wholesale suppliers for ingredients at the start of the month.',
    industryExample: 'Opening letters of credit to import CRGO steel coils.',
    financialRole: 'Supplier credit (payables) reduces how much upfront cash is needed.',
  },
  {
    id: 'inventory',
    label: 'Inventory',
    shortDesc: 'Materials & work in progress',
    roleTag: 'Input',
    whatHappens: 'Materials sit in storage or on the factory floor while being converted into finished products.',
    whyImportant: 'Too little inventory stalls production; too much traps cash on shelves.',
    everydayExample: 'Unsold shirts waiting in a store warehouse.',
    industryExample: 'Copper coils and half-assembled transformers in factory bays.',
    financialRole: 'Recorded as a current asset — higher days mean more cash tied up.',
  },
  {
    id: 'delivery',
    label: 'Delivery & Invoice',
    shortDesc: 'Ship product to buyer',
    roleTag: 'Output',
    whatHappens: 'The finished product passes inspection, ships out, and an invoice is raised to the customer.',
    whyImportant: 'Revenue is recognized here — even though cash may not have arrived yet.',
    everydayExample: 'Sending an invoice to a corporate catering client.',
    industryExample: 'Dispatching a tested transformer to a utility substation.',
    financialRole: 'Moves value from Inventory into Accounts Receivable.',
  },
  {
    id: 'receivables',
    label: 'Receivables',
    shortDesc: 'Wait for payment',
    roleTag: 'Market',
    whatHappens: 'The customer takes 30, 60, or 120+ days to pay according to agreed credit terms.',
    whyImportant: 'Long payment delays can squeeze a fast-growing, profitable company.',
    everydayExample: 'A client promising to pay the invoice next month.',
    industryExample: 'State utilities paying retention money after site commissioning.',
    financialRole: 'Watch Receivable Days closely alongside revenue growth.',
  },
  {
    id: 'cash-in',
    label: 'Cash In',
    shortDesc: 'Customer settles invoice',
    roleTag: 'Money In',
    whatHappens: 'Payment arrives in the bank account, completing the cycle so cash can be reinvested.',
    whyImportant: 'Strong businesses convert accounting profit into real bank cash reliably.',
    everydayExample: 'Customer bank transfer clears into the shop account.',
    industryExample: 'Utility clears milestone invoice, freeing cash for the next order.',
    financialRole: 'Feeds Operating Cash Flow on the Cash Flow Statement.',
  },
];

export interface EcosystemParticipant {
  id: string;
  role: string;
  title: string;
  whatTheyDo: string;
  howTheyEarn: string;
  example: string;
}

export const SUPPLY_CHAIN_PARTICIPANTS: EcosystemParticipant[] = [
  {
    id: 'raw-suppliers',
    role: 'Upstream Tier 1',
    title: 'Raw Material Suppliers',
    whatTheyDo: 'Extract, refine, or smelt foundational materials like steel, copper, aluminium, or crude oil.',
    howTheyEarn: 'High-volume commodity sales tied to global benchmark prices.',
    example: 'Global CRGO electrical steel mills and copper refineries.',
  },
  {
    id: 'component-makers',
    role: 'Upstream Tier 2',
    title: 'Component Manufacturers',
    whatTheyDo: 'Convert raw materials into specialized precision parts needed inside the final machine.',
    howTheyEarn: 'Selling engineered components with technical specifications and approvals.',
    example: 'Manufacturers of HV bushings, tap changers (OLTC), radiators, and transformer oil.',
  },
  {
    id: 'final-oems',
    role: 'Core Maker',
    title: 'Final Product Manufacturers',
    whatTheyDo: 'Design, assemble, insulate, and test the complete finished product under strict standards.',
    howTheyEarn: 'Project or unit contracts reflecting engineering, testing, and brand reliability.',
    example: 'Power, distribution, and instrument transformer OEMs.',
  },
  {
    id: 'distributors',
    role: 'Channel / Execution',
    title: 'Distributors & EPC Contractors',
    whatTheyDo: 'Carry inventory, manage logistics, or execute turnkey site installation and commissioning.',
    howTheyEarn: 'Distribution margins or turnkey engineering/construction (EPC) fees.',
    example: 'Electrical wholesalers and grid substation EPCs such as Techno Electric.',
  },
  {
    id: 'retailers',
    role: 'Market Access',
    title: 'Retailers & Utilities',
    whatTheyDo: 'Connect the finished product or delivered service directly to everyday end users.',
    howTheyEarn: 'Retail markups (consumer goods) or regulated tariffs (power utilities).',
    example: 'State DISCOMs delivering electricity to local feeders.',
  },
  {
    id: 'customers',
    role: 'End Demand',
    title: 'Customers',
    whatTheyDo: 'Consume the final product or service to meet personal, commercial, or industrial needs.',
    howTheyEarn: 'Drive the entire chain — their demand funds every upstream participant.',
    example: 'Homes, hospitals, factories, railways, and AI data centres.',
  },
];

export interface MiniTreeNode {
  id: string;
  tier: string;
  name: string;
  note: string;
  children?: MiniTreeNode[];
}

export const INDUSTRY_CLASSIFICATION_TREE: MiniTreeNode = {
  id: 'economy',
  tier: 'Economy',
  name: 'Business World',
  note: 'All commercial activities grouped for comparison and research.',
  children: [
    {
      id: 'industrials',
      tier: 'Macro Sector',
      name: 'Industrials',
      note: 'Capital goods, machinery, infrastructure & electrical equipment.',
      children: [
        {
          id: 'capital-goods',
          tier: 'Sector',
          name: 'Capital Goods',
          note: 'Long-life equipment used by factories, utilities & builders.',
          children: [
            {
              id: 'electrical-eq',
              tier: 'Industry',
              name: 'Electrical Equipment',
              note: 'Official GICS (20104020) / AMFI home for grid hardware makers.',
              children: [
                {
                  id: 'transformers',
                  tier: 'Sub-industry',
                  name: 'Transformers',
                  note: 'Voltage step-up / step-down equipment.',
                  children: [
                    { id: 'seg-power', tier: 'Business Segment', name: 'Power Transformers (>33 kV)', note: 'Grid backbone units for transmission substations.' },
                    { id: 'seg-dist', tier: 'Business Segment', name: 'Distribution Transformers', note: 'Feeder and local step-down units.' },
                    { id: 'seg-inst', tier: 'Business Segment', name: 'Instrument Transformers (CT/PT)', note: 'Measurement & protection devices.' },
                  ],
                },
                { id: 'switchgear', tier: 'Sub-industry', name: 'Switchgear & Protection', note: 'Circuit breakers, GIS panels & relays.' },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'energy-power',
      tier: 'Macro Sector',
      name: 'Energy & Power (End-User Ecosystem)',
      note: 'Functional discovery path showing where transformers actually operate.',
      children: [
        { id: 'power-gen', tier: 'Sector', name: 'Power Generation', note: 'Thermal, hydro, solar & wind stations.' },
        { id: 'power-td', tier: 'Sector', name: 'Transmission & Distribution', note: 'Substations, grid corridors & EPC builders (e.g. Techno Electric).' },
      ],
    },
  ],
};
