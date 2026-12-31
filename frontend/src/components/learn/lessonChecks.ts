import type { LearningCheckpoint } from '../../types/api';

const lessonChecks: Record<string, { objective: string; checkpoint: LearningCheckpoint }> = {
  'how-a-business-makes-money': {
    objective: "Separate an order, a sale, a payment, and operating profit.",
    checkpoint: {
      id: 'how-a-business-makes-money',
      question: "A customer orders now and pays after delivery. When is the sale recognized?",
      options: ["When the customer orders","When the groceries are delivered","When the bank settles the payment"],
      correct_index: 1,
      explanation: "Delivery fulfills the order in this example. The bank settlement is a separate cash event.",
    },
  },
  'suppliers-and-customers': {
    objective: "Trace the goods, payments, and delays through a supply chain.",
    checkpoint: {
      id: 'suppliers-and-customers',
      question: "What can happen if the raw supplier is late?",
      options: ["Store inventory can run short","All downstream prices must fall","The customer payment reaches the supplier sooner"],
      correct_index: 0,
      explanation: "Without a buffer or substitute, the shortage can delay processing, deliveries, and retail restocking.",
    },
  },
  'business-models-revenue': {
    objective: "Identify the payer and separate total order value from earned revenue.",
    checkpoint: {
      id: 'business-models-revenue',
      question: "A marketplace acts as agent and earns ₹10 on a ₹100 order. What is its revenue from the order?",
      options: ["₹100","₹90","₹10"],
      correct_index: 2,
      explanation: "The marketplace earns its ₹10 fee; the rest is not its revenue as an agent.",
    },
  },
  'revenue-expenses-profit': {
    objective: "Calculate monthly profit and explain why it differs from cash received.",
    checkpoint: {
      id: 'revenue-expenses-profit',
      question: "Do credit sales delivered this month count as revenue before customers pay?",
      options: ["Yes, if the business has fulfilled the sale","No, revenue always waits for cash","Only if the sale is profitable"],
      correct_index: 0,
      explanation: "Revenue follows fulfillment in this example. Cash is recorded separately when customers pay.",
    },
  },
  'fixed-vs-variable-costs': {
    objective: "Compute contribution per order and recognize when fixed costs step up.",
    checkpoint: {
      id: 'fixed-vs-variable-costs',
      question: "If an order earns ₹250 and costs ₹150 to fulfill, how much does it contribute to fixed costs and profit?",
      options: ["₹150","₹100","₹250"],
      correct_index: 1,
      explanation: "Contribution per order is ₹250 − ₹150 = ₹100, before fixed costs.",
    },
  },
  'gross-margin-ebitda': {
    objective: "Explain what is deducted between gross profit, EBITDA, EBIT, and net profit.",
    checkpoint: {
      id: 'gross-margin-ebitda',
      question: "Which charge takes you from EBITDA to EBIT?",
      options: ["Interest","Direct cost of sales","Depreciation and amortization"],
      correct_index: 2,
      explanation: "EBIT deducts depreciation and amortization. Interest and taxes are later deductions.",
    },
  },
  'assets-liabilities-equity': {
    objective: "Post a transaction and keep assets equal to liabilities plus equity.",
    checkpoint: {
      id: 'assets-liabilities-equity',
      question: "What happens when a company buys ₹10 of inventory on credit?",
      options: ["Assets and liabilities each rise ₹10","Assets and equity each rise ₹10","Assets rise ₹10 and liabilities fall ₹10"],
      correct_index: 0,
      explanation: "Inventory is an asset; the unpaid supplier bill is an equal liability.",
    },
  },
  'working-capital': {
    objective: "Explain how inventory, customer collections, and supplier payment terms affect cash timing.",
    checkpoint: {
      id: 'working-capital',
      question: "What does a negative cash conversion cycle suggest?",
      options: ["The company has negative sales","The company typically collects before paying suppliers","The company necessarily loses money"],
      correct_index: 1,
      explanation: "Supplier payment terms can outlast the time it takes to sell stock and collect payment.",
    },
  },
  'demand-supply-pricing': {
    objective: "Distinguish changes in demand or supply from movements along an unchanged curve.",
    checkpoint: {
      id: 'demand-supply-pricing',
      question: "If price falls and buyers move to a higher quantity on the same demand curve, what happened?",
      options: ["Demand shifted right","Supply must have shifted left","Quantity demanded rose along the curve"],
      correct_index: 2,
      explanation: "A change in the good’s own price changes quantity demanded along the existing curve.",
    },
  },
  'demand-supply-barriers': {
    objective: "Compare unit costs at different levels of scale and capacity utilization.",
    checkpoint: {
      id: 'demand-supply-barriers',
      question: "Why can a large store with few sales have a lower margin than a small busy store?",
      options: ["Its fixed costs are spread over fewer sales than planned","Its fixed costs automatically disappear","Its selling price must be zero"],
      correct_index: 0,
      explanation: "Underused capacity leaves rent, equipment, and other fixed costs to be covered by fewer sales.",
    },
  },
  'imports-exports-supply-chains': {
    objective: "Trace how exchange rates and tariffs affect specific import and export routes.",
    checkpoint: {
      id: 'imports-exports-supply-chains',
      question: "If the rupee weakens and a supplier still charges the same USD price, what happens to the importer’s rupee bill?",
      options: ["It falls","It rises","It cannot change"],
      correct_index: 1,
      explanation: "Importers need more rupees to buy each dollar, before hedging or repricing.",
    },
  },
  'capex-vs-opex': {
    objective: "Separate capital cash spending from recurring operating costs and depreciation.",
    checkpoint: {
      id: 'capex-vs-opex',
      question: "Does depreciation cause a new cash payment each year?",
      options: ["Yes, to the equipment supplier","Yes, to the bank","No, it allocates an earlier capital cost"],
      correct_index: 2,
      explanation: "The equipment purchase is the cash outflow. Depreciation allocates its cost over time in the P&L.",
    },
  },
  'margins-profitability-roi': {
    objective: "Use the same profit and capital definitions when comparing business returns.",
    checkpoint: {
      id: 'margins-profitability-roi',
      question: "Which pair measures operating return on capital employed in this lesson?",
      options: ["EBIT ÷ capital employed","Net profit ÷ revenue","Revenue ÷ average assets"],
      correct_index: 0,
      explanation: "EBIT divided by capital employed is ROCE here. Margin and turnover answer different questions.",
    },
  },
};

export function getLessonCheck(slug: string) {
  return lessonChecks[slug];
}
