# ruff: noqa: E501
"""Idempotent seed & snapshot builder for 13 plain-language Business Fundamentals lessons.

All actual Indian company figures are sourced from FY25/FY26 consolidated filings and
clearly distinguished from illustrative business simulations.
"""

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.models import LearningModuleRecord, LearningTopicRecord

TRACK_SLUG = "business-fundamentals"
VERIFIED_DATE = "2026-12-31"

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
                "what_is_it": "A business buys products or supplies, offers them in a way customers find useful, collects money from sales, pays all its costs, and keeps what is left as profit.",
                "why_it_matters": "Lots of orders do not automatically mean a healthy business. What really matters is how much money stays after paying for groceries, staff, warehouses, and deliveries.",
                "how_it_works": [
                    "Buy Products — The business spends money to buy groceries from suppliers. Unsold stock stays in the warehouse for future sales.",
                    "Store & Prepare — Groceries are stored safely and packed quickly once a customer places an order.",
                    "Sell & Receive Payment — Customers place orders on the app and pay by UPI, card, or cash on delivery.",
                    "Orders, sales, and cash collection do not always happen at the same moment — for example, a payment gateway may transfer today’s card payments tomorrow.",
                ],
                "business_impact": [
                    "In this example, ₹30 lakh in monthly sales minus ₹24 lakh for groceries leaves ₹6 lakh before running costs.",
                    "After ₹4 lakh for staff, warehouse, and deliveries, ₹2 lakh stays as operating profit (6.67% margin — ₹6.67 kept from every ₹100 sold).",
                ],
                "example_payload": {
                    "sector_tag": "Online Grocery · Illustrative Monthly Model",
                    "classification": "illustrative",
                    "reporting_period": "Monthly operating view",
                    "currency": "INR (₹ Lakh)",
                    "verified_date": VERIFIED_DATE,
                    "title": "How ₹30 lakh in monthly sales turns into ₹2 lakh profit",
                    "body": "Out of ₹30 lakh in customer sales, ₹24 lakh goes toward the groceries actually sold (not unsold stock sitting on shelves). After paying ₹4 lakh for employees, warehouse rent, delivery partners, and app costs, the business keeps ₹2 lakh — a 6.67% operating profit margin. Big equipment purchases (like racks or chillers) and depreciation are kept separate from these monthly operating costs.",
                    "assumptions": "Illustrative online grocery simulation only (not actual company data): Sales ₹30L, Cost of groceries sold ₹24L (80%), Operating costs ₹4L (13.33%), Operating profit ₹2L (6.67%). Excludes upfront equipment CAPEX, depreciation, interest, and income tax.",
                    "link": {"label": "Explore Real Retail & Consumer Sectors", "to": "/sectors"},
                },
                "key_terms": [
                    {"term": "Cost of Goods Sold", "definition": "What the business paid for the groceries that were actually sold this month."},
                    {"term": "Operating Costs", "definition": "Everyday bills to run the business — salaries, warehouse rent, power, and deliveries."},
                    {"term": "Operating Margin", "definition": "Operating profit divided by sales. Here, ₹2L ÷ ₹30L = 6.67% (₹6.67 kept per ₹100 sold)."},
                ],
                "visual_config": {
                    "defaultSalesLakh": 30,
                    "defaultGoodsCostLakh": 24,
                    "defaultOpexLakh": 4,
                    "steps": [
                        {"id": "buy", "label": "Buy Products", "amount": "Stock In", "note": "The business buys vegetables, milk, and packaged food from suppliers. Any unsold stock stays available for future orders."},
                        {"id": "store", "label": "Store & Prepare", "amount": "Warehouse", "note": "Groceries are stored on racks and packed into bags as soon as a customer order comes in."},
                        {"id": "sell", "label": "Sell Products", "amount": "₹30L sales", "note": "Customers pick groceries in the app and place orders throughout the month."},
                        {"id": "pay", "label": "Receive Payment", "amount": "Cash / UPI", "note": "Customers pay online or on delivery. Sometimes bank settlement arrives a day or two after the order."},
                        {"id": "costs", "label": "Pay Business Costs", "amount": "−₹28L total", "note": "₹24 lakh pays for the groceries sold, plus ₹4 lakh pays staff, warehouse rent, delivery partners, and upkeep."},
                        {"id": "profit", "label": "Keep the Profit", "amount": "₹2L (6.67%)", "note": "₹2 lakh is left as operating profit — ₹6.67 earned from every ₹100 of groceries sold."},
                    ],
                },
                "sources": [
                    {"label": "Illustrative Online Grocery Simulation (Assumptions disclosed)", "url": "/methodology"},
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
                    "Customer payments move backward — each business keeps its share to cover costs and profit.",
                    "Companies that buy directly from producers (like DMart) skip middle layers and keep prices lower for shoppers.",
                ],
                "business_impact": [
                    "Depending on just one supplier is risky if they run out of stock or raise prices.",
                    "Faster warehouses mean fresher vegetables, fewer wasted items, and lower delivery bills.",
                ],
                "example_payload": {
                    "sector_tag": "DMart & Quick Commerce · FY25 Context",
                    "classification": "actual",
                    "reporting_period": "FY25 (ended 31 Mar 2025)",
                    "currency": "INR Crore",
                    "verified_date": VERIFIED_DATE,
                    "title": "Real Indian retail chains doing this at massive scale",
                    "body": "DMart (Avenue Supermarts) reported ₹57,790 Cr in standalone FY25 revenue with ₹4,543 Cr EBITDA and ₹2,927 Cr net profit by keeping its supply chain lean and buying in huge bulk. Meanwhile, Blinkit (owned by Eternal) ran 1,301 dark stores and 5.2 million sq. ft. of warehouse space in FY25 to deliver groceries in minutes.",
                    "assumptions": "The ₹100 split in the diagram is an illustrative grocery example. DMart and Blinkit FY25 numbers are actual reported results.",
                    "link": {"label": "Explore How Pharma Uses Supply Chains", "to": "/sectors/pharmaceuticals"},
                },
                "key_terms": [
                    {"term": "Supplier (Upstream)", "definition": "Companies that provide raw materials, farm produce, or packaged goods before they reach the store."},
                    {"term": "Distributor", "definition": "Partners who store large quantities and deliver them to local shops and warehouses."},
                    {"term": "Retailer (Downstream)", "definition": "The physical store or app where everyday customers actually buy the product."},
                ],
                "visual_config": {
                    "nodes": [
                        {"id": "supplier", "title": "Farmers & Mills", "sub": "Raw Produce & Grain", "share": "₹24", "role": "Grow vegetables, milk, wheat, and spices — affected by weather and harvest sizes."},
                        {"id": "factory", "title": "Packaged Brands", "sub": "Processing & Packs", "share": "₹32", "role": "Turn raw ingredients into trusted packaged items you recognize on shelves."},
                        {"id": "warehouse", "title": "Distributors & Hubs", "sub": "Warehouses & Trucks", "share": "₹12", "role": "Sort bulk shipments and move them quickly to local city warehouses."},
                        {"id": "retail", "title": "Store or App", "sub": "DMart / Blinkit", "share": "₹32", "role": "Pack orders, run checkout, and deliver groceries right to customers."},
                        {"id": "customer", "title": "Customers", "sub": "Households", "share": "Pays ₹100", "role": "Your ₹100 payment pays every business in this chain."},
                    ]
                },
                "sources": [
                    {"label": "Avenue Supermarts (DMart) FY25 Results", "url": "https://www.dmartindia.com/"},
                    {"label": "Eternal (Blinkit) FY25 Disclosures", "url": "https://www.eternal.com/"},
                ],
                "sort_order": 2,
            },
            {
                "slug": "business-models-revenue",
                "lesson_number": "03",
                "title": "Business Models",
                "short_title": "Business Models",
                "summary": "Compare how real Indian companies make money — from low-price supermarkets and quick-delivery apps to banks, carmakers, and software firms.",
                "reading_minutes": 5,
                "layout_variant": "compare",
                "visual_key": "business-models",
                "what_is_it": "A business model is simply the plan for who pays the company, what they get in return, and how often they come back to buy again.",
                "why_it_matters": "Companies that earn steady repeat sales (like groceries or long-term IT contracts) are usually more predictable than companies that rely on big one-time purchases.",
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
                    "sector_tag": "5 Real Indian Companies · FY25 Reported",
                    "classification": "actual",
                    "reporting_period": "FY25 (ended 31 Mar 2025)",
                    "currency": "INR Crore / USD Billion",
                    "verified_date": VERIFIED_DATE,
                    "title": "Different ways big businesses actually earn money",
                    "body": "DMart (₹57,790 Cr rev, ₹2,927 Cr PAT), Blinkit (₹28,273 Cr GOV, ₹5,206 Cr rev), Maruti Suzuki (₹1,52,913 Cr rev), TCS (₹2,55,324 Cr rev, 24.3% operating margin), Sun Pharma (₹52,041 Cr rev), and HDFC Bank (₹67,347 Cr PAT) all succeed using completely different ways of charging customers.",
                    "assumptions": "Company numbers are actual FY25 reported figures. The marketplace card and predictability bars are illustrative comparisons.",
                    "link": {"label": "Explore Banking & Finance", "to": "/sectors/banking-finance"},
                },
                "key_terms": [
                    {"term": "Repeat Sales", "definition": "Customers buying the same type of product week after week (like groceries or medicines)."},
                    {"term": "Contract Revenue", "definition": "Money promised under multi-year agreements, common in IT services and manufacturing."},
                    {"term": "Interest Spread", "definition": "The extra interest a bank charges borrowers compared to what it pays depositors."},
                ],
                "visual_config": {
                    "models": [
                        {"id": "retail", "name": "Value Supermarket", "whoPays": "Everyday households", "whatSold": "Daily groceries & home goods", "howEarned": "DMart · FY25 ₹57,790 Cr rev, ₹2,927 Cr PAT", "example": "DMart (FY25 Actual)", "stability": 88},
                        {"id": "qcom", "name": "Quick-Commerce App", "whoPays": "Busy urban shoppers", "whatSold": "10-min grocery delivery", "howEarned": "Blinkit · FY25 ₹28,273 Cr GOV, ₹5,206 Cr rev", "example": "Blinkit / Eternal (FY25)", "stability": 76},
                        {"id": "auto", "name": "Product Sales (One-Time)", "whoPays": "Car buyers", "whatSold": "Passenger cars & SUVs", "howEarned": "Maruti Suzuki · FY25 ₹1,52,913 Cr rev, ₹14,500 Cr PAT", "example": "Maruti Suzuki (FY25)", "stability": 62},
                        {"id": "it", "name": "Multi-Year Contracts", "whoPays": "Global enterprises", "whatSold": "IT, cloud & support services", "howEarned": "TCS · FY25 ₹2,55,324 Cr rev, 24.3% OPM, $39.4B deals", "example": "TCS (FY25 Actual)", "stability": 89},
                        {"id": "pharma", "name": "Branded & Specialty Drugs", "whoPays": "Patients & insurers", "whatSold": "Prescribed medicines", "howEarned": "Sun Pharma · FY25 ₹52,041 Cr rev, 29.0% EBITDA", "example": "Sun Pharma (FY25)", "stability": 83},
                        {"id": "bank", "name": "Banking Interest Spread", "whoPays": "Loan borrowers", "whatSold": "Home, car & business loans", "howEarned": "HDFC Bank · FY25 ₹27.15L Cr deposits, ~3.4–3.5% NIM", "example": "HDFC Bank (FY25)", "stability": 79},
                    ]
                },
                "sources": [
                    {"label": "DMart FY25 Results", "url": "https://www.dmartindia.com/"},
                    {"label": "TCS FY25 Results", "url": "https://www.tcs.com/"},
                    {"label": "HDFC Bank FY25 Results", "url": "https://www.hdfcbank.com/"},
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
                "what_is_it": "Revenue is the total money coming in from sales (Price × Units Sold). Profit is the money left after the business pays all its costs.",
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
                    "verified_date": VERIFIED_DATE,
                    "title": "Watch a ₹30 lakh month step down to final profit",
                    "body": "At 6,000 orders × ₹500 average order = ₹30.0 lakh sales. If the groceries cost ₹24.0 lakh (80%) and everyday operating bills are ₹4.0 lakh, operating profit is ₹2.0 lakh (6.67%). Move any slider above to test what happens during a discount sale or supplier price hike.",
                    "assumptions": "Illustrative monthly model with configurable price, orders, product cost %, and fixed monthly expenses; depreciation ₹40k, interest ₹15k, and 25% tax shown separately when PBT > 0.",
                },
                "key_terms": [
                    {"term": "Revenue (Sales)", "definition": "Total money earned from customers before any bills are deducted."},
                    {"term": "Expenses (Costs)", "definition": "Everything the business spends to buy stock and keep running."},
                    {"term": "Profit Margin", "definition": "Profit as a percentage of sales — how many rupees stay from every ₹100 sold."},
                ],
                "visual_config": {
                    "defaultPrice": 500,
                    "defaultUnits": 6000,
                    "defaultCogsPct": 80,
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
                "why_it_matters": "Once monthly orders cross the break-even point, fixed costs are already paid — so extra orders add profit much faster.",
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
                    "verified_date": VERIFIED_DATE,
                    "title": "Why every extra order above 4,000 helps so much",
                    "body": "With ₹4,00,000 in monthly fixed bills and ₹100 earned per order after variable costs, order #4,000 brings the business to ₹0 profit/loss. By order #6,000 (200 orders/day), fixed bills are spread thinner and profit climbs to ₹2,00,000/month.",
                    "assumptions": "Avg order ₹500; variable cost ₹400/order (groceries + pack/delivery); fixed warehouse + staff ₹4,00,000/mo. Illustrative example (Blinkit’s FY25 expansion shows how front-loaded store costs weigh on short-term profit).",
                    "link": {"label": "Explore Automotive Sector", "to": "/sectors/automotive"},
                },
                "key_terms": [
                    {"term": "Fixed Cost", "definition": "Monthly bills that do not change much with order count, such as rent and full-time salaries."},
                    {"term": "Variable Cost", "definition": "Costs that go up with every single order, such as product stock, bags, and rider payouts."},
                    {"term": "Break-Even Point", "definition": "The exact number of orders needed so sales cover all costs with zero loss."},
                ],
                "visual_config": {
                    "fixedMonthly": 400000,
                    "variablePerUnit": 400,
                    "pricePerUnit": 500,
                    "defaultUnits": 6000,
                },
                "sources": [
                    {"label": "Eternal (Blinkit) FY25 Store Expansion Context", "url": "https://www.eternal.com/"},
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
                    "sector_tag": "Sun Pharma · FY25 Actual Benchmark",
                    "classification": "actual",
                    "reporting_period": "FY25 Consolidated (ended 31 Mar 2025)",
                    "currency": "INR Crore",
                    "verified_date": VERIFIED_DATE,
                    "title": "How a high-margin business compares to grocery retail",
                    "body": "While groceries often keep ~6–8% operating margins, Sun Pharma reported ₹52,041.2 Cr in FY25 sales, ₹15,271.7 Cr EBITDA (29.0% margin), and ₹11,984.4 Cr adjusted net profit because medicines cost far less to make relative to their selling price — though they spend ~6.2% on R&D.",
                    "assumptions": "The 10-step ₹100 bridge above is an illustrative example near a 29% EBITDA margin. Sun Pharma figures are actual FY25 reported results.",
                    "link": {"label": "Compare Pharma Business Models", "to": "/sectors/pharmaceuticals/business-models"},
                },
                "key_terms": [
                    {"term": "Gross Profit", "definition": "Sales left after paying directly for the items sold."},
                    {"term": "EBITDA", "definition": "Operating earnings before loan interest, taxes, and equipment wear."},
                    {"term": "Net Profit", "definition": "Final profit left after every bill, loan cost, and tax is paid."},
                ],
                "visual_config": {
                    "steps": [
                        {"id": "rev", "label": "Revenue", "base": 0, "val": 100, "kind": "total", "explain": "Every ₹100 customers pay for the product or service."},
                        {"id": "cogs", "label": "Product Cost", "base": 58, "val": 42, "kind": "cost", "explain": "Direct cost of raw materials, ingredients, and packaging."},
                        {"id": "gp", "label": "Gross Profit", "base": 0, "val": 58, "kind": "sub", "explain": "Money left after product cost to pay staff, rent, and profits."},
                        {"id": "opex", "label": "Running Costs", "base": 29, "val": 29, "kind": "cost", "explain": "Salaries, R&D, marketing, offices, and delivery costs."},
                        {"id": "ebitda", "label": "EBITDA", "base": 0, "val": 29, "kind": "sub", "explain": "Day-to-day operating profit before asset wear, interest, and tax."},
                        {"id": "dep", "label": "Asset Wear", "base": 24, "val": 5, "kind": "cost", "explain": "Gradual wear on machines, computers, or vehicles (no cash leaves today)."},
                        {"id": "ebit", "label": "EBIT", "base": 0, "val": 24, "kind": "sub", "explain": "Operating profit after counting equipment wear."},
                        {"id": "int", "label": "Loan Interest", "base": 22, "val": 2, "kind": "cost", "explain": "Interest paid to banks or lenders for borrowed money."},
                        {"id": "tax", "label": "Income Tax", "base": 16.5, "val": 5.5, "kind": "cost", "explain": "Government tax paid on profit before tax (illustrative 25%)."},
                        {"id": "net", "label": "Net Profit", "base": 0, "val": 16.5, "kind": "total", "explain": "Final money left over to reinvest or share with owners."},
                    ]
                },
                "sources": [
                    {"label": "Sun Pharma FY25 Annual Results", "url": "https://sunpharma.com/"},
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
                    "sector_tag": "HDFC Bank · FY25 Actual Snapshot",
                    "classification": "actual",
                    "reporting_period": "As of 31 Mar 2025",
                    "currency": "INR Crore",
                    "verified_date": VERIFIED_DATE,
                    "title": "Why a bank’s balance sheet looks different from a shop",
                    "body": "At the end of FY25, HDFC Bank had a ₹39,10,199 Cr balance sheet. Its main assets were loans given to customers (₹26,19,609 Cr), funded mostly by customer deposits (₹27,14,715 Cr). Every industry shapes its balance sheet around how it operates.",
                    "assumptions": "The ₹100 stacked bars above are simplified visual comparisons. HDFC Bank’s crore figures are actual FY25 year-end results.",
                    "link": {"label": "Explore Banking & Finance", "to": "/sectors/banking-finance"},
                },
                "key_terms": [
                    {"term": "Assets", "definition": "What a business owns — cash, unsold groceries, buildings, machines, or loans given."},
                    {"term": "Liabilities", "definition": "What a business owes — unpaid supplier bills, bank loans, or customer deposits."},
                    {"term": "Equity", "definition": "What truly belongs to the owners if every debt were paid off."},
                ],
                "visual_config": {
                    "presets": {
                        "bank": {
                            "label": "Bank (HDFC style)",
                            "summary": "Customer loans are the biggest asset; customer deposits fund most of it.",
                            "assets": [{"label": "Cash & Govt Bonds", "val": 27, "color": "var(--chart-2)"}, {"label": "Loans Given", "val": 67, "color": "var(--chart-3)"}, {"label": "Branches & Tech", "val": 6, "color": "var(--chart-5)"}],
                            "funding": [{"label": "Customer Deposits", "val": 69, "color": "var(--chart-4)"}, {"label": "Other Borrowings", "val": 18, "color": "var(--chart-3)"}, {"label": "Owners' Equity", "val": 13, "color": "var(--chart-1)"}],
                        },
                        "retailer": {
                            "label": "Grocery / DMart style",
                            "summary": "Stores and shelf stock are key assets; supplier credit helps pay for stock.",
                            "assets": [{"label": "Cash", "val": 16, "color": "var(--chart-2)"}, {"label": "Shelf Stock", "val": 42, "color": "var(--chart-3)"}, {"label": "Stores & Racks", "val": 42, "color": "var(--chart-5)"}],
                            "funding": [{"label": "Supplier Bills & Debt", "val": 54, "color": "var(--chart-4)"}, {"label": "Owners' Equity", "val": 46, "color": "var(--chart-1)"}],
                        },
                        "factory": {
                            "label": "Carmaker (Maruti style)",
                            "summary": "Large factories and equipment dominate, backed by strong owner equity.",
                            "assets": [{"label": "Cash & Liquid", "val": 20, "color": "var(--chart-2)"}, {"label": "Stock & Bills", "val": 24, "color": "var(--chart-3)"}, {"label": "Plants & Machines", "val": 56, "color": "var(--chart-5)"}],
                            "funding": [{"label": "Bills & Debt", "val": 36, "color": "var(--chart-4)"}, {"label": "Owners' Equity", "val": 64, "color": "var(--chart-1)"}],
                        },
                        "software": {
                            "label": "IT Firm (TCS style)",
                            "summary": "Very few factories — mostly cash, client bills due, and strong equity.",
                            "assets": [{"label": "Cash & Liquid", "val": 52, "color": "var(--chart-2)"}, {"label": "Unpaid Client Bills", "val": 26, "color": "var(--chart-3)"}, {"label": "Offices & Laptops", "val": 22, "color": "var(--chart-5)"}],
                            "funding": [{"label": "Bills & Leases", "val": 28, "color": "var(--chart-4)"}, {"label": "Owners' Equity", "val": 72, "color": "var(--chart-1)"}],
                        },
                    }
                },
                "sources": [
                    {"label": "HDFC Bank FY25 Investor Relations", "url": "https://www.hdfcbank.com/"},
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
                "what_is_it": "Cash flow is the real money moving in and out of a company’s bank account. Working capital is the cash stuck in stock and unpaid customer bills.",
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
                    "verified_date": VERIFIED_DATE,
                    "title": "Why waiting for payment hurts so much",
                    "body": "At ₹30 lakh monthly sales (₹1,00,000 per day), if stock sits for 15 days, customers pay in 2 days, and suppliers give 20 days to pay, the business gets paid 3 days BEFORE paying suppliers — freeing cash! Stretch customer wait to 60 days and ₹55 lakh suddenly gets stuck.",
                    "assumptions": "Simplified operational estimate using ₹1,00,000/day sales (₹30L ÷ 30 days) × Net Cash Days. Real accounting uses cost-of-goods-sold for stock and supplier days.",
                },
                "key_terms": [
                    {"term": "Cash Conversion Cycle", "definition": "Stock days + Customer wait days − Supplier credit days."},
                    {"term": "Inventory (Stock)", "definition": "Products bought and waiting in the warehouse to be sold."},
                    {"term": "Receivables", "definition": "Money customers owe for goods they already received."},
                ],
                "visual_config": {
                    "monthlySales": 3000000,
                    "defaultInvDays": 15,
                    "defaultRecDays": 2,
                    "defaultPayDays": 20,
                },
                "sources": [{"label": "Illustrative Working Capital Simulator", "url": "/methodology"}],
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
                "summary": "Try real market events — summer power peaks, oil shortages, and new paint competitors — to watch prices react instantly.",
                "reading_minutes": 4,
                "layout_variant": "market",
                "visual_key": "demand-supply-lab",
                "what_is_it": "Demand is how much buyers want. Supply is how much sellers have ready. When buyers want more than sellers have, prices rise — and vice versa.",
                "why_it_matters": "Even a strong, popular brand can see profits drop when new competitors flood the market with extra supply and discounts.",
                "how_it_works": [
                    "High demand + limited supply (like peak summer electricity) pushes prices up.",
                    "Extra supply (like new competitors opening big factories) pushes prices down.",
                    "Smart investors watch whether an industry is adding too much capacity too quickly.",
                ],
                "business_impact": [
                    "When new competitors entered India’s paint market in FY25, Asian Paints faced price pressure and softer sales (−4.5% YoY to ₹33,797 Cr).",
                    "Companies with scarce products or strong brands hold prices better.",
                ],
                "example_payload": {
                    "sector_tag": "Asian Paints · FY25 Actual Market Shift",
                    "classification": "actual",
                    "reporting_period": "FY25 Consolidated (ended 31 Mar 2025)",
                    "currency": "INR Crore",
                    "verified_date": VERIFIED_DATE,
                    "title": "When new competitors push prices down",
                    "body": "Asian Paints earned ₹33,797 Cr in FY25 with a ~17.2% operating margin — still healthy, yet lower than before because softer demand and aggressive new supply squeezed pricing power across the paint industry.",
                    "assumptions": "The curve chart is an illustrative supply/demand model. Asian Paints FY25 revenue and margin figures are actual consolidated disclosures (PAT ₹3,667 Cr included a one-time Indonesia divestment loss).",
                    "link": {"label": "Explore Energy & Power", "to": "/sectors/energy-power"},
                },
                "key_terms": [
                    {"term": "Market Price", "definition": "The price where what buyers want matches what sellers are willing to offer."},
                    {"term": "Oversupply", "definition": "More product available than buyers need, leading to heavy discounts."},
                    {"term": "Pricing Power", "definition": "Being able to keep prices steady or raise them without losing too many customers."},
                ],
                "visual_config": {
                    "scenarios": [
                        {"id": "normal", "label": "Balanced Market", "demand": 0, "supply": 0, "story": "Buyers and sellers match comfortably; prices stay steady."},
                        {"id": "power", "label": "Summer AC Demand", "demand": 28, "supply": -5, "story": "Peak heat pushes electricity use up while supply is tight — spot prices rise."},
                        {"id": "crude", "label": "Oil Supply Cut", "demand": 5, "supply": -25, "story": "Less crude oil raises fuel, plastic, and paint raw-material prices."},
                        {"id": "paints", "label": "New Paint Competitors", "demand": -5, "supply": 28, "story": "New brands enter with heavy discounts — squeezing margins like FY25 paints."},
                        {"id": "pharma", "label": "Flu Season Surge", "demand": 22, "supply": 2, "story": "More prescriptions lift sales quickly across ready medicine suppliers."},
                    ]
                },
                "sources": [
                    {"label": "Asian Paints FY25 Annual Results", "url": "https://www.asianpaints.com/"},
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
                "what_is_it": "Growing bigger lowers the cost of each item sold — because large companies buy in bulk, fill full trucks, and spread running bills across far more orders.",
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
                    "verified_date": VERIFIED_DATE,
                    "title": "Why selling at the exact same price gives ₹7 vs. ₹31",
                    "body": "Both bars add up to exactly ₹100. The small seller pays ₹54 for stock, ₹20 for operations, ₹11 for delivery, and ₹8 for ads/admin — keeping ₹7. The big chain buys cheaper (₹40) and runs leaner (₹14 + ₹7 + ₹8) — keeping ₹31.",
                    "assumptions": "Illustrative ₹100 unit-cost comparison highlighting how scale lowers costs per order.",
                },
                "key_terms": [
                    {"term": "Economies of Scale", "definition": "Paying less per item simply because you buy and sell much larger volumes."},
                    {"term": "Market Share", "definition": "The slice of total industry sales that one company wins."},
                    {"term": "Entry Barrier", "definition": "High costs, licences, or strong customer trust that make it hard for newcomers to compete."},
                ],
                "visual_config": {
                    "bars": [
                        {"factor": "Buying Stock", "small": 54, "large": 40, "note": "Bulk buying cuts supplier cost."},
                        {"factor": "Running Ops", "small": 20, "large": 14, "note": "Busy teams & automation lower cost per order."},
                        {"factor": "Delivery / Freight", "small": 11, "large": 7, "note": "Full trucks cost less per box."},
                        {"factor": "Ads & Admin", "small": 8, "large": 8, "note": "Same % spend reaches far more buyers."},
                        {"factor": "Operating Profit", "small": 7, "large": 31, "note": "What stays from ₹100: ₹7 vs. ₹31."},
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
                    "India buys crude oil, electronics, and ~73.7% of pharma raw ingredients (APIs) from China.",
                    "Indian companies turn those inputs or skilled talent into finished medicines, cars, and software.",
                    "Exports bring in dollars and euros — helping when the rupee gets weaker.",
                ],
                "business_impact": [
                    "A weaker rupee boosts rupee sales for exporters like TCS and pharma firms, but raises oil and import bills.",
                    "Buying from more than one country reduces the shock if one supplier gets blocked.",
                ],
                "example_payload": {
                    "sector_tag": "India Pharma & IT · Verified Trade Scale",
                    "classification": "actual",
                    "reporting_period": "FY25–FY26",
                    "currency": "USD Billion",
                    "verified_date": VERIFIED_DATE,
                    "title": "Strong exports alongside key import dependencies",
                    "body": "India exported $31.12B of medicines in FY26 (Pharmexcil) and TCS alone earned $30.18B in global IT revenue in FY25. At the same time, heavy reliance on China for ~73.7% of pharma APIs (Dept. of Pharma) shows why local alternatives matter.",
                    "assumptions": "World map routes are stylized for clarity. Export and import share numbers cite Pharmexcil, Dept. of Pharmaceuticals, and TCS FY25 disclosures.",
                    "link": {"label": "See Pharma Global Supply Map", "to": "/sectors/pharmaceuticals#pharma-global"},
                },
                "key_terms": [
                    {"term": "Import", "definition": "Buying fuel, raw materials, or finished goods from another country."},
                    {"term": "Export", "definition": "Selling domestically made goods or services to foreign buyers."},
                    {"term": "Tariff", "definition": "An extra tax a government charges on imported goods."},
                ],
                "visual_config": {
                    "corridors": [
                        {"id": "china", "label": "China", "type": "import", "goods": "~73.7% pharma APIs, electronics, solar", "x": 510, "y": 135},
                        {"id": "gulf", "label": "Middle East", "type": "import", "goods": "Crude oil & gas", "x": 365, "y": 175},
                        {"id": "eu", "label": "Europe", "type": "export", "goods": "Medicines, IT services, auto parts", "x": 325, "y": 95},
                        {"id": "us", "label": "United States", "type": "export", "goods": "34–35% pharma exports + big IT market", "x": 145, "y": 118},
                        {"id": "africa", "label": "Africa / LatAm", "type": "export", "goods": "Vaccines, medicines & vehicles", "x": 355, "y": 248},
                    ],
                    "hub": {"label": "India Hub", "x": 452, "y": 182},
                },
                "sources": [
                    {"label": "Pharmexcil Export Data", "url": "https://pharmexcil.com/"},
                    {"label": "Dept. of Pharmaceuticals", "url": "https://pharma-dept.gov.in/"},
                    {"label": "TCS FY25 Results ($30.18B)", "url": "https://www.tcs.com/"},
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
                    "verified_date": VERIFIED_DATE,
                    "title": "Setting up the warehouse vs. running it every day",
                    "body": "Opening a large distribution centre costs heavy cash upfront for racks, chillers, and automation (CAPEX). Paying workers, electricity, and deliveries every month is OPEX. Keeping the two separate gives you an honest picture of everyday profitability.",
                    "assumptions": "Illustrative ₹100 Cr Year 1 build cost spread evenly over 10 years (₹10 Cr/yr depreciation), plus ₹6–8 Cr annual upkeep CAPEX and ₹42–50 Cr annual OPEX.",
                },
                "key_terms": [
                    {"term": "CAPEX", "definition": "Upfront spending on long-lasting assets like stores, warehouses, machines, or plants."},
                    {"term": "OPEX", "definition": "Day-to-day running costs like staff wages, electricity, rent, and deliveries."},
                    {"term": "Free Cash Flow", "definition": "Cash left over after paying both everyday bills and CAPEX."},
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
                "sources": [{"label": "Standard Depreciation & CAPEX Framework", "url": "/methodology"}],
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
                "what_is_it": "Profit margin shows how much you keep per ₹100 sold. ROI / ROCE shows how much profit you earn per ₹100 tied up in the business.",
                "why_it_matters": "A 25% margin sounds great — unless you had to spend huge money on buildings and slow stock just to get small yearly sales.",
                "how_it_works": [
                    "Return on Capital (ROCE) ≈ Profit Margin × How Fast You Sell Stock & Use Assets.",
                    "A supermarket with a tiny 4% margin that turns stock over 4.2 times a year earns 16.8%.",
                    "A specialty factory with a 22% margin turning assets 0.8 times earns 17.6% — almost identical!",
                ],
                "business_impact": [
                    "If a business earns more than bank borrowing rates (~9–11%), reinvesting profits creates real wealth.",
                    "Banks are judged by RoA and RoE instead, because deposits and loans are their everyday product.",
                ],
                "example_payload": {
                    "sector_tag": "DMart, TCS & HDFC Bank · FY25 Context",
                    "classification": "actual",
                    "reporting_period": "FY25 (ended 31 Mar 2025)",
                    "currency": "% Ratios",
                    "verified_date": VERIFIED_DATE,
                    "title": "Three different paths to strong business returns",
                    "body": "DMart succeeds on low prices and fast shelf turnover (FY25 ~5.1% net margin on ₹57,790 Cr sales). TCS earns high margins (24.3% operating margin) without heavy factories. HDFC Bank uses banking scale — turning 1.91% RoA into 14.6% RoE.",
                    "assumptions": "Grocery (4% × 4.2×) and Specialty Mfg. (22% × 0.8×) bars are illustrative examples showing the math clearly. TCS, DMart, and HDFC Bank ratios cite FY25 actual results.",
                },
                "key_terms": [
                    {"term": "ROCE / ROI", "definition": "How much profit a business makes compared to the total money invested inside it."},
                    {"term": "Asset Turnover", "definition": "How many times over a year’s sales match the money tied up in stores, stock, or plants."},
                    {"term": "RoA / RoE (Banks)", "definition": "Return on Assets and Return on Equity — the main return checks used for banks."},
                ],
                "visual_config": {
                    "benchmarks": [
                        {"id": "supermarket", "name": "Grocery Chain (Illust.)", "margin": 4, "turnover": 4.2},
                        {"id": "factory", "name": "Specialty Mfg. (Illust.)", "margin": 22, "turnover": 0.8},
                        {"id": "it", "name": "IT Services (TCS-like)", "margin": 24, "turnover": 1.6},
                    ],
                    "bankNote": "HDFC Bank FY25 Actual: 1.91% RoA · 14.6% RoE (banks use RoA/RoE instead of EBIT/ROCE).",
                },
                "sources": [
                    {"label": "DMart FY25 Results", "url": "https://www.dmartindia.com/"},
                    {"label": "TCS FY25 Results (24.3% OPM)", "url": "https://www.tcs.com/"},
                    {"label": "HDFC Bank FY25 Results (1.91% RoA, 14.6% RoE)", "url": "https://www.hdfcbank.com/"},
                ],
                "sort_order": 13,
            },
        ],
    },
]


