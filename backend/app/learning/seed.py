# ruff: noqa: E501
"""Idempotent seed & snapshot builder for all 13 Business Fundamentals topics."""

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.models import LearningModuleRecord, LearningTopicRecord

TRACK_SLUG = "business-fundamentals"

MODULES_DATA: list[dict[str, object]] = [
    {
        "slug": "core-mechanics",
        "title": "How Businesses Work",
        "description": "See how ideas turn into products, how companies connect, and the six classic ways firms earn money.",
        "sort_order": 1,
        "topics": [
            {
                "slug": "how-a-business-makes-money",
                "lesson_number": "01",
                "title": "Creating Value",
                "short_title": "Creating Value",
                "summary": "Follow ₹100 through a neighbourhood bakery — from flour and oven heat to smiling customers, bills paid, and profit kept.",
                "reading_minutes": 4,
                "layout_variant": "stage",
                "visual_key": "bakery-journey",
                "what_is_it": "A business takes everyday inputs, adds skill and effort, and sells something people gladly pay more for than it cost to make.",
                "why_it_matters": "A busy shop with huge sales can still lose money if its costs quietly eat every rupee coming in.",
                "how_it_works": [
                    "Gather raw ingredients, energy, and skilled workers.",
                    "Bake, assemble, or build something genuinely useful.",
                    "Customers choose it and pay cash at the counter.",
                    "Pay rent, wages, and suppliers — whatever stays is profit.",
                ],
                "business_impact": [
                    "Stronger value lets a business charge fair prices without chasing discounts.",
                    "Even small waste in ovens or materials wipes out profit fast.",
                ],
                "example_payload": {
                    "sector_tag": "Neighbourhood Bakery",
                    "title": "One morning bake in numbers",
                    "body": "Spend ₹30 on flour & butter, ₹20 on oven gas & power, ₹25 on rent & baker wages. Sell the fresh loaves for ₹100. That ₹25 left over is your profit.",
                    "link": {"label": "See this at scale in Automotive", "to": "/sectors/automotive"},
                },
                "key_terms": [
                    {"term": "Value Creation", "definition": "Making something worth more to buyers than the cost of inputs."},
                    {"term": "Revenue", "definition": "Total money customers pay before subtracting expenses."},
                    {"term": "Profit", "definition": "Surplus remaining after all business bills are paid."},
                ],
                "visual_config": {
                    "stages": [
                        {"id": "inputs", "label": "Raw Ingredients", "amount": "₹30", "note": "Flour, butter, sugar, yeast — the building blocks arrive every morning."},
                        {"id": "operations", "label": "Bakery Oven", "amount": "₹20", "note": "Skilled bakers mix, proof, and bake dough into warm loaves."},
                        {"id": "product", "label": "Fresh Bread", "amount": "Ready", "note": "Loaves sit fresh on the shelf — ready to solve breakfast."},
                        {"id": "customer", "label": "Customer Pays", "amount": "+₹100", "note": "Shoppers buy loaves because the taste and convenience beat ₹100."},
                        {"id": "expenses", "label": "Bills & Wages", "amount": "−₹75", "note": "Flour (₹30), power (₹20), and rent/staff (₹25) get paid first."},
                        {"id": "profit", "label": "Profit Kept", "amount": "₹25", "note": "The real surplus left to grow the shop or reward the owner."},
                    ]
                },
                "sources": [{"label": "BizSamjho Illustrated Model (Illustrative)", "url": "/methodology"}],
                "sort_order": 1,
            },
            {
                "slug": "suppliers-and-customers",
                "lesson_number": "02",
                "title": "Supply Chain Roles",
                "short_title": "Supply Chain Roles",
                "summary": "Products move forward from farms and factories to shops. Money moves the exact opposite way — watch both streams live.",
                "reading_minutes": 4,
                "layout_variant": "stage",
                "visual_key": "supply-ecosystem",
                "what_is_it": "The chain of specialists — suppliers, factories, warehouses, trucks, shops, and customers — that turns raw materials into daily essentials.",
                "why_it_matters": "No single company does everything. A delay or price spike at one link quickly reaches your wallet.",
                "how_it_works": [
                    "Physical goods travel left-to-right from raw source to customer hands.",
                    "Payments flow right-to-left from customers all the way back to suppliers.",
                    "Each link adds a specialized skill and takes a slice of the final price.",
                ],
                "business_impact": [
                    "Relying on a single supplier exposes the whole chain to shutdowns.",
                    "Smooth coordination lowers warehouse waste and delivery delays.",
                ],
                "example_payload": {
                    "sector_tag": "Pharmaceuticals",
                    "title": "From chemical drum to pharmacy counter",
                    "body": "Chemical plants supply starting ingredients, API factories craft active molecules, drugmakers press tablets, distributors move crates, and chemists dispense to patients.",
                    "link": {"label": "Explore Pharmaceuticals", "to": "/sectors/pharmaceuticals"},
                },
                "key_terms": [
                    {"term": "Upstream", "definition": "Suppliers providing raw materials and parts before manufacturing."},
                    {"term": "Downstream", "definition": "Distributors, shops, and customers moving goods toward final use."},
                    {"term": "Value Split", "definition": "Share of the ₹100 retail price captured by each player in the chain."},
                ],
                "visual_config": {
                    "nodes": [
                        {"id": "supplier", "title": "Raw Suppliers", "sub": "Mines, Farms, Chemicals", "share": "₹18", "role": "Extract or refine basic steel, grain, crude oil, or chemicals."},
                        {"id": "factory", "title": "Manufacturers", "sub": "Factories & Assembly", "share": "₹32", "role": "Turn raw inputs into tested, branded finished products."},
                        {"id": "warehouse", "title": "Distributors", "sub": "Warehouses & Trucks", "share": "₹14", "role": "Store bulk crates and ship reliably across cities."},
                        {"id": "retail", "title": "Retailers", "sub": "Shops & Pharmacies", "share": "₹18", "role": "Display products where shoppers can conveniently buy them."},
                        {"id": "customer", "title": "Customers", "sub": "Homes & Businesses", "share": "Pays ₹100", "role": "Final demand engine whose payment funds the entire chain."},
                    ]
                },
                "sources": [{"label": "BizSamjho Ecosystem Framework", "url": "/methodology"}],
                "sort_order": 2,
            },
            {
                "slug": "business-models-revenue",
                "lesson_number": "03",
                "title": "Business Models",
                "short_title": "Business Models",
                "summary": "Six classic blueprints explaining who pays, what is sold, and how predictable the cash coming in really is.",
                "reading_minutes": 4,
                "layout_variant": "compare",
                "visual_key": "business-models",
                "what_is_it": "A business model is the commercial blueprint showing who pays you, what they buy, and how often money lands in your bank.",
                "why_it_matters": "Even inside one industry, a subscription company earns steady monthly cash while a one-time seller has to win customers fresh every month.",
                "how_it_works": [
                    "Direct sales earn once per unit; recurring models earn repeatedly.",
                    "Marketplaces earn small fees without owning factory machines.",
                    "Banks earn a spread between deposit rates paid and loan rates charged.",
                ],
                "business_impact": [
                    "Predictable recurring cash makes planning and borrowing much easier.",
                    "Capital-light platforms often grow faster with smaller upfront bills.",
                ],
                "example_payload": {
                    "sector_tag": "Banking vs. Auto",
                    "title": "Same economy, opposite engines",
                    "body": "A carmaker earns a large lump sum when you drive off the lot. A bank earns quiet, steady interest every single month for 15–20 years on a home loan.",
                    "link": {"label": "Explore Banking & Finance", "to": "/sectors/banking-finance"},
                },
                "key_terms": [
                    {"term": "Recurring Revenue", "definition": "Predictable sales that repeat automatically (subscriptions, refills)."},
                    {"term": "Interest Spread", "definition": "Gap between loan interest earned and deposit interest paid."},
                    {"term": "Take Rate", "definition": "Small commission a marketplace keeps from every order."},
                ],
                "visual_config": {
                    "models": [
                        {"id": "direct", "name": "Direct Product Sales", "whoPays": "Individual / Corporate Buyer", "whatSold": "Physical finished product", "howEarned": "One-time price minus unit cost", "example": "Cars, phones, furniture", "stability": 58},
                        {"id": "subscription", "name": "Subscription", "whoPays": "Active members / offices", "whatSold": "Ongoing access or service", "howEarned": "Monthly or annual recurring fee", "example": "Cloud software, streaming, telecom", "stability": 92},
                        {"id": "recurring", "name": "Recurring Purchases", "whoPays": "Repeat households / patients", "whatSold": "Consumables & refills", "howEarned": "Frequent repeat shelf orders", "example": "Chronic medicines, razor blades, ink", "stability": 84},
                        {"id": "marketplace", "name": "Marketplace", "whoPays": "Sellers (and/or buyers)", "whatSold": "Matchmaking & trust", "howEarned": "Small commission % per order", "example": "E-commerce apps, stock exchanges", "stability": 76},
                        {"id": "spread", "name": "Banking Spread", "whoPays": "Borrowers paying EMIs", "whatSold": "Access to money today", "howEarned": "Loan rate − deposit rate", "example": "Commercial banks, NBFCs", "stability": 78},
                        {"id": "b2b", "name": "B2B Contracts", "whoPays": "Large enterprises / govts", "whatSold": "Custom bulk production", "howEarned": "Multi-year signed order books", "example": "Pharma CDMOs, power EPCs", "stability": 86},
                    ]
                },
                "sources": [{"label": "Company Annual Reports & Industry Filings", "url": "/methodology"}],
                "sort_order": 3,
            },
        ],
    },
    {
        "slug": "money-and-statements",
        "title": "Costs, Profits & Money",
        "description": "Watch ₹100 shrink into profit, feel fixed-cost leverage, balance assets with debt, and trace real bank cash.",
        "sort_order": 2,
        "topics": [
            {
                "slug": "revenue-expenses-profit",
                "lesson_number": "04",
                "title": "Revenue & Profit",
                "short_title": "Revenue & Profit",
                "summary": "Start with ₹100 of sales and slide your costs live to watch gross, operating, and net profit expand or vanish.",
                "reading_minutes": 4,
                "layout_variant": "lab",
                "visual_key": "revenue-waterfall",
                "what_is_it": "Revenue is total sales entering the cash register. Profit is what actually stays after every supplier bill, salary, loan cost, and tax.",
                "why_it_matters": "A company doubling sales means nothing if expenses triple right alongside it.",
                "how_it_works": [
                    "Start at total sales (Revenue).",
                    "Subtract direct raw materials to get Gross Profit.",
                    "Subtract staff, rent, and marketing to get Operating Profit.",
                    "Subtract interest and taxes to reach Net Profit.",
                ],
                "business_impact": [
                    "In thin-margin sectors like groceries, a tiny ₹2 cost jump can halve net profit.",
                    "Pricing power protects profit even when raw materials rise.",
                ],
                "example_payload": {
                    "sector_tag": "Supermarket",
                    "title": "₹100 grocery basket breakdown",
                    "body": "Out of ₹100 at checkout, roughly ₹80 pays food suppliers, ₹14 covers store rent, chillers, and cashiers, ₹2 covers tax/interest — leaving ₹4 as net profit.",
                },
                "key_terms": [
                    {"term": "Top Line", "definition": "Sales revenue at the very top of the profit statement."},
                    {"term": "Bottom Line", "definition": "Final net profit after every single expense is deducted."},
                    {"term": "Net Margin", "definition": "Net profit expressed as a share of total revenue."},
                ],
                "visual_config": {"defaultRevenue": 100, "defaultCogs": 55, "defaultOpex": 25, "defaultInterestTax": 8},
                "sources": [{"label": "Illustrative ₹100 Financial Model", "url": "/methodology"}],
                "sort_order": 4,
            },
            {
                "slug": "fixed-vs-variable-costs",
                "lesson_number": "05",
                "title": "Fixed vs. Variable Costs",
                "short_title": "Fixed vs. Variable",
                "summary": "Crank bakery production up and down to watch why unit costs plunge when ovens stay full — and sting when the shop is quiet.",
                "reading_minutes": 4,
                "layout_variant": "lab",
                "visual_key": "bakery-volume",
                "what_is_it": "Fixed costs arrive every month no matter what you sell (rent, oven loan, core staff). Variable costs rise with every extra loaf baked (flour, butter, box).",
                "why_it_matters": "High fixed costs create huge upside during busy booms, but heavy pain whenever sales dip below break-even.",
                "how_it_works": [
                    "Fixed bills get split across every loaf sold that month.",
                    "Doubling output cuts fixed cost per loaf right in half.",
                    "Past the break-even point, every extra sale mostly feeds profit.",
                ],
                "business_impact": [
                    "Car plants, airlines, and hotels chase high utilization to cover fixed costs.",
                    "Variable-cost models stay safer during sudden demand slowdowns.",
                ],
                "example_payload": {
                    "sector_tag": "Auto Manufacturer",
                    "title": "Full shift vs. half-empty factory",
                    "body": "A plant pays similar bills for robots, land, and engineers whether it builds 500 or 1,000 cars a day — so fuller lines dramatically boost margin per car.",
                    "link": {"label": "Explore Automotive Sector", "to": "/sectors/automotive"},
                },
                "key_terms": [
                    {"term": "Fixed Cost", "definition": "Stable monthly bills like rent, salaried staff, and depreciation."},
                    {"term": "Variable Cost", "definition": "Direct cost added for every extra unit made (flour, steel, packaging)."},
                    {"term": "Break-Even", "definition": "Exact sales volume where total revenue equals total costs."},
                ],
                "visual_config": {"fixedMonthly": 12000, "variablePerUnit": 25, "pricePerUnit": 65, "defaultUnits": 400},
                "sources": [{"label": "Illustrative Bakery Economics", "url": "/methodology"}],
                "sort_order": 5,
            },
            {
                "slug": "gross-margin-ebitda",
                "lesson_number": "06",
                "title": "Profit Layers",
                "short_title": "Profit Layers",
                "summary": "Click every bar of the 9-step profit waterfall from Revenue all the way down through COGS, EBITDA, EBIT, and Net Profit.",
                "reading_minutes": 4,
                "layout_variant": "lab",
                "visual_key": "profit-waterfall",
                "what_is_it": "Analysts slice profit into steps so you can instantly spot whether a squeeze comes from raw materials, staff overhead, machines, debt, or taxes.",
                "why_it_matters": "Two companies with identical net profit can hide very different operational quality and debt risk underneath.",
                "how_it_works": [
                    "Revenue − COGS = Gross Profit (pricing power over raw inputs).",
                    "Gross Profit − OpEx = EBITDA (core cash operating profit).",
                    "EBITDA − Depreciation = EBIT (profit after machine wear).",
                    "EBIT − Interest & Tax = Net Profit (final owner earnings).",
                ],
                "business_impact": [
                    "Watch Gross Margin for input inflation or price wars.",
                    "Watch EBITDA-to-Net gap for heavy debt or ageing factory costs.",
                ],
                "example_payload": {
                    "sector_tag": "Pharmaceuticals",
                    "title": "Why specialty drugs keep high EBITDA",
                    "body": "Patented medicines spend little per pill on raw ingredients (high Gross Profit), spend heavily on R&D and specialists (OpEx), and still keep healthy EBITDA margins.",
                    "link": {"label": "See Pharma Business Models", "to": "/sectors/pharmaceuticals/business-models"},
                },
                "key_terms": [
                    {"term": "EBITDA", "definition": "Core operating earnings before interest, taxes, depreciation, and amortisation."},
                    {"term": "Depreciation", "definition": "Yearly accounting charge reflecting gradual wear on factories and gear."},
                    {"term": "EBIT", "definition": "Operating profit after accounting for machine/asset wear."},
                ],
                "visual_config": {
                    "steps": [
                        {"id": "rev", "label": "Revenue", "base": 0, "val": 100, "kind": "total", "explain": "Every ₹100 collected from customers before any costs."},
                        {"id": "cogs", "label": "COGS", "base": 62, "val": 38, "kind": "cost", "explain": "Direct raw materials, packaging, and factory wages to build the goods."},
                        {"id": "gp", "label": "Gross Profit", "base": 0, "val": 62, "kind": "sub", "explain": "Shows raw pricing power above ingredient costs."},
                        {"id": "opex", "label": "OpEx", "base": 36, "val": 26, "kind": "cost", "explain": "Office salaries, marketing, R&D, logistics, and admin bills."},
                        {"id": "ebitda", "label": "EBITDA", "base": 0, "val": 36, "kind": "sub", "explain": "Core operating profit before financing, taxes, and asset wear."},
                        {"id": "dep", "label": "Depreciation", "base": 29, "val": 7, "kind": "cost", "explain": "Yearly slice of factory/equipment wear (non-cash accounting cost)."},
                        {"id": "ebit", "label": "EBIT", "base": 0, "val": 29, "kind": "sub", "explain": "True operating profit after counting equipment ageing."},
                        {"id": "inttax", "label": "Int. & Tax", "base": 19, "val": 10, "kind": "cost", "explain": "Loan interest paid to banks plus corporate income taxes."},
                        {"id": "net", "label": "Net Profit", "base": 0, "val": 19, "kind": "total", "explain": "Final bottom line left for shareholders or reinvestment."},
                    ]
                },
                "sources": [{"label": "Standard Corporate Income Statement Structure", "url": "/methodology"}],
                "sort_order": 6,
            },
            {
                "slug": "assets-liabilities-equity",
                "lesson_number": "07",
                "title": "Balance Sheet",
                "short_title": "Balance Sheet",
                "summary": "Switch between a Factory, Supermarket, Bank, and Software firm to see how Assets always balance Liabilities + Equity.",
                "reading_minutes": 4,
                "layout_variant": "compare",
                "visual_key": "balance-builder",
                "what_is_it": "A single-day photo showing everything a business owns (Assets) and exactly who funded it — lenders (Liabilities) or owners (Equity).",
                "why_it_matters": "Strong profits cannot save a company buried under short-term debt it cannot repay.",
                "how_it_works": [
                    "Left side lists Assets: cash, stock, unpaid customer bills, factories, IP.",
                    "Right side lists Funding: bank loans, supplier credit, deposits, owner equity.",
                    "Left and right always total the exact same rupee amount.",
                ],
                "business_impact": [
                    "Banks naturally carry huge liabilities because customer deposits fund loans.",
                    "Software companies stay light on factories and heavy on cash & IP.",
                ],
                "example_payload": {
                    "sector_tag": "Bank vs. Factory",
                    "title": "Two completely different balance sheets",
                    "body": "A car factory’s biggest asset is welding robots and assembly plants. A bank’s biggest asset is loans given to families and businesses.",
                    "link": {"label": "Explore Banking & Finance", "to": "/sectors/banking-finance"},
                },
                "key_terms": [
                    {"term": "Asset", "definition": "Resources a company owns that help earn future cash."},
                    {"term": "Liability", "definition": "Debts, deposits, or bills owed to outside parties."},
                    {"term": "Equity", "definition": "Shareholders’ net worth left if debts were paid off (Assets − Liabilities)."},
                ],
                "visual_config": {
                    "presets": {
                        "factory": {
                            "label": "Auto Factory",
                            "summary": "Heavy plants & machinery dominate assets; balanced debt and equity.",
                            "assets": [{"label": "Cash", "val": 12, "color": "var(--chart-2)"}, {"label": "Inventory & Bills", "val": 26, "color": "var(--chart-3)"}, {"label": "Plants & Machines", "val": 62, "color": "var(--chart-5)"}],
                            "funding": [{"label": "Debt & Payables", "val": 52, "color": "var(--chart-4)"}, {"label": "Owner Equity", "val": 48, "color": "var(--chart-1)"}],
                        },
                        "supermarket": {
                            "label": "Supermarket",
                            "summary": "Fast shelf turnover and supplier credit fund store stock.",
                            "assets": [{"label": "Cash", "val": 18, "color": "var(--chart-2)"}, {"label": "Shelf Stock", "val": 42, "color": "var(--chart-3)"}, {"label": "Store Fixtures", "val": 40, "color": "var(--chart-5)"}],
                            "funding": [{"label": "Supplier Credit & Debt", "val": 55, "color": "var(--chart-4)"}, {"label": "Owner Equity", "val": 45, "color": "var(--chart-1)"}],
                        },
                        "bank": {
                            "label": "Commercial Bank",
                            "summary": "Customer loans are the main asset; deposits are the main liability.",
                            "assets": [{"label": "RBI Cash / Reserves", "val": 14, "color": "var(--chart-2)"}, {"label": "Loans Given", "val": 80, "color": "var(--chart-3)"}, {"label": "Branches & Tech", "val": 6, "color": "var(--chart-5)"}],
                            "funding": [{"label": "Deposits & Debt", "val": 88, "color": "var(--chart-4)"}, {"label": "Equity Buffer", "val": 12, "color": "var(--chart-1)"}],
                        },
                        "software": {
                            "label": "Software Firm",
                            "summary": "Minimal factories — cash reserves and digital IP dominate.",
                            "assets": [{"label": "Cash & Liquid", "val": 62, "color": "var(--chart-2)"}, {"label": "Receivables", "val": 8, "color": "var(--chart-3)"}, {"label": "IP & Laptops", "val": 30, "color": "var(--chart-5)"}],
                            "funding": [{"label": "Low Liabilities", "val": 22, "color": "var(--chart-4)"}, {"label": "High Equity", "val": 78, "color": "var(--chart-1)"}],
                        },
                    }
                },
                "sources": [{"label": "Universal Balance Sheet Identity", "url": "/methodology"}],
                "sort_order": 7,
            },
            {
                "slug": "working-capital",
                "lesson_number": "08",
                "title": "Cash Flow",
                "short_title": "Cash Flow",
                "summary": "Watch a coin orbit the cash-conversion cycle — and stretch customer payment days to see why profitable firms still run dry.",
                "reading_minutes": 4,
                "layout_variant": "stage",
                "visual_key": "cash-cycle",
                "what_is_it": "Cash flow is real money hitting your bank account. Working capital is the cash stuck waiting inside inventory and unpaid customer invoices.",
                "why_it_matters": "A fast-growing company showing healthy profits can still bounce payroll if customers take 120 days to pay.",
                "how_it_works": [
                    "Spend cash upfront to buy raw materials.",
                    "Stock sits in inventory while products are built.",
                    "Invoice goes out — accounting records a sale before cash arrives.",
                    "Cash finally returns when the customer clears the bill.",
                ],
                "business_impact": [
                    "Supermarkets enjoy negative working capital (cash first, pay suppliers later).",
                    "Infra contractors must monitor late government/utility payments closely.",
                ],
                "example_payload": {
                    "sector_tag": "Supermarket vs. Infra",
                    "title": "Same ₹100 sale, opposite wait times",
                    "body": "A supermarket collects ₹100 at checkout in seconds. A power-substation contractor may wait 90–150 days after finishing work to receive final payment.",
                },
                "key_terms": [
                    {"term": "Cash Conversion Cycle", "definition": "Total days from spending cash on inputs to collecting customer cash."},
                    {"term": "Receivables", "definition": "Unpaid customer bills promised for later."},
                    {"term": "Payables", "definition": "Grace days suppliers give you before their bill is due."},
                ],
                "visual_config": {"defaultInvDays": 40, "defaultRecDays": 55, "defaultPayDays": 30},
                "sources": [{"label": "Working Capital Management Framework", "url": "/methodology"}],
                "sort_order": 8,
            },
        ],
    },
    {
        "slug": "markets-and-competition",
        "title": "Markets & Strategy",
        "description": "See real-world price shocks on live curves and duel a small shop against a national giant.",
        "sort_order": 3,
        "topics": [
            {
                "slug": "demand-supply-pricing",
                "lesson_number": "09",
                "title": "Demand & Supply",
                "short_title": "Demand & Supply",
                "summary": "Trigger summer heatwaves, medicine rushes, or commodity gluts to see how market equilibrium prices move immediately.",
                "reading_minutes": 4,
                "layout_variant": "market",
                "visual_key": "demand-supply-lab",
                "what_is_it": "Demand tracks what buyers want at each price. Supply tracks what sellers offer. Prices settle where the two lines cross.",
                "why_it_matters": "Even well-run firms lose margin when industry oversupply forces price wars across every rival.",
                "how_it_works": [
                    "Higher demand with tight supply pushes market prices up.",
                    "Flooding the market with new supply pushes prices down.",
                    "Unique brands and patents keep pricing power steadier than commodities.",
                ],
                "business_impact": [
                    "Watch capacity announcements — too many new factories often foreshadow falling prices.",
                    "Scarcity benefits upstream suppliers with spare production ready.",
                ],
                "example_payload": {
                    "sector_tag": "Energy & Power",
                    "title": "Summer heatwave electricity surge",
                    "body": "When May temperatures climb and millions of ACs switch on together, peak power demand spikes past supply — sending short-term exchange prices sharply higher.",
                    "link": {"label": "Explore Energy & Power", "to": "/sectors/energy-power"},
                },
                "key_terms": [
                    {"term": "Equilibrium Price", "definition": "Price point where buyer demand equals seller supply."},
                    {"term": "Oversupply", "definition": "More output than buyers need, forcing discounts."},
                    {"term": "Pricing Power", "definition": "Ability to nudge prices higher without losing most buyers."},
                ],
                "visual_config": {
                    "scenarios": [
                        {"id": "normal", "label": "Normal Market", "demand": 0, "supply": 0, "story": "Buyers and sellers stay balanced with steady margins."},
                        {"id": "summer", "label": "Summer Power Spike", "demand": 25, "supply": -5, "story": "ACs surge while grid capacity is tight — spot electricity prices jump."},
                        {"id": "medicine", "label": "Medicine Rush", "demand": 20, "supply": 0, "story": "Urgent health demand lifts volumes and stretches existing factories."},
                        {"id": "glut", "label": "Commodity Oversupply", "demand": -5, "supply": 28, "story": "Too many new plants open at once — prices drop and weaker rivals bleed."},
                    ]
                },
                "sources": [{"label": "Microeconomics Equilibrium Model", "url": "/methodology"}],
                "sort_order": 9,
            },
            {
                "slug": "demand-supply-barriers",
                "lesson_number": "10",
                "title": "Scale & Competition",
                "short_title": "Scale & Competition",
                "summary": "Compare a small corner business against a national leader across purchasing power, production, logistics, and marketing.",
                "reading_minutes": 4,
                "layout_variant": "compare",
                "visual_key": "scale-duel",
                "what_is_it": "Economies of scale mean getting bigger lowers your cost per unit — letting leaders earn healthy profits at prices smaller rivals cannot match.",
                "why_it_matters": "Market share and entry barriers decide whether profits stay protected for years or get competed away.",
                "how_it_works": [
                    "Bulk buying unlocks supplier discounts smaller players never get.",
                    "National trucks and warehouses move goods far cheaper per item.",
                    "Ad budgets and R&D spread across millions more units sold.",
                ],
                "business_impact": [
                    "Low entry barriers invite copycats and thin industry profits.",
                    "Scale leaders reinvest savings into better quality and lower prices.",
                ],
                "example_payload": {
                    "sector_tag": "Retail Chains",
                    "title": "Corner shop vs. national supermarket",
                    "body": "A giant chain negotiates truckload prices directly with brands, cutting item costs enough to offer everyday discounts while staying profitable.",
                },
                "key_terms": [
                    {"term": "Economies of Scale", "definition": "Per-unit cost shrinking as total output grows."},
                    {"term": "Market Share", "definition": "Company’s percentage slice of total industry revenue."},
                    {"term": "Entry Barrier", "definition": "Hurdles like factories, licences, or trust blocking newcomers."},
                ],
                "visual_config": {
                    "bars": [
                        {"factor": "Purchasing Cost", "small": 52, "large": 38, "note": "Bulk contracts cut input price."},
                        {"factor": "Production / Unit", "small": 20, "large": 13, "note": "Automated lines reduce waste."},
                        {"factor": "Distribution", "small": 12, "large": 7, "note": "Full trucks beat small drops."},
                        {"factor": "Marketing & Admin", "small": 9, "large": 6, "note": "Brand spreads over huge sales."},
                        {"factor": "Profit Kept", "small": 7, "large": 36, "note": "Scale opens room to win price or margin."},
                    ]
                },
                "sources": [{"label": "Illustrative Unit-Cost Comparison", "url": "/methodology"}],
                "sort_order": 10,
            },
        ],
    },
    {
        "slug": "trade-and-capital",
        "title": "Trade, Capital & Returns",
        "description": "Trace world trade routes, contrast building vs. running a plant, and discover two paths to great ROI.",
        "sort_order": 4,
        "topics": [
            {
                "slug": "imports-exports-supply-chains",
                "lesson_number": "11",
                "title": "Global Trade",
                "short_title": "Global Trade",
                "summary": "Explore an interactive world trade map connecting India with crude, APIs, electronics, and major export markets.",
                "reading_minutes": 4,
                "layout_variant": "stage",
                "visual_key": "global-world-map",
                "what_is_it": "Global trade lets countries import inputs they lack locally, add manufacturing value at home, and export finished goods around the world.",
                "why_it_matters": "A tariff announcement, shipping delay, or currency move across the ocean can change an Indian company’s earnings overnight.",
                "how_it_works": [
                    "Import critical fuels, chemicals, and specialized parts.",
                    "Process, engineer, and test inside domestic factories.",
                    "Export finished medicines, vehicles, or software for USD/EUR.",
                ],
                "business_impact": [
                    "Weaker ₹ helps exporters earn more locally — but makes imports costlier.",
                    "Tariffs push firms to build domestic backup suppliers.",
                ],
                "example_payload": {
                    "sector_tag": "Pharma & Energy",
                    "title": "Inputs in, global exports out",
                    "body": "India imports crude oil for energy and ~73.7% of key pharma API inputs from China, while exporting over $31B of medicines worldwide.",
                    "link": {"label": "Explore Pharma Global Map", "to": "/sectors/pharmaceuticals#pharma-global"},
                },
                "key_terms": [
                    {"term": "Import Dependence", "definition": "Share of crucial inputs bought from foreign suppliers."},
                    {"term": "Tariff", "definition": "Tax charged by a government on imported goods."},
                    {"term": "Exchange Rate (FX)", "definition": "Conversion price between currencies (e.g., ₹ per USD)."},
                ],
                "visual_config": {
                    "corridors": [
                        {"id": "china", "label": "China", "type": "import", "goods": "APIs, KSMs, Electronics, Solar cells", "x": 510, "y": 135},
                        {"id": "gulf", "label": "Middle East", "type": "import", "goods": "Crude oil & LNG fuel", "x": 365, "y": 175},
                        {"id": "eu", "label": "Europe", "type": "export", "goods": "Medicines, auto parts, engineering", "x": 325, "y": 95},
                        {"id": "us", "label": "United States", "type": "export", "goods": "Generic drugs, IT, textiles", "x": 145, "y": 118},
                        {"id": "africa", "label": "Africa / LatAm", "type": "export", "goods": "Vaccines, two-wheelers, generics", "x": 355, "y": 248},
                    ],
                    "hub": {"label": "India Hub", "x": 452, "y": 182},
                },
                "sources": [{"label": "DoP / Pharmexcil / Trade Overview", "url": "/methodology"}],
                "sort_order": 11,
            },
            {
                "slug": "capex-vs-opex",
                "lesson_number": "12",
                "title": "CAPEX vs. OPEX",
                "short_title": "CAPEX vs. OPEX",
                "summary": "Compare building a factory once (huge Year 1 spike) with paying everyday salaries, power, and maintenance bills for years.",
                "reading_minutes": 4,
                "layout_variant": "compare",
                "visual_key": "capex-opex-lab",
                "what_is_it": "CAPEX (Capital Expenditure) buys long-lasting assets like factories or solar farms. OPEX (Operating Expenditure) pays daily bills like wages, electricity, and rent.",
                "why_it_matters": "Heavy upfront CAPEX takes years to earn back — so demand mistakes hurt far more than in asset-light firms.",
                "how_it_works": [
                    "CAPEX hits cash immediately and sits on the Balance Sheet as an asset.",
                    "Each year, depreciation gradually expenses a slice of that asset.",
                    "OPEX hits the Income Statement right inside the year spent.",
                ],
                "business_impact": [
                    "Growth CAPEX expands future sales; maintenance CAPEX keeps existing plants running.",
                    "Low-CAPEX businesses often turn more profit into free cash.",
                ],
                "example_payload": {
                    "sector_tag": "Power & Bakery",
                    "title": "Buying the oven vs. buying flour",
                    "body": "Building a ₹100 Cr factory (or buying a commercial bakery oven) is CAPEX. Paying workers, power, and raw ingredients every month is OPEX.",
                },
                "key_terms": [
                    {"term": "CAPEX", "definition": "Upfront spending on long-life plants, machines, or infrastructure."},
                    {"term": "OPEX", "definition": "Ongoing monthly bills required to keep operations running."},
                    {"term": "Depreciation", "definition": "Spreading a big asset’s cost across its useful working years."},
                ],
                "visual_config": {
                    "years": [
                        {"year": "Yr 1", "capex": 120, "opex": 26, "depreciation": 12},
                        {"year": "Yr 2", "capex": 14, "opex": 30, "depreciation": 13},
                        {"year": "Yr 3", "capex": 12, "opex": 34, "depreciation": 14},
                        {"year": "Yr 4", "capex": 16, "opex": 37, "depreciation": 15},
                        {"year": "Yr 5", "capex": 12, "opex": 40, "depreciation": 16},
                    ]
                },
                "sources": [{"label": "Illustrative 5-Year Plant Cash Profile", "url": "/methodology"}],
                "sort_order": 12,
            },
            {
                "slug": "margins-profitability-roi",
                "lesson_number": "13",
                "title": "Margins & ROI",
                "short_title": "Margins & ROI",
                "summary": "Discover how a thin-margin supermarket and a high-margin factory can tie on returns — plus build your own custom business.",
                "reading_minutes": 4,
                "layout_variant": "lab",
                "visual_key": "margins-roi-duel",
                "what_is_it": "Margin is how much you keep per ₹100 sold. ROI (or ROCE) is how much profit you earn per ₹100 of capital tied up inside the business.",
                "why_it_matters": "A 30% margin looks dazzling — until you discover the company locked up ten times too much cash in factories to earn it.",
                "how_it_works": [
                    "ROI ≈ Operating Margin × Asset Turnover (how fast capital turns into sales).",
                    "Supermarkets turn tiny 4% margins into strong ROI by selling stock super fast.",
                    "Specialty factories turn slower stock into strong ROI using 20%+ margins.",
                ],
                "business_impact": [
                    "Businesses earning ROI above their borrowing cost compound wealth.",
                    "Growing sales when ROI sits below borrowing cost actually destroys value.",
                ],
                "example_payload": {
                    "sector_tag": "Supermarket vs. Factory",
                    "title": "Fast checkout vs. high margin",
                    "body": "A supermarket (4% margin × 4.2× turnover = 16.8% ROI) nearly matches a specialty factory (22% margin × 0.8× turnover = 17.6% ROI).",
                },
                "key_terms": [
                    {"term": "ROI / ROCE", "definition": "Profit earned relative to total capital tied up in the business."},
                    {"term": "Asset Turnover", "definition": "Rupees of annual sales generated per rupee of assets."},
                    {"term": "Capital Efficiency", "definition": "Delivering strong returns without locking up excess cash."},
                ],
                "visual_config": {
                    "benchmarks": [
                        {"id": "supermarket", "name": "Supermarket", "margin": 4, "turnover": 4.2},
                        {"id": "factory", "name": "Specialty Factory", "margin": 22, "turnover": 0.8},
                        {"id": "software", "name": "Software Firm", "margin": 28, "turnover": 1.3},
                    ]
                },
                "sources": [{"label": "DuPont / Capital Efficiency Formula", "url": "/methodology"}],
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
