# ruff: noqa: E501
"""Seed and snapshot builder for the Business Fundamentals curriculum."""

from typing import cast

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.models import LearningModuleRecord, LearningTopicRecord

TRACK_SLUG = "business-fundamentals"
LEARNING_SEED_VERSION = 1
_SEED_VERSION_KEY = "_seed_version"

MODULES_DATA: list[dict[str, object]] = [
    {
        "slug": "core-mechanics",
        "title": "How Businesses Work",
        "description": "How companies buy, store, sell, collect money, and earn profit in the real world.",
        "sort_order": 1,
        "topics": [
            {
                "slug": "how-a-business-makes-money",
                "lesson_number": "01",
                "title": "Creating Value",
                "short_title": "Creating Value",
                "summary": "Walk through a realistic Indian online grocery business — from buying stock from suppliers to packing orders, delivering them, paying bills, and keeping the profit.",
                "reading_minutes": 4,
                "layout_variant": "stage",
                "visual_key": "grocery-journey",
                "what_is_it": "A business creates value when customers are willing to pay for what it provides. An order is a request, a sale is recognized on delivery in this example, payment settles what the customer owes, and profit is what remains after deducting costs.",
                "why_it_matters": "Lots of orders do not automatically mean a healthy business. What really matters is how much money stays after paying for groceries, staff, warehouses, and deliveries.",
                "how_it_works": [
                    "Buy Products — The business spends money to buy groceries from suppliers. Unsold stock stays in the warehouse for future sales.",
                    "Take the order — The app records what the customer requested. An order canceled before delivery is not a sale.",
                    "Record the sale — The grocer recognizes revenue and the cost of the items sold when the groceries are delivered.",
                    "Collect the cash — A customer can pay at checkout or on delivery, and a payment provider can settle with the grocer later.",
                    "Calculate profit — Deduct the period’s costs from recognized revenue, whether or not every bill has been paid.",
                ],
                "business_impact": [
                    "In this example, ₹30 lakh in monthly sales minus ₹24 lakh for groceries leaves ₹6 lakh before running costs.",
                    "After ₹4 lakh for staff, warehouse, and deliveries, ₹2 lakh remains before depreciation, interest, and tax (6.67% of sales). That is not cash in the bank.",
                ],
                "example_payload": {
                    "sector_tag": "Online Grocery · Illustrative Monthly Model",
                    "classification": "illustrative",
                    "reporting_period": "Monthly operating view",
                    "currency": "INR (₹ Lakh)",
                    "title": "How ₹30 lakh in monthly sales leaves ₹2 lakh before depreciation",
                    "body": "The grocer recognizes ₹30 lakh of revenue from deliveries this month, even if some card payments settle next month. It deducts ₹24 lakh for stock sold and ₹4 lakh in running expenses, leaving ₹2 lakh before depreciation, interest, and tax.",
                    "assumptions": "Illustrative online grocery model, not company data. Unsold stock is inventory. The model excludes upfront equipment purchases, depreciation, interest, and income tax.",
                    "link": {"label": "Explore Real Retail & Consumer Sectors", "to": "/sectors"},
                },
                "key_terms": [
                    {
                        "term": "Cost of Goods Sold",
                        "definition": "What the business paid for the groceries that were actually sold this month.",
                    },
                    {
                        "term": "Operating Costs",
                        "definition": "Everyday bills to run the business — salaries, warehouse rent, power, and deliveries.",
                    },
                    {
                        "term": "EBITDA Margin",
                        "definition": "Earnings before interest, tax, depreciation, and amortization divided by sales. Here, ₹2 lakh ÷ ₹30 lakh = 6.67%.",
                    },
                ],
                "visual_config": {
                    "defaultSalesLakh": 30,
                    "defaultGoodsCostLakh": 24,
                    "defaultOpexLakh": 4,
                    "steps": [
                        {
                            "id": "buy",
                            "label": "Buy Products",
                            "amount": "Stock In",
                            "note": "The business buys vegetables, milk, and packaged food from suppliers. Any unsold stock stays available for future orders.",
                        },
                        {
                            "id": "store",
                            "label": "Store & Prepare",
                            "amount": "Warehouse",
                            "note": "Groceries are stored on racks and packed into bags as soon as a customer order comes in.",
                        },
                        {
                            "id": "sell",
                            "label": "Record the Sale",
                            "amount": "₹30L sales",
                            "note": "The grocer recognizes the sale on delivery. The order alone is not a sale.",
                        },
                        {
                            "id": "pay",
                            "label": "Receive Payment",
                            "amount": "Cash / UPI",
                            "note": "Customers pay online or on delivery. Sometimes bank settlement arrives a day or two after the order.",
                        },
                        {
                            "id": "costs",
                            "label": "Pay Business Costs",
                            "amount": "−₹28L total",
                            "note": "₹24 lakh pays for the groceries sold, plus ₹4 lakh pays staff, warehouse rent, delivery partners, and upkeep.",
                        },
                        {
                            "id": "profit",
                            "label": "Calculate Profit",
                            "amount": "₹2L (6.67%)",
                            "note": "₹2 lakh remains before depreciation, interest, and tax. Profit does not tell you when cash arrives.",
                        },
                    ],
                },
                "sources": [
                    {
                        "label": "Illustrative Online Grocery Simulation (Assumptions disclosed)",
                        "url": "/methodology",
                    },
                ],
                "sort_order": 1,
            },
            {
                "slug": "suppliers-and-customers",
                "lesson_number": "02",
                "title": "Supply Chain Roles",
                "short_title": "Supply Chain Roles",
                "summary": "See how everyday goods travel from farms and factories to your home — while your ₹100 payment flows back to pay every partner along the way.",
                "reading_minutes": 4,
                "layout_variant": "stage",
                "visual_key": "supply-ecosystem",
                "what_is_it": "A supply chain is the line of businesses that work together to get a product from raw materials into a customer's hands.",
                "why_it_matters": "The quality and price of the products a business buys affect what it can sell and how much money it can make. If one link gets delayed or raises prices, everyone else feels it.",
                "how_it_works": [
                    "Physical groceries move forward — from farms and factories to warehouses, shops, and homes.",
                    "Payments travel in the other direction: each business pays its own supplier and those payments need not happen on the same day.",
                    "In the illustrative ₹100 split, ₹24 goes to producers, ₹32 to processors, ₹12 to distributors, and ₹32 to retailers. These shares cover costs as well as any profit.",
                ],
                "business_impact": [
                    "If a mill is late, a packaged-food producer may pause its line, the distributor may miss delivery, and the store may run out of stock.",
                    "A backup supplier or buffer stock can protect sales, but either may raise costs.",
                ],
                "example_payload": {
                    "sector_tag": "Packaged Food Supply Chain",
                    "classification": "illustrative",
                    "reporting_period": "Per ₹100 of retail sales",
                    "currency": "INR",
                    "title": "What happens when the flour delivery is late?",
                    "body": "Trace a ₹100 packet from the mill to the shelf: the producer’s share is ₹24, the brand’s ₹32, the distributor’s ₹12, and the store’s ₹32. If the mill misses its delivery, the brand may have fewer packets to ship. The store must find a substitute or risk losing the sale.",
                    "assumptions": "The amounts add to ₹100 and represent illustrative allocations, not actual invoices or profit margins.",
                    "link": {
                        "label": "Explore How Pharma Uses Supply Chains",
                        "to": "/sectors/pharmaceuticals",
                    },
                },
                "key_terms": [
                    {
                        "term": "Supplier (Upstream)",
                        "definition": "Companies that provide raw materials, farm produce, or packaged goods before they reach the store.",
                    },
                    {
                        "term": "Distributor",
                        "definition": "Partners who store large quantities and deliver them to local shops and warehouses.",
                    },
                    {
                        "term": "Retailer (Downstream)",
                        "definition": "The physical store or app where everyday customers actually buy the product.",
                    },
                ],
                "visual_config": {
                    "nodes": [
                        {
                            "id": "supplier",
                            "title": "Farmers & Mills",
                            "sub": "Raw Produce & Grain",
                            "share": "₹24",
                            "role": "Grow vegetables, milk, wheat, and spices — affected by weather and harvest sizes.",
                        },
                        {
                            "id": "factory",
                            "title": "Packaged Brands",
                            "sub": "Processing & Packs",
                            "share": "₹32",
                            "role": "Turn raw ingredients into trusted packaged items you recognize on shelves.",
                        },
                        {
                            "id": "warehouse",
                            "title": "Distributors & Hubs",
                            "sub": "Warehouses & Trucks",
                            "share": "₹12",
                            "role": "Sort bulk shipments and move them quickly to local city warehouses.",
                        },
                        {
                            "id": "retail",
                            "title": "Store or App",
                            "sub": "DMart / Blinkit",
                            "share": "₹32",
                            "role": "Pack orders, run checkout, and deliver groceries right to customers.",
                        },
                        {
                            "id": "customer",
                            "title": "Customers",
                            "sub": "Households",
                            "share": "Pays ₹100",
                            "role": "Your ₹100 payment pays every business in this chain.",
                        },
                    ]
                },
                "sources": [
                    {
                        "label": "BizSamjho methodology for illustrative examples",
                        "url": "/methodology",
                    }
                ],
                "sort_order": 2,
            },
            {
                "slug": "business-models-revenue",
                "lesson_number": "03",
                "title": "Business Models",
                "short_title": "Business Models",
                "summary": "Compare six Indian business examples by who pays, what they buy, and how the company earns revenue.",
                "reading_minutes": 5,
                "layout_variant": "compare",
                "visual_key": "business-models",
                "what_is_it": "A business model describes who pays, what they get, and how the business earns revenue. Gross order value (GOV) measures what customers order; it is not necessarily what the business recognizes as revenue.",
                "why_it_matters": "An agent can recognize just its fee even when customers spend the same amount as they would at a retailer selling its own stock.",
                "how_it_works": [
                    "DMart buys huge volumes cheaply and sells groceries every day at low prices.",
                    "Maruti Suzuki earns larger amounts from each car sale, through its dealer network.",
                    "TCS signs multi-year software contracts with big global companies.",
                    "HDFC Bank collects deposits from savers and earns interest by lending money out.",
                ],
                "business_impact": [
                    "Predictable cash flow makes it easier to pay bills, hire staff, and expand calmly.",
                    "Different business models naturally have very different profit margins — always compare similar businesses.",
                ],
                "example_payload": {
                    "sector_tag": "Six Indian Business Models",
                    "classification": "illustrative",
                    "reporting_period": "Hypothetical order",
                    "currency": "INR",
                    "title": "Who gets the ₹100 when a customer places an order?",
                    "body": "A retailer selling its own ₹100 basket could recognize ₹100 of sales, then deduct product costs. If a platform acts only as an agent and earns a ₹10 fee on that same ₹100 order, it recognizes ₹10 of revenue. Compare who pays, what they buy, and how the business earns revenue across six models.",
                    "assumptions": "The order value and fees are hypothetical, not claims about the named companies’ accounting. Cash-predictability scores are fictional teaching inputs, not probabilities or measured company results.",
                    "link": {
                        "label": "Explore Banking & Finance",
                        "to": "/sectors/banking-finance",
                    },
                },
                "key_terms": [
                    {
                        "term": "Repeat Sales",
                        "definition": "Customers buying the same type of product week after week (like groceries or medicines).",
                    },
                    {
                        "term": "Contract Revenue",
                        "definition": "Money promised under multi-year agreements, common in IT services and manufacturing.",
                    },
                    {
                        "term": "Interest Spread",
                        "definition": "The extra interest a bank charges borrowers compared to what it pays depositors.",
                    },
                ],
                "visual_config": {
                    "models": [
                        {
                            "id": "retail",
                            "name": "Value Supermarket",
                            "whoPays": "Everyday households",
                            "whatSold": "Daily groceries & home goods",
                            "howEarned": "Earns sales on the groceries it sells",
                            "example": "DMart",
                            "stability": 88,
                        },
                        {
                            "id": "qcom",
                            "name": "Quick-Commerce App",
                            "whoPays": "Busy urban shoppers",
                            "whatSold": "10-min grocery delivery",
                            "howEarned": "Can earn delivery fees, platform fees, or a retail margin depending on the arrangement",
                            "example": "Blinkit / Eternal",
                            "stability": 76,
                        },
                        {
                            "id": "auto",
                            "name": "Product Sales (One-Time)",
                            "whoPays": "Car buyers",
                            "whatSold": "Passenger cars & SUVs",
                            "howEarned": "Earns revenue when vehicles are sold to customers or dealers",
                            "example": "Maruti Suzuki",
                            "stability": 62,
                        },
                        {
                            "id": "it",
                            "name": "Multi-Year Contracts",
                            "whoPays": "Global enterprises",
                            "whatSold": "IT, cloud & support services",
                            "howEarned": "Earns fees for delivering contracted services",
                            "example": "TCS",
                            "stability": 89,
                        },
                        {
                            "id": "pharma",
                            "name": "Branded & Specialty Drugs",
                            "whoPays": "Patients & insurers",
                            "whatSold": "Prescribed medicines",
                            "howEarned": "Earns sales on medicines sold through distribution channels",
                            "example": "Sun Pharma",
                            "stability": 83,
                        },
                        {
                            "id": "bank",
                            "name": "Banking Interest Spread",
                            "whoPays": "Loan borrowers",
                            "whatSold": "Home, car & business loans",
                            "howEarned": "Earns interest on loans and other assets and pays interest on funding",
                            "example": "HDFC Bank",
                            "stability": 79,
                        },
                    ]
                },
                "sources": [
                    {
                        "label": "BizSamjho methodology for illustrative examples",
                        "url": "/methodology",
                    }
                ],
                "sort_order": 3,
            },
        ],
    },
    {
        "slug": "money-and-statements",
        "title": "Costs, Profits & Money",
        "description": "Simple, exact math showing how sales turn into profit, break-even volume, balance sheets, and real bank cash.",
        "sort_order": 2,
        "topics": [
            {
                "slug": "revenue-expenses-profit",
                "lesson_number": "04",
                "title": "Revenue & Profit",
                "short_title": "Revenue & Profit",
                "summary": "Change the price, number of orders, and monthly bills to see how quickly profit grows or shrinks — down to the last rupee.",
                "reading_minutes": 4,
                "layout_variant": "lab",
                "visual_key": "revenue-waterfall",
                "what_is_it": "Revenue is recorded when the business delivers what it promised, not necessarily when cash arrives. In this lab, revenue is selling price × fulfilled orders. Profit subtracts the costs recognized for the same period.",
                "why_it_matters": "Giving a small discount or letting grocery wastage creep up can quietly wipe out most of a company’s profit.",
                "how_it_works": [
                    "Start with monthly sales (Average Order Value × Number of Orders).",
                    "Subtract the cost of products sold to find Gross Profit.",
                    "Subtract everyday bills (staff, rent, delivery, ads) to get EBITDA.",
                    "Subtract equipment wear, loan interest, and tax to see Net Profit.",
                ],
                "business_impact": [
                    "In low-margin businesses like groceries, saving just 2% on product costs makes a huge difference to profit.",
                    "Raising sales only helps if costs grow more slowly than sales.",
                ],
                "example_payload": {
                    "sector_tag": "Online Grocery Store · Illustrative Model",
                    "classification": "illustrative",
                    "reporting_period": "Monthly",
                    "currency": "INR (₹ Lakh)",
                    "title": "Follow ₹15 lakh of sales to ₹1,08,750 of net profit",
                    "body": "At 6,000 fulfilled orders × ₹250, recognized revenue is ₹15 lakh. Product cost of ₹9 lakh (60%) leaves ₹6 lakh gross profit. After ₹4 lakh in running expenses, EBITDA is ₹2 lakh. Depreciation and interest leave ₹1.45 lakh before tax; after 25% tax, net profit is ₹1,08,750. Card payments may settle later without changing the P&L.",
                    "assumptions": "Illustrative monthly model with configurable price, orders, product cost %, and fixed monthly expenses; depreciation ₹40k, interest ₹15k, and 25% tax shown separately when PBT > 0.",
                },
                "key_terms": [
                    {
                        "term": "Revenue (Sales)",
                        "definition": "Total money earned from customers before any bills are deducted.",
                    },
                    {
                        "term": "Expenses (Costs)",
                        "definition": "Everything the business spends to buy stock and keep running.",
                    },
                    {
                        "term": "Profit Margin",
                        "definition": "Profit as a percentage of sales — how many rupees stay from every ₹100 sold.",
                    },
                ],
                "visual_config": {
                    "defaultPrice": 250,
                    "defaultUnits": 6000,
                    "defaultCogsPct": 60,
                    "defaultFixedOpex": 400000,
                    "monthlyDep": 40000,
                    "monthlyInterest": 15000,
                    "taxRatePct": 25,
                },
                "sources": [{"label": "Illustrative Monthly Profit Model", "url": "/methodology"}],
                "sort_order": 4,
            },
            {
                "slug": "fixed-vs-variable-costs",
                "lesson_number": "05",
                "title": "Fixed vs. Variable Costs",
                "short_title": "Fixed vs. Variable",
                "summary": "See why a busy dark store or car plant earns strong profits while an empty one loses money every single day.",
                "reading_minutes": 4,
                "layout_variant": "lab",
                "visual_key": "order-volume",
                "what_is_it": "Fixed costs stay roughly the same each month whether you get 100 orders or 5,000 (warehouse rent, permanent staff). Variable costs happen only when an order goes out (bags, delivery fee, extra stock).",
                "why_it_matters": "Contribution per order is the selling price minus variable cost. It first covers fixed costs; above break-even it adds to profit while fixed costs stay in the same band.",
                "how_it_works": [
                    "Each ₹500 grocery order gives ₹100 after paying ₹400 for the groceries and packing/delivery.",
                    "If warehouse rent and staff cost ₹4,00,000/month, the store needs 4,000 orders just to break even.",
                    "At 6,000 orders/month, the extra 2,000 orders generate ₹2,00,000 in operating profit.",
                ],
                "business_impact": [
                    "Expanding too fast with lots of new stores raises fixed rent bills before customer orders catch up.",
                    "Car makers like Maruti Suzuki focus heavily on keeping factory lines busy for the exact same reason.",
                ],
                "example_payload": {
                    "sector_tag": "Grocery Dark Store · Illustrative Break-Even",
                    "classification": "illustrative",
                    "reporting_period": "Monthly (30 days)",
                    "currency": "INR (₹)",
                    "title": "Why every extra order above 4,000 helps so much",
                    "body": "With ₹4,00,000 in monthly fixed bills and ₹100 earned per order after variable costs, order #4,000 brings the business to ₹0 profit/loss. By order #6,000 (200 orders/day), fixed bills are spread thinner and profit climbs to ₹2,00,000/month.",
                    "assumptions": "Illustrative: ₹500 of sales minus ₹400 variable cost gives ₹100 contribution per order. Fixed costs are ₹4 lakh a month within this capacity band; renting another warehouse or adding a full shift would create a step up and raise break-even.",
                    "link": {"label": "Explore Automotive Sector", "to": "/sectors/automotive"},
                },
                "key_terms": [
                    {
                        "term": "Fixed Cost",
                        "definition": "Monthly bills that do not change much with order count, such as rent and full-time salaries.",
                    },
                    {
                        "term": "Variable Cost",
                        "definition": "Costs that go up with every single order, such as product stock, bags, and rider payouts.",
                    },
                    {
                        "term": "Break-Even Point",
                        "definition": "The exact number of orders needed so sales cover all costs with zero loss.",
                    },
                ],
                "visual_config": {
                    "fixedMonthly": 400000,
                    "variablePerUnit": 400,
                    "pricePerUnit": 500,
                    "defaultUnits": 6000,
                },
                "sources": [
                    {
                        "label": "BizSamjho methodology for illustrative examples",
                        "url": "/methodology",
                    }
                ],
                "sort_order": 5,
            },
            {
                "slug": "gross-margin-ebitda",
                "lesson_number": "06",
                "title": "Profit Layers",
                "short_title": "Profit Layers",
                "summary": "Businesses report profit in steps — click each bar to see exactly where ₹100 goes before reaching final Net Profit.",
                "reading_minutes": 4,
                "layout_variant": "lab",
                "visual_key": "profit-waterfall",
                "what_is_it": "Instead of showing one single profit number, companies break profit into steps so you can see where money is being made or lost.",
                "why_it_matters": "Two companies can show the same final profit while hiding very different problems — like rising raw-material costs, heavy spending, or high loan interest.",
                "how_it_works": [
                    "Gross Profit shows what is left after paying directly for the product.",
                    "EBITDA subtracts daily running costs like salaries, rent, and marketing.",
                    "EBIT subtracts gradual wear on buildings and machines (depreciation).",
                    "Net Profit subtracts loan interest and income tax — it is the final amount left.",
                ],
                "business_impact": [
                    "If Gross Profit drops, check supplier costs or discounting.",
                    "If Net Profit drops while EBITDA looks fine, check loans and interest payments.",
                ],
                "example_payload": {
                    "sector_tag": "Illustrative Profit Bridge",
                    "classification": "illustrative",
                    "reporting_period": "Per ₹100 of sales",
                    "currency": "INR",
                    "title": "How ₹100 of sales becomes ₹16.50 of net profit",
                    "body": "Deduct ₹42 of product costs to get ₹58 gross profit, then ₹29 of expenses before depreciation and amortization to get ₹29 EBITDA. Subtract ₹5 of depreciation and amortization for ₹24 EBIT. Subtract ₹2 interest and ₹5.50 income tax for ₹16.50 net profit.",
                    "assumptions": "The ten steps illustrate one business, not grocery or pharma benchmarks. Compare like-for-like margins: EBITDA excludes depreciation and amortization, while EBIT includes them. Product mix, pricing, R&D, and other costs can all affect margins.",
                    "link": {
                        "label": "Compare Pharma Business Models",
                        "to": "/sectors/pharmaceuticals/business-models",
                    },
                },
                "key_terms": [
                    {
                        "term": "Gross Profit",
                        "definition": "Sales left after paying directly for the items sold.",
                    },
                    {
                        "term": "EBITDA",
                        "definition": "Operating earnings before loan interest, taxes, and equipment wear.",
                    },
                    {
                        "term": "Net Profit",
                        "definition": "Final profit left after every bill, loan cost, and tax is paid.",
                    },
                ],
                "visual_config": {
                    "steps": [
                        {
                            "id": "rev",
                            "label": "Revenue",
                            "base": 0,
                            "val": 100,
                            "kind": "total",
                            "explain": "Every ₹100 of sales recognized, whether or not cash is collected.",
                        },
                        {
                            "id": "cogs",
                            "label": "Product Cost",
                            "base": 58,
                            "val": 42,
                            "kind": "cost",
                            "explain": "Direct cost of raw materials, ingredients, and packaging.",
                        },
                        {
                            "id": "gp",
                            "label": "Gross Profit",
                            "base": 0,
                            "val": 58,
                            "kind": "sub",
                            "explain": "Money left after product cost to pay staff, rent, and profits.",
                        },
                        {
                            "id": "opex",
                            "label": "Running Costs",
                            "base": 29,
                            "val": 29,
                            "kind": "cost",
                            "explain": "Salaries, R&D, marketing, offices, and delivery costs.",
                        },
                        {
                            "id": "ebitda",
                            "label": "EBITDA",
                            "base": 0,
                            "val": 29,
                            "kind": "sub",
                            "explain": "Day-to-day operating profit before asset wear, interest, and tax.",
                        },
                        {
                            "id": "dep",
                            "label": "Asset Wear",
                            "base": 24,
                            "val": 5,
                            "kind": "cost",
                            "explain": "Gradual wear on machines, computers, or vehicles (no cash leaves today).",
                        },
                        {
                            "id": "ebit",
                            "label": "EBIT",
                            "base": 0,
                            "val": 24,
                            "kind": "sub",
                            "explain": "Operating profit after counting equipment wear.",
                        },
                        {
                            "id": "int",
                            "label": "Loan Interest",
                            "base": 22,
                            "val": 2,
                            "kind": "cost",
                            "explain": "Interest paid to banks or lenders for borrowed money.",
                        },
                        {
                            "id": "tax",
                            "label": "Income Tax",
                            "base": 16.5,
                            "val": 5.5,
                            "kind": "cost",
                            "explain": "Government tax paid on profit before tax (illustrative 25%).",
                        },
                        {
                            "id": "net",
                            "label": "Net Profit",
                            "base": 0,
                            "val": 16.5,
                            "kind": "total",
                            "explain": "Reported earnings after expenses, interest, and tax, not available cash.",
                        },
                    ]
                },
                "sources": [
                    {
                        "label": "BizSamjho methodology for illustrative examples",
                        "url": "/methodology",
                    }
                ],
                "sort_order": 6,
            },
            {
                "slug": "assets-liabilities-equity",
                "lesson_number": "07",
                "title": "Balance Sheet",
                "short_title": "Balance Sheet",
                "summary": "A snapshot of what a business owns and who paid for it — compare a bank, carmaker, supermarket, and software firm.",
                "reading_minutes": 4,
                "layout_variant": "compare",
                "visual_key": "balance-builder",
                "what_is_it": "A balance sheet shows two things that always match: Assets (what the business owns) and Funding (Liabilities owed to others + Equity owned by shareholders).",
                "why_it_matters": "A company can make good profits this year and still face trouble if it owes too much money soon.",
                "how_it_works": [
                    "On the left: Cash, unsold stock, customer bills to collect, stores, and factories.",
                    "On the right: Money owed to suppliers or banks (Liabilities) plus owners’ money (Equity).",
                    "Both sides always add up to the exact same amount.",
                ],
                "business_impact": [
                    "A bank naturally holds huge liabilities because customer deposits fund its loans.",
                    "A software firm like TCS stays light on physical gear and keeps lots of cash.",
                ],
                "example_payload": {
                    "sector_tag": "Illustrative Balance Sheet Mix",
                    "classification": "illustrative",
                    "reporting_period": "At one point in time",
                    "currency": "INR per ₹100 of assets",
                    "title": "Why a bank’s balance sheet looks different from a shop",
                    "body": "In the normalized bank model, loans account for ₹67 of every ₹100 of assets and deposits provide ₹69 of every ₹100 of funding. In the shop model, shelf stock accounts for ₹42 of every ₹100 of assets. Every preset has ₹100 of assets and ₹100 of liabilities plus equity.",
                    "assumptions": "These normalized ₹100 bars are simplified examples, not actual company balance sheets or industry averages.",
                    "link": {
                        "label": "Explore Banking & Finance",
                        "to": "/sectors/banking-finance",
                    },
                },
                "key_terms": [
                    {
                        "term": "Assets",
                        "definition": "What a business owns — cash, unsold groceries, buildings, machines, or loans given.",
                    },
                    {
                        "term": "Liabilities",
                        "definition": "What a business owes — unpaid supplier bills, bank loans, or customer deposits.",
                    },
                    {
                        "term": "Equity",
                        "definition": "What truly belongs to the owners if every debt were paid off.",
                    },
                ],
                "visual_config": {
                    "presets": {
                        "bank": {
                            "label": "Bank (HDFC style)",
                            "summary": "Customer loans are the biggest asset; customer deposits fund most of it.",
                            "assets": [
                                {
                                    "label": "Cash & Govt Bonds",
                                    "val": 27,
                                    "color": "var(--chart-2)",
                                },
                                {"label": "Loans Given", "val": 67, "color": "var(--chart-3)"},
                                {"label": "Branches & Tech", "val": 6, "color": "var(--chart-5)"},
                            ],
                            "funding": [
                                {
                                    "label": "Customer Deposits",
                                    "val": 69,
                                    "color": "var(--chart-4)",
                                },
                                {"label": "Other Borrowings", "val": 18, "color": "var(--chart-3)"},
                                {"label": "Owners' Equity", "val": 13, "color": "var(--chart-1)"},
                            ],
                        },
                        "retailer": {
                            "label": "Grocery / DMart style",
                            "summary": "Stores and shelf stock are key assets; supplier credit helps pay for stock.",
                            "assets": [
                                {"label": "Cash", "val": 16, "color": "var(--chart-2)"},
                                {"label": "Shelf Stock", "val": 42, "color": "var(--chart-3)"},
                                {"label": "Stores & Racks", "val": 42, "color": "var(--chart-5)"},
                            ],
                            "funding": [
                                {
                                    "label": "Supplier Bills & Debt",
                                    "val": 54,
                                    "color": "var(--chart-4)",
                                },
                                {"label": "Owners' Equity", "val": 46, "color": "var(--chart-1)"},
                            ],
                        },
                        "factory": {
                            "label": "Carmaker (Maruti style)",
                            "summary": "Large factories and equipment dominate, backed by strong owner equity.",
                            "assets": [
                                {"label": "Cash & Liquid", "val": 20, "color": "var(--chart-2)"},
                                {"label": "Stock & Bills", "val": 24, "color": "var(--chart-3)"},
                                {
                                    "label": "Plants & Machines",
                                    "val": 56,
                                    "color": "var(--chart-5)",
                                },
                            ],
                            "funding": [
                                {"label": "Bills & Debt", "val": 36, "color": "var(--chart-4)"},
                                {"label": "Owners' Equity", "val": 64, "color": "var(--chart-1)"},
                            ],
                        },
                        "software": {
                            "label": "IT Firm (TCS style)",
                            "summary": "Very few factories — mostly cash, client bills due, and strong equity.",
                            "assets": [
                                {"label": "Cash & Liquid", "val": 52, "color": "var(--chart-2)"},
                                {
                                    "label": "Unpaid Client Bills",
                                    "val": 26,
                                    "color": "var(--chart-3)",
                                },
                                {
                                    "label": "Offices & Laptops",
                                    "val": 22,
                                    "color": "var(--chart-5)",
                                },
                            ],
                            "funding": [
                                {"label": "Bills & Leases", "val": 28, "color": "var(--chart-4)"},
                                {"label": "Owners' Equity", "val": 72, "color": "var(--chart-1)"},
                            ],
                        },
                    }
                },
                "sources": [
                    {
                        "label": "BizSamjho methodology for illustrative examples",
                        "url": "/methodology",
                    }
                ],
                "sort_order": 7,
            },
            {
                "slug": "working-capital",
                "lesson_number": "08",
                "title": "Cash Flow",
                "short_title": "Cash Flow",
                "summary": "Profit on paper is not the same as cash in the bank — move the sliders to see how slow payments squeeze a growing company.",
                "reading_minutes": 4,
                "layout_variant": "stage",
                "visual_key": "cash-cycle",
                "what_is_it": "Cash flow tracks when money moves. Here, operating working capital means inventory plus trade receivables minus trade payables. Stock and unpaid invoices tie up cash, while supplier credit helps fund them.",
                "why_it_matters": "A business can look profitable and still run out of cash to pay salaries if customers take months to pay while suppliers want money now.",
                "how_it_works": [
                    "First, the business pays money to buy stock (inventory).",
                    "Next, orders ship out and bills are sent — sales are counted even if cash has not arrived.",
                    "When customers finally pay, cash comes back into the bank account.",
                    "Longer supplier credit gives the business extra breathing room.",
                ],
                "business_impact": [
                    "Online grocers collect cash almost immediately at checkout, keeping cash moving fast.",
                    "B2B suppliers who wait 60–90 days for corporate buyers need big bank buffers.",
                ],
                "example_payload": {
                    "sector_tag": "₹30L/mo Sales · Online Grocery vs. B2B",
                    "classification": "illustrative",
                    "reporting_period": "30-day rolling estimate",
                    "currency": "INR (₹)",
                    "title": "Why waiting for payment hurts so much",
                    "body": "Inventory held 15 days, customers paying in 2 days, and suppliers granting 20 days of credit give a cash cycle of −3 days. The shop collects three days before paying suppliers. If customers instead pay in 60 days, the cycle is 55 days; at ₹1 lakh of daily sales, the lab’s simplified estimate is ₹55 lakh tied up.",
                    "assumptions": "Daily sales × cash-cycle days is only a rough teaching estimate. Use daily sales for receivables, daily cost of goods sold for inventory, and daily credit purchases for payables (often approximated by cost of goods sold). A negative cycle is a timing advantage, not negative cash locked.",
                },
                "key_terms": [
                    {
                        "term": "Cash Conversion Cycle",
                        "definition": "Stock days + Customer wait days − Supplier credit days.",
                    },
                    {
                        "term": "Inventory (Stock)",
                        "definition": "Products bought and waiting in the warehouse to be sold.",
                    },
                    {
                        "term": "Receivables",
                        "definition": "Money customers owe for goods they already received.",
                    },
                ],
                "visual_config": {
                    "monthlySales": 3000000,
                    "defaultInvDays": 15,
                    "defaultRecDays": 2,
                    "defaultPayDays": 20,
                },
                "sources": [
                    {"label": "Illustrative Working Capital Simulator", "url": "/methodology"}
                ],
                "sort_order": 8,
            },
        ],
    },
    {
        "slug": "markets-and-competition",
        "title": "Markets & Strategy",
        "description": "How demand, new competitors, and company size shape real prices and profit margins.",
        "sort_order": 3,
        "topics": [
            {
                "slug": "demand-supply-pricing",
                "lesson_number": "09",
                "title": "Demand & Supply",
                "short_title": "Demand & Supply",
                "summary": "Simulate summer power peaks, oil shortages, and new paint competitors to see how equilibrium prices change.",
                "reading_minutes": 4,
                "layout_variant": "market",
                "visual_key": "demand-supply-lab",
                "what_is_it": "Demand shows what buyers would buy at different prices; supply shows what sellers would offer. A change in the product’s own price moves along a curve. A change in tastes, input costs, or capacity can shift a curve.",
                "why_it_matters": "Even a strong, popular brand can see profits drop when new competitors flood the market with extra supply and discounts.",
                "how_it_works": [
                    "High demand + limited supply (like peak summer electricity) pushes prices up.",
                    "Extra supply (like new competitors opening big factories) pushes prices down.",
                    "Smart investors watch whether an industry is adding too much capacity too quickly.",
                ],
                "business_impact": [
                    "New production capacity can put pressure on selling prices if demand does not rise at the same pace.",
                    "Companies with scarce products or strong brands hold prices better.",
                ],
                "example_payload": {
                    "sector_tag": "Illustrative Paint Market",
                    "classification": "illustrative",
                    "reporting_period": "Before and after new capacity",
                    "currency": "INR per unit",
                    "title": "What changes when new paint makers enter?",
                    "body": "If new factories increase the amount of paint available at every price, the supply curve shifts right. With demand unchanged, the new equilibrium has a lower price and higher quantity. Buyers purchasing more at that lower price move along the original demand curve; the demand curve itself does not shift.",
                    "assumptions": "The model illustrates possible outcomes; it does not measure historical prices or explain any company’s reported results.",
                    "link": {"label": "Explore Energy & Power", "to": "/sectors/energy-power"},
                },
                "key_terms": [
                    {
                        "term": "Market Price",
                        "definition": "The price where what buyers want matches what sellers are willing to offer.",
                    },
                    {
                        "term": "Oversupply",
                        "definition": "More product available than buyers need, leading to heavy discounts.",
                    },
                    {
                        "term": "Pricing Power",
                        "definition": "Being able to keep prices steady or raise them without losing too many customers.",
                    },
                ],
                "visual_config": {
                    "scenarios": [
                        {
                            "id": "normal",
                            "label": "Balanced Market",
                            "demand": 0,
                            "supply": 0,
                            "story": "Buyers and sellers match comfortably; prices stay steady.",
                        },
                        {
                            "id": "power",
                            "label": "Summer AC Demand",
                            "demand": 28,
                            "supply": -5,
                            "story": "Peak heat pushes electricity use up while supply is tight — spot prices rise.",
                        },
                        {
                            "id": "crude",
                            "label": "Oil Supply Cut",
                            "demand": 5,
                            "supply": -25,
                            "story": "Less crude oil raises fuel, plastic, and paint raw-material prices.",
                        },
                        {
                            "id": "paints",
                            "label": "New Paint Competitors",
                            "demand": 0,
                            "supply": 28,
                            "story": "New brands add capacity. With demand unchanged, the model shows a lower selling price.",
                        },
                        {
                            "id": "pharma",
                            "label": "Flu Season Surge",
                            "demand": 22,
                            "supply": 2,
                            "story": "More prescriptions lift sales quickly across ready medicine suppliers.",
                        },
                    ]
                },
                "sources": [
                    {
                        "label": "BizSamjho methodology for illustrative examples",
                        "url": "/methodology",
                    }
                ],
                "sort_order": 9,
            },
            {
                "slug": "demand-supply-barriers",
                "lesson_number": "10",
                "title": "Scale & Competition",
                "short_title": "Scale & Competition",
                "summary": "Compare a small local store against a large national chain across every ₹100 sold — see why big companies earn more margin.",
                "reading_minutes": 4,
                "layout_variant": "compare",
                "visual_key": "scale-duel",
                "what_is_it": "Scale can lower cost per order through bulk buying, fuller trucks, or spreading fixed costs over more sales. It only helps if there is enough demand to use the extra capacity.",
                "why_it_matters": "That cost gap lets market leaders sell at prices where smaller rivals barely make any money.",
                "how_it_works": [
                    "Bulk buying gives large chains big supplier discounts.",
                    "Automated warehouses and full delivery trucks cost less per order.",
                    "Large brands also spread ad costs across millions of customers.",
                ],
                "business_impact": [
                    "If anyone can start the same business easily, profits stay thin because new rivals keep showing up.",
                    "Big chains like DMart and Reliance Retail protect their lead through store scale and low costs.",
                ],
                "example_payload": {
                    "sector_tag": "Small Store vs. Big Chain · ₹100 Comparison",
                    "classification": "illustrative",
                    "reporting_period": "Per ₹100 sold",
                    "currency": "INR (₹)",
                    "title": "Why selling at the exact same price gives ₹7 vs. ₹31",
                    "body": "Each seller’s five entries add to ₹100. Small shop: ₹54 stock + ₹20 operations + ₹11 delivery + ₹8 ads/admin + ₹7 operating profit. Large chain: ₹40 stock + ₹14 operations + ₹7 delivery + ₹8 ads/admin + ₹31 operating profit.",
                    "assumptions": "This comparison assumes the chain uses enough capacity to achieve the costs shown. An underused warehouse could raise cost per order; ₹31 is not a prediction.",
                },
                "key_terms": [
                    {
                        "term": "Economies of Scale",
                        "definition": "Paying less per item simply because you buy and sell much larger volumes.",
                    },
                    {
                        "term": "Market Share",
                        "definition": "The slice of total industry sales that one company wins.",
                    },
                    {
                        "term": "Entry Barrier",
                        "definition": "High costs, licences, or strong customer trust that make it hard for newcomers to compete.",
                    },
                ],
                "visual_config": {
                    "bars": [
                        {
                            "factor": "Buying Stock",
                            "small": 54,
                            "large": 40,
                            "note": "Bulk buying cuts supplier cost.",
                        },
                        {
                            "factor": "Running Ops",
                            "small": 20,
                            "large": 14,
                            "note": "Busy teams & automation lower cost per order.",
                        },
                        {
                            "factor": "Delivery / Freight",
                            "small": 11,
                            "large": 7,
                            "note": "Full trucks cost less per box.",
                        },
                        {
                            "factor": "Ads & Admin",
                            "small": 8,
                            "large": 8,
                            "note": "Same % spend reaches far more buyers.",
                        },
                        {
                            "factor": "Operating Profit",
                            "small": 7,
                            "large": 31,
                            "note": "What stays from ₹100: ₹7 vs. ₹31.",
                        },
                    ]
                },
                "sources": [{"label": "Illustrative ₹100 Scale Comparison", "url": "/methodology"}],
                "sort_order": 10,
            },
        ],
    },
    {
        "slug": "trade-and-capital",
        "title": "Trade, Capital & Returns",
        "description": "Global buying and selling, building vs. running costs, and checking if invested money earns enough back.",
        "sort_order": 4,
        "topics": [
            {
                "slug": "imports-exports-supply-chains",
                "lesson_number": "11",
                "title": "Global Trade",
                "short_title": "Global Trade",
                "summary": "See what India buys from abroad and sells to the world — and how currency moves or import taxes affect company profits.",
                "reading_minutes": 4,
                "layout_variant": "stage",
                "visual_key": "global-world-map",
                "what_is_it": "Companies often buy raw materials or parts from other countries (imports), build or finish products at home, and sell them overseas (exports).",
                "why_it_matters": "A border tax, shipping delay, or jump in the US dollar rate can change a company’s profits quickly — even if nothing changed inside its own offices.",
                "how_it_works": [
                    "India buys crude oil from suppliers in the Middle East and imports some electronics and active pharmaceutical ingredients (APIs) from China.",
                    "Indian companies turn those inputs or skilled talent into finished medicines, cars, and software.",
                    "Exports bring in dollars and euros — helping when the rupee gets weaker.",
                ],
                "business_impact": [
                    "A weaker rupee can raise rupee revenue from foreign sales and raise import costs. Contracts, imported inputs, and hedging affect the net result.",
                    "Buying from more than one country reduces the shock if one supplier gets blocked.",
                ],
                "example_payload": {
                    "sector_tag": "Illustrative India Trade Corridors",
                    "classification": "illustrative",
                    "reporting_period": "Illustrative scenarios",
                    "currency": "Not applicable",
                    "title": "Oil and pharmaceutical inputs follow different routes",
                    "body": "The map traces crude oil from the Middle East and pharmaceutical ingredients from China into India, and goods and services from India to overseas customers. China’s API import share means the value of India’s imports from China divided by the value of India’s imports from all countries in the same API category and period. It does not measure the share of all APIs India uses; domestic production is not in the denominator.",
                    "assumptions": "The map is schematic. No trade share is shown without a dated trade table with a defined product scope. FX and tariff effects depend on pricing terms, input mix, and hedging.",
                    "link": {
                        "label": "See Pharma Global Supply Map",
                        "to": "/sectors/pharmaceuticals#pharma-global",
                    },
                },
                "key_terms": [
                    {
                        "term": "Import",
                        "definition": "Buying fuel, raw materials, or finished goods from another country.",
                    },
                    {
                        "term": "Export",
                        "definition": "Selling domestically made goods or services to foreign buyers.",
                    },
                    {
                        "term": "Tariff",
                        "definition": "An extra tax a government charges on imported goods.",
                    },
                ],
                "visual_config": {
                    "corridors": [
                        {
                            "id": "china",
                            "label": "China",
                            "type": "import",
                            "goods": "Active pharmaceutical ingredients, electronics, and solar components",
                            "x": 510,
                            "y": 135,
                        },
                        {
                            "id": "gulf",
                            "label": "Middle East",
                            "type": "import",
                            "goods": "Crude oil & gas",
                            "x": 365,
                            "y": 175,
                        },
                        {
                            "id": "eu",
                            "label": "Europe",
                            "type": "export",
                            "goods": "Medicines, IT services, auto parts",
                            "x": 325,
                            "y": 95,
                        },
                        {
                            "id": "us",
                            "label": "United States",
                            "type": "export",
                            "goods": "Medicines and IT services",
                            "x": 145,
                            "y": 118,
                        },
                        {
                            "id": "africa",
                            "label": "Africa / LatAm",
                            "type": "export",
                            "goods": "Vaccines, medicines & vehicles",
                            "x": 355,
                            "y": 248,
                        },
                    ],
                    "hub": {"label": "India Hub", "x": 452, "y": 182},
                },
                "sources": [
                    {
                        "label": "BizSamjho methodology for illustrative examples",
                        "url": "/methodology",
                    }
                ],
                "sort_order": 11,
            },
            {
                "slug": "capex-vs-opex",
                "lesson_number": "12",
                "title": "CAPEX vs. OPEX",
                "short_title": "CAPEX vs. OPEX",
                "summary": "Know the difference between spending once to build a warehouse or factory (CAPEX) and paying monthly bills to keep it open (OPEX).",
                "reading_minutes": 4,
                "layout_variant": "compare",
                "visual_key": "capex-opex-lab",
                "what_is_it": "CAPEX (Capital Expenditure) is big upfront spending on things that last years — like warehouse racks, delivery vans, or factories. OPEX (Operating Expenditure) is everyday spending — like salaries, rent, and power.",
                "why_it_matters": "A company opening lots of new stores or factories spends huge cash upfront. That cash leaves today, even though accounting spreads the cost across future years.",
                "how_it_works": [
                    "In Year 1, spending ₹100 Cr to build a plant takes ₹100 Cr out of the bank immediately.",
                    "Instead of calling that a ₹100 Cr loss in Year 1, accounting counts ₹10 Cr/year wear over 10 years.",
                    "Meanwhile, ongoing OPEX (₹42–50 Cr/year) counts as a cost every single year.",
                ],
                "business_impact": [
                    "Look at both Profit AND cash left after CAPEX (Free Cash Flow) when judging fast-growing companies.",
                    "Spending big on expansion only pays off if customer demand fills the new capacity.",
                ],
                "example_payload": {
                    "sector_tag": "₹100 Cr Expansion Plan · Illustrative 5-Yr View",
                    "classification": "illustrative",
                    "reporting_period": "5-year view",
                    "currency": "INR Crore",
                    "title": "Setting up the warehouse vs. running it every day",
                    "body": "In Year 1 the warehouse pays ₹100 crore of CAPEX and incurs ₹42 crore of OPEX. The ₹10 crore depreciation charge reduces accounting profit but is not another cash payment. If the operating bills are paid in full in Year 1, those two categories total ₹142 crore of cash outflow, not ₹152 crore.",
                    "assumptions": "All bars are in ₹ crore. The ₹100 crore build cost is depreciated straight-line over ten years with no assumed residual value. Later upkeep purchases add ₹0.60–0.80 crore to annual depreciation in this model.",
                },
                "key_terms": [
                    {
                        "term": "CAPEX",
                        "definition": "Upfront spending on long-lasting assets like stores, warehouses, machines, or plants.",
                    },
                    {
                        "term": "OPEX",
                        "definition": "Day-to-day running costs like staff wages, electricity, rent, and deliveries.",
                    },
                    {
                        "term": "Free Cash Flow",
                        "definition": "Cash left over after paying both everyday bills and CAPEX.",
                    },
                ],
                "visual_config": {
                    "years": [
                        {"year": "Yr 1", "capex": 100, "opex": 42, "depreciation": 10},
                        {"year": "Yr 2", "capex": 6, "opex": 44, "depreciation": 10.6},
                        {"year": "Yr 3", "capex": 7, "opex": 46, "depreciation": 11.3},
                        {"year": "Yr 4", "capex": 8, "opex": 48, "depreciation": 12.1},
                        {"year": "Yr 5", "capex": 6, "opex": 50, "depreciation": 12.7},
                    ]
                },
                "sources": [
                    {"label": "Standard Depreciation & CAPEX Framework", "url": "/methodology"}
                ],
                "sort_order": 12,
            },
            {
                "slug": "margins-profitability-roi",
                "lesson_number": "13",
                "title": "Margins & ROI",
                "short_title": "Margins & ROI",
                "summary": "A low-margin grocery chain can earn just as much return on invested money as a high-margin factory — see how speed makes the difference.",
                "reading_minutes": 4,
                "layout_variant": "lab",
                "visual_key": "margins-roi-duel",
                "what_is_it": "Operating margin here means EBIT divided by sales. Multiply it by sales divided by average capital employed to find ROCE (EBIT divided by that same average capital employed). ROI is a broader measure and must specify the gain and investment used.",
                "why_it_matters": "A 25% margin sounds great — unless you had to spend huge money on buildings and slow stock just to get small yearly sales.",
                "how_it_works": [
                    "ROCE = EBIT margin × capital employed turnover when both ratios use the same sales figure and accounting period.",
                    "A supermarket with a 4% EBIT margin and sales 4.2 times average capital employed earns 16.8% ROCE.",
                    "A factory with a 22% EBIT margin and sales 0.8 times average capital employed earns 17.6% ROCE.",
                ],
                "business_impact": [
                    "To judge reinvestment, compare expected returns and capital costs on a consistent basis and consider the risk of those returns.",
                    "Banks are judged by RoA and RoE instead, because deposits and loans are their everyday product.",
                ],
                "example_payload": {
                    "sector_tag": "Illustrative Return on Capital",
                    "classification": "illustrative",
                    "reporting_period": "Annual example",
                    "currency": "Percent (%) and turnover multiples (×)",
                    "title": "Different margins can produce similar returns",
                    "body": "A hypothetical grocer with a 4% EBIT margin and sales of 4.2× average capital employed earns 16.8% ROCE. A factory with a 22% EBIT margin and 0.8× capital turnover earns 17.6%. Banks use different measures: return on assets (net income ÷ average total assets) and return on equity (net income ÷ average equity).",
                    "assumptions": "The grocery, factory, and IT services presets are hypothetical. Compare reporting periods, sectors, and accounting definitions before drawing conclusions from reported returns.",
                },
                "key_terms": [
                    {
                        "term": "ROCE",
                        "definition": "EBIT divided by average capital employed; this is one specific measure of returns, not a synonym for ROI.",
                    },
                    {
                        "term": "ROI",
                        "definition": "A gain relative to an investment. To interpret it, ask which gain and investment the calculation uses.",
                    },
                    {
                        "term": "Capital Employed Turnover",
                        "definition": "Annual sales divided by average capital employed. Unlike asset turnover, its denominator is not total assets.",
                    },
                    {
                        "term": "RoA / RoE (Banks)",
                        "definition": "Return on Assets and Return on Equity — the main return checks used for banks.",
                    },
                ],
                "visual_config": {
                    "benchmarks": [
                        {
                            "id": "supermarket",
                            "name": "Grocery Chain (Illust.)",
                            "margin": 4,
                            "turnover": 4.2,
                        },
                        {
                            "id": "factory",
                            "name": "Specialty Mfg. (Illust.)",
                            "margin": 22,
                            "turnover": 0.8,
                        },
                        {
                            "id": "it",
                            "name": "IT Services (Illust.)",
                            "margin": 24,
                            "turnover": 1.6,
                        },
                    ],
                    "bankNote": "Bank ROA (net income ÷ average assets) and ROE (net income ÷ average equity) are separate from this ROCE model.",
                },
                "sources": [
                    {
                        "label": "BizSamjho methodology for illustrative examples",
                        "url": "/methodology",
                    }
                ],
                "sort_order": 13,
            },
        ],
    },
]


