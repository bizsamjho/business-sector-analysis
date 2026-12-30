export type FundamentalVisualKey =
  | 'money-flow'
  | 'revenue-profit-calc'
  | 'fixed-variable-costs'
  | 'margin-bridge'
  | 'assets-liabilities-equity'
  | 'working-capital-cycle'
  | 'supply-chain-ecosystem'
  | 'demand-supply-pricing'
  | 'business-models-revenue'
  | 'competition-scale'
  | 'imports-exports-supply-chains'
  | 'capex-vs-opex'
  | 'margins-profitability-roi';

export interface KeyTermDef {
  term: string;
  definition: string;
}

export interface FundamentalTopic {
  id: string;
  moduleId: string;
  number: string;
  title: string;
  shortTitle: string;
  summary: string;
  readingMinutes: number;
  visualKey: FundamentalVisualKey;
  whatIsIt: string;
  whyItMatters: string;
  howItWorks: string[];
  example: {
    sectorTag: string;
    title: string;
    body: string;
    sectorLink?: { label: string; to: string };
  };
  businessImpact: string[];
  keyTerms: KeyTermDef[];
}

export interface FundamentalModule {
  id: string;
  title: string;
  topics: FundamentalTopic[];
}

export const FUNDAMENTAL_MODULES: FundamentalModule[] = [
  {
    id: 'core-mechanics',
    title: 'How Businesses Work',
    topics: [
      {
        id: 'how-a-business-makes-money',
        moduleId: 'core-mechanics',
        number: '01',
        title: 'How Businesses Work & Create Value',
        shortTitle: 'Creating Value',
        summary:
          'Every business gathers inputs, transforms them into something useful, collects revenue from customers, pays expenses, and keeps the surplus as profit.',
        readingMinutes: 4,
        visualKey: 'money-flow',
        whatIsIt:
          'A business solves a real need by turning raw materials, people, and tools into a product or service customers happily pay for.',
        whyItMatters:
          'Seeing this full loop stops you from confusing big sales numbers with a truly healthy, lasting business.',
        howItWorks: [
          'Buy or gather raw materials, talent, and equipment (Inputs).',
          'Transform them through manufacturing, software, or service work (Operations).',
          'Deliver the finished solution to buyers who value it more than the price (Customers).',
          'Subtract all costs from sales collected to see whether value was actually created (Profit).',
        ],
        example: {
          sectorTag: 'Bakery & Auto Plant',
          title: 'Same loop, different scale',
          body: 'A bakery buys flour, bakes bread, and sells loaves locally. An automobile manufacturer buys steel and chips, runs an assembly line, and sells cars through dealers — both live or die by the exact same revenue-minus-cost loop.',
          sectorLink: { label: 'Explore Automotive Sector', to: '/sectors/automotive' },
        },
        businessImpact: [
          'High customer value supports repeat purchases and stronger pricing.',
          'Operational waste quietly drains profit before products leave the door.',
        ],
        keyTerms: [
          { term: 'Value Creation', definition: 'Making something worth more to buyers than the cost of producing it.' },
          { term: 'Revenue', definition: 'Total money collected from selling products or services.' },
          { term: 'Profit', definition: 'Money left after subtracting all business expenses from revenue.' },
        ],
      },
      {
        id: 'suppliers-and-customers',
        moduleId: 'core-mechanics',
        number: '02',
        title: 'Suppliers, Manufacturers, Distributors & Customers',
        shortTitle: 'Supply Chain Roles',
        summary:
          'Almost no company works alone — understand how raw-material suppliers, factories, distributors, retailers, and buyers depend on each other.',
        readingMinutes: 3,
        visualKey: 'supply-chain-ecosystem',
        whatIsIt:
          'The connected network of businesses that turn raw resources into finished products sitting in a customer’s hands.',
        whyItMatters:
          'A disruption, price hike, or shortage at any single link ripples across every company downstream.',
        howItWorks: [
          'Upstream suppliers extract metals, chemicals, energy, or agricultural inputs.',
          'Component makers and manufacturers assemble finished, tested products.',
          'Distributors, wholesalers, and retailers store goods and reach end buyers.',
          'End customers pay the final price that funds every stage upstream.',
        ],
        example: {
          sectorTag: 'Pharmaceuticals',
          title: 'From chemical plant to pharmacy shelf',
          body: 'Chemical suppliers make basic ingredients (KSMs), API plants produce the active drug, pharma firms form tablets, distributors stock crates, and chemists sell them to patients.',
          sectorLink: { label: 'Explore Pharmaceuticals Sector', to: '/sectors/pharmaceuticals' },
        },
        businessImpact: [
          'Heavy reliance on one supplier creates cost and shutdown risks.',
          'Diversified customers protect revenue if one large buyer leaves.',
        ],
        keyTerms: [
          { term: 'Upstream', definition: 'Suppliers and raw-material producers feeding into a company.' },
          { term: 'Downstream', definition: 'Distributors, retailers, and customers buying from a company.' },
          { term: 'Distributor', definition: 'Partner that moves, stores, and sells products into local markets.' },
        ],
      },
      {
        id: 'business-models-revenue',
        moduleId: 'core-mechanics',
        number: '03',
        title: 'Business Models & Revenue Models',
        shortTitle: 'Business Models',
        summary:
          'Compare the six most common ways companies earn money — from one-time product sales to subscriptions, marketplaces, and banking spreads.',
        readingMinutes: 4,
        visualKey: 'business-models-revenue',
        whatIsIt:
          'A business model explains how a company delivers value, while a revenue model explains exactly how and how often customers pay.',
        whyItMatters:
          'Two companies in the same industry can have completely different cash stability, margins, and valuations depending on how they charge.',
        howItWorks: [
          'One-time sales earn cash per unit sold (cars, appliances, medicines).',
          'Subscriptions and repeat refills create predictable recurring revenue.',
          'Marketplaces earn small fees on every transaction without owning inventory.',
          'Banks earn a spread by paying lower deposit interest and charging higher loan rates.',
        ],
        example: {
          sectorTag: 'Banking & Retail',
          title: 'Supermarket vs. Bank',
          body: 'A supermarket earns tiny margins per basket by turning shelves over fast. A bank earns steady interest spreads every month on deposits lent out as home and business loans.',
          sectorLink: { label: 'Explore Banking & Finance', to: '/sectors/banking-finance' },
        },
        businessImpact: [
          'Recurring revenue makes future cash flows easier to plan and finance.',
          'Commission/platform models often scale faster with lower factory investment.',
        ],
        keyTerms: [
          { term: 'Recurring Revenue', definition: 'Predictable sales that repeat every month or year (subscriptions, refills).' },
          { term: 'Interest Spread', definition: 'Difference between interest earned on loans and interest paid on deposits.' },
          { term: 'Razor & Blade', definition: 'Selling a base device cheaply and earning ongoing profits from consumables/service.' },
        ],
      },
    ],
  },
  {
    id: 'money-and-statements',
    title: 'Costs, Profits & Money',
    topics: [
      {
        id: 'revenue-expenses-profit',
        moduleId: 'money-and-statements',
        number: '04',
        title: 'Revenue, Expenses, Costs & Profit',
        shortTitle: 'Revenue & Profit',
        summary:
          'See how selling price, units sold, and total costs interact — and test how small shifts in expenses move the bottom line.',
        readingMinutes: 3,
        visualKey: 'revenue-profit-calc',
        whatIsIt:
          'Revenue is the total money coming in from sales (Price × Units). Expenses are the costs paid to run the business. Profit is what remains.',
        whyItMatters:
          'Growing sales while costs grow faster quietly destroys profit — healthy businesses watch both lines together.',
        howItWorks: [
          'Boost sales volume by reaching more customers or repeat buyers.',
          'Raise selling prices where brand, quality, or scarcity allows.',
          'Lower input waste, energy use, or overhead to widen the gap between sales and costs.',
        ],
        example: {
          sectorTag: 'Supermarket',
          title: 'High sales, razor-thin leftover',
          body: 'A supermarket may collect ₹100 in groceries, spend ₹82 buying stock, and spend ₹14 on rent, staff, and electricity — keeping just ₹4 as profit before tax.',
        },
        businessImpact: [
          'A 5% cut in raw-material cost can sometimes double net profit in thin-margin sectors.',
          'Losses happen when total expenses exceed total revenue.',
        ],
        keyTerms: [
          { term: 'Top Line', definition: 'Another name for total sales revenue at the top of an income statement.' },
          { term: 'Bottom Line', definition: 'Final net profit left after every expense and tax is paid.' },
          { term: 'Profit Margin', definition: 'Profit shown as a percentage of total revenue (Profit ÷ Revenue).' },
        ],
      },
      {
        id: 'fixed-vs-variable-costs',
        moduleId: 'money-and-statements',
        number: '05',
        title: 'Fixed Costs vs. Variable Costs',
        shortTitle: 'Fixed vs. Variable',
        summary:
          'Discover why doubling factory output drops the cost per unit — and why quiet months hurt high-fixed-cost businesses.',
        readingMinutes: 4,
        visualKey: 'fixed-variable-costs',
        whatIsIt:
          'Variable costs rise with every unit made (raw materials, packaging). Fixed costs stay roughly the same each month (rent, permanent staff, machines).',
        whyItMatters:
          'Cost structure explains why airlines, car plants, and hotels swing sharply between big profits and steep losses when demand shifts.',
        howItWorks: [
          'Total fixed costs get divided across however many units are produced.',
          'When volume climbs, fixed cost per unit falls — lifting profit margins quickly.',
          'When volume drops, fixed bills keep arriving even if sales slow down.',
        ],
        example: {
          sectorTag: 'Auto Manufacturer',
          title: 'Car factory utilization',
          body: 'A car plant pays huge fixed bills for robots, land, and engineers every month. Running the line at 90% capacity slashes cost per car compared to running at 50%.',
        },
        businessImpact: [
          'High fixed costs create strong upside in boom times (operating leverage).',
          'Flexible variable costs act as a cushion during economic slowdowns.',
        ],
        keyTerms: [
          { term: 'Fixed Cost', definition: 'An expense that stays broadly constant regardless of units sold in the short term.' },
          { term: 'Variable Cost', definition: 'An expense that increases directly with each additional unit produced.' },
          { term: 'Operating Leverage', definition: 'How strongly profits jump when sales rise over a fixed cost base.' },
        ],
      },
      {
        id: 'gross-margin-ebitda',
        moduleId: 'money-and-statements',
        number: '06',
        title: 'Gross Profit, Operating Profit & Net Profit',
        shortTitle: 'Profit Layers',
        summary:
          'Step down from ₹100 of revenue through direct costs, operating expenses, interest, and taxes to see how analysts read profitability.',
        readingMinutes: 4,
        visualKey: 'margin-bridge',
        whatIsIt:
          'Businesses report profit in layers so you can tell whether a problem comes from raw materials, daily overheads, debt, or taxes.',
        whyItMatters:
          'Two companies with the same net profit can have wildly different underlying strengths depending on where expenses sit.',
        howItWorks: [
          'Gross Profit = Revenue minus direct production costs (raw materials).',
          'Operating Profit (EBITDA / EBIT) subtracts staff, marketing, and admin costs.',
          'Net Profit subtracts loan interest, depreciation, and income taxes.',
        ],
        example: {
          sectorTag: 'Pharma Company',
          title: 'Branded drug vs. commodity pill',
          body: 'A branded medicine keeps ~₹70+ of every ₹100 after direct ingredient costs (high gross profit), but spends heavily on R&D and sales teams before reaching net profit.',
        },
        businessImpact: [
          'Falling gross profit flags pricing pressure or rising raw-material prices.',
          'Falling operating profit despite steady gross profit signals bloated overhead.',
        ],
        keyTerms: [
          { term: 'Gross Profit', definition: 'Sales left after subtracting direct raw-material and production costs.' },
          { term: 'EBITDA', definition: 'Earnings before interest, taxes, depreciation, and amortisation.' },
          { term: 'Net Profit', definition: 'Final earnings left for shareholders after every single cost.' },
        ],
      },
      {
        id: 'assets-liabilities-equity',
        moduleId: 'money-and-statements',
        number: '07',
        title: 'Assets, Liabilities & Equity',
        shortTitle: 'Balance Sheet',
        summary:
          'Learn the universal equation behind every business snapshot — Assets = Liabilities + Equity — across four familiar industries.',
        readingMinutes: 4,
        visualKey: 'assets-liabilities-equity',
        whatIsIt:
          'Assets are what a business owns. Liabilities are what it owes to lenders or suppliers. Equity is the owners’ stake left over.',
        whyItMatters:
          'A company can look profitable on paper yet sit dangerously close to trouble if it owes far more than it can comfortably repay.',
        howItWorks: [
          'Every resource a company owns (cash, inventory, factories, loans given) is an Asset.',
          'Assets are funded by borrowing (Liabilities) or owner capital + retained profits (Equity).',
          'Both sides must always balance: Assets = Liabilities + Equity.',
        ],
        example: {
          sectorTag: 'Bank vs. Supermarket',
          title: 'Different balance sheets by design',
          body: 'A bank’s main assets are customer loans and its main liabilities are customer deposits. A factory’s main assets are plants, machinery, and inventory.',
        },
        businessImpact: [
          'High debt (liabilities) increases interest costs and risk during slowdowns.',
          'Strong equity gives a company breathing room to survive shocks and invest.',
        ],
        keyTerms: [
          { term: 'Asset', definition: 'Anything valuable a business owns or controls that can generate future cash.' },
          { term: 'Liability', definition: 'Money or obligations a business owes to banks, bondholders, or suppliers.' },
          { term: 'Equity', definition: 'Net worth belonging to owners/shareholders (Assets − Liabilities).' },
        ],
      },
      {
        id: 'working-capital',
        moduleId: 'money-and-statements',
        number: '08',
        title: 'Cash Flow & Working Capital',
        shortTitle: 'Cash Flow',
        summary:
          'Understand why even a profitable company can run short of cash when inventory piles up or customers take months to pay.',
        readingMinutes: 4,
        visualKey: 'working-capital-cycle',
        whatIsIt:
          'Cash flow tracks real money entering and leaving the bank account. Working capital is the cash temporarily locked inside daily operations.',
        whyItMatters:
          'Businesses do not shut down because accounting profit looks low — they shut down when they run out of cash to pay bills.',
        howItWorks: [
          'Cash goes out to buy raw materials and build inventory.',
          'Goods are sold and invoiced — revenue is recorded immediately, even before payment arrives.',
          'Waiting 60–120 days for customer payment ties up cash in Receivables.',
          'Supplier credit (Payables) softens how much upfront cash the business must fund.',
        ],
        example: {
          sectorTag: 'Supermarket vs. Infra OEM',
          title: 'Instant cash vs. long wait',
          body: 'A supermarket collects cash from shoppers immediately at checkout while paying suppliers weeks later. A power-equipment maker may wait months for utility milestone payments.',
        },
        businessImpact: [
          'Fast cash conversion lets companies grow without heavy borrowing.',
          'Ballooning receivables alongside rising sales can signal collection stress.',
        ],
        keyTerms: [
          { term: 'Working Capital', definition: 'Operating cash tied up in Inventory + Receivables − Payables.' },
          { term: 'Receivables', definition: 'Money customers owe for goods already delivered on credit.' },
          { term: 'Cash Conversion', definition: 'How many days it takes to turn ₹1 spent on inputs back into bank cash.' },
        ],
      },
    ],
  },
  {
    id: 'markets-and-competition',
    title: 'Markets & Strategy',
    topics: [
      {
        id: 'demand-supply-pricing',
        moduleId: 'markets-and-competition',
        number: '09',
        title: 'Demand, Supply & Pricing',
        shortTitle: 'Demand & Supply',
        summary:
          'Shift demand and supply curves live to see why scarcity drives prices up, oversupply triggers discounts, and pricing power protects margins.',
        readingMinutes: 3,
        visualKey: 'demand-supply-pricing',
        whatIsIt:
          'Demand shows how much buyers want at each price. Supply shows how much sellers produce. Their meeting point sets the market price.',
        whyItMatters:
          'Even great companies lose profit when industry oversupply forces everyone to slash prices.',
        howItWorks: [
          'When demand jumps faster than supply, prices rise and sellers earn higher margins.',
          'When new factories flood the market with supply, prices fall until weaker players exit.',
          'Unique brands and patented products resist price wars better than commodities.',
        ],
        example: {
          sectorTag: 'Energy & Power',
          title: 'Peak summer electricity prices',
          body: 'During extreme heatwaves, AC demand surges while power plants hit capacity — pushing short-term exchange electricity prices sharply higher.',
          sectorLink: { label: 'Explore Energy & Power Sector', to: '/sectors/energy-power' },
        },
        businessImpact: [
          'Strong demand with tight supply is the sweet spot for profit growth.',
          'Overbuilding factories during a boom often triggers a painful price crash later.',
        ],
        keyTerms: [
          { term: 'Equilibrium Price', definition: 'The price where quantity buyers want equals quantity sellers supply.' },
          { term: 'Pricing Power', definition: 'Ability to raise prices without losing most of your customers.' },
          { term: 'Oversupply', definition: 'More product capacity than buyers need, pushing prices downward.' },
        ],
      },
      {
        id: 'demand-supply-barriers',
        moduleId: 'markets-and-competition',
        number: '10',
        title: 'Competition, Market Share & Economies of Scale',
        shortTitle: 'Scale & Competition',
        summary:
          'See why larger leaders often earn better margins than small rivals through lower unit costs, purchasing clout, and strong entry barriers.',
        readingMinutes: 4,
        visualKey: 'competition-scale',
        whatIsIt:
          'Market share is a company’s slice of total industry sales. Economies of scale happen when growing bigger lowers the cost of each unit made.',
        whyItMatters:
          'Market leaders protected by scale and customer trust keep defending margins long after smaller rivals struggle.',
        howItWorks: [
          'Bigger buyers negotiate cheaper raw-material and shipping contracts.',
          'Shared R&D, brand ads, and distribution spread across millions more units.',
          'High upfront investment and strict regulations act as entry barriers against newcomers.',
        ],
        example: {
          sectorTag: 'Retail & Manufacturing',
          title: 'Why giant chains beat corner shops on price',
          body: 'A national supermarket chain buys entire truckloads directly from producers, lowering per-item cost enough to underprice small stores while staying profitable.',
        },
        businessImpact: [
          'Rising market share strengthens supplier bargaining power and customer reach.',
          'No entry barriers = fast new competitors = squeezed industry profits.',
        ],
        keyTerms: [
          { term: 'Market Share', definition: 'Percentage of total industry sales captured by one company.' },
          { term: 'Economies of Scale', definition: 'Cost per unit falling as total production volume grows.' },
          { term: 'Entry Barrier', definition: 'Capital, approval, brand, or tech hurdle that slows new rivals.' },
        ],
      },
    ],
  },
  {
    id: 'trade-and-capital',
    title: 'Trade, Capital & Returns',
    topics: [
      {
        id: 'imports-exports-supply-chains',
        moduleId: 'trade-and-competition',
        number: '11',
        title: 'Imports, Exports & Global Supply Chains',
        shortTitle: 'Global Trade',
        summary:
          'Follow how modern companies source materials abroad, manufacture domestically, and sell to world markets — and how currency shifts move profits.',
        readingMinutes: 4,
        visualKey: 'imports-exports-supply-chains',
        whatIsIt:
          'Imports bring foreign inputs or products into a country. Exports sell domestically made goods and services to buyers overseas.',
        whyItMatters:
          'Almost every major industry — oil, electronics, pharma, autos — depends on global trade routes, tariffs, and exchange rates.',
        howItWorks: [
          'Companies import scarce raw materials or specialized components where cheaper or unavailable locally.',
          'Factories add engineering, assembly, and testing value inside the home country.',
          'Finished products ship abroad to earn foreign currency (often USD or EUR).',
          'A weaker local currency helps exporters earn more locally, but makes imports costlier.',
        ],
        example: {
          sectorTag: 'Pharma & Energy',
          title: 'Import dependency meets export strength',
          body: 'India imports crude oil for energy and ~73.7% of key pharma API inputs from China — yet exports over $31B in finished medicines to the US, EU, and emerging markets.',
        },
        businessImpact: [
          'Tariffs, port disruptions, or sanctions can spike input costs overnight.',
          'Natural hedges (earning in USD while buying inputs in USD) smooth currency swings.',
        ],
        keyTerms: [
          { term: 'Import Dependence', definition: 'How heavily an industry relies on foreign countries for essential inputs.' },
          { term: 'Exchange Rate (FX)', definition: 'Value of one currency against another (e.g., ₹ per US Dollar).' },
          { term: 'Tariff', definition: 'Government tax charged on imported goods entering a country.' },
        ],
      },
      {
        id: 'capex-vs-opex',
        moduleId: 'trade-and-capital',
        number: '12',
        title: 'CAPEX vs. OPEX',
        shortTitle: 'CAPEX vs. OPEX',
        summary:
          'Understand the difference between building a factory once (CAPEX) and paying everyday running bills every month (OPEX).',
        readingMinutes: 3,
        visualKey: 'capex-vs-opex',
        whatIsIt:
          'CAPEX (Capital Expenditure) buys long-lasting assets like factories, machines, or power plants. OPEX (Operating Expenditure) covers day-to-day running costs like salaries, rent, and fuel.',
        whyItMatters:
          'Heavy upfront CAPEX takes years to pay back — making debt levels and future demand accuracy critical.',
        howItWorks: [
          'CAPEX cash leaves upfront and sits on the Balance Sheet as an asset.',
          'Over time, a slice of that asset cost is expensed yearly as depreciation.',
          'OPEX hits the Income Statement immediately inside the year it is spent.',
        ],
        example: {
          sectorTag: 'Power Plant & Bakery',
          title: 'Building the oven vs. buying flour',
          body: 'Buying a commercial oven (or building a solar park) is CAPEX — it lasts years. Paying electricity, staff, and flour every month to keep baking is OPEX.',
        },
        businessImpact: [
          'Growth CAPEX builds future revenue capacity; maintenance CAPEX merely keeps existing plants running.',
          'Asset-light businesses (CROs, software) convert more profit into free cash flow.',
        ],
        keyTerms: [
          { term: 'CAPEX', definition: 'Upfront spending on long-life assets such as land, plants, and machinery.' },
          { term: 'OPEX', definition: 'Ongoing day-to-day expenses needed to operate the business.' },
          { term: 'Depreciation', definition: 'Spreading a long-term asset’s cost across its useful working years.' },
        ],
      },
      {
        id: 'margins-profitability-roi',
        moduleId: 'trade-and-capital',
        number: '13',
        title: 'Margins, Profitability & Return on Investment',
        shortTitle: 'Margins & ROI',
        summary:
          'Compare why a thin-margin supermarket and a high-margin factory can both earn strong returns by using capital differently.',
        readingMinutes: 4,
        visualKey: 'margins-profitability-roi',
        whatIsIt:
          'Profit margin shows how much you keep per ₹100 of sales. Return on Investment (ROI / ROCE) shows how much profit you earn per ₹100 invested in the business.',
        whyItMatters:
          'High margins alone do not guarantee great returns if you had to lock up huge money in factories or slow-moving inventory.',
        howItWorks: [
          'ROCE ≈ Profit Margin × Asset Turnover (how efficiently assets generate sales).',
          'A supermarket has low margins (4%) but sells stock very fast — lifting returns.',
          'A luxury or pharma brand has high margins (25%+) and moderate turnover.',
        ],
        example: {
          sectorTag: 'Supermarket vs. Steel Plant',
          title: 'Two paths to healthy returns',
          body: 'Both can earn ~18–20% return on capital: the supermarket does it via fast checkout volume; a specialty manufacturer does it via high margins on complex products.',
        },
        businessImpact: [
          'If ROI/ROCE beats borrowing cost, growth creates real shareholder value.',
          'Growing sales with returns below borrowing cost actually destroys value.',
        ],
        keyTerms: [
          { term: 'ROI / ROCE', definition: 'Operating profit earned relative to total capital tied up in the business.' },
          { term: 'Asset Turnover', definition: 'How many rupees of annual sales a company generates per rupee of assets.' },
          { term: 'Capital Efficiency', definition: 'Achieving strong profits without tying up excessive cash in plants or stock.' },
        ],
      },
    ],
  },
];

