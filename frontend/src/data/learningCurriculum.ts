export type LearningLevel = 'Beginner' | 'Developing' | 'Intermediate';

export interface LearningLesson {
  id: string;
  title: string;
  durationMinutes: number;
  objective: string;
  explanation: string[];
  exampleTitle: string;
  exampleBody: string;
  takeaways: string[];
  exploreLink?: { label: string; to: string };
  quiz?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface LearningTrack {
  id: string;
  title: string;
  level: LearningLevel;
  summary: string;
  lessons: LearningLesson[];
}

export const LEARNING_TRACKS: LearningTrack[] = [
  {
    id: 'business-fundamentals',
    title: 'Business Fundamentals',
    level: 'Beginner',
    summary: 'Start from zero: what businesses do, how they earn money, and how industries are organized.',
    lessons: [
      {
        id: 'what-is-a-business',
        title: 'What is a business & how does it make money?',
        durationMinutes: 4,
        objective: 'Understand the basic exchange of value between a company and its customers.',
        explanation: [
          'A business solves a real problem by turning inputs (materials, labour, software, or capital) into a product or service that customers willingly pay for.',
          'At its simplest, a business earns Revenue (money coming in from sales), pays Expenses (money going out to run operations), and keeps Profit (what remains).',
        ],
        exampleTitle: 'Real-world example: A bakery vs. a transformer maker',
        exampleBody:
          'A bakery buys flour and butter, bakes bread, and sells loaves directly to households. A transformer manufacturer buys CRGO steel and copper, builds voltage-control equipment, and sells units to power utilities. The scale is vastly different, but the core loop is identical.',
        takeaways: [
          'Profit = Revenue − Expenses.',
          'Products are physical items you can hold; services deliver work, expertise, or access.',
          'Sustainable businesses consistently earn more from customers than it costs to deliver.',
        ],
        exploreLink: { label: 'See this in the Transformer Industry', to: '/sectors/indian-transformer' },
        quiz: {
          question: 'Which formula describes basic business profit?',
          options: ['Revenue + Expenses', 'Revenue − Expenses', 'Assets − Customers'],
          correctIndex: 1,
          explanation: 'Profit is what remains after subtracting all business expenses from sales revenue.',
        },
      },
      {
        id: 'suppliers-customers',
        title: 'Suppliers, manufacturers & customers',
        durationMinutes: 4,
        objective: 'See how companies depend on upstream suppliers and downstream buyers.',
        explanation: [
          'Almost no company builds everything from raw earth. Most sit in the middle of a chain: suppliers provide materials, manufacturers transform them, distributors or contractors deliver them, and end customers use them.',
          'Understanding who a company buys from and who it sells to immediately reveals where its risks and pricing power live.',
        ],
        exampleTitle: 'Follow a power transformer',
        exampleBody:
          'Steel mills supply CRGO steel → Component makers supply bushings and oil → Transformer OEMs assemble and test units → EPC contractors or utilities install them → Homes, factories, and data centres receive electricity.',
        takeaways: [
          'Upstream = raw material and component suppliers.',
          'Downstream = distributors, contractors, and end customers.',
          'Strong businesses understand both supplier reliability and customer concentration.',
        ],
        exploreLink: { label: 'Explore the 6-level Industry Tree', to: '/sectors' },
      },
      {
        id: 'what-is-an-industry',
        title: 'What is an industry & how are they classified?',
        durationMinutes: 5,
        objective: 'Distinguish macro-sectors, sectors, industries, and sub-industries.',
        explanation: [
          'An industry is a group of companies that sell similar products or solve the same core customer need. Related industries are grouped into broader sectors and macro-sectors so analysts can compare peers fairly.',
          'Watch out for dual perspectives: a business can be explored by where its product is used (Energy & Power) even if official market taxonomies (GICS, AMFI, NIC-2008) classify it by what it manufactures (Industrials → Electrical Equipment).',
        ],
        exampleTitle: 'Why transformers are not a standalone sector',
        exampleBody:
          'Stock exchanges and classification systems group transformer manufacturers under Electrical Equipment alongside switchgear and cables — rather than creating a separate "Transformer" macro-sector.',
        takeaways: [
          'Hierarchy moves from broad to specific: Macro Sector → Sector → Industry → Sub-industry.',
          'Never confuse functional ecosystem links with official reporting classifications.',
        ],
        exploreLink: {
          label: 'Inspect official classifications in Transformer guide',
          to: '/sectors/indian-transformer?tab=structure',
        },
      },
    ],
  },
  {
    id: 'how-businesses-work',
    title: 'How Businesses Work',
    level: 'Developing',
    summary: 'Follow real products from raw materials through manufacturing, supply chains, and delivery.',
    lessons: [
      {
        id: 'value-chains',
        title: 'Value chains & supply chains explained',
        durationMinutes: 5,
        objective: 'Trace how value is added at each stage between raw input and final user.',
        explanation: [
          'A supply chain focuses on physical movement and sourcing. A value chain looks at the economic value added at every step — and which participants capture the highest share of profits.',
          'Companies that perform hard-to-replicate engineering, testing, or brand building usually capture more value than companies selling interchangeable commodities.',
        ],
        exampleTitle: 'Where value concentrates in power equipment',
        exampleBody:
          'Standard low-voltage distribution units attract many competitors and thinner margins. Extra-high-voltage power transformers require specialized vacuum drying autoclaves, impulse test labs, and multi-year utility approvals — raising value capture for qualified OEMs.',
        takeaways: [
          'Supply chain = how goods move.',
          'Value chain = how profit and differentiation are created at each step.',
        ],
        exploreLink: {
          label: 'Open Interactive Value Chain',
          to: '/sectors/indian-transformer?tab=business#value-chain',
        },
      },
      {
        id: 'manufacturing-processes',
        title: 'Inside a factory: manufacturing & testing gates',
        durationMinutes: 5,
        objective: 'Understand why lead times, quality checks, and factory capacity drive execution.',
        explanation: [
          'Industrial businesses cannot simply sell more units overnight. They must buy materials, schedule factory bays, assemble components, pass mandatory quality tests, and arrange heavy transport.',
          'Testing bottlenecks (such as routine and prototype type tests) often decide how fast an order book converts into real revenue.',
        ],
        exampleTitle: '9-step transformer manufacturing flow',
        exampleBody:
          'Core cutting and stacking, copper winding, insulation drying, tank fabrication, oil filling, and high-voltage dielectric testing must happen in strict sequence before a utility accepts delivery.',
        takeaways: [
          'Order book only becomes revenue after production, testing, and dispatch.',
          'Capacity utilization determines how efficiently a factory spreads fixed overhead.',
        ],
        exploreLink: {
          label: 'Walk through the 9-step Factory Flow',
          to: '/sectors/indian-transformer?tab=how-it-works#manufacturing-process',
        },
      },
    ],
  },
  {
    id: 'business-economics',
    title: 'Business Economics',
    level: 'Developing',
    summary: 'Learn how pricing, raw material swings, fixed vs. variable costs, and competition shape profits.',
    lessons: [
      {
        id: 'fixed-variable-costs',
        title: 'Fixed vs. variable costs & pricing protection',
        durationMinutes: 5,
        objective: 'Identify how costs behave when sales rise or commodity prices swing.',
        explanation: [
          'Variable costs rise and fall with every unit sold (like copper, CRGO steel, and transformer oil). Fixed costs stay broadly the same regardless of output (like factory rent, permanent engineers, and test-lab depreciation).',
          'When raw material prices jump, manufacturers rely on Price Variation Clauses (PVC) in contracts to pass commodity swings through to buyers and protect margins.',
        ],
        exampleTitle: 'Fixed-price vs. PVC contracts',
        exampleBody:
          'If copper jumps sharply during a 9-month build, a fixed-price contract squeezes the manufacturer’s profit. A PVC-linked contract adjusts the final invoice using published metal price indices.',
        takeaways: [
          'Operating leverage happens when higher sales spread fixed costs over more units.',
          'Always check whether a manufacturer carries raw-material price risk or passes it through.',
        ],
        exploreLink: {
          label: 'Explore Cost Structure & PVC',
          to: '/sectors/indian-transformer?tab=business#raw-materials-costs',
        },
        quiz: {
          question: 'Which cost is typically a variable cost for a transformer OEM?',
          options: ['Factory building lease', 'Copper windings per unit', 'Annual audit fee'],
          correctIndex: 1,
          explanation: 'Copper usage scales directly with each transformer manufactured.',
        },
      },
      {
        id: 'demand-supply-competition',
        title: 'Demand drivers, supply constraints & entry barriers',
        durationMinutes: 5,
        objective: 'Evaluate why some industries stay profitable while others face brutal price wars.',
        explanation: [
          'Strong demand growth helps everyone temporarily, but lasting profitability depends on supply discipline and entry barriers — the hurdles a newcomer must clear to compete credibly.',
          'In industrial B2B sectors, entry barriers often come from testing infrastructure, customer approval track records, specialized machinery, and working capital scale.',
        ],
        exampleTitle: 'Two sides of the same sector',
        exampleBody:
          'Repair and diagnostic services require lower capital and allow quicker regional entry, whereas 765 kV power transformers demand years of qualifications and heavy capex.',
        takeaways: [
          'High demand attracts new competitors unless meaningful entry barriers exist.',
          'Always distinguish between temporary shortages and structural competitive advantages.',
        ],
        exploreLink: {
          label: 'Inspect Entry Barriers Heatmap',
          to: '/sectors/indian-transformer?tab=opportunities#entry-barriers',
        },
      },
    ],
  },
  {
    id: 'financial-fundamentals',
    title: 'Financial Fundamentals',
    level: 'Intermediate',
    summary: 'Bridge business operations to key financial metrics: EBITDA, ROCE, working capital, and risk.',
    lessons: [
      {
        id: 'margins-ebitda',
        title: 'Gross margin & EBITDA in plain English',
        durationMinutes: 5,
        objective: 'Read operating profitability before financing and tax choices.',
        explanation: [
          'Gross Margin shows how much revenue remains after paying for direct materials and production inputs. EBITDA (Earnings Before Interest, Taxes, Depreciation, and Amortisation) measures core operating earnings before debt structure and accounting schedules.',
          'Margins should always be compared against peers with similar business models — a pure-play equipment OEM naturally has a different margin profile than an EPC contractor.',
        ],
        exampleTitle: 'Comparing business models fairly',
        exampleBody:
          'A grid EPC builder like Techno Electric manages turnkey projects, substations, and smart-metering rollouts — so evaluating it purely like a transformer factory can lead to wrong conclusions.',
        takeaways: [
          'Compare margins over multiple cycles, not a single quarter.',
          'EBITDA is useful for operations, but never ignore cash flow and capex.',
        ],
        exploreLink: { label: 'Open EBITDA in Glossary', to: '/glossary?term=ebitda' },
      },
      {
        id: 'roce-working-capital',
        title: 'ROCE, capital intensity & working capital',
        durationMinutes: 6,
        objective: 'Understand how much cash is tied up to generate each rupee of profit.',
        explanation: [
          'ROCE (Return on Capital Employed) asks a simple question: for every ₹100 invested in the business (equity plus debt), how much operating profit (EBIT) does it generate each year?',
          'Working capital measures money trapped in inventory (raw materials and finished units awaiting testing) and receivables (customers who haven’t paid yet) minus supplier credit.',
        ],
        exampleTitle: 'Why execution speed protects cash',
        exampleBody:
          'Even a profitable factory can feel cash-starved if finished transformers sit waiting for utility inspections or receivables stretch beyond 120 days.',
        takeaways: [
          'High ROCE indicates efficient use of shareholder and lender capital.',
          'Rising revenue paired with ballooning receivables is an early warning sign.',
        ],
        exploreLink: { label: 'Explore ROCE in Glossary', to: '/glossary?term=roce' },
        quiz: {
          question: 'What does a rising receivable days figure usually signal?',
          options: [
            'Customers are paying faster',
            'Cash is taking longer to come back from customers',
            'Raw material prices fell',
          ],
          correctIndex: 1,
          explanation: 'Higher receivable days mean more cash stays tied up in unpaid customer invoices.',
        },
      },
    ],
  },
];

export function findLearningTrack(trackId?: string): LearningTrack {
  return LEARNING_TRACKS.find((t) => t.id === trackId) ?? LEARNING_TRACKS[0];
}

export function countAllLessons(): number {
  return LEARNING_TRACKS.reduce((sum, t) => sum + t.lessons.length, 0);
}
