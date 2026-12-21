export type ConceptVisualKey =
  | 'money-flow'
  | 'supply-chain-ecosystem'
  | 'revenue-profit-calc'
  | 'manufacturing-flow'
  | 'value-vs-supply'
  | 'industry-hierarchy'
  | 'fixed-variable-costs'
  | 'margin-bridge'
  | 'working-capital-cycle';

export interface LearnTopicLink {
  label: string;
  to: string;
  kind?: 'topic' | 'industry' | 'company' | 'glossary';
}

export interface LearnTopicSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface LearnTopic {
  id: string;
  title: string;
  summary: string;
  readingMinutes: number;
  visualKey?: ConceptVisualKey;
  sections: LearnTopicSection[];
  example?: {
    title: string;
    body: string;
    note?: string;
  };
  industryExample?: {
    title: string;
    body: string;
    link?: LearnTopicLink;
  };
  keyPoints: string[];
  relatedLinks: LearnTopicLink[];
}

export type LearnIconKey = 'compass' | 'factory' | 'layers' | 'scale' | 'bar-chart';

export interface LearnCategory {
  id: string;
  title: string;
  description: string;
  iconKey: LearnIconKey;
  topics: LearnTopic[];
}

export const LEARN_CATEGORIES: LearnCategory[] = [
  {
    id: 'business-fundamentals',
    title: 'Business Fundamentals',
    description:
      'What a business does, how money flows in and out, products versus services, and how profit is created.',
    iconKey: 'compass',
    topics: [
      {
        id: 'how-a-business-makes-money',
        title: 'How does a business make money?',
        summary:
          'Every business turns inputs into something customers value, earns revenue from sales, covers its expenses, and keeps the difference as profit.',
        readingMinutes: 4,
        visualKey: 'money-flow',
        sections: [
          {
            heading: 'What does this concept mean?',
            paragraphs: [
              'At its core, a business exists to solve a problem or fulfil a need for someone else. It combines inputs — such as raw materials, skilled people, machinery, or software — and turns them into a product or service customers are willing to pay for.',
              'The money collected from customers is called revenue. The money spent to run operations is called expenses. Whatever remains after expenses are paid is profit.',
            ],
          },
          {
            heading: 'Why is it important?',
            paragraphs: [
              'Understanding this simple loop prevents you from confusing high sales with a healthy business. A company can sell huge volumes and still struggle if its costs grow faster than its revenue.',
            ],
          },
          {
            heading: 'Products versus services',
            bullets: [
              'Products are physical goods you can touch and store, such as cars, medicines, or power transformers.',
              'Services deliver work, expertise, or access without handing over a physical object, such as banking, consulting, or electricity maintenance.',
              'Many modern companies combine both — selling equipment once and earning recurring service fees afterward.',
            ],
          },
        ],
        example: {
          title: 'Simple everyday example: A neighbourhood bakery',
          body: 'A bakery purchases flour, sugar, and electricity (inputs), bakes loaves of bread (operations), sells them to local families (customers), collects daily cash (revenue), pays rent and wages (expenses), and keeps what is left (profit).',
        },
        industryExample: {
          title: 'In the Transformer Industry',
          body: 'A transformer manufacturer runs the exact same loop at industrial scale: it buys CRGO electrical steel, copper, and oil; builds and tests heavy voltage-control equipment; and sells finished units to power utilities and factories.',
          link: {
            label: 'Explore the Indian Transformer Industry',
            to: '/sectors/indian-transformer',
            kind: 'industry',
          },
        },
        keyPoints: [
          'Revenue is total money coming in from sales — not profit.',
          'Profit is what remains after subtracting all business expenses.',
          'Long-term survival depends on creating genuine customer value at a sustainable cost.',
        ],
        relatedLinks: [
          { label: 'Understanding revenue & profit', to: '/learn/business-fundamentals/revenue-expenses-profit', kind: 'topic' },
          { label: 'Suppliers, manufacturers & customers', to: '/learn/business-fundamentals/suppliers-and-customers', kind: 'topic' },
          { label: 'Revenue & EBITDA in Glossary', to: '/glossary?term=ebitda', kind: 'glossary' },
        ],
      },
      {
        id: 'revenue-expenses-profit',
        title: 'Understanding revenue, expenses & profit',
        summary:
          'See how selling price, units sold, and operating costs combine to determine whether a business earns a profit.',
        readingMinutes: 4,
        visualKey: 'revenue-profit-calc',
        sections: [
          {
            heading: 'What does this concept mean?',
            paragraphs: [
              'Revenue (often called the top line) equals the selling price per unit multiplied by the number of units sold. Expenses include raw materials, salaries, rent, logistics, and financing costs.',
              'Profit (often called the bottom line) is simply Revenue minus Expenses. Use the interactive illustration below to see how small shifts in price, volume, or cost change profit.',
            ],
          },
          {
            heading: 'How can a business increase profit?',
            bullets: [
              'Sell more units at the same price (volume growth).',
              'Raise selling prices without losing too many customers (pricing power).',
              'Reduce waste, improve efficiency, or negotiate lower input costs (cost control).',
            ],
          },
        ],
        keyPoints: [
          'Revenue = Selling Price × Units Sold.',
          'Profit = Revenue − Expenses.',
          'A small percentage drop in costs can sometimes boost profit as much as selling many more units.',
        ],
        relatedLinks: [
          { label: 'Gross margin & EBITDA', to: '/learn/financial-fundamentals/gross-margin-ebitda', kind: 'topic' },
          { label: 'Fixed vs. variable costs', to: '/learn/business-economics/fixed-vs-variable-costs', kind: 'topic' },
        ],
      },
      {
        id: 'suppliers-and-customers',
        title: 'Suppliers, manufacturers & customers',
        summary:
          'Most businesses depend on a connected chain of partners — from raw-material suppliers to end buyers.',
        readingMinutes: 3,
        visualKey: 'supply-chain-ecosystem',
        sections: [
          {
            heading: 'How does it work?',
            paragraphs: [
              'Almost no company builds everything from scratch. Suppliers sit upstream and provide raw materials or specialized parts. Manufacturers combine those inputs into finished products. Distributors or contractors move them to market, and end customers buy and use them.',
            ],
          },
          {
            heading: 'Why these relationships matter',
            bullets: [
              'If a key supplier raises prices or runs out of stock, production slows immediately.',
              'If a company relies on only one or two large buyers, losing one contract can sharply hit revenue.',
              'Strong businesses balance reliable sourcing with diversified customer relationships.',
            ],
          },
        ],
        industryExample: {
          title: 'Power equipment ecosystem',
          body: 'Steel mills supply CRGO sheets, component makers build bushings and tap changers, OEMs assemble transformers, EPC contractors like Techno Electric build substations, and utilities deliver electricity to homes and data centres.',
          link: {
            label: 'See Techno Electric Company Profile',
            to: '/companies/techno-electric',
            kind: 'company',
          },
        },
        keyPoints: [
          'Upstream refers to suppliers and input providers.',
          'Downstream refers to distributors, contractors, and end customers.',
        ],
        relatedLinks: [
          { label: 'Value chains vs. supply chains', to: '/learn/how-businesses-work/value-chain-vs-supply-chain', kind: 'topic' },
          { label: 'Explore the Industry Tree', to: '/sectors', kind: 'industry' },
        ],
      },
    ],
  },
  {
    id: 'how-businesses-work',
    title: 'How Businesses Work',
    description:
      'Follow products from raw materials through manufacturing, quality control, value chains, and distribution.',
    iconKey: 'factory',
    topics: [
      {
        id: 'how-manufacturing-works',
        title: 'How does a manufacturing business work?',
        summary:
          'Trace how raw materials become tested, finished products ready for delivery to customers.',
        readingMinutes: 4,
        visualKey: 'manufacturing-flow',
        sections: [
          {
            heading: 'What happens inside a manufacturing business?',
            paragraphs: [
              'Unlike software or digital services, a manufacturing business transforms physical inputs inside a factory. Every unit takes time, machinery capacity, skilled labour, and strict quality inspection before it can be shipped and billed.',
            ],
          },
          {
            heading: 'Why capacity & testing matter',
            bullets: [
              'A factory cannot double output overnight — new machines, space, and approvals take months or years.',
              'Quality control gates protect customers and prevent costly warranty failures.',
              'Revenue is recognized only after goods are completed, tested, and delivered under contract terms.',
            ],
          },
        ],
        industryExample: {
          title: 'Transformer manufacturing flow',
          body: 'A power transformer passes through core stacking, copper winding, insulation drying, tank fabrication, oil filling, and mandatory high-voltage dielectric tests before leaving the factory gate.',
          link: {
            label: 'Explore the 9-step Transformer Factory Flow',
            to: '/sectors/indian-transformer?tab=how-it-works#manufacturing-process',
            kind: 'industry',
          },
        },
        keyPoints: [
          'Physical production creates lead times between receiving an order and booking revenue.',
          'Factory utilization strongly influences profitability.',
        ],
        relatedLinks: [
          { label: 'Value chains vs. supply chains', to: '/learn/how-businesses-work/value-chain-vs-supply-chain', kind: 'topic' },
          { label: 'Working capital cycle', to: '/learn/financial-fundamentals/working-capital', kind: 'topic' },
        ],
      },
      {
        id: 'value-chain-vs-supply-chain',
        title: 'Value chains vs. supply chains',
        summary:
          'Understand the difference between moving physical materials and capturing economic value at each stage.',
        readingMinutes: 4,
        visualKey: 'value-vs-supply',
        sections: [
          {
            heading: 'Two lenses for the same journey',
            paragraphs: [
              'A supply chain focuses on logistics, procurement, and keeping materials flowing smoothly so production never stops. A value chain examines where expertise, differentiation, and profit margins are actually created.',
            ],
          },
          {
            heading: 'Where profit tends to concentrate',
            bullets: [
              'Interchangeable commodities usually earn thinner margins because buyers can switch easily.',
              'Specialized engineering, mandatory certifications, and trusted brands tend to capture higher value.',
            ],
          },
        ],
        keyPoints: [
          'Supply chain = physical flow and efficiency.',
          'Value chain = economic value and margin capture.',
        ],
        relatedLinks: [
          { label: 'Transformer Industry Value Chain', to: '/sectors/indian-transformer?tab=business#value-chain', kind: 'industry' },
          { label: 'Demand, supply & entry barriers', to: '/learn/business-economics/demand-supply-barriers', kind: 'topic' },
        ],
      },
    ],
  },
  {
    id: 'industry-fundamentals',
    title: 'Industry Fundamentals',
    description:
      'Learn what defines an industry and how macro-sectors, sectors, industries, and sub-industries connect.',
    iconKey: 'layers',
    topics: [
      {
        id: 'how-industries-are-classified',
        title: 'How industries are classified',
        summary:
          'See how economists, stock exchanges, and investors organize the business world from broad macro-sectors down to product categories.',
        readingMinutes: 4,
        visualKey: 'industry-hierarchy',
        sections: [
          {
            heading: 'What is an industry?',
            paragraphs: [
              'An industry groups together companies that produce similar products or solve the same core customer need. Grouping related industries into broader sectors helps analysts compare competitors fairly.',
            ],
          },
          {
            heading: 'Functional discovery vs. official classification',
            bullets: [
              'Functional view follows where a product is used in the real world (for example, exploring transformers under Energy & Power).',
              'Official market taxonomies (such as GICS, AMFI/NSE, and NIC-2008) classify businesses by manufacturing activity (for example, placing transformer OEMs under Industrials → Electrical Equipment).',
              'Keeping both views clearly separated avoids confusion when reading company filings.',
            ],
          },
        ],
        industryExample: {
          title: 'Why transformers are not a standalone sector',
          body: 'Official classification systems group transformer manufacturers alongside switchgear, cables, and motors inside Electrical Equipment rather than treating transformers as an isolated sector.',
          link: {
            label: 'Inspect Official Classifications in Transformer Guide',
            to: '/sectors/indian-transformer?tab=structure',
            kind: 'industry',
          },
        },
        keyPoints: [
          'Always move from broad to specific: Macro Sector → Sector → Industry → Sub-industry.',
          'Never confuse related end-user sectors with official reporting classifications.',
        ],
        relatedLinks: [
          { label: 'Interactive Sector Explorer', to: '/sectors', kind: 'industry' },
          { label: 'Suppliers, manufacturers & customers', to: '/learn/business-fundamentals/suppliers-and-customers', kind: 'topic' },
        ],
      },
    ],
  },
  {
    id: 'business-economics',
    title: 'Business Economics',
    description:
      'Explore fixed and variable costs, pricing protection, demand drivers, competition, and entry barriers.',
    iconKey: 'scale',
    topics: [
      {
        id: 'fixed-vs-variable-costs',
        title: 'Fixed vs. variable costs & pricing',
        summary:
          'Understand how a company’s costs behave when output rises or when raw-material prices fluctuate.',
        readingMinutes: 4,
        visualKey: 'fixed-variable-costs',
        sections: [
          {
            heading: 'How do costs behave?',
            paragraphs: [
              'Variable costs change directly with every unit produced — such as copper wire, electrical steel, or packaging. Fixed costs stay broadly stable over the short term whether the factory makes 10 units or 100 units — such as rent, permanent engineering teams, and factory depreciation.',
            ],
          },
          {
            heading: 'Protecting margins when raw materials swing',
            paragraphs: [
              'In long-duration B2B manufacturing contracts, metal prices can jump between order signing and delivery. Many contracts include a Price Variation Clause (PVC) so final billing adjusts automatically using published commodity indices.',
            ],
          },
        ],
        keyPoints: [
          'Higher output spreads fixed costs across more units, lifting operating margins.',
          'Always check whether a business absorbs commodity risk or passes it through via PVC.',
        ],
        relatedLinks: [
          { label: 'Price Variation Clause in Glossary', to: '/glossary?term=price-variation-clause', kind: 'glossary' },
          { label: 'Transformer Cost Structure', to: '/sectors/indian-transformer?tab=business#raw-materials-costs', kind: 'industry' },
        ],
      },
      {
        id: 'demand-supply-barriers',
        title: 'Demand drivers, competition & entry barriers',
        summary:
          'Learn why some industries sustain strong returns while others compete intensely on price.',
        readingMinutes: 4,
        sections: [
          {
            heading: 'Why entry barriers matter',
            paragraphs: [
              'Rising demand helps companies sell more products, but lasting profitability depends on how easily new competitors can enter. Entry barriers are the practical hurdles — capital, technical expertise, testing labs, and customer trust — that protect established players.',
            ],
          },
          {
            heading: 'Examples of real-world entry barriers',
            bullets: [
              'High upfront investment in specialized machinery and test facilities.',
              'Multi-year approval cycles with utilities, hospitals, or aviation regulators.',
              'Established distribution networks and brand reputation.',
              'Scale advantages that lower cost per unit.',
            ],
          },
        ],
        industryExample: {
          title: 'Two ends of the transformer market',
          body: 'Repair and diagnostic services require modest equipment and allow faster regional entry. Extra-high-voltage (765 kV) power transformers demand large autoclaves, impulse labs, and years of proven utility reliability.',
          link: {
            label: 'Compare Entry Barriers Heatmap',
            to: '/sectors/indian-transformer?tab=opportunities#entry-barriers',
            kind: 'industry',
          },
        },
        keyPoints: [
          'High demand without entry barriers often attracts oversupply and price wars.',
          'Different segments within the same industry can have very different barriers.',
        ],
        relatedLinks: [
          { label: 'Value chains vs. supply chains', to: '/learn/how-businesses-work/value-chain-vs-supply-chain', kind: 'topic' },
          { label: 'Gross margin & EBITDA', to: '/learn/financial-fundamentals/gross-margin-ebitda', kind: 'topic' },
        ],
      },
    ],
  },
  {
    id: 'financial-fundamentals',
    title: 'Financial Fundamentals',
    description:
      'Translate business operations into plain-language financial concepts: margins, EBITDA, ROCE, and working capital.',
    iconKey: 'bar-chart',
    topics: [
      {
        id: 'gross-margin-ebitda',
        title: 'Gross margin & EBITDA explained simply',
        summary:
          'See how analysts step down from total revenue to core operating profitability.',
        readingMinutes: 4,
        visualKey: 'margin-bridge',
        sections: [
          {
            heading: 'What do these terms mean?',
            paragraphs: [
              'Gross Profit is what remains from revenue after paying direct production costs (raw materials and direct manufacturing inputs).',
              'EBITDA (Earnings Before Interest, Taxes, Depreciation, and Amortisation) goes one step further — subtracting day-to-day operating expenses like staff salaries and selling costs, before accounting for loans, taxes, or equipment depreciation.',
            ],
          },
          {
            heading: 'How to read margins wisely',
            bullets: [
              'Always compare margins against peers with similar business models.',
              'Track trends across multiple years rather than reacting to a single quarter.',
              'Remember that EBITDA excludes real capital expenditure required to maintain factories.',
            ],
          },
        ],
        keyPoints: [
          'Gross Margin shows pricing strength over direct input costs.',
          'EBITDA helps compare core operating performance across companies.',
        ],
        relatedLinks: [
          { label: 'EBITDA in Glossary', to: '/glossary?term=ebitda', kind: 'glossary' },
          { label: 'Working capital cycle', to: '/learn/financial-fundamentals/working-capital', kind: 'topic' },
        ],
      },
      {
        id: 'working-capital',
        title: 'Working capital & cash conversion',
        summary:
          'Why a profitable company can still feel tight on cash when inventory or customer payments stretch out.',
        readingMinutes: 4,
        visualKey: 'working-capital-cycle',
        sections: [
          {
            heading: 'What is working capital?',
            paragraphs: [
              'Working capital measures the cash tied up in everyday operations: buying raw materials (inventory), holding finished units awaiting delivery, and waiting for customers to pay invoices (receivables) — offset by credit given by suppliers (payables).',
            ],
          },
          {
            heading: 'Why it matters in real businesses',
            bullets: [
              'Faster production and prompt customer collections free up cash for growth.',
              'If revenue grows while unpaid receivables balloon, the business may need to borrow just to stay running.',
            ],
          },
        ],
        keyPoints: [
          'Working Capital = Inventory + Receivables − Payables (operating focus).',
          'Cash flow matters just as much as accounting profit.',
        ],
        relatedLinks: [
          { label: 'Working Capital in Glossary', to: '/glossary?term=working-capital', kind: 'glossary' },
          { label: 'ROCE in Glossary', to: '/glossary?term=roce', kind: 'glossary' },
          { label: 'Techno Electric Case Study', to: '/companies/techno-electric', kind: 'company' },
        ],
      },
    ],
  },
];

