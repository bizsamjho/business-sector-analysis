# ruff: noqa: E501
"""Idempotent seed & snapshot builder for 13 adult-ready Business Fundamentals topics.

Every real company figure is sourced from FY25/FY26 consolidated filings and explicitly
tagged `actual` vs `illustrative`. Illustrative simulations are mathematically reconciled.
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
        "description": "Real-world operating economics, ecosystem payment splits, and listed company revenue models.",
        "sort_order": 1,
        "topics": [
            {
                "slug": "how-a-business-makes-money",
                "lesson_number": "01",
                "title": "Creating Value",
                "short_title": "Creating Value",
                "summary": "Model a real neighbourhood bakery earning ₹10.3 lakh/month — separating daily running costs, ₹24L upfront oven CAPEX, depreciation, and working capital.",
                "reading_minutes": 5,
                "layout_variant": "stage",
                "visual_key": "bakery-journey",
                "what_is_it": "A sustainable business earns more from customers each month than the cost of ingredients, wages, rent, and equipment wear needed to serve them.",
                "why_it_matters": "Beginners often confuse cash collected with profit — or lump an oven’s full purchase price into one day’s costs. Real owners separate monthly OPEX from multi-year CAPEX.",
                "how_it_works": [
                    "180 orders/day × ₹220 avg bill × 26 days = ₹10,29,600 monthly revenue (₹1.24 Cr/year).",
                    "Ingredients, packaging (42%) and wastage (3%) cost ₹4,63,320 → Gross Profit ₹5,66,280 (55.0%).",
                    "Salaries (₹1.65L), rent (₹85k), power/delivery (₹95k), and upkeep (₹25k) = ₹3.70L OPEX → EBITDA ₹1,96,280.",
                    "₹24L equipment CAPEX depreciates over 60 months (₹40k/mo) → EBIT ₹1,56,280 (₹15.20 earned per ₹100 sold).",
                ],
                "business_impact": [
                    "A 5-percentage-point jump in flour/butter costs cuts monthly EBIT by over ₹51,000 (~33% of profit).",
                    "Keep ₹3.5L working capital on hand for ingredient stock, rental deposits, and delivery-app settlement lag.",
                ],
                "example_payload": {
                    "sector_tag": "Neighbourhood Bakery · Illustrative P&L",
                    "classification": "illustrative",
                    "reporting_period": "Monthly / Annualized (26 days/mo)",
                    "currency": "INR (₹)",
                    "verified_date": VERIFIED_DATE,
                    "title": "Why separating CAPEX from monthly OPEX changes the whole picture",
                    "body": "Buying commercial ovens and chillers costs ₹24,00,000 upfront (CAPEX), NOT ₹24L in a single month’s expenses. Spreading it over 5 years adds ₹40,000/month depreciation — revealing a realistic 15.2% operating margin (₹18.75L annual EBIT).",
                    "assumptions": "180 orders/day × ₹220 bill × 26 days; 42% ingredients/packaging; 3% spoilage; ₹3.70L fixed/semi-fixed OPEX; ₹24L CAPEX over 60 months straight-line; ₹3.5L working capital buffer.",
                    "link": {"label": "Compare with Maruti Suzuki (Automotive)", "to": "/sectors/automotive"},
                },
                "key_terms": [
                    {"term": "Operating Margin (EBIT %)", "definition": "Rupees kept as operating profit out of every ₹100 sold after rent, wages, and asset wear."},
                    {"term": "CAPEX vs. Depreciation", "definition": "Equipment cash leaves upfront (CAPEX); accounting spreads that cost across its useful years (depreciation)."},
                    {"term": "Working Capital", "definition": "Cash tied up in ingredient stock, deposits, and delayed app payouts so doors stay open."},
                ],
                "visual_config": {
                    "classification": "illustrative",
                    "daysPerMonth": 26,
                    "defaultOrdersPerDay": 180,
                    "defaultAvgBill": 220,
                    "defaultIngredientPct": 42,
                    "wastePct": 3,
                    "salaries": 165000,
                    "rent": 85000,
                    "utilitiesDelivery": 95000,
                    "miscUpkeep": 25000,
                    "capexTotal": 2400000,
                    "usefulMonths": 60,
                    "workingCapitalNeed": 350000,
                },
                "sources": [
                    {"label": "BizSamjho Illustrative Bakery Model (Assumptions disclosed)", "url": "/methodology"},
                ],
                "sort_order": 1,
            },
            {
                "slug": "suppliers-and-customers",
                "lesson_number": "02",
                "title": "Supply Chain Roles",
                "short_title": "Supply Chain Roles",
                "summary": "See how a ₹100 packaged-food sale splits across farms, processors, brands like Britannia, distributors, and retail shops.",
                "reading_minutes": 4,
                "layout_variant": "stage",
                "visual_key": "supply-ecosystem",
                "what_is_it": "Every everyday product relies on a chain of specialized companies — physical goods move forward while ₹100 of customer cash flows backward.",
                "why_it_matters": "Knowing where power sits explains who absorbs wheat or oil inflation and who protects margins through brand loyalty.",
                "how_it_works": [
                    "Commodity suppliers harvest wheat, sugar, and palm oil — exposed to weather and global prices.",
                    "Manufacturers such as Britannia convert inputs into trusted brands at scale (FY25 revenue ₹17,943 Cr, ~17.8% OPM).",
                    "Distributors carry inventory and serve thousands of kirana stores for thin percentage commissions.",
                    "Retailers provide shelf visibility and take the final margin paid by households.",
                ],
                "business_impact": [
                    "During FY25 raw-material inflation, Britannia relied on selective price hikes and internal cost savings to protect margins.",
                    "Heavy dependence on a single supplier or distributor weakens bargaining power.",
                ],
                "example_payload": {
                    "sector_tag": "Britannia Industries · FY25 Actual",
                    "classification": "actual",
                    "reporting_period": "FY25 (ended 31 Mar 2025)",
                    "currency": "INR Crore",
                    "verified_date": VERIFIED_DATE,
                    "title": "Real-world packaged-food ecosystem",
                    "body": "In FY25, Britannia Industries posted ₹17,942.7 Cr consolidated revenue and ₹2,178.7 Cr PAT (~17.8% operating margin) — illustrating how a trusted brand captures steady value despite commodity swings.",
                    "assumptions": "₹100 ecosystem split in the interactive diagram is illustrative; Britannia FY25 figures are actual consolidated reported results.",
                    "link": {"label": "Explore Pharmaceuticals Supply Chain", "to": "/sectors/pharmaceuticals"},
                },
                "key_terms": [
                    {"term": "Upstream", "definition": "Farms, mines, and chemical plants supplying raw ingredients before manufacturing."},
                    {"term": "Downstream", "definition": "Distributors, kiranas, supermarkets, and buyers carrying goods to final consumption."},
                    {"term": "Bargaining Power", "definition": "Who can pass higher costs forward — usually strong brands and scarce input owners."},
                ],
                "visual_config": {
                    "nodes": [
                        {"id": "supplier", "title": "Commodity Suppliers", "sub": "Wheat, Sugar, Oil", "share": "₹22", "role": "Price-takers facing weather, harvest cycles, and global commodity swings."},
                        {"id": "processor", "title": "Mills & Packaging", "sub": "Flour, Foil, Cartons", "share": "₹14", "role": "Convert bulk crops into food-grade flour and printed wrapper rolls."},
                        {"id": "brand", "title": "Manufacturer / Brand", "sub": "e.g., Britannia", "share": "₹30", "role": "Builds recipes, runs automated ovens, and owns consumer brand trust."},
                        {"id": "distributor", "title": "Distributors & Fleet", "sub": "Warehouses & Trucks", "share": "₹12", "role": "Moves crates to urban and rural stores; earns thin volume margins."},
                        {"id": "retail", "title": "Retail & Checkout", "sub": "Kiranas / Chains", "share": "₹22", "role": "Final shelf where households pay ₹100 — funding every upstream link."},
                    ]
                },
                "sources": [
                    {"label": "Britannia Industries FY25 Annual Results", "url": "https://britannia.co.in/"},
                ],
                "sort_order": 2,
            },
            {
                "slug": "business-models-revenue",
                "lesson_number": "03",
                "title": "Business Models",
                "short_title": "Business Models",
                "summary": "Compare actual FY25 scale of Maruti Suzuki, TCS, HDFC Bank, Britannia, and Sun Pharma alongside an illustrative marketplace model.",
                "reading_minutes": 5,
                "layout_variant": "compare",
                "visual_key": "business-models",
                "what_is_it": "A business model defines who pays, what value is delivered, and how often cash repeats.",
                "why_it_matters": "Investors pay higher multiples for predictable recurring cash flows than for cyclical one-time sales.",
                "how_it_works": [
                    "Volume product makers (Maruti Suzuki) win on plant utilization, new models, and dealer reach.",
                    "IT contract leaders (TCS) lock multi-year deal pipelines ($39.4B FY25 TCV) with 24.3% operating margins.",
                    "Banks (HDFC Bank) earn an interest spread (NIM ~3.4–3.5%) on a massive ₹39.1L Cr balance sheet.",
                ],
                "business_impact": [
                    "Check cash predictability before borrowing heavily to expand.",
                    "High recurring share cushions downturns better than pure spot sales.",
                ],
                "example_payload": {
                    "sector_tag": "5 Listed Leaders · FY25 Actuals",
                    "classification": "actual",
                    "reporting_period": "FY25 (ended 31 Mar 2025)",
                    "currency": "INR Crore / USD Billion",
                    "verified_date": VERIFIED_DATE,
                    "title": "One economy, six distinct cash engines",
                    "body": "Comparing Maruti Suzuki (₹1,52,913 Cr rev), TCS (₹2,55,324 Cr, 24.3% OPM), HDFC Bank (₹67,347 Cr PAT, ~3.4–3.5% NIM), Sun Pharma (₹52,041 Cr, 29% EBITDA), and Britannia (₹17,943 Cr) reveals why you must judge each model by its own metrics.",
                    "assumptions": "Company revenues and margins are FY25 consolidated actuals. Marketplace model and stability index bars are illustrative educational comparisons.",
                    "link": {"label": "Deep Dive: Banking & Finance", "to": "/sectors/banking-finance"},
                },
                "key_terms": [
                    {"term": "TCV (Total Contract Value)", "definition": "Value of signed multi-year deals waiting to turn into revenue (key for IT & EPC)."},
                    {"term": "NIM (Net Interest Margin)", "definition": "Bank lending yield minus deposit cost, shown as a % of earning assets."},
                    {"term": "Take Rate", "definition": "Commission percentage a marketplace keeps per completed transaction."},
                ],
                "visual_config": {
                    "models": [
                        {"id": "auto", "name": "Direct Product Sales", "whoPays": "Car buyers via dealers", "whatSold": "Passenger vehicles", "howEarned": "Maruti Suzuki · FY25 ₹1,52,913 Cr rev, ₹14,500 Cr PAT", "example": "Maruti Suzuki (FY25 Actual)", "stability": 62},
                        {"id": "it", "name": "Multi-Year IT Contracts", "whoPays": "Global banks & enterprises", "whatSold": "Software, cloud & ops", "howEarned": "TCS · FY25 ₹2,55,324 Cr rev, 24.3% OPM, $39.4B TCV", "example": "TCS (FY25 Actual)", "stability": 88},
                        {"id": "fmcg", "name": "Repeat Branded FMCG", "whoPays": "Millions of households", "whatSold": "Daily biscuits & dairy", "howEarned": "Britannia · FY25 ₹17,943 Cr rev, ~17.8% OPM", "example": "Britannia (FY25 Actual)", "stability": 85},
                        {"id": "pharma", "name": "Branded & Specialty Pharma", "whoPays": "Patients, insurers, hospitals", "whatSold": "Prescribed & patented drugs", "howEarned": "Sun Pharma · FY25 ₹52,041 Cr rev, 29.0% EBITDA", "example": "Sun Pharma (FY25 Actual)", "stability": 82},
                        {"id": "bank", "name": "Banking Interest Spread", "whoPays": "Home, auto & corporate borrowers", "whatSold": "Credit & liquidity", "howEarned": "HDFC Bank · FY25 ₹27.15L Cr deposits, ~3.4–3.5% NIM", "example": "HDFC Bank (FY25 Actual)", "stability": 78},
                        {"id": "marketplace", "name": "Marketplace Commission", "whoPays": "Sellers (and platform fees)", "whatSold": "Buyer-seller matching", "howEarned": "Illustrative 5%–15% commission per transaction", "example": "Platform Model (Illustrative)", "stability": 74},
                    ]
                },
                "sources": [
                    {"label": "TCS FY25 Results Release", "url": "https://www.tcs.com/"},
                    {"label": "HDFC Bank FY25 Investor Relations", "url": "https://www.hdfcbank.com/"},
                    {"label": "Sun Pharma FY25 Consolidated Results", "url": "https://sunpharma.com/"},
                ],
                "sort_order": 3,
            },
        ],
    },
    {
        "slug": "money-and-statements",
        "title": "Costs, Profits & Money",
        "description": "Reconciled income statements, break-even math, balance sheets, and rupees trapped in working capital.",
        "sort_order": 2,
        "topics": [
            {
                "slug": "revenue-expenses-profit",
                "lesson_number": "04",
                "title": "Revenue & Profit",
                "short_title": "Revenue & Profit",
                "summary": "Adjust Selling Price, Units Sold, Direct Cost %, and Fixed OpEx to compute an exact reconciled monthly P&L down to after-tax Net Profit.",
                "reading_minutes": 4,
                "layout_variant": "lab",
                "visual_key": "revenue-waterfall",
                "what_is_it": "Revenue equals Selling Price × Units Sold. Profit only survives after subtracting direct costs, running expenses, depreciation, loan interest, and corporate tax.",
                "why_it_matters": "A 5% price discount does not cut profit by 5% — it comes 100% straight out of your bottom line.",
                "how_it_works": [
                    "Revenue = Selling Price × Monthly Units Sold.",
                    "Gross Profit = Revenue − Direct COGS (materials & packaging).",
                    "EBITDA = Gross Profit − Fixed Monthly OpEx (salaries, rent, marketing).",
                    "Net Profit = (EBITDA − Depreciation − Interest) × (1 − 25% corporate tax).",
                ],
                "business_impact": [
                    "Cutting price by ₹15 per unit hurts profit far more than selling 5% fewer units at full price.",
                    "Watch both Gross Margin % and fixed overhead growth together.",
                ],
                "example_payload": {
                    "sector_tag": "Small Consumer Brand · Illustrative Model",
                    "classification": "illustrative",
                    "reporting_period": "Monthly P&L",
                    "currency": "INR (₹)",
                    "verified_date": VERIFIED_DATE,
                    "title": "Exact P&L sensitivity to price vs. volume",
                    "body": "At ₹250 × 4,000 units = ₹10.0L revenue, 45% COGS (₹4.5L) leaves ₹5.5L gross profit. Subtract ₹3.0L OpEx, ₹40k depreciation, ₹15k interest, and 25% tax → Net Profit is ₹1,46,250 (14.6% net margin — ₹14.63 kept per ₹100 sold).",
                    "assumptions": "Straight 25% effective tax rate applied only when Profit Before Tax (PBT) > 0; depreciation ₹40,000/mo; interest ₹15,000/mo.",
                },
                "key_terms": [
                    {"term": "Contribution Margin", "definition": "Selling price minus variable cost per unit — funds fixed costs and profit."},
                    {"term": "PBT (Profit Before Tax)", "definition": "Operating profit minus interest, before income tax."},
                    {"term": "Net Profit Margin", "definition": "Net Profit ÷ Revenue — exact rupees kept out of every ₹100 in sales."},
                ],
                "visual_config": {
                    "defaultPrice": 250,
                    "defaultUnits": 4000,
                    "defaultCogsPct": 45,
                    "defaultFixedOpex": 300000,
                    "monthlyDep": 40000,
                    "monthlyInterest": 15000,
                    "taxRatePct": 25,
                },
                "sources": [{"label": "Standard Corporate Income Statement Math", "url": "/methodology"}],
                "sort_order": 4,
            },
            {
                "slug": "fixed-vs-variable-costs",
                "lesson_number": "05",
                "title": "Fixed vs. Variable Costs",
                "short_title": "Fixed vs. Variable",
                "summary": "Find the exact break-even order count for a ₹220 avg-bill bakery carrying ₹3.10L fixed monthly bills and ₹99 variable cost per order.",
                "reading_minutes": 4,
                "layout_variant": "lab",
                "visual_key": "bakery-volume",
                "what_is_it": "Fixed costs hit every month regardless of sales (rent, salaried staff, depreciation). Variable costs only appear when you fulfil an order (flour, butter, box, delivery fee).",
                "why_it_matters": "Every order above break-even contributes ₹121 directly to operating profit — which is why factory utilization drives auto and airline profits.",
                "how_it_works": [
                    "Contribution per Order = ₹220 price − ₹99 variable cost = ₹121.",
                    "Break-Even Orders = ₹3,10,000 ÷ ₹121 = 2,562 orders/month (~99 orders/day over 26 days).",
                    "Below 2,562 orders, the shop loses money even though every single order sells above ingredient cost.",
                ],
                "business_impact": [
                    "Maruti Suzuki (FY25 rev ₹1,52,913 Cr) protects margins by running assembly lines near full capacity.",
                    "Over-hiring permanent staff raises fixed costs and pushes break-even dangerously higher.",
                ],
                "example_payload": {
                    "sector_tag": "Bakery Break-Even · Illustrative + Auto Context",
                    "classification": "illustrative",
                    "reporting_period": "Monthly (26 operating days)",
                    "currency": "INR (₹)",
                    "verified_date": VERIFIED_DATE,
                    "title": "Why order #2,563 makes pure contribution profit",
                    "body": "At 1,800 orders/mo (69/day), fixed cost per order is ₹172 and total loss is ₹92,200. At 4,680 orders/mo (180/day), fixed cost per order plunges to ₹66 and EBIT surges to ₹2,56,280.",
                    "assumptions": "Fixed ₹3,10,000/mo (rent ₹85k + staff ₹1.65L + depreciation ₹40k + fixed utilities ₹20k); Variable ₹99/order (45% of ₹220 bill).",
                    "link": {"label": "Explore Automotive Utilization", "to": "/sectors/automotive"},
                },
                "key_terms": [
                    {"term": "Break-Even Volume", "definition": "Fixed Costs ÷ (Price − Variable Cost per Unit) — zero-profit survival floor."},
                    {"term": "Operating Leverage", "definition": "Profit rising much faster than sales once fixed bills are covered."},
                    {"term": "Utilization %", "definition": "Actual factory output divided by maximum possible capacity."},
                ],
                "visual_config": {
                    "fixedMonthly": 310000,
                    "variablePerUnit": 99,
                    "pricePerUnit": 220,
                    "defaultUnits": 4680,
                },
                "sources": [{"label": "Maruti Suzuki FY25 Results (Context)", "url": "https://www.marutisuzuki.com/"}],
                "sort_order": 5,
            },
            {
                "slug": "gross-margin-ebitda",
                "lesson_number": "06",
                "title": "Profit Layers",
                "short_title": "Profit Layers",
                "summary": "Walk a reconciled 10-step income statement bridge — from ₹100 Revenue through COGS, EBITDA, Depreciation, EBIT, Interest, Tax, and Net Profit — alongside Sun Pharma’s actual FY25 scale.",
                "reading_minutes": 4,
                "layout_variant": "lab",
                "visual_key": "profit-waterfall",
                "what_is_it": "Profit statements deduct costs in layers so investors can diagnose whether weakness comes from raw inputs, overhead, ageing machines, debt, or taxes.",
                "why_it_matters": "A company can grow EBITDA 15% yet see Net Profit fall if loan interest jumped — inspecting every layer prevents blind spots.",
                "how_it_works": [
                    "Revenue (₹100) − COGS (₹42) = Gross Profit (₹58).",
                    "Gross Profit (₹58) − OpEx (₹29) = EBITDA (₹29, matching Sun Pharma’s FY25 ~29% margin zone).",
                    "EBITDA (₹29) − Depreciation (₹5) = EBIT (₹24).",
                    "EBIT (₹24) − Interest (₹2) = PBT (₹22) − Tax 25% (₹5.5) = Net Profit (₹16.5).",
                ],
                "business_impact": [
                    "Check Gross Margin when commodity prices move.",
                    "Check Interest coverage (EBIT ÷ Interest) before trusting highly leveraged companies.",
                ],
                "example_payload": {
                    "sector_tag": "Sun Pharma · FY25 Actual Benchmark",
                    "classification": "actual",
                    "reporting_period": "FY25 Consolidated (ended 31 Mar 2025)",
                    "currency": "INR Crore",
                    "verified_date": VERIFIED_DATE,
                    "title": "Actual pharma scale behind the ₹100 bridge",
                    "body": "Sun Pharma reported FY25 gross sales of ₹52,041.2 Cr, EBITDA of ₹15,271.7 Cr (29.0% margin), adjusted PAT of ₹11,984.4 Cr, and R&D spend of ~6.2% of sales — demonstrating strong pricing power above raw chemical costs.",
                    "assumptions": "The 10-step ₹100 waterfall is an exact illustrative bridge anchored near a 29% EBITDA margin; headline Sun Pharma numbers are actual FY25 consolidated figures.",
                    "link": {"label": "Compare All 11 Pharma Business Models", "to": "/sectors/pharmaceuticals/business-models"},
                },
                "key_terms": [
                    {"term": "EBITDA Margin", "definition": "EBITDA ÷ Revenue — cash operating cushion before loans, taxes, and asset wear."},
                    {"term": "EBIT (Operating Profit)", "definition": "EBITDA minus depreciation — includes real economic wear on machinery."},
                    {"term": "Interest Coverage", "definition": "EBIT ÷ Interest Expense — how easily earnings cover loan interest."},
                ],
                "visual_config": {
                    "steps": [
                        {"id": "rev", "label": "Revenue", "base": 0, "val": 100, "kind": "total", "explain": "Every ₹100 billed and recognized from delivered goods or services."},
                        {"id": "cogs", "label": "COGS", "base": 58, "val": 42, "kind": "cost", "explain": "Direct raw materials, APIs/steel, packaging, and direct plant costs."},
                        {"id": "gp", "label": "Gross Profit", "base": 0, "val": 58, "kind": "sub", "explain": "₹58 left per ₹100 sold to cover R&D, staff, marketing, and profits."},
                        {"id": "opex", "label": "OpEx + R&D", "base": 29, "val": 29, "kind": "cost", "explain": "R&D, sales teams, office salaries, logistics, and admin overhead."},
                        {"id": "ebitda", "label": "EBITDA", "base": 0, "val": 29, "kind": "sub", "explain": "₹29 core operating profit (29% margin — similar to Sun Pharma FY25)."},
                        {"id": "dep", "label": "Depreciation", "base": 24, "val": 5, "kind": "cost", "explain": "Non-cash charge for wear on factories, labs, and machinery."},
                        {"id": "ebit", "label": "EBIT", "base": 0, "val": 24, "kind": "sub", "explain": "Operating profit after counting asset replacement needs."},
                        {"id": "int", "label": "Interest", "base": 22, "val": 2, "kind": "cost", "explain": "Loan interest paid to banks and bondholders (12× covered by EBIT!)."},
                        {"id": "tax", "label": "Tax (25%)", "base": 16.5, "val": 5.5, "kind": "cost", "explain": "25% corporate tax on ₹22 Profit Before Tax."},
                        {"id": "net", "label": "Net Profit", "base": 0, "val": 16.5, "kind": "total", "explain": "₹16.50 finally earned for shareholders out of every ₹100 sold."},
                    ]
                },
                "sources": [
                    {"label": "Sun Pharma FY25 Consolidated Results", "url": "https://sunpharma.com/"},
                ],
                "sort_order": 6,
            },
            {
                "slug": "assets-liabilities-equity",
                "lesson_number": "07",
                "title": "Balance Sheet",
                "short_title": "Balance Sheet",
                "summary": "Compare exact ₹100 balance-sheet structures across an Auto Manufacturer, Retailer, Commercial Bank (HDFC Bank FY25 context), and Software Firm (TCS style).",
                "reading_minutes": 4,
                "layout_variant": "compare",
                "visual_key": "balance-builder",
                "what_is_it": "A balance sheet captures one moment in time: everything a firm owns (Assets) on one side, and how it was financed (Liabilities + Equity) on the other.",
                "why_it_matters": "Every industry looks structurally different — judging a bank by debt-to-equity the same way you judge a software firm leads to major mistakes.",
                "how_it_works": [
                    "Banks hold customer loans as Assets and customer deposits as Liabilities.",
                    "Factories lock most assets into land, welding lines, and machinery.",
                    "Retailers run lean plants and rely on fast shelf inventory plus supplier credit.",
                    "IT services firms carry minimal physical gear and high cash plus equity.",
                ],
                "business_impact": [
                    "Always evaluate leverage using the right peer group (CRAR for banks, Debt/EBITDA for factories).",
                    "Strong net cash cushions downturns and funds opportunistic acquisitions.",
                ],
                "example_payload": {
                    "sector_tag": "HDFC Bank · FY25 Actual Balance Sheet",
                    "classification": "actual",
                    "reporting_period": "As of 31 Mar 2025",
                    "currency": "INR Crore",
                    "verified_date": VERIFIED_DATE,
                    "title": "Why a bank’s balance sheet looks ‘upside down’",
                    "body": "HDFC Bank closed FY25 with a ₹39,10,199 Cr balance sheet: ₹26,19,609 Cr in gross advances (assets) funded largely by ₹27,14,715 Cr in deposits (liabilities). That naturally creates high leverage — managed via RBI safety buffers and 1.33–1.35% GNPA discipline.",
                    "assumptions": "₹100 balance sheet block heights are normalized illustrative archetypes; HDFC Bank rupee totals are actual FY25 year-end figures.",
                    "link": {"label": "Explore Banking Balance Sheets", "to": "/sectors/banking-finance"},
                },
                "key_terms": [
                    {"term": "Advances (Bank Asset)", "definition": "Loans given by a bank that earn interest income."},
                    {"term": "Deposits (Bank Liability)", "definition": "Money owed back to savers — the raw fuel powering bank lending."},
                    {"term": "Net Cash", "definition": "Cash & liquid investments minus total interest-bearing debt."},
                ],
                "visual_config": {
                    "presets": {
                        "bank": {
                            "label": "Bank (HDFC style)",
                            "summary": "Customer loans (~67% of assets) funded largely by customer deposits (~69% of liabilities).",
                            "assets": [{"label": "Cash / G-Secs & Inv.", "val": 27, "color": "var(--chart-2)"}, {"label": "Customer Loans", "val": 67, "color": "var(--chart-3)"}, {"label": "Branches & Other", "val": 6, "color": "var(--chart-5)"}],
                            "funding": [{"label": "Customer Deposits", "val": 69, "color": "var(--chart-4)"}, {"label": "Borrowings & Other", "val": 18, "color": "var(--chart-3)"}, {"label": "Equity Buffer", "val": 13, "color": "var(--chart-1)"}],
                        },
                        "factory": {
                            "label": "Auto Mfg. (Maruti style)",
                            "summary": "Heavy factories, tooling, and dealer inventory balanced by strong shareholder equity.",
                            "assets": [{"label": "Cash & Liquid", "val": 20, "color": "var(--chart-2)"}, {"label": "Stock & Receivables", "val": 24, "color": "var(--chart-3)"}, {"label": "Plants & Machines", "val": 56, "color": "var(--chart-5)"}],
                            "funding": [{"label": "Payables & Debt", "val": 36, "color": "var(--chart-4)"}, {"label": "Owner Equity", "val": 64, "color": "var(--chart-1)"}],
                        },
                        "retailer": {
                            "label": "Supermarket / Retail",
                            "summary": "Fast-moving stock and store leases funded significantly by supplier payables.",
                            "assets": [{"label": "Cash", "val": 16, "color": "var(--chart-2)"}, {"label": "Shelf Inventory", "val": 42, "color": "var(--chart-3)"}, {"label": "Stores & Fixtures", "val": 42, "color": "var(--chart-5)"}],
                            "funding": [{"label": "Supplier Payables & Debt", "val": 54, "color": "var(--chart-4)"}, {"label": "Owner Equity", "val": 46, "color": "var(--chart-1)"}],
                        },
                        "software": {
                            "label": "IT Services (TCS style)",
                            "summary": "Asset-light model dominated by cash, client receivables, and minimal debt.",
                            "assets": [{"label": "Cash & Liquid", "val": 52, "color": "var(--chart-2)"}, {"label": "Client Receivables", "val": 26, "color": "var(--chart-3)"}, {"label": "Campuses & Tech", "val": 22, "color": "var(--chart-5)"}],
                            "funding": [{"label": "Lease & Payables", "val": 28, "color": "var(--chart-4)"}, {"label": "High Equity", "val": 72, "color": "var(--chart-1)"}],
                        },
                    }
                },
                "sources": [
                    {"label": "HDFC Bank FY25 Annual Results", "url": "https://www.hdfcbank.com/"},
                ],
                "sort_order": 7,
            },
            {
                "slug": "working-capital",
                "lesson_number": "08",
                "title": "Cash Flow",
                "short_title": "Cash Flow",
                "summary": "Simulate a ₹20 lakh/month business earning 15% profit — and watch delayed customer payments trap over ₹15 lakh of real cash.",
                "reading_minutes": 4,
                "layout_variant": "stage",
                "visual_key": "cash-cycle",
                "what_is_it": "Accounting profit records a sale when you send an invoice. Cash flow only moves when the customer’s bank transfer actually hits your account.",
                "why_it_matters": "Fast-growing B2B companies often go broke despite reporting record profits — simply because growth gobbles working capital faster than cash returns.",
                "how_it_works": [
                    "Daily Sales = ₹20,00,000 ÷ 30 = ₹66,667/day.",
                    "Net Cash Days = Inventory Days + Receivable Days − Payable Days.",
                    "Cash Trapped ≈ Daily Sales × Net Cash Days (illustrative operational estimate).",
                ],
                "business_impact": [
                    "Always compare Operating Cash Flow (OCF) to Net Profit — a persistent gap is a yellow flag.",
                    "Strong brands collect cash upfront or fast while paying suppliers on 45–60 day terms.",
                ],
                "example_payload": {
                    "sector_tag": "₹20L/mo B2B Supplier · Illustrative Working Capital",
                    "classification": "illustrative",
                    "reporting_period": "30-day rolling cycle",
                    "currency": "INR (₹)",
                    "verified_date": VERIFIED_DATE,
                    "title": "Profitable on paper, stressed at payroll",
                    "body": "At 15% margin, ₹20L monthly sales earn ₹3L/mo profit. Yet if stock sits 35 days, customers pay in 75 days, and suppliers give only 25 days credit (85 Net Days), ~₹56.7L of capital is permanently trapped — forcing bank overdraft borrowing!",
                    "assumptions": "Simplified operational estimate using Daily Sales (₹66,667/day) for transparent learning; real accounting separates COGS-based inventory/payables from sales-based receivables.",
                },
                "key_terms": [
                    {"term": "Cash Conversion Cycle (CCC)", "definition": "Inventory Days + Receivable Days − Payable Days."},
                    {"term": "Negative Working Capital", "definition": "Collecting cash before paying suppliers (like supermarkets) — funds growth for free."},
                    {"term": "OCF / PAT Ratio", "definition": "Checks how much reported profit actually turned into real bank cash."},
                ],
                "visual_config": {
                    "monthlySales": 2000000,
                    "defaultInvDays": 35,
                    "defaultRecDays": 75,
                    "defaultPayDays": 25,
                },
                "sources": [{"label": "Working Capital Management Framework", "url": "/methodology"}],
                "sort_order": 8,
            },
        ],
    },
    {
        "slug": "markets-and-competition",
        "title": "Markets & Strategy",
        "description": "Test real commodity & competition shocks on equilibrium curves and inspect exact ₹100 scale economics.",
        "sort_order": 3,
        "topics": [
            {
                "slug": "demand-supply-pricing",
                "lesson_number": "09",
                "title": "Demand & Supply",
                "short_title": "Demand & Supply",
                "summary": "Explore real shocks across Indian electricity, crude oil, medicines, and Asian Paints’ FY25 competitive disruption.",
                "reading_minutes": 4,
                "layout_variant": "market",
                "visual_key": "demand-supply-lab",
                "what_is_it": "Demand reflects buyer urgency; supply reflects available factory/grid capacity. Prices adjust continuously to clear the gap between them.",
                "why_it_matters": "New entrants adding huge supply at once can compress margins even for dominant market leaders.",
                "how_it_works": [
                    "Tight supply + surging demand (May heatwave power) pushes spot prices sharply upward.",
                    "Excess new supply (new paint/cement/generic capacity) forces discounts across incumbents.",
                    "Track industry capacity additions 12–24 months ahead of earnings surprises.",
                ],
                "business_impact": [
                    "In FY25, heightened competition and muted urban demand drove Asian Paints’ consolidated revenue down ~4.5% (₹33,797 Cr) and PBDIT margin down to ~17.2%.",
                    "High-margin booms inevitably invite fresh capital and supply.",
                ],
                "example_payload": {
                    "sector_tag": "Asian Paints · FY25 Actual Competitive Shock",
                    "classification": "actual",
                    "reporting_period": "FY25 Consolidated (ended 31 Mar 2025)",
                    "currency": "INR Crore",
                    "verified_date": VERIFIED_DATE,
                    "title": "What happens when new supply floods a great market?",
                    "body": "Asian Paints remained highly profitable in FY25 (₹33,797 Cr revenue, ~17.2% PBDIT margin), yet aggressive new capacity, dealer discounts, and softer demand compressed revenue (−4.5% YoY) and margins — a textbook supply-shift lesson.",
                    "assumptions": "Curve positions are illustrative equilibrium models; Asian Paints FY25 revenue/margin numbers are actual consolidated disclosures (PAT ₹3,667 Cr included a one-time Indonesia divestment loss).",
                    "link": {"label": "Explore Energy & Power Peak Pricing", "to": "/sectors/energy-power"},
                },
                "key_terms": [
                    {"term": "Equilibrium Price", "definition": "Price where quantity buyers demand equals quantity sellers supply."},
                    {"term": "Supply Shock", "definition": "Sudden factory entry, crop failure, or oil disruption shifting supply fast."},
                    {"term": "Pricing Power", "definition": "Ability to hold prices firm even when rivals discount heavily."},
                ],
                "visual_config": {
                    "scenarios": [
                        {"id": "normal", "label": "Balanced Market", "demand": 0, "supply": 0, "story": "Supply meets steady demand; incumbents earn normal cycle margins."},
                        {"id": "power", "label": "Summer Electricity Peak", "demand": 28, "supply": -5, "story": "Cooling demand hits peak while thermal/grid headroom tightens — exchange spot prices spike."},
                        {"id": "crude", "label": "Crude Oil Supply Cut", "demand": 5, "supply": -25, "story": "Lower global oil output raises fuel, polymer, and paint raw-material input costs."},
                        {"id": "paints", "label": "New Capacity / Paint War", "demand": -5, "supply": 28, "story": "Aggressive new entrants add supply and discounts — pressuring incumbent margins like FY25 paints."},
                        {"id": "pharma", "label": "Acute Medicine Surge", "demand": 22, "supply": 2, "story": "Rapid demand spike tests inventories and lifts utilization at compliant plants."},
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
                "summary": "Compare exactly how ₹100 splits for a small regional manufacturer versus a scaled national leader — both bars sum to ₹100.",
                "reading_minutes": 4,
                "layout_variant": "compare",
                "visual_key": "scale-duel",
                "what_is_it": "Economies of scale lower purchasing, manufacturing, freight, and marketing cost per unit as total output multiplies.",
                "why_it_matters": "Scale leaders earn wide margins at selling prices that barely break even for smaller competitors.",
                "how_it_works": [
                    "Large procurement orders negotiate bulk discounts on steel, flour, chemicals, and packaging.",
                    "Automated plants lower scrap and spread supervisor salaries across 10× more units.",
                    "Full truckloads and wide rural networks slash freight per unit sold.",
                ],
                "business_impact": [
                    "Strong entry barriers (factories, dealer trust, FDA approvals) protect scale profits.",
                    "Small firms compete best via niche quality, faster customization, or local service.",
                ],
                "example_payload": {
                    "sector_tag": "Exact ₹100 Split · Illustrative + Industry Anchor",
                    "classification": "illustrative",
                    "reporting_period": "Per ₹100 revenue",
                    "currency": "INR (₹)",
                    "verified_date": VERIFIED_DATE,
                    "title": "Why two firms selling at ₹100 earn ₹7 vs. ₹31",
                    "body": "At ₹100 selling price, the small player spends ₹93 (inputs ₹54, plant ₹20, freight ₹11, admin ₹8) keeping ₹7. The scaled leader spends ₹69 (inputs ₹40, plant ₹14, freight ₹7, admin ₹8) keeping ₹31 — room to invest, advertise, or cut prices.",
                    "assumptions": "Both columns sum identically to ₹100 to isolate per-unit operating cost advantage; mirrors real FMCG/industrial scale dynamics.",
                },
                "key_terms": [
                    {"term": "Economies of Scale", "definition": "Per-unit cost declining as total volume rises."},
                    {"term": "Moat / Entry Barrier", "definition": "Structural hurdle (distribution, trust, approvals, IP) slowing new rivals."},
                    {"term": "Operating Margin Gap", "definition": "Profit buffer allowing leaders to survive price wars smaller peers cannot."},
                ],
                "visual_config": {
                    "bars": [
                        {"factor": "Raw Materials", "small": 54, "large": 40, "note": "Bulk contracts unlock major input savings."},
                        {"factor": "Production / Unit", "small": 20, "large": 14, "note": "Higher utilization & automation trim unit waste."},
                        {"factor": "Freight & Logistics", "small": 11, "large": 7, "note": "Full-truckload routes beat small shipments."},
                        {"factor": "Marketing & Admin", "small": 8, "large": 8, "note": "Large firms spend equally % wise but get 10× reach."},
                        {"factor": "Operating Profit", "small": 7, "large": 31, "note": "Exact remainder: Small ₹7 vs. Large ₹31 per ₹100."},
                    ]
                },
                "sources": [{"label": "BizSamjho Reconciled ₹100 Scale Model", "url": "/methodology"}],
                "sort_order": 10,
            },
        ],
    },
    {
        "slug": "trade-and-capital",
        "title": "Trade, Capital & Returns",
        "description": "Real Indian import/export dependencies, ₹100 Cr plant CAPEX vs. OPEX math, and ROCE vs. bank RoA/RoE.",
        "sort_order": 4,
        "topics": [
            {
                "slug": "imports-exports-supply-chains",
                "lesson_number": "11",
                "title": "Global Trade",
                "short_title": "Global Trade",
                "summary": "Trace verified Indian trade flows — crude oil & ~73.7% China API imports feeding $31.12B pharma exports and $30.18B TCS global IT revenue.",
                "reading_minutes": 4,
                "layout_variant": "stage",
                "visual_key": "global-world-map",
                "what_is_it": "Modern businesses source scarce inputs internationally, add manufacturing or software value at home, and export globally for USD/EUR.",
                "why_it_matters": "Tariffs, geopolitical shipping routes, or a 5% USD/INR move can swing profits as much as a major product launch.",
                "how_it_works": [
                    "India imports critical crude/LNG fuels and ~73.7% of pharma API inputs from China (DoP).",
                    "Domestic factories & campuses convert talent/inputs into global value.",
                    "Exporters like Pharma ($31.12B FY26, Pharmexcil) and TCS ($30.18B FY25) earn foreign currency.",
                ],
                "business_impact": [
                    "Weaker ₹ lifts rupee revenue for IT/pharma exporters, but raises input bills for crude/API importers.",
                    "Diversifying suppliers (China+1, PLI parks) lowers disruption risk.",
                ],
                "example_payload": {
                    "sector_tag": "India Pharma & IT · Verified Trade Scale",
                    "classification": "actual",
                    "reporting_period": "FY25–FY26",
                    "currency": "USD Billion",
                    "verified_date": VERIFIED_DATE,
                    "title": "Two export engines, one import risk",
                    "body": "India exported $31.12B of medicines in FY26 (Pharmexcil) and TCS alone delivered $30.18B of global IT revenue in FY25 — while upstream API/KSM reliance on China (~73.7%, DoP) remains a key strategic risk.",
                    "assumptions": "Corridor map geometry is stylized; export/import share numbers cite official Pharmexcil, DoP, and TCS FY25 disclosures.",
                    "link": {"label": "Explore Pharma Global Supply Map", "to": "/sectors/pharmaceuticals#pharma-global"},
                },
                "key_terms": [
                    {"term": "Natural Hedge", "definition": "Earning revenue in USD while also buying inputs in USD — dampening FX swings."},
                    {"term": "Import Tariff", "definition": "Government border tax raising the landed cost of foreign goods."},
                    {"term": "Concentration Risk", "definition": "Vulnerability when 70%+ of a critical input comes from one country."},
                ],
                "visual_config": {
                    "corridors": [
                        {"id": "china", "label": "China", "type": "import", "goods": "~73.7% API/KSM share, electronics, solar", "x": 510, "y": 135},
                        {"id": "gulf", "label": "Middle East", "type": "import", "goods": "Crude oil & LNG energy fuel", "x": 365, "y": 175},
                        {"id": "eu", "label": "Europe", "type": "export", "goods": "Pharma, IT services, auto parts", "x": 325, "y": 95},
                        {"id": "us", "label": "United States", "type": "export", "goods": "34–35% pharma exports + major IT market", "x": 145, "y": 118},
                        {"id": "africa", "label": "Africa / LatAm", "type": "export", "goods": "Vaccines, generics & vehicles", "x": 355, "y": 248},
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
                "summary": "Model a ₹100 Cr factory built in Year 1 — comparing upfront cash CAPEX, 10-year straight-line depreciation (₹10 Cr/yr), maintenance CAPEX, and annual OPEX.",
                "reading_minutes": 4,
                "layout_variant": "compare",
                "visual_key": "capex-opex-lab",
                "what_is_it": "CAPEX builds long-life assets (factories, turbines, ovens). OPEX covers everyday recurring costs (wages, power, rent, raw material).",
                "why_it_matters": "Heavy CAPEX hits bank cash on Day 1 even though accounting spreads the expense over 10–25 years via depreciation.",
                "how_it_works": [
                    "Year 1 builds the plant: ₹100 Cr cash CAPEX leaves immediately.",
                    "10-year straight-line depreciation records ₹10 Cr/yr as non-cash expense on the Income Statement.",
                    "Years 2–5 add smaller ₹6–8 Cr maintenance CAPEX plus ₹42–50 Cr annual OPEX.",
                ],
                "business_impact": [
                    "Free Cash Flow = Operating Cash Flow − Total CAPEX (crucial when evaluating utilities & manufacturers).",
                    "Over-investing during a peak demand cycle traps cash if orders slow later.",
                ],
                "example_payload": {
                    "sector_tag": "₹100 Cr Manufacturing Plant · Illustrative 5-Yr Cash",
                    "classification": "illustrative",
                    "reporting_period": "5-year projection",
                    "currency": "INR Crore",
                    "verified_date": VERIFIED_DATE,
                    "title": "Accounting profit vs. cash actually spent",
                    "body": "In Year 1, ₹100 Cr leaves the bank for the plant, yet the Profit & Loss statement only subtracts ₹10 Cr of depreciation — explaining why Free Cash Flow can be deeply negative even in a profitable expansion year.",
                    "assumptions": "₹100 Cr initial plant CAPEX depreciated straight-line over 10 yrs (₹10 Cr/yr, zero salvage); maintenance CAPEX ₹6–8 Cr/yr; OPEX growing ₹42 → ₹50 Cr/yr.",
                },
                "key_terms": [
                    {"term": "Growth CAPEX", "definition": "Spending to expand new plants, lines, or future revenue capacity."},
                    {"term": "Maintenance CAPEX", "definition": "Ongoing upgrades required just to keep existing machines running."},
                    {"term": "Free Cash Flow (FCF)", "definition": "Operating Cash Flow minus total CAPEX — real cash left after reinvestment."},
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
                "sources": [{"label": "Standard Straight-Line Depreciation Math", "url": "/methodology"}],
                "sort_order": 12,
            },
            {
                "slug": "margins-profitability-roi",
                "lesson_number": "13",
                "title": "Margins & ROI",
                "short_title": "Margins & ROI",
                "summary": "Verify ROCE = EBIT Margin × Asset Turnover — comparing supermarkets, specialty factories, TCS-style IT services, and why banks use RoA/RoE instead.",
                "reading_minutes": 5,
                "layout_variant": "lab",
                "visual_key": "margins-roi-duel",
                "what_is_it": "Margin tells you profit per ₹100 sold. ROCE (Return on Capital Employed) tells you profit earned per ₹100 tied up in the business.",
                "why_it_matters": "A 30% margin looks glamorous — until you discover ₹500 of factory capital was needed just to sell ₹100 a year (only 6% return!).",
                "how_it_works": [
                    "ROCE = (EBIT ÷ Revenue) × (Revenue ÷ Capital Employed).",
                    "Low-margin retail (4% × 4.2× = 16.8% ROCE) competes directly with specialty manufacturing (22% × 0.8× = 17.6%).",
                    "Banks are evaluated via RoA & RoE (HDFC Bank FY25: 1.91% RoA, 14.6% RoE) because deposits/debt are raw material, not just financing.",
                ],
                "business_impact": [
                    "When ROCE comfortably beats borrowing cost (say 9%–11%), every reinvested rupee compounds shareholder value.",
                    "Growing revenue with ROCE below borrowing cost quietly destroys wealth.",
                ],
                "example_payload": {
                    "sector_tag": "HDFC Bank & TCS · FY25 Actual Context",
                    "classification": "actual",
                    "reporting_period": "FY25 (ended 31 Mar 2025)",
                    "currency": "% Ratios",
                    "verified_date": VERIFIED_DATE,
                    "title": "Why you never apply one single ratio to every sector",
                    "body": "TCS earns 24.3% operating margin on light assets (very high capital return). HDFC Bank earns 1.91% RoA which converts to 14.6% RoE through regulated banking leverage. Use ROCE for non-financial firms and RoA/RoE for lenders.",
                    "assumptions": "Supermarket (4% × 4.2×) and Specialty Factory (22% × 0.8×) are illustrative archetypes; TCS 24.3% OPM and HDFC Bank 1.91% RoA / 14.6% RoE are actual FY25 disclosures.",
                },
                "key_terms": [
                    {"term": "ROCE", "definition": "EBIT ÷ Capital Employed — measures operating return on total invested capital."},
                    {"term": "Asset Turnover", "definition": "Revenue ÷ Capital Employed — how efficiently assets generate sales."},
                    {"term": "RoA / RoE (Banks)", "definition": "Net Profit ÷ Assets (RoA) and Net Profit ÷ Equity (RoE) — standard bank return gauges."},
                ],
                "visual_config": {
                    "benchmarks": [
                        {"id": "supermarket", "name": "Supermarket (Illust.)", "margin": 4, "turnover": 4.2},
                        {"id": "factory", "name": "Specialty Mfg. (Illust.)", "margin": 22, "turnover": 0.8},
                        {"id": "it", "name": "IT Services (TCS-like)", "margin": 24, "turnover": 1.6},
                    ],
                    "bankNote": "HDFC Bank FY25 Actual: 1.91% RoA · 14.6% RoE (lenders use RoA/RoE, not EBIT/ROCE).",
                },
                "sources": [
                    {"label": "TCS FY25 Results Release (24.3% OPM)", "url": "https://www.tcs.com/"},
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