def public_visual_config(config: dict[str, object] | None) -> dict[str, object]:
    return {key: value for key, value in (config or {}).items() if key != _SEED_VERSION_KEY}


def _seed_version(topic: LearningTopicRecord) -> int:
    version = (topic.visual_config or {}).get(_SEED_VERSION_KEY)
    return version if type(version) is int else 0


def sync_learning_seed(db: Session) -> None:
    """Upsert the curated slugs in place when their stored seed version is older."""
    modules = {
        module.slug: module
        for module in db.scalars(
            select(LearningModuleRecord)
            .where(LearningModuleRecord.track_slug == TRACK_SLUG)
            .order_by(LearningModuleRecord.id)
            .with_for_update()
        )
    }
    topics = {topic.slug: topic for module in modules.values() for topic in module.topics}
    changed = False
    for module_data in MODULES_DATA:
        module_slug = str(module_data["slug"])
        module = modules.get(module_slug)
        if module is None:
            module = LearningModuleRecord(
                track_slug=TRACK_SLUG,
                slug=module_slug,
                title=str(module_data["title"]),
                description=str(module_data["description"]),
                sort_order=cast(int, module_data["sort_order"]),
            )
            db.add(module)
            changed = True

        updated = False
        newer = False
        for topic_data in cast(list[dict[str, object]], module_data["topics"]):
            slug = str(topic_data["slug"])
            topic = topics.get(slug)
            version = _seed_version(topic) if topic is not None else 0
            if version >= LEARNING_SEED_VERSION:
                newer |= version > LEARNING_SEED_VERSION
                continue
            if topic is None:
                topic = LearningTopicRecord(slug=slug)
                db.add(topic)
            topic.module = module
            for key, value in topic_data.items():
                if key not in {"slug", "visual_config"}:
                    setattr(topic, key, value)
            # Keep the version with its seed data without requiring new schema on existing stores.
            topic.visual_config = {
                **cast(dict[str, object], topic_data["visual_config"]),
                _SEED_VERSION_KEY: LEARNING_SEED_VERSION,
            }
            updated = True

        if updated and not newer:
            module.title = str(module_data["title"])
            module.description = str(module_data["description"])
            module.sort_order = cast(int, module_data["sort_order"])
        changed |= updated

    if changed:
        db.commit()


def build_learning_snapshot(track_slug: str = TRACK_SLUG) -> list[dict[str, object]]:
    """Return fast in-memory snapshot if DB tables are not yet initialized."""
    if track_slug != TRACK_SLUG:
        return []
    return MODULES_DATA
