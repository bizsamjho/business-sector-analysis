"""Verified company case study: Techno Electric & Engineering Company Ltd. (NSE: TECHNOE).

All financial figures are explicitly dated, Consolidated (unless labeled Standalone),
denominated in INR Crore, and sourced from company investor disclosures, exchange filings,
and ICICI Direct / verified financial press summaries checked on 2026-12-21.

Unavailable items (such as next confirmed board-meeting date) are labeled unavailable
rather than guessed.
"""

TECHNO_ELECTRIC_COMPANY: dict[str, object] = {
    "id": "techno-electric",
    "slug": "techno-electric",
    "name": "Techno Electric & Engineering Company Limited",
    "ticker": "TECHNOE",
    "exchange": "NSE",
    "tagline": "Power infrastructure builder connecting substations, smart meters & hyperscale data centres.",
    "summary": (
        "Techno Electric is NOT a pure-play transformer manufacturer. It is a specialized Power "
        "Infrastructure EPC contractor, smart-metering operator, and emerging data-centre "
        "developer that designs, builds, and commissions high-voltage substations (up to 765 kV) "
        "— using transformers manufactured by OEMs alongside switchgear and grid systems."
    ),
    "ecosystem_role": "Power T&D EPC Contractor, Smart Metering (AMI) & Data Centre Infrastructure",
    "related_sector_slug": "indian-transformer",
    "last_reported_period": "Q2 FY27 (Ended Sep 2026) · Full Year FY26 (Ended Mar 2026)",
    "last_verified_date": "2026-12-21",
    "classification": {
        "functional_route": [
            "Energy & Power",
            "Power Transmission & Distribution",
            "Substation EPC & Grid Infrastructure",
            "Techno Electric (TECHNOE)",
        ],
        "official_classification": [
            "Industrials",
            "Capital Goods",
            "Power Infrastructure / Construction & EPC",
        ],
        "ecosystem_role": "Downstream EPC Integrator & Asset Operator (Buys & integrates transformers)",
        "is_pure_play_transformer_oem": False,
        "explanation": (
            "In BizSamjho's functional view, Techno Electric sits right inside the Energy & Power "
            "T&D ecosystem because its projects literally build the substations where transformers "
            "live. Officially on NSE, it maps to Capital Goods / Power Construction & EPC rather "
            "than transformer manufacturing."
        ),
    },
    "eli5_overview": {
        "what_is_it": (
            "An engineering and construction company that builds the high-voltage 'switching "
            "yards' (substations) of India's electricity grid — and increasingly installs smart "
            "electricity meters and builds massive power-hungry data centres."
        ),
        "what_it_does": (
            "Instead of owning giant transformer factories, it designs complete substation projects, "
            "buys equipment like transformers and switchgear from OEMs, manages civil construction, "
            "wires everything safely, tests it, and hands over a working grid facility."
        ),
        "who_are_customers": (
            "Major public and private power owners — led by Power Grid Corporation of India "
            "(PGCIL, ~27.6% of FY26-end order book), Adani Energy Solutions (~13.3%), state "
            "transmission utilities (e.g., RRVPNL), and state DISCOMs."
        ),
        "how_it_makes_money": (
            "Earns milestone-based construction fees (EPC), recurring annuity/TOTEX payments on "
            "smart-metering contracts (DBFOT), transmission asset earnings (TBCB), and growing "
            "digital-infrastructure revenues from commissioned data centres."
        ),
    },
    "simple_analogy": (
        "Think of building a hospital: transformer makers build the specialized MRI machines, "
        "while Techno Electric acts like the master engineering contractor who designs the building, "
        "installs every machine, connects the wiring, tests safety, and hands over the keys."
    ),
    "business_segments": [
        {
            "id": "epc-transmission",
            "name": "Transmission & Substation EPC (Core)",
            "status": "operational",
            "plain_summary": "The company's core backbone — turnkey extra-high-voltage (up to 765 kV) substations and switchyards.",
            "what_it_does": "Engineering, procurement, civil construction, erection, and commissioning of substations and transmission links.",
            "key_details": "Anchored by PGCIL, Adani Energy Solutions, state utilities, and Nepal MCA. Represents ~65% of the March 31, 2026 unexecuted order book (~₹6,185 Cr).",
            "order_book_share_pct": 65.0,
            "revenue_note": "Primary historical revenue and profit engine.",
        },
        {
            "id": "smart-metering",
            "name": "Smart Metering (AMI / DBFOT)",
            "status": "operational",
            "plain_summary": "Installing and operating connected digital electricity meters for state utilities under RDSS.",
            "what_it_does": "Deploys Advanced Metering Infrastructure (AMI) on long-term DBFOT/TOTEX annuity models across regions including J&K, Ranchi, Tripura, and Indore.",
            "key_details": "Nearly 70% of the initial 2.24 million smart-meter order book was executed by March 2026. Represents ~16% of FY26-end order book (~₹1,565 Cr). Management has stayed selective on new bids to protect margins.",
            "order_book_share_pct": 16.0,
            "revenue_note": "Active execution scaling through SPVs.",
        },
        {
            "id": "fgd-distribution",
            "name": "FGD & Distribution EPC",
            "status": "operational",
            "plain_summary": "Emission-control units (Flue Gas Desulphurisation) for thermal plants plus local distribution strengthening.",
            "what_it_does": "Builds environmental retrofits for coal power stations and distribution-network upgrades.",
            "key_details": "Combined ~12% share of the March 31, 2026 order book (~₹1,147 Cr).",
            "order_book_share_pct": 12.0,
            "revenue_note": "Complementary EPC vertical.",
        },
        {
            "id": "tbcb-assets",
            "name": "Transmission Assets (TBCB)",
            "status": "operational",
            "plain_summary": "Long-life tariff-based transmission projects owned and operated via competitive bidding.",
            "what_it_does": "Develops, owns, or monetizes transmission assets backed by long-term regulated tariff contracts.",
            "key_details": "~7% share of the March 31, 2026 order book (~₹670 Cr).",
            "order_book_share_pct": 7.0,
            "revenue_note": "Asset-backed transmission exposure.",
        },
        {
            "id": "data-centres",
            "name": "Data Centre Infrastructure",
            "status": "under_development",
            "plain_summary": "Leveraging heavy electrical power expertise to build and operate hyperscale and edge data centres.",
            "what_it_does": "Develops high-uptime digital facilities requiring massive, reliable power-substation engineering.",
            "key_details": "Commissioned 36 MW hyperscale facility in Chennai; partnering with RailTel on Noida; edge data centres (e.g., Gurgaon, Mumbai) progressively going live and ramping subscriptions.",
            "order_book_share_pct": None,
            "revenue_note": "Emerging vertical transitioning from build-out to live capacity.",
        },
    ],
    "key_clients": [
        "Power Grid Corporation of India Ltd (PGCIL) — ~27.6% of FY26-end order book",
        "Adani Energy Solutions Ltd — ~13.3% of FY26-end order book",
        "Rajasthan Rajya Vidyut Prasaran Nigam (RRVPNL)",
        "Nepal MCA (cross-border transmission project)",
        "State DISCOMs (J&K, Ranchi, Tripura, Indore smart metering)",
    ],
    "revenue_model_summary": (
        "Primarily milestone-driven engineering & construction (EPC) contracts plus recurring "
        "smart-metering annuity structures and emerging data-centre colocation/infrastructure revenue."
    ),
    "how_money_flows": [
        "Utilities & developers award turnkey substation, smart-meter, or digital infrastructure tenders.",
        "Techno Electric engineers the project and procures transformers, switchgear, cables, and meters from OEMs.",
        "Field contractors erect civil foundations, towers, and electrical bays; Techno bills against verified milestones.",
        "Operating cash collects as utilities approve milestones and release retention payments — creating working-capital timing swings.",
    ],
    "financial_metrics": [
        {
            "id": "fy26-rev",
            "label": "Revenue from Operations (FY26)",
            "period": "FY26 (Apr 2025 – Mar 2026)",
            "value": 3252.0,
            "unit": "INR Crore",
            "basis": "Consolidated",
            "yoy_note": "+43.3% YoY vs. FY25",
            "plain_explanation": "Total sales earned from executing power EPC, smart-metering, and related contracts during the financial year.",
            "technical_definition": "Consolidated revenue from operations excluding other income.",
            "claim_type": "fact",
            "source_note": "FY26 Consolidated Results / ICICI Direct & techno.co.in",
        },
        {
            "id": "fy26-ebitda",
            "label": "EBITDA & Margin (FY26)",
            "period": "FY26 (Ended Mar 2026)",
            "value": 462.0,
            "unit": "INR Crore (14.2% margin)",
            "basis": "Consolidated",
            "yoy_note": "+36.1% YoY · Margin 14.2% vs. 15.0% in FY25",
            "plain_explanation": "Out of every ₹100 of FY26 sales, Techno Electric kept ₹14.2 as core operating earnings before interest, tax, and depreciation.",
            "technical_definition": "Earnings Before Interest, Taxes, Depreciation & Amortisation divided by Revenue.",
            "claim_type": "fact",
            "source_note": "FY26 Consolidated Results",
        },
        {
            "id": "fy26-pat",
            "label": "Net Profit / PAT (FY26)",
            "period": "FY26 (Ended Mar 2026)",
            "value": 449.0,
            "unit": "INR Crore",
            "basis": "Consolidated",
            "yoy_note": "+18.7% YoY",
            "plain_explanation": "Final bottom-line profit left after paying all operating costs, interest, depreciation, and taxes.",
            "technical_definition": "Profit After Tax attributable to shareholders on a consolidated basis.",
            "claim_type": "fact",
            "source_note": "FY26 Consolidated Results / ICICI Direct",
        },
        {
            "id": "fy26-order-book",
            "label": "Unexecuted Order Book",
            "period": "As of Mar 31, 2026",
            "value": 9566.5,
            "unit": "INR Crore",
            "basis": "Consolidated",
            "yoy_note": "~2.5×–2.9× FY26 revenue visibility (Q2 FY27 ~₹10,100 Cr)",
            "plain_explanation": "Signed contracts waiting to be built and billed over the next few years.",
            "technical_definition": "Total awarded, unexecuted backlog (₹95,665.15 million as of Mar 31, 2026; post-year-end wins ~₹386 Cr + L1 > ₹810 Cr).",
            "claim_type": "fact",
            "source_note": "techno.co.in FY26 Investor Presentation",
        },
        {
            "id": "fy26-ocf",
            "label": "Operating Cash Flow (FY26)",
            "period": "FY26 (Ended Mar 2026)",
            "value": -589.96,
            "unit": "INR Crore",
            "basis": "Consolidated",
            "yoy_note": "Swung from +₹453.01 Cr in FY25",
            "plain_explanation": "Actual cash generated (or absorbed) by day-to-day operations. Negative cash flow during rapid growth signals cash temporarily tied up in bills and inventory.",
            "technical_definition": "Net Cash Flow from Operating Activities (Consolidated Statement of Cash Flows).",
            "claim_type": "fact",
            "source_note": "FY26 Consolidated Cash Flow Statement",
        },
        {
            "id": "fy26-cash",
            "label": "Cash & Liquid Reserves",
            "period": "FY25–FY26 range",
            "value": 2300.0,
            "unit": "INR Crore (approx. group level)",
            "basis": "Consolidated",
            "yoy_note": "Virtually net-debt-free vs. ~₹55–72 Cr total debt",
            "plain_explanation": "Liquid cushion parked in cash and short-term investments, far exceeding minimal borrowings.",
            "technical_definition": "Cash, bank balances & current liquid investments (~₹2,300+ Cr group range; Standalone NWC rose ₹1,093.64 Cr → ₹1,821.70 Cr in FY26).",
            "claim_type": "fact",
            "source_note": "FY25/FY26 Balance Sheet summaries (alphave.in / ICICI Direct)",
        },
    ],
    "quarterly_history": [
        {
            "period": "FY26 (Full Year)",
            "basis": "Consolidated",
            "revenue_cr": 3252.0,
            "ebitda_cr": 462.0,
            "ebitda_margin_pct": 14.2,
            "pat_cr": 449.0,
            "yoy_revenue_note": "+43.3% YoY",
            "note": "Strong execution ramp; margin moderated ~80 bps vs. 15.0% in FY25.",
        },
        {
            "period": "Q4 FY26 (Jan–Mar 2026)",
            "basis": "Consolidated",
            "revenue_cr": 1010.0,
            "ebitda_cr": 132.1,
            "ebitda_margin_pct": 13.1,
            "pat_cr": 114.5,
            "yoy_revenue_note": "+23.8% YoY",
            "note": "PAT dipped ~15% YoY on higher input/execution costs and margin pressure.",
        },
        {
            "period": "Q2 FY27 (Jul–Sep 2026)",
            "basis": "Consolidated",
            "revenue_cr": 1108.0,
            "ebitda_cr": 181.4,
            "ebitda_margin_pct": 16.4,
            "pat_cr": 158.5,
            "yoy_revenue_note": "+31.4% YoY",
            "note": "Strong margin rebound (+63% YoY EBITDA) aided by SPV / smart-metering integration.",
        },
    ],
    "order_book_as_of": "As of March 31, 2026 (₹9,566.5 Cr total; Q2 FY27 ~₹10,100 Cr)",
    "order_book_total_cr": 9566.5,
    "order_book_breakdown": [
        {
            "segment": "Transmission (Core EPC)",
            "share_pct": 65.0,
            "value_cr": 6185.2,
            "note": "Substations up to 765 kV",
        },
        {
            "segment": "Smart Metering (DBFOT/TOTEX)",
            "share_pct": 16.0,
            "value_cr": 1564.5,
            "note": "~70% of initial 2.24M meters done",
        },
        {
            "segment": "FGD & Distribution",
            "share_pct": 12.0,
            "value_cr": 1146.7,
            "note": "Emission retrofits & distribution",
        },
        {
            "segment": "Transmission TBCB Assets",
            "share_pct": 7.0,
            "value_cr": 670.0,
            "note": "Regulated tariff assets",
        },
    ],
    "cash_flow_comparison": [
        {"period": "FY25", "operating_cash_flow_cr": 453.01, "note": "Strong cash generation"},
        {
            "period": "FY26",
            "operating_cash_flow_cr": -589.96,
            "note": "Working capital & receivables absorption during +43% growth",
        },
    ],
    "why_order_book_ne_profit": (
        "A ₹9,500–₹10,000 crore order book tells you how much work is signed — NOT how fast it "
        "turns into profit or cash. Margins depend on raw-material prices, contract clauses, site "
        "readiness, and bidding discipline, while cash depends on how quickly utilities pay bills."
    ),
    "margin_analysis": [
        {
            "title": "Raw-material & input cost volatility",
            "category": "industry_wide",
            "plain_explanation": "When copper, steel, or bought-out electrical equipment prices spike mid-project, fixed-price slices absorb the cost before revised bills clear.",
            "evidence_note": "FY26 EBITDA margin eased from 15.0% (FY25) to 14.2%, with Q4 FY26 dipping to 13.1% before recovering in Q2 FY27.",
            "claim_type": "fact",
        },
        {
            "title": "Rapid scaling absorbs working capital",
            "category": "temporary_pressure",
            "plain_explanation": "Growing revenue by +43% in one year requires buying materials and paying subcontractors months before utilities release milestone payments.",
            "evidence_note": "Consolidated operating cash flow swung from +₹453.01 Cr (FY25) to −₹589.96 Cr (FY26), and Standalone net working capital rose from ₹1,093.64 Cr to ₹1,821.70 Cr.",
            "claim_type": "fact",
        },
        {
            "title": "Execution mix & SPV billing timing",
            "category": "company_specific",
            "plain_explanation": "Different verticals carry different margin profiles — quarterly results swing depending on whether high-margin substation bays or early smart-metering/civil work gets billed.",
            "evidence_note": "Q2 FY27 margin rebounded to ~16.4% partly aided by SPV/smart-metering execution integration.",
            "claim_type": "interpretation",
        },
        {
            "title": "Aggressive tender competition & customer concentration",
            "category": "structural_risk",
            "plain_explanation": "Utility tenders attract aggressive bidders; taking low-margin orders just to inflate order books erodes profits for years.",
            "evidence_note": "Management explicitly noted selective smart-metering bidding to protect margins. PGCIL (~27.6%) and Adani Energy (~13.3%) represent meaningful client concentration.",
            "claim_type": "interpretation",
        },
    ],
    "peer_comparison": [
        {
            "company": "Techno Electric & Engineering",
            "ticker": "TECHNOE",
            "period": "FY26",
            "basis": "Consolidated",
            "revenue_cr": 3252.0,
            "ebitda_cr": 462.0,
            "ebitda_margin_pct": 14.2,
            "order_book_note": "₹9,566.5 Cr (Mar 2026)",
            "business_mix_note": "Focused EHV substation EPC, smart metering, TBCB & emerging data centres; low debt.",
            "is_subject": True,
        },
        {
            "company": "KEC International",
            "ticker": "KEC",
            "period": "FY26",
            "basis": "Consolidated",
            "revenue_cr": 23506.0,
            "ebitda_cr": 1659.0,
            "ebitda_margin_pct": 7.1,
            "order_book_note": "> ₹40,000 Cr (incl. L1)",
            "business_mix_note": "Much larger diversified EPC: T&D (~58–65%), Civil, Railways, Cables, Oil & Gas.",
            "is_subject": False,
        },
        {
            "company": "Kalpataru Projects (KPIL)",
            "ticker": "KPIL",
            "period": "FY26",
            "basis": "Consolidated",
            "revenue_cr": 27143.0,
            "ebitda_cr": 2240.0,
            "ebitda_margin_pct": 8.3,
            "order_book_note": "₹65,457 Cr (Mar 2026)",
            "business_mix_note": "Large global EPC: Power T&D (~47%), Buildings & Factories, Water, Urban Infra, Oil & Gas.",
            "is_subject": False,
        },
    ],
    "peer_note": (
        "All figures are FY26 Consolidated (ended Mar 31, 2026) in INR Crore. Notice why margins "
        "cannot be compared blindly: Techno Electric's higher % EBITDA margin reflects its focused, "
        "selective substation/EPC mix and low-debt structure, whereas KEC and KPIL run ~7–8× larger "
        "diversified global civil/railway/water EPC portfolios."
    ),
    "future_outlook": [
        {
            "title": "Substation & transmission order-book conversion",
            "classification": "confirmed",
            "summary": "₹9,566.5 Cr unexecuted order book (Mar 2026; ~₹10,100 Cr by Q2 FY27) plus post-year-end wins (~₹386 Cr) and L1 > ₹810 Cr anchor multi-year revenue visibility.",
            "watch_out": "Right-of-way delays or utility site readiness can shift revenue between quarters.",
        },
        {
            "title": "Hyperscale & edge data centre ramp-up",
            "classification": "announced_plan",
            "summary": "36 MW Chennai hyperscale facility commissioned; RailTel Noida partnership and edge data centres (Gurgaon, Mumbai) scaling customer subscriptions.",
            "watch_out": "Data centres require upfront CapEx and steady rack-leasing utilization to hit target returns.",
        },
        {
            "title": "Selective smart-metering (AMI) execution",
            "classification": "management_guidance",
            "summary": "~70% of initial 2.24M smart-meter orders completed by Mar 2026; management emphasizes margin-protective bidding rather than chasing volume.",
            "watch_out": "Annuity/TOTEX projects tie up upfront capital before multi-year payments flow back.",
        },
        {
            "title": "Grid modernisation & renewable evacuation tailwinds",
            "classification": "interpretation",
            "summary": "India's ongoing transmission expansion for solar/wind parks structurally supports EHV substation EPC demand.",
            "watch_out": "Share-price returns and future valuation multiples are not predicted here.",
        },
    ],
    "risks": [
        "Negative FY26 operating cash flow (−₹589.96 Cr) underscores how fast EPC growth absorbs working capital.",
        "Customer concentration with PGCIL (~27.6%) and Adani Energy Solutions (~13.3%).",
        "Execution and right-of-way delays pushing project milestones and retention releases outward.",
        "Competitive bidding pressure in smart metering and turnkey EPC tenders.",
        "Execution and leasing/utilization risk as capital enters data centres.",
    ],
    "quarterly_checklist": [
        {
            "id": "rev-growth",
            "indicator": "Revenue Growth (YoY)",
            "what_it_means": "Percentage increase in sales compared with the same quarter last year.",
            "why_it_matters": "Shows whether the large order book is actually converting into executed work.",
            "improvement_signal": "Sustained double-digit YoY growth without abnormal Q4 bunching.",
            "deterioration_signal": "Sharp slowdown despite a ₹9,500–₹10,000+ Cr backlog (signals site delays).",
            "where_to_find": "Quarterly Consolidated Results (Statement of Profit & Loss).",
        },
        {
            "id": "ebitda-margin",
            "indicator": "EBITDA Margin (%)",
            "what_it_means": "Core operating profit kept per ₹100 of sales before interest, tax & depreciation.",
            "why_it_matters": "Tests pricing power and cost control when metal/equipment prices move.",
            "improvement_signal": "Stable or rising around the 14%–16%+ range.",
            "deterioration_signal": "Sustained slide below ~13% (fixed-price squeeze or lower-margin bids).",
            "where_to_find": "Quarterly Results & Investor Presentation.",
        },
        {
            "id": "order-inflows",
            "indicator": "New Order Inflows & L1 Pipeline",
            "what_it_means": "Fresh contracts won during the quarter plus bids where the firm is lowest bidder (L1).",
            "why_it_matters": "Replenishes future revenue as existing orders get executed.",
            "improvement_signal": "Inflows matching or exceeding quarterly revenue with disciplined pricing.",
            "deterioration_signal": "Drying inflows or winning aggressive low-margin tenders.",
            "where_to_find": "Investor Presentation & NSE exchange press releases.",
        },
        {
            "id": "ob-conversion",
            "indicator": "Order Book Conversion",
            "what_it_means": "Speed at which signed backlog turns into billed revenue (Backlog ÷ Annual Revenue).",
            "why_it_matters": "Separates real execution capability from headline backlog numbers.",
            "improvement_signal": "Healthy ~2.5×–3.0× visibility with steady milestone completion.",
            "deterioration_signal": "Ballooning backlog with flat sales (execution bottleneck).",
            "where_to_find": "Investor Presentation order-book slide.",
        },
        {
            "id": "execution-progress",
            "indicator": "Substation & FGD Execution Progress",
            "what_it_means": "Physical milestones completed on major PGCIL/private transmission sites.",
            "why_it_matters": "Delayed sites trap costs and defer final retention payments.",
            "improvement_signal": "Timely commissioning without liquidated-damage penalties.",
            "deterioration_signal": "Repeated timeline slippages cited in earnings calls.",
            "where_to_find": "Earnings call transcript & Investor Presentation.",
        },
        {
            "id": "working-capital",
            "indicator": "Working Capital Intensity",
            "what_it_means": "Net cash tied up in inventory, unbilled revenue, and unpaid customer bills.",
            "why_it_matters": "Explains why FY26 had +₹449 Cr PAT yet −₹590 Cr operating cash flow.",
            "improvement_signal": "Working capital days stabilizing or shrinking as smart meters enter annuity phase.",
            "deterioration_signal": "Current assets/unbilled revenue growing faster than sales.",
            "where_to_find": "Half-yearly / Annual Consolidated Balance Sheet.",
        },
        {
            "id": "receivables",
            "indicator": "Trade Receivable Days",
            "what_it_means": "Average days customers take to pay after billing.",
            "why_it_matters": "Direct pulse check on state DISCOM and utility payment health.",
            "improvement_signal": "Collections keeping pace with billing (e.g., ~90–120 day zone or lower).",
            "deterioration_signal": "Rising overdue receivables or rising doubtful-debt provisions.",
            "where_to_find": "Half-yearly / Annual Report Notes (Trade Receivables ageing).",
        },
        {
            "id": "ocf",
            "indicator": "Cash Flow from Operations (OCF)",
            "what_it_means": "Actual bank cash generated by core operations.",
            "why_it_matters": "Ultimate truth check on whether accounting profits turn into real cash.",
            "improvement_signal": "Turning back clearly positive after FY26's −₹589.96 Cr growth absorption.",
            "deterioration_signal": "Persistent negative OCF even after growth pace normalizes.",
            "where_to_find": "Half-yearly / Annual Consolidated Cash Flow Statement.",
        },
        {
            "id": "debt-cash",
            "indicator": "Debt & Liquid Cash Position",
            "what_it_means": "Total borrowings compared with cash & liquid investments.",
            "why_it_matters": "Protects the business through EPC cycles and funds data-centre CapEx.",
            "improvement_signal": "Net-cash buffer preserved while funding announced projects.",
            "deterioration_signal": "Rapid debt spike alongside falling cash reserves.",
            "where_to_find": "Half-yearly / Annual Balance Sheet.",
        },
        {
            "id": "segment-perf",
            "indicator": "Segment-Wise Performance",
            "what_it_means": "Revenue and margin split across EPC, smart metering, assets & digital.",
            "why_it_matters": "Shows which verticals drive real profit vs. absorbing capital.",
            "improvement_signal": "Core EPC steady while newer segments contribute positive margins.",
            "deterioration_signal": "New segments dragging down overall group profitability.",
            "where_to_find": "Quarterly Segment Reporting Note (Ind AS 108).",
        },
        {
            "id": "data-centre",
            "indicator": "Data Centre Occupancy & Leasing",
            "what_it_means": "Commissioned MW capacity (Chennai, Noida, edge sites) actually leased to paying clients.",
            "why_it_matters": "Idle MW capacity burns depreciation without revenue.",
            "improvement_signal": "Signed enterprise/cloud tenant ramp-up and steady recurring billing.",
            "deterioration_signal": "Commissioning delays or slow rack absorption.",
            "where_to_find": "Investor Presentation & Earnings Call.",
        },
        {
            "id": "smart-metering",
            "indicator": "Smart Metering Rollout & Collections",
            "what_it_means": "Progress beyond ~70% of the initial 2.24M meters and timely annuity receipts.",
            "why_it_matters": "Annuity models only pay off if DISCOMs remit monthly fees reliably.",
            "improvement_signal": "On-schedule meter go-lives and punctual TOTEX payments.",
            "deterioration_signal": "Installation delays or delayed monthly utility collections.",
            "where_to_find": "Investor Presentation & SPV disclosures.",
        },
        {
            "id": "commentary",
            "indicator": "Management Commentary & Guidance Tone",
            "what_it_means": "Updates on bid selectivity, commodity hedging, CapEx, and FY27–FY28 priorities.",
            "why_it_matters": "Reveals whether management is staying disciplined vs. chasing risky growth.",
            "improvement_signal": "Consistent execution against prior guidance with candid risk discussion.",
            "deterioration_signal": "Repeatedly shifting timelines or lowering margin expectations.",
            "where_to_find": "Quarterly Earnings Call Transcript.",
        },
    ],
    "next_reporting_note": (
        "Last verified reported quarter: Q2 FY27 (ended Sep 30, 2026). Next quarterly results date "
        "(Q3 FY27) is marked unavailable until officially notified via NSE board-meeting intimation."
    ),
    "terms_explained": [
        {
            "term": "EPC (Engineering, Procurement & Construction)",
            "simple_explanation": "A turnkey contractor who designs a project, buys all equipment, builds it, and hands over a finished working site.",
            "technical_definition": "Fixed-schedule turnkey project delivery model transferring design, sourcing, civil, and commissioning responsibility to the contractor.",
            "company_example": "Techno Electric builds complete 765 kV substations — buying transformers from OEMs rather than manufacturing them.",
            "glossary_slug": None,
        },
        {
            "term": "Order Book",
            "simple_explanation": "The total value of signed contracts waiting to be built and billed in future quarters.",
            "technical_definition": "Unexecuted backlog of legally awarded contracts excluding completed/billed portions.",
            "company_example": "As of Mar 31, 2026, Techno Electric's unexecuted order book stood at ₹9,566.5 Cr (~₹10,100 Cr by Q2 FY27).",
            "glossary_slug": None,
        },
        {
            "term": "EBITDA Margin",
            "simple_explanation": "How much operating profit a company keeps from every ₹100 of sales before interest, tax, and depreciation.",
            "technical_definition": "EBITDA ÷ Revenue from Operations × 100.",
            "company_example": "In FY26, ₹462 Cr EBITDA ÷ ₹3,252 Cr revenue = 14.2% EBITDA margin (₹14.2 per ₹100 of sales).",
            "glossary_slug": "ebitda",
        },
        {
            "term": "Working Capital",
            "simple_explanation": "Money temporarily tied up running day-to-day operations — buying supplies and waiting for customer payments.",
            "technical_definition": "Current Assets minus Current Liabilities (closely influenced by receivable days and unbilled revenue).",
            "company_example": "Techno Electric's FY26 sales jumped +43%, yet operating cash flow turned −₹589.96 Cr largely due to working-capital absorption.",
            "glossary_slug": "working-capital",
        },
        {
            "term": "DBFOT / TOTEX (Smart Metering)",
            "simple_explanation": "Build-and-operate contracts where the company installs smart meters upfront and earns monthly fees over several years.",
            "technical_definition": "Design, Build, Finance, Operate & Transfer / Total Expenditure annuity model under RDSS.",
            "company_example": "Used for Techno Electric's ~2.24 million smart-meter mandate across J&K, Ranchi, Tripura, and Indore.",
            "glossary_slug": None,
        },
    ],
    "sources": [
        {
            "title": "Techno Electric & Engineering — Official Website & Investor Relations",
            "url": "https://www.techno.co.in/",
            "organization": "Techno Electric & Engineering Co. Ltd.",
            "source_type": "company_primary",
            "note": "Order book vertical split (₹95,665.15M as of Mar 31, 2026), client mix, FY26 financial highlights & data centre updates.",
            "verified_date": "2026-12-21",
        },
        {
            "title": "National Stock Exchange (NSE) — TECHNOE Filings & Disclosures",
            "url": "https://www.nseindia.com/",
            "organization": "NSE India",
            "source_type": "exchange_filing",
            "note": "Official corporate announcements, board-meeting dates, quarterly results & Ind AS disclosures.",
            "verified_date": "2026-12-21",
        },
        {
            "title": "KEC International — FY26 Consolidated Results",
            "url": "https://www.kecrpg.com/",
            "organization": "KEC International Ltd.",
            "source_type": "peer_primary",
            "note": "Peer reference: FY26 revenue ₹23,506 Cr, EBITDA ₹1,659 Cr (7.1%), order book + L1 > ₹40,000 Cr.",
            "verified_date": "2026-12-21",
        },
        {
            "title": "Kalpataru Projects International (KPIL) — FY26 Results Summary",
            "url": "https://www.icicidirect.com/",
            "organization": "ICICI Direct / KPIL Disclosures",
            "source_type": "financial_research",
            "note": "Peer reference: FY26 revenue ₹27,143 Cr, EBITDA ₹2,240 Cr (8.3%), order book ₹65,457 Cr.",
            "verified_date": "2026-12-21",
        },
    ],
    "disclaimer": (
        "Educational company case study — NOT investment advice, a buy/sell recommendation, or a "
        "share-price forecast. All financial metrics cite Consolidated INR Crore disclosures where "
        "stated; verify latest filings directly on NSE/BSE and techno.co.in before any decision."
    ),
}
