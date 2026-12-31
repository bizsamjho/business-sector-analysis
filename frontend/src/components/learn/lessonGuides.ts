type LessonPoint = readonly [label: string, detail: string];

export type DiagramLayout = 'straight' | 'bend' | 'split' | 'fork' | 'merge' | 'loop' | 'exchange';

export interface DiagramGuide {
  layout: DiagramLayout;
  nodes: readonly LessonPoint[];
  description: string;
}

export interface LessonGuide {
  takeaway: string;
  concept: string;
  relevance: string;
  steps: readonly LessonPoint[];
  stats: readonly LessonPoint[];
  diagram: DiagramGuide;
}

const guides = new Map<string, LessonGuide>([
  ["how-a-business-makes-money", {
    takeaway: "A sale, a payment, and a profit are three different events.",
    concept: "Revenue starts when the grocer delivers.",
    relevance: "Sales don’t tell you what reached the bank.",
    steps: [
      ["Buy stock","Unsold groceries stay in inventory."],
      ["Take orders","A canceled order isn’t a sale."],
      ["Deliver","Record revenue when the groceries arrive."],
      ["Collect cash","Card settlements may arrive later."],
      ["Find profit","Take costs out of recognized revenue."],
    ],
    stats: [["₹30 lakh","Monthly revenue"], ["₹2 lakh","Operating profit"]],
    diagram: {
      layout: "fork",
      nodes: [["Order","Request placed"], ["Sale","Goods delivered"], ["Payment","Cash collected"], ["Profit","After costs"]],
      description: "An order becomes a sale on delivery. Cash may arrive later, and profit is calculated separately by deducting costs from sales.",
    },
  }],
  ["suppliers-and-customers", {
    takeaway: "Goods travel to the shopper. Payments travel back.",
    concept: "Each partner moves the product one step closer.",
    relevance: "A late input can leave the shelf empty.",
    steps: [
      ["Ship goods","Producers supply processors, distributors, and stores."],
      ["Pay suppliers","Each buyer pays its own supplier."],
      ["Split ₹100","Four partners share the shelf price."],
    ],
    stats: [["₹100","Shelf price"], ["₹24 / ₹32 / ₹12 / ₹32","Producer / processor / distributor / store"]],
    diagram: {
      layout: "exchange",
      nodes: [["Suppliers","Raw materials"], ["Retailers","Stock and sales"], ["Customers","Pay ₹100"]],
      description: "Goods move from suppliers through retailers to customers. Payments move the opposite way.",
    },
  }],
  ["business-models-revenue", {
    takeaway: "Same ₹100 order, different revenue for the seller and the agent.",
    concept: "Revenue is what the business earns, not always the order total.",
    relevance: "Order volume can hide how little a platform keeps.",
    steps: [
      ["Sell stock","A retailer earns the sale of its own goods."],
      ["Sell cars","A carmaker earns on vehicles sold through dealers."],
      ["Sell services","An IT firm earns fees for contracted work."],
      ["Lend money","A bank earns interest and pays funding costs."],
    ],
    stats: [["₹100","Own-stock retailer’s sales"], ["₹10","Agent’s fee revenue"]],
    diagram: {
      layout: "split",
      nodes: [["Customer order","₹100 basket"], ["Retailer sells stock","Principal"], ["Agent earns fee","Intermediary"], ["₹100 revenue","Retailer"], ["₹10 revenue","Agent"]],
      description: "A ₹100 order splits into two alternative models: an own-stock retailer recognizes ₹100, while an agent in this example recognizes its ₹10 fee.",
    },
  }],
  ["revenue-expenses-profit", {
    takeaway: "Follow ₹15 lakh in sales down to ₹1,08,750 in profit.",
    concept: "Each layer deducts a different cost.",
    relevance: "Cash collections can lag even a profitable month.",
    steps: [
      ["Count sales","Multiply fulfilled orders by selling price."],
      ["Deduct stock","What remains is gross profit."],
      ["Deduct running costs","Everyday costs reduce gross profit to EBITDA."],
      ["Find net profit","Deduct depreciation, interest, and tax."],
    ],
    stats: [["₹15 lakh","Recognized revenue"], ["₹1,08,750","Net profit"]],
    diagram: {
      layout: "bend",
      nodes: [["Revenue","₹15 lakh"], ["Gross profit","₹6 lakh"], ["EBITDA","₹2 lakh"], ["Net profit","₹1,08,750"]],
      description: "Illustrative P&L: ₹15 lakh revenue becomes ₹6 lakh gross profit, ₹2 lakh EBITDA, then ₹1,08,750 net profit.",
    },
  }],
  ["fixed-vs-variable-costs", {
    takeaway: "Each order contributes ₹100 before rent and salaries.",
    concept: "Contribution pays fixed bills first.",
    relevance: "An extra shift can raise break-even again.",
    steps: [
      ["Find contribution","₹500 selling price minus ₹400 variable cost."],
      ["Cover fixed bills","₹4 lakh ÷ ₹100 = 4,000 orders."],
      ["Earn a profit","At 6,000 orders, operating profit is ₹2 lakh."],
    ],
    stats: [["₹100","Contribution per order"], ["4,000","Orders to break even"]],
    diagram: {
      layout: "merge",
      nodes: [["Selling price","₹500 per order"], ["Variable cost","−₹400 per order"], ["Contribution","₹100 per order"], ["Break-even","4,000 orders"]],
      description: "Subtract ₹400 variable cost from a ₹500 order. Use the ₹100 contribution to cover the ₹4 lakh fixed bill: 4,000 orders.",
    },
  }],
  ["gross-margin-ebitda", {
    takeaway: "Four profit layers tell four different stories.",
    concept: "Each layer answers a different cost question.",
    relevance: "Compare the same profit layer across businesses.",
    steps: [
      ["Gross profit","Sales less direct product cost."],
      ["EBITDA","Subtract running costs before depreciation."],
      ["EBIT","Subtract depreciation and amortization."],
      ["Net profit","Subtract interest and income tax."],
    ],
    stats: [["₹58","Gross profit per ₹100"], ["₹16.50","Net profit per ₹100"]],
    diagram: {
      layout: "bend",
      nodes: [["Gross profit","₹58"], ["EBITDA","₹29"], ["EBIT","₹24"], ["Net profit","₹16.50"]],
      description: "Starting from ₹100 in sales, gross profit is ₹58, EBITDA ₹29, EBIT ₹24, and net profit ₹16.50.",
    },
  }],
  ["assets-liabilities-equity", {
    takeaway: "Everything a business owns is funded by debt or owners’ money.",
    concept: "Assets equal liabilities plus equity.",
    relevance: "A transaction changes both sides without breaking the equation.",
    steps: [
      ["List assets","Count cash, inventory, receivables, and equipment."],
      ["List funding","Separate what the company owes from owners’ equity."],
      ["Check balance","Inventory bought on credit raises assets and payables equally."],
    ],
    stats: [["₹100","Starting assets"], ["₹100","Starting liabilities + equity"]],
    diagram: {
      layout: "merge",
      nodes: [["Liabilities","Money owed"], ["Equity","Owners’ share"], ["Assets","What you own"], ["Balanced books","Both sides equal"]],
      description: "Liabilities plus equity fund the assets. Both sides of the balance sheet must match.",
    },
  }],
  ["working-capital", {
    takeaway: "A sale can happen weeks before the cash arrives.",
    concept: "Stock days + collection days − supplier credit days.",
    relevance: "Getting paid before suppliers are due gives breathing room.",
    steps: [
      ["Hold stock","Inventory sits before it sells."],
      ["Make the sale","Delivery can happen before payment."],
      ["Collect payment","Customer cash arrives in the bank."],
      ["Pay suppliers","Supplier credit gives you more time."],
    ],
    stats: [["15 + 2 − 20","Stock + collection − credit days"], ["−3 days","Cash cycle"]],
    diagram: {
      layout: "loop",
      nodes: [["Hold inventory","15 days"], ["Sell goods","Recognize sale"], ["Collect cash","2 days"], ["Pay supplier","20 days credit"]],
      description: "With 15 stock days and 2 collection days against 20 days of supplier credit, the cycle is −3 days. Collection can happen before the supplier bill is due.",
    },
  }],
  ["demand-supply-pricing", {
    takeaway: "When supply rises and demand stays put, prices usually fall.",
    concept: "The curves’ intersection gives price and quantity.",
    relevance: "A price change along a curve isn’t a shift of the curve.",
    steps: [
      ["Raise demand","Scarce supply plus more buyers usually pushes prices up."],
      ["Add supply","More capacity can lower price and raise sales volume."],
      ["Trace quantity","Buyers respond by moving along their unchanged curve."],
    ],
    stats: [["↓ Price","With extra supply"], ["↑ Quantity","Along unchanged demand"]],
    diagram: {
      layout: "fork",
      nodes: [["More factories","Extra capacity"], ["Supply shifts","Demand unchanged"], ["Price falls","New equilibrium"], ["Quantity rises","Along demand"]],
      description: "Extra capacity shifts supply. If demand does not shift, the new equilibrium has a lower price and higher quantity.",
    },
  }],
  ["demand-supply-barriers", {
    takeaway: "Scale helps only when enough orders cover the bigger bills.",
    concept: "Full trucks and warehouses spread costs over more orders.",
    relevance: "Unused capacity can wipe out the advantage.",
    steps: [
      ["Buy in bulk","Larger batches can lower stock cost."],
      ["Fill capacity","Full trucks and busy warehouses lower cost per order."],
      ["Spread overhead","More sales share the same advertising and admin bills."],
    ],
    stats: [["₹7","Small shop profit per ₹100"], ["₹31","Large chain profit at normal use"]],
    diagram: {
      layout: "loop",
      nodes: [["Higher volume","More orders"], ["Full capacity","Better utilization"], ["Lower unit cost","Fixed bills spread"], ["Room to reinvest","If savings hold"]],
      description: "Higher volume can fill capacity, lower cost per order, and free money to reinvest. The loop depends on utilization.",
    },
  }],
  ["imports-exports-supply-chains", {
    takeaway: "A weaker rupee changes what buyers pay and exporters receive.",
    concept: "India imports inputs and sells finished goods and services abroad.",
    relevance: "FX and tariffs hit different routes and businesses.",
    steps: [
      ["Import inputs","Crude comes from the Middle East; some drug inputs come from China."],
      ["Add value","Turn inputs or skills into products and services."],
      ["Export output","Foreign sales bring in foreign currency."],
    ],
    stats: [["Crude oil","Middle East → India"], ["Medicines & IT","India → overseas buyers"]],
    diagram: {
      layout: "straight",
      nodes: [["Foreign suppliers","Crude oil and APIs"], ["India adds value","Goods and services"], ["Global buyers","Foreign receipts"]],
      description: "Foreign suppliers send inputs to India. Indian businesses add value and sell goods and services to global buyers.",
    },
  }],
  ["capex-vs-opex", {
    takeaway: "Buying a warehouse uses cash once. Depreciation spreads the accounting cost.",
    concept: "CAPEX buys assets; OPEX keeps them running.",
    relevance: "Depreciation lowers profit, not today’s cash.",
    steps: [
      ["Pay to build","₹100 crore leaves the bank in Year 1."],
      ["Record depreciation","Charge ₹10 crore per year in this example."],
      ["Pay to operate","Ongoing expenses recur each year."],
    ],
    stats: [["₹142 crore","Year 1 cash outflow"], ["₹10 crore","Non-cash depreciation"]],
    diagram: {
      layout: "split",
      nodes: [["Warehouse costs","Five-year view"], ["Cash outflows","CAPEX + paid OPEX"], ["P&L charges","OPEX + depreciation"], ["Year 1 cash","₹142 crore"], ["Annual build wear","₹10 crore"]],
      description: "Cash includes the initial purchase and operating payments. The P&L includes operating expenses and depreciation instead of charging the purchase up front.",
    },
  }],
  ["margins-profitability-roi", {
    takeaway: "A thin margin can earn a solid return if capital turns quickly.",
    concept: "EBIT margin × capital turnover = ROCE.",
    relevance: "Compare the same profit and capital definitions.",
    steps: [
      ["Use consistent inputs","Use the same sales and reporting period in both ratios."],
      ["Try a grocer","4% EBIT margin × 4.2 sales turns = 16.8%."],
      ["Try a factory","22% EBIT margin × 0.8 sales turns = 17.6%."],
    ],
    stats: [["16.8%","Illustrative grocery ROCE"], ["17.6%","Illustrative factory ROCE"]],
    diagram: {
      layout: "merge",
      nodes: [["EBIT margin","EBIT ÷ sales"], ["Capital turnover","Sales ÷ capital"], ["Multiply ratios","Sales cancels out"], ["ROCE","EBIT ÷ avg. capital"]],
      description: "Multiply EBIT margin by capital employed turnover to get EBIT divided by average capital employed.",
    },
  }],
]);

export function getLessonGuide(slug: string) {
  return guides.get(slug);
}