export interface LearnSearchHit {
  categoryId: string;
  categoryTitle: string;
  topicId: string;
  title: string;
  summary: string;
  to: string;
}

export function findLearnCategory(categoryId?: string): LearnCategory | undefined {
  if (!categoryId) return undefined;
  return LEARN_CATEGORIES.find((c) => c.id === categoryId);
}

export function findLearnTopic(categoryId?: string, topicId?: string): {
  category: LearnCategory;
  topic: LearnTopic;
  prev?: { categoryId: string; topic: LearnTopic };
  next?: { categoryId: string; topic: LearnTopic };
} | undefined {
  const category = findLearnCategory(categoryId);
  if (!category) return undefined;
  const topic = topicId
    ? category.topics.find((t) => t.id === topicId) ?? category.topics[0]
    : category.topics[0];
  if (!topic) return undefined;

  const flat = LEARN_CATEGORIES.flatMap((cat) =>
    cat.topics.map((t) => ({ categoryId: cat.id, topic: t })),
  );
  const idx = flat.findIndex((item) => item.categoryId === category.id && item.topic.id === topic.id);

  return {
    category,
    topic,
    prev: idx > 0 ? flat[idx - 1] : undefined,
    next: idx >= 0 && idx < flat.length - 1 ? flat[idx + 1] : undefined,
  };
}

export function searchLearnTopics(query: string): LearnSearchHit[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  const hits: LearnSearchHit[] = [];

  for (const cat of LEARN_CATEGORIES) {
    for (const topic of cat.topics) {
      const sectionText = topic.sections
        .map((s) => `${s.heading} ${(s.paragraphs ?? []).join(' ')} ${(s.bullets ?? []).join(' ')}`)
        .join(' ');
      const haystack = `${cat.title} ${topic.title} ${topic.summary} ${sectionText}`.toLowerCase();
      if (haystack.includes(needle)) {
        hits.push({
          categoryId: cat.id,
          categoryTitle: cat.title,
          topicId: topic.id,
          title: topic.title,
          summary: topic.summary,
          to: `/learn/${cat.id}/${topic.id}`,
        });
      }
    }
  }
  return hits;
}

// Backward-compatible aliases so no existing imports break
export const LEARNING_TRACKS = LEARN_CATEGORIES;
export const findLearningTrack = (id?: string) => findLearnCategory(id) ?? LEARN_CATEGORIES[0];
