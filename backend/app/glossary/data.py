"""Curated plain-language definitions for core financial and industry concepts.

No company-specific real financial figures are used; any numerical illustrations are
explicitly labeled as hypothetical everyday examples.
"""

GLOSSARY_TERMS: list[dict[str, object]] = [
    {
        "id": "ebitda",
        "slug": "ebitda",
        "term": "EBITDA",
        "short_label": "Core operating earnings",
        "category": "Profitability",
        "simple_explanation": (
            "What the business earns from its operations before accounting for interest, taxes, "
            "depreciation, and amortisation."
        ),
        "detailed_definition": (
            "Earnings Before Interest, Taxes, Depreciation, and Amortisation measures operating "
            "profitability before financing decisions (interest), tax jurisdictions, and non-cash "
            "write-downs of long-lived assets. Because it ignores capital expenditure needs and "
            "working-capital swings, it should never be confused with spendable cash."
        ),
        "why_it_matters": (
            "Allows apples-to-apples comparisons between companies that operate similar factories "
            "but have different debt levels or plant ages."
        ),
        "example": (
            "Hypothetical illustration: If a shop earns ₹100 in sales, spends ₹75 on goods and "
            "staff, pays ₹5 in interest, ₹5 in taxes, and records ₹5 of machine wear (depreciation), "
            "its EBITDA is ₹25 even though net profit is ₹10."
        ),
        "formula": "Operating Profit (EBIT) + Depreciation + Amortisation",
        "related_sectors": ["indian-transformer"],
    },
    {
        "id": "roce",
        "slug": "roce",
        "term": "ROCE",
        "short_label": "Efficiency of money used",
        "category": "Returns & Efficiency",
        "simple_explanation": (
            "How efficiently a company uses its money and resources to generate profits."
        ),
        "detailed_definition": (
            "Return on Capital Employed divides operating profit (EBIT) by capital employed "
            "(typically Total Assets minus Current Liabilities, or Equity plus Debt). It evaluates "
            "how much pre-tax operating return a business earns on the long-term capital tied up "
            "in factories, machinery, and net working capital."
        ),
        "why_it_matters": (
            "Growth only creates value when the return earned on newly invested money exceeds the "
            "cost of raising that money."
        ),
        "example": (
            "Hypothetical illustration: Putting ₹100 of long-term capital into a workshop that "
            "generates ₹18 of annual operating profit produces an 18% ROCE."
        ),
        "formula": "EBIT ÷ (Total Assets − Current Liabilities) × 100",
        "related_sectors": ["indian-transformer"],
    },
    {
        "id": "working-capital",
        "slug": "working-capital",
        "term": "Working Capital",
        "short_label": "Day-to-day operating money",
        "category": "Cash & Liquidity",
        "simple_explanation": ("The money available to run the company's day-to-day operations."),
        "detailed_definition": (
            "Current Assets (cash, raw materials, finished inventory, and money customers owe) "
            "minus Current Liabilities (money owed to suppliers and short-term obligations). "
            "Analysts also inspect the cash conversion cycle: inventory days + receivable days − payable days."
        ),
        "why_it_matters": (
            "Fast-growing manufacturing firms can still run short of cash if customers take months "
            "to pay while suppliers and workers must be paid immediately."
        ),
        "example": (
            "Hypothetical illustration: Buying copper today, building equipment over 2 months, and "
            "waiting 3 months for payment means cash stays tied up for 5 months unless offset by "
            "supplier credit or customer advances."
        ),
        "formula": "Current Assets − Current Liabilities",
        "related_sectors": ["indian-transformer"],
    },
    {
        "id": "operating-margin",
        "slug": "operating-margin",
        "term": "Operating Margin",
        "short_label": "Core profit per ₹100 of sales",
        "category": "Profitability",
        "simple_explanation": (
            "How much profit a company keeps from each ₹100 of sales after paying its direct "
            "production and day-to-day operating costs."
        ),
        "detailed_definition": (
            "Operating Profit (EBIT) expressed as a percentage of total revenue. Unlike net "
            "profit margin, it excludes interest expense, tax swings, and one-off non-operating "
            "gains, offering a clearer view of underlying business economics."
        ),
        "why_it_matters": (
            "Tracks pricing power, factory efficiency, and how well a business protects earnings "
            "when raw-material prices fluctuate."
        ),
        "example": (
            "Hypothetical illustration: ₹12 of operating profit on ₹100 of sales equals a 12% "
            "operating margin."
        ),
        "formula": "Operating Profit (EBIT) ÷ Revenue × 100",
        "related_sectors": ["indian-transformer"],
    },
    {
        "id": "debt-to-equity",
        "slug": "debt-to-equity",
        "term": "Debt-to-Equity",
        "short_label": "Borrowed money vs. owner funds",
        "category": "Financial Health",
        "simple_explanation": (
            "How much borrowed money a company uses compared with the money put in or retained by "
            "its owners (shareholders)."
        ),
        "detailed_definition": (
            "Total interest-bearing debt (short-term and long-term borrowings, often including "
            "lease liabilities depending on convention) divided by total shareholders' equity. "
            "Higher ratios mean greater financial leverage and fixed interest obligations."
        ),
        "why_it_matters": (
            "In cyclical industries where orders or customer payments slow down, heavy debt turns "
            "a temporary dip into serious financial stress."
        ),
        "example": (
            "Hypothetical illustration: ₹40 of debt alongside ₹100 of shareholder equity gives a "
            "Debt-to-Equity ratio of 0.4×."
        ),
        "formula": "Total Debt ÷ Shareholders' Equity",
        "related_sectors": ["indian-transformer"],
    },
    {
        "id": "free-cash-flow",
        "slug": "free-cash-flow",
        "term": "Free Cash Flow",
        "short_label": "Cash left after reinvestment",
        "category": "Cash & Liquidity",
        "simple_explanation": (
            "The real cash a business has left over after running its operations and paying to "
            "maintain or expand its equipment, factories, and systems."
        ),
        "detailed_definition": (
            "Cash Flow from Operating Activities minus Capital Expenditures (CapEx). It represents "
            "cash available to repay debt, pay dividends, buy back shares, build reserves, or "
            "fund acquisitions without raising external capital."
        ),
        "why_it_matters": (
            "Accounting profits can look strong even when cash is draining out into unpaid bills "
            "or heavy plant spending. Free Cash Flow acts as a reality check."
        ),
        "example": (
            "Hypothetical illustration: If operations generate ₹30 of cash and factory upgrades "
            "cost ₹12, Free Cash Flow is ₹18."
        ),
        "formula": "Operating Cash Flow − Capital Expenditures (CapEx)",
        "related_sectors": ["indian-transformer"],
    },
    {
        "id": "step-up-step-down",
        "slug": "step-up-step-down",
        "term": "Step-Up / Step-Down Transformer",
        "short_label": "Raising or lowering voltage",
        "category": "Power & Grid",
        "simple_explanation": (
            "A step-up transformer increases voltage so electricity travels efficiently over long "
            "distances; a step-down transformer lowers voltage so it is safe to use in homes and offices."
        ),
        "detailed_definition": (
            "Voltage conversion depends on the ratio of turns between the primary and secondary "
            "wire coils wrapped around a magnetic core. Higher transmission voltage reduces "
            "current for the same power level, lowering heat loss along overhead lines."
        ),
        "why_it_matters": (
            "Explains why transformers sit at multiple stages of the grid — from power plants and "
            "regional substations down to neighbourhood poles."
        ),
        "example": (
            "Electricity leaves a generating plant, gets stepped up for interstate travel, and is "
            "stepped down in stages before reaching a household socket."
        ),
        "formula": None,
        "related_sectors": ["indian-transformer"],
    },
    {
        "id": "crgo-steel",
        "slug": "crgo-steel",
        "term": "CRGO Electrical Steel",
        "short_label": "Specialized magnetic core steel",
        "category": "Power & Grid",
        "simple_explanation": (
            "A special type of thin steel sheet used inside transformer cores so magnetic energy "
            "flows smoothly with less wasted heat."
        ),
        "detailed_definition": (
            "Cold-Rolled Grain-Oriented (CRGO) electrical steel is manufactured with aligned "
            "crystal grain structure to minimize core (iron) losses during alternating-current "
            "magnetization. It is a specialized, quality-sensitive industrial input."
        ),
        "why_it_matters": (
            "Global supply tightness or price swings in CRGO steel can affect both delivery "
            "schedules and manufacturing costs across transformer makers."
        ),
        "example": (
            "Hypothetical illustration: If a transformer needs higher core quality to meet stricter "
            "loss limits, moving to better-grade CRGO steel lowers wasted heat over its lifetime "
            "even though the factory's upfront material cost rises."
        ),
        "formula": None,
        "related_sectors": ["indian-transformer"],
    },
    {
        "id": "price-variation-clause",
        "slug": "price-variation-clause",
        "term": "Price Variation Clause (PVC)",
        "short_label": "Contract rule for metal price swings",
        "category": "Business Models",
        "simple_explanation": (
            "A contract agreement that lets the selling price adjust if key raw materials like "
            "copper or steel rise or fall sharply before delivery."
        ),
        "detailed_definition": (
            "Common in long-duration utility and infrastructure equipment tenders, a PVC links "
            "the final invoiced amount to published commodity price indices between the order "
            "date and delivery date, reducing raw-material risk for both buyer and supplier."
        ),
        "why_it_matters": (
            "Without a PVC, a fixed-price contract can turn unprofitable if metal prices jump "
            "while equipment is still being manufactured."
        ),
        "example": (
            "Hypothetical illustration: On an equipment order won months before delivery, an IEEMA "
            "price-variation formula adjusts the invoice if copper or CRGO steel indices shift "
            "materially between order date and dispatch."
        ),
        "formula": None,
        "related_sectors": ["indian-transformer"],
    },
    {
        "id": "standalone-vs-consolidated",
        "slug": "standalone-vs-consolidated",
        "term": "Standalone vs. Consolidated Financials",
        "short_label": "Single company vs. whole group",
        "category": "Financial Reporting",
        "simple_explanation": (
            "Standalone shows only the main parent company's numbers. Consolidated combines the "
            "parent company with all its subsidiaries as one group."
        ),
        "detailed_definition": (
            "Financial statements published under Indian accounting standards report Standalone "
            "results (legal parent entity alone) and Consolidated results (parent plus controlled "
            "subsidiaries and relevant share of associates/joint ventures, eliminating intra-group "
            "transactions)."
        ),
        "why_it_matters": (
            "Mixing one company's Standalone margins with another company's Consolidated numbers "
            "leads to unfair or misleading comparisons."
        ),
        "example": "",
        "formula": None,
        "related_sectors": ["indian-transformer"],
    },
    {
        "id": "oltc",
        "slug": "oltc",
        "term": "On-Load Tap Changer (OLTC)",
        "short_label": "Live voltage fine-tuning switch",
        "category": "Power & Grid",
        "simple_explanation": (
            "A mechanism inside a transformer that adjusts output voltage slightly while power is "
            "still flowing, so homes and factories receive steady voltage as demand rises and falls."
        ),
        "detailed_definition": (
            "An OLTC changes the active winding turn ratio under load without interrupting supply. "
            "Smaller distribution units typically use an Off-Circuit Tap Changer (OCTC), which "
            "must be de-energized before adjustment."
        ),
        "why_it_matters": (
            "OLTC assemblies are precision mechanical subsystems often sourced from specialized "
            "component makers, creating supply lead times and higher reliability value."
        ),
        "example": (
            "Practical example: During peak evening electricity use in a city, a substation OLTC "
            "automatically shifts taps to keep household voltage steady without shutting power off."
        ),
        "formula": None,
        "related_sectors": ["indian-transformer"],
    },
    {
        "id": "hvdc",
        "slug": "hvdc",
        "term": "HVDC (High-Voltage Direct Current)",
        "short_label": "Long-distance bulk power highway",
        "category": "Power & Grid",
        "simple_explanation": (
            "A specialized power-transmission method that sends very large amounts of electricity "
            "over long distances with lower energy loss than regular AC lines."
        ),
        "detailed_definition": (
            "HVDC converter stations convert AC electricity to high-voltage DC for bulk transport "
            "and back to AC near cities. Specialized HVDC converter transformers endure combined "
            "AC and DC electrical stresses and require advanced insulation engineering."
        ),
        "why_it_matters": (
            "Connects remote renewable hubs (such as desert solar parks) to distant consumption "
            "centres and represents a high-barrier, technology-intensive transformer segment."
        ),
        "example": (
            "Practical example: Moving bulk solar electricity across long interstate corridors from "
            "desert parks to major cities uses HVDC links flanked by HVDC converter transformers."
        ),
        "formula": None,
        "related_sectors": ["indian-transformer"],
    },
    {
        "id": "inverter-duty-transformer",
        "slug": "inverter-duty-transformer",
        "term": "Inverter-Duty Transformer (IDT)",
        "short_label": "Solar & wind grid connector",
        "category": "Power & Grid",
        "simple_explanation": (
            "A specially reinforced transformer built to connect solar panels or wind turbines "
            "(via inverters) safely to the main electricity grid."
        ),
        "detailed_definition": (
            "Unlike standard transformers, IDTs handle variable renewable output, DC offsets, "
            "multi-winding configurations, and harmonic distortions produced by power-electronics "
            "inverters. IEEMA tracks dedicated price-variation formulas for solar IDTs in India."
        ),
        "why_it_matters": (
            "As renewable capacity expands, IDTs represent a distinct fast-evolving demand segment "
            "with stricter thermal and harmonic design requirements."
        ),
        "example": (
            "Practical example: A large utility-scale solar farm feeds inverter outputs into an "
            "inverter-duty transformer first to step voltage up cleanly before entering the grid."
        ),
        "formula": None,
        "related_sectors": ["indian-transformer"],
    },
    {
        "id": "kva-mva-rating",
        "slug": "kva-mva-rating",
        "term": "kVA / MVA Rating",
        "short_label": "How much power a unit handles",
        "category": "Power & Grid",
        "simple_explanation": (
            "The capacity size of a transformer — just like litre capacity tells you how much "
            "water a tank can handle. 1 MVA equals 1,000 kVA."
        ),
        "detailed_definition": (
            "Transformers are rated in kilovolt-amperes (kVA) or megavolt-amperes (MVA) — "
            "apparent power — because heat losses depend on voltage and current regardless of "
            "the load's power factor. Distribution units are typically kVA-scale; substation power "
            "transformers are MVA-scale."
        ),
        "why_it_matters": (
            "Companies often measure factory capacity and order books in MVA rather than unit "
            "count, because one large power transformer can equal dozens of small pole units."
        ),
        "example": (
            "Practical example: A neighbourhood pole transformer is sized in kVA, whereas a large "
            "interstate transmission substation transformer is sized in MVA (1 MVA = 1,000 kVA)."
        ),
        "formula": "1 MVA = 1,000 kVA",
        "related_sectors": ["indian-transformer"],
    },
]