def seed_learning_if_empty(db: Session) -> None:
    """Populate normalized learning modules & 13 topics idempotently."""
    existing = db.scalar(
        select(LearningModuleRecord.id).where(LearningModuleRecord.track_slug == TRACK_SLUG).limit(1)
    )
    if existing is not None:
        return

    for mod in MODULES_DATA:
        mod_rec = LearningModuleRecord(
            track_slug=TRACK_SLUG,
            slug=str(mod["slug"]),
            title=str(mod["title"]),
            description=str(mod["description"]),
            sort_order=int(mod["sort_order"]),  # type: ignore[arg-type]
        )
        db.add(mod_rec)
        db.flush()

        for topic in mod["topics"]:  # type: ignore[union-attr]
            db.add(
                LearningTopicRecord(
                    module_id=mod_rec.id,
                    slug=str(topic["slug"]),
                    lesson_number=str(topic["lesson_number"]),
                    title=str(topic["title"]),
                    short_title=str(topic["short_title"]),
                    summary=str(topic["summary"]),
                    reading_minutes=int(topic["reading_minutes"]),
                    layout_variant=str(topic["layout_variant"]),
                    visual_key=str(topic["visual_key"]),
                    what_is_it=str(topic["what_is_it"]),
                    why_it_matters=str(topic["why_it_matters"]),
                    how_it_works=list(topic["how_it_works"]),
                    business_impact=list(topic["business_impact"]),
                    example_payload=dict(topic["example_payload"]),
                    key_terms=list(topic["key_terms"]),
                    visual_config=dict(topic["visual_config"]),
                    sources=list(topic["sources"]),
                    sort_order=int(topic["sort_order"]),
                )
            )
    db.commit()


def build_learning_snapshot(track_slug: str = TRACK_SLUG) -> list[dict[str, object]]:
    """Return fast in-memory snapshot if DB tables are not yet initialized."""
    if track_slug != TRACK_SLUG:
        return []
    return MODULES_DATA