// Normalize moduleId typo safety
for (const mod of FUNDAMENTAL_MODULES) {
  for (const t of mod.topics) {
    t.moduleId = mod.id;
  }
}

export const ALL_FUNDAMENTAL_TOPICS: FundamentalTopic[] = FUNDAMENTAL_MODULES.flatMap(
  (m) => m.topics,
);

export function findFundamentalTopic(topicId?: string): {
  module: FundamentalModule;
  topic: FundamentalTopic;
  index: number;
  total: number;
  prev?: FundamentalTopic;
  next?: FundamentalTopic;
} {
  const idx = topicId
    ? ALL_FUNDAMENTAL_TOPICS.findIndex((t) => t.id === topicId)
    : 0;
  const safeIdx = idx >= 0 ? idx : 0;
  const topic = ALL_FUNDAMENTAL_TOPICS[safeIdx];
  const module =
    FUNDAMENTAL_MODULES.find((m) => m.id === topic.moduleId) ?? FUNDAMENTAL_MODULES[0];

  return {
    module,
    topic,
    index: safeIdx,
    total: ALL_FUNDAMENTAL_TOPICS.length,
    prev: safeIdx > 0 ? ALL_FUNDAMENTAL_TOPICS[safeIdx - 1] : undefined,
    next: safeIdx < ALL_FUNDAMENTAL_TOPICS.length - 1 ? ALL_FUNDAMENTAL_TOPICS[safeIdx + 1] : undefined,
  };
}

export function searchFundamentalTopics(query: string): FundamentalTopic[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  return ALL_FUNDAMENTAL_TOPICS.filter((t) => {
    const terms = t.keyTerms.map((k) => `${k.term} ${k.definition}`).join(' ');
    const hay = `${t.title} ${t.summary} ${t.whatIsIt} ${t.whyItMatters} ${t.example.body} ${terms}`.toLowerCase();
    return hay.includes(needle);
  });
}
