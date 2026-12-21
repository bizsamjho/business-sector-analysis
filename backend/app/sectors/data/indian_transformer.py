"""Curated, strictly verified guide for the Indian Transformer sub-sector.

Classified as a specialized sub-sector inside:
    Industrials -> Capital Goods -> Electrical Equipment -> Heavy Electrical Equipment -> Transformers

Sources combine official Indian & global taxonomies (AMFI/NSE/BSE, GICS, NIC-2008),
public agencies (BEE, CEA, Ministry of Power), industry standards/bodies (IS 1180,
IS 2026, IEEMA), and the user-provided YouTube reference videos (explicitly labeled
as supplementary educational references; unavailable links disclosed transparently).

Zero market-size figures, percentage shares, CAGR rates, company rankings, or company
financial ratios are fabricated.
"""

INDIAN_TRANSFORMER_SECTOR: dict[str, object] = {
    "id": "indian-transformer",
    "name": "Indian Transformer Industry",
    "slug": "indian-transformer",
    "tagline": "A specialized Heavy Electrical Equipment sub-sector powering India's grid from plants to sockets.",
    "summary": (
        "Part of the Electrical Equipment industry under Industrials / Capital Goods, "
        "transformers move electrical energy between voltage levels so power travels "
        "efficiently and safely from generation stations to homes, data centres, railways, and factories."
    ),
    "macro_sector": "Energy & Power",
    "canonical_macro_sector": "Energy & Power",
    "parent_sector": "Power Transmission & Distribution",
    "industry_group": "Electrical Equipment",
    "sector_level": "sub_sector",
    "category": "Heavy Electrical Equipment",
    "region": "India",
    "related_company_slugs": ["techno-electric"],
    "status": "published",
    "research_type": "qualitative_field_guide",
    "reading_time_minutes": 18,
    "published_date": "2026-12-01",
    "last_reviewed_date": "2026-12-21",
    "tags": [
        "electrical-equipment",
        "heavy-electrical-equipment",
        "capital-goods",
        "power-grid",
        "transmission",
        "distribution",
        "hvdc",
        "inverter-duty",
    ],
    "highlights": [
        "Classified as a sub-sector under Industrials → Capital Goods → Electrical Equipment (NIC-2008: 27102, GICS: 20104020).",
        "Covers power, distribution, auto, instrument, dry-type, inverter-duty (solar/wind), HVDC converter, and speciality units.",
        "Manufacturing is engineering-intensive: CRGO core stacking, coil winding, vapour-phase drying, vacuum oil filling, and IS 1180 / IS 2026 testing.",
        "Real ecosystem players are grouped by archetype (Global Grid Leaders, PSU, Diversified OEMs, Specialists) without fabricated rankings.",
    ],
    "what_it_does": (
        "Designs, manufactures, tests, and services static electrical equipment that raises "
        "(steps up) or lowers (steps down) alternating-current voltage across transmission, "
        "distribution, renewable-energy, railway, data-centre, and industrial networks."
    ),
    "why_it_matters": (
        "Without transformers, electricity could not travel long distances economically or enter "
        "homes, hospitals, railways, data centres, and factories at safe, usable voltages."
    ),
    "key_trends": [
        "Renewable energy parks driving Inverter-Duty & HVDC demand",
        "Hyperscale data centres spurring dry-type & low-loss units",
        "Mandatory BIS (IS 1180) & BEE energy-efficiency norms",
        "Capacity expansion, backward integration & export focus",
    ],
    "analysis": {
        "functional_route": [
            "Energy & Power",
            "Power Transmission & Distribution",
            "Transformers",
        ],
        "enabled_modules": [
            "understand",
            "hierarchy",
            "segments",
            "how-it-works",
            "business",
            "opportunities",
        ],
        "primary_buyers": [
            "Central & State Utilities (DISCOMs)",
            "Solar & Wind Developers",
            "Substation EPC Contractors",
            "Hyperscale Data Centres",
            "Railways & Metros",
            "Steel, Cement & Heavy Industry",
        ],
        "related_industries": [
            {
                "target_id": "industrials-electrical-equipment",
                "target_name": "Industrials → Capital Goods → Electrical Equipment",
                "target_slug": None,
                "relationship_type": "official_classification",
                "direction": "classification",
                "explanation": (
                    "While transformers operate inside the Energy & Power grid, official market "
                    "taxonomies (NSE Indices/AMFI, MHI, NIC-2008 27102, GICS 20104020) typically "
                    "classify their manufacturers under Industrials / Capital Goods."
                ),
                "is_canonical": False,
            },
            {
                "target_id": "power-epc-substations",
                "target_name": "Power Infrastructure & Substation EPC",
                "target_slug": None,
                "relationship_type": "value_chain",
                "direction": "downstream",
                "explanation": (
                    "EPC contractors such as Techno Electric buy transformers from OEMs and "
                    "integrate them into turnkey substations and transmission projects."
                ),
                "is_canonical": False,
            },
            {
                "target_id": "renewable-energy",
                "target_name": "Renewable Energy (Solar & Wind)",
                "target_slug": None,
                "relationship_type": "end_user",
                "direction": "downstream",
                "explanation": (
                    "Solar and wind parks depend on Inverter-Duty and step-up transformers to "
                    "evacuate clean power safely into the grid."
                ),
                "is_canonical": False,
            },
            {
                "target_id": "data-centres",
                "target_name": "Hyperscale Data Centres",
                "target_slug": None,
                "relationship_type": "end_user",
                "direction": "downstream",
                "explanation": (
                    "Data-centre campuses require high-reliability dry-type and low-loss "
                    "distribution transformers for continuous uptime."
                ),
                "is_canonical": False,
            },
        ],
        # --- Preserved backwards-compatible fields ---
        "how_it_works": (
            "A transformer uses electromagnetic induction between wire coils wrapped around a "
            "magnetic steel core to raise voltage for long-distance transmission or lower it for "
            "safe distribution and use. It has no moving main parts and does not generate "
            "electricity — it helps the grid deliver power with lower heat losses."
        ),
        "revenue_model": (
            "Manufacturers earn revenue primarily by designing, building, testing, and supplying "
            "equipment to utilities, renewable developers, EPC contractors, data centres, railways, "
            "and industrial plants. Larger orders are typically won through competitive tenders or "
            "approved technical specifications, often with price-variation clauses (PVC)."
        ),
        "costs": [
            "Copper or aluminium windings",
            "CRGO (Cold-Rolled Grain-Oriented) electrical steel core",
            "Insulating oil, kraft paper/pressboard insulation, tanks & accessories (bushings, OLTC)",
            "Factory labour, vacuum drying, type/routine testing & quality assurance",
            "Heavy-haul freight, installation, commissioning & warranty support",
        ],
        "growth_drivers": [
            "Expansion of transmission and distribution networks (T&D capex)",
            "Renewable-energy additions requiring inverter-duty and grid-interconnection units",
            "Hyperscale data centres, EV charging, and railway electrification",
            "Replacement of ageing grid assets and higher BEE efficiency standards",
        ],
        "risks": [
            "Volatile copper, aluminium, and imported CRGO electrical steel prices",
            "Long manufacturing/qualification cycles and competitive utility tenders",
            "Execution, short-circuit quality, and warranty liability risks",
            "Delays in customer site readiness, inspections, or utility payments",
        ],
        "opportunities": [
            "HVDC bulk-transmission corridors linking renewable hubs to cities",
            "Higher-efficiency low-loss designs and digital health monitoring (DGA sensors)",
            "Dry-type and ester-oil units for data centres and dense urban buildings",
            "Export participation as global grids replace ageing fleets, subject to certifications",
        ],
        "players_note": (
            "Market-share percentages and numeric rankings are intentionally omitted until backed "
            "by comparable, dated filings across identical product scopes. Named companies below "
            "are grouped qualitatively by business archetype for structured research."
        ),
        "sources": [
            {
                "title": "Bureau of Energy Efficiency — Standards & Labelling",
                "url": "https://www.beeindia.gov.in/",
                "organization": "Bureau of Energy Efficiency (BEE)",
                "source_type": "government_regulator",
                "note": "Energy-efficiency standards and star-rating frameworks governing distribution transformers.",
                "verified_date": "2026-12-21",
                "availability": "available",
            },
            {
                "title": "Central Electricity Authority — Reports and Statistics",
                "url": "https://cea.nic.in/",
                "organization": "Central Electricity Authority (CEA)",
                "source_type": "government_agency",
                "note": "National grid capacity, transmission planning, substation transformation targets, and technical standards.",
                "verified_date": "2026-12-21",
                "availability": "available",
            },
            {
                "title": "Ministry of Power — Government of India",
                "url": "https://powermin.gov.in/",
                "organization": "Ministry of Power, Government of India",
                "source_type": "government_ministry",
                "note": "Power-sector policy, RDSS distribution reforms, and renewable evacuation initiatives.",
                "verified_date": "2026-12-21",
                "availability": "available",
            },
            {
                "title": "IEEMA — Indian Electrical & Electronics Manufacturers' Association",
                "url": "https://ieema.org/",
                "organization": "IEEMA",
                "source_type": "industry_association",
                "note": "Publishes Price Variation (PV) clauses (including solar inverter-duty), order-book trends, and equipment standards updates.",
                "verified_date": "2026-12-21",
                "availability": "available",
            },
            {
                "title": "Bureau of Indian Standards (BIS) — IS 1180 / IS 2026 Reference",
                "url": "https://www.bis.gov.in/",
                "organization": "Bureau of Indian Standards (BIS)",
                "source_type": "standards_body",
                "note": "Mandatory Indian Standards covering distribution (IS 1180) and power transformer (IS 2026) design, losses, and testing.",
                "verified_date": "2026-12-21",
                "availability": "available",
            },
        ],
        "video_references": [
            {
                "title": "Transformers & Rectifiers India: Complete Analysis & Industry Insights",
                "url": "https://youtu.be/JVNN9u17LyY",
                "organization": "YouTube Reference (User-provided)",
                "source_type": "video_reference",
                "note": "Supplementary reference covering TARIL/TRIL's business model alongside broader transformer sector themes (voltage tiers, order books, capacity).",
                "verified_date": "2026-12-21",
                "availability": "available",
            },
            {
                "title": "India's Growing Need for Transformers Explained — Markets by Zerodha Hindi",
                "url": "https://youtu.be/IKgy1Dz8ygk",
                "organization": "Markets by Zerodha Hindi (YouTube)",
                "source_type": "video_reference",
                "note": "Supplementary explainer on grid demand surges, CRGO steel/copper bottlenecks, renewable/data-centre drivers, and working-capital dynamics.",
                "verified_date": "2026-12-21",
                "availability": "available",
            },
            {
                "title": "Complete Guide to the Power Transformer Industry | Major Companies Covered",
                "url": "https://youtu.be/MJteDP5_mqI",
                "organization": "YouTube Reference (User-provided)",
                "source_type": "video_reference",
                "note": "Supplementary overview covering power/HVDC/inverter-duty categories and key Indian & global players (Hitachi Energy, GE Vernova, Siemens Energy, BHEL, CG Power, TARIL).",
                "verified_date": "2026-12-21",
                "availability": "available",
            },
            {
                "title": "Archived Reference (Previously: Techno Electric Q2FY25 Business Model Discussion)",
                "url": "https://youtu.be/VO9kZ_FClY8",
                "organization": "YouTube Reference (User-provided)",
                "source_type": "video_reference",
                "note": "Currently unavailable / removed on YouTube as checked on 2026-12-21. Referenced only as a disclosure; no unverified claims were pulled from it.",
                "verified_date": "2026-12-21",
                "availability": "unavailable",
            },
        ],
        "data_note": (
            "This is an educational qualitative guide, not investment advice. Video references are "
            "supplementary learning aids cross-checked against public standards and institutional "
            "sources. Always verify market sizes, prices, order books, and company financials from "
            "dated primary filings before making decisions."
        ),
        # --- Section 1: Industry Overview & Reusable Explorer Summary ---
        "visual_key": "transformer_grid",
        "at_a_glance": [
            {
                "id": "what",
                "label": "1. What is this industry?",
                "value": "Heavy Electrical Equipment",
                "detail": "Sub-sector inside Industrials → Capital Goods that designs and builds grid voltage-control hardware.",
                "icon": "factory",
            },
            {
                "id": "products",
                "label": "2. What products does it make?",
                "value": "Voltage-control transformers",
                "detail": "Static machines that raise (step up) or lower (step down) AC voltage — plus specialized solar, rail & data-centre units.",
                "icon": "layers",
            },
            {
                "id": "buyers",
                "label": "3. Who buys these products?",
                "value": "Utilities, EPCs & Industry",
                "detail": "Power utilities/DISCOMs, renewable developers, data centres, railways, factories & commercial buildings.",
                "icon": "shield",
            },
            {
                "id": "demand",
                "label": "4. Why does demand exist?",
                "value": "Grid growth & clean energy",
                "detail": "Electricity cannot travel long distances or enter homes safely without stepping voltage up and down.",
                "icon": "trending",
            },
            {
                "id": "segments",
                "label": "5. Which segments exist?",
                "value": "4 core product categories",
                "detail": "Power, Distribution, Instrument (CT/PT), and Special-Purpose transformers.",
                "icon": "alert",
            },
            {
                "id": "openings",
                "label": "6. Where are opportunities?",
                "value": "Niches, parts & services",
                "detail": "Dry-type/data-centre, solar IDTs, ester fluids, OLTC/bushing localization & DGA diagnostics.",
                "icon": "sparkles",
            },
        ],
        "ecosystem_flow": [
            {
                "role": "Upstream Inputs",
                "title": "Raw Materials & Parts",
                "description": "CRGO steel, copper, aluminium, oil, bushings & OLTCs.",
            },
            {
                "role": "Manufacturers",
                "title": "Transformer OEMs",
                "description": "Global grid leaders, PSU (BHEL), Indian OEMs, specialists & MSMEs.",
            },
            {
                "role": "Channel",
                "title": "EPC & Heavy Logistics",
                "description": "Substation contractors, tender boards & multi-axle transport.",
            },
            {
                "role": "Customers",
                "title": "End-User Industries",
                "description": "Utilities, solar/wind parks, data centres, railways & factories.",
            },
        ],
        "understand_industry": {
            "title": "The quiet backbone of every modern power grid",
            "summary": (
                "Think of electricity moving like water through pipes: long-distance pipelines need "
                "high pressure so less water is lost along the way, while household taps need gentle, "
                "safe pressure. Transformers perform that exact pressure-control job for electricity."
            ),
            "details": (
                "Unlike consumer electronics built on mass assembly lines, transformers are heavy "
                "engineered capital goods — especially at higher voltages, where units are often "
                "custom-designed for a specific substation, tested inside high-voltage labs, and "
                "moved on specialized multi-axle trailers. Companies commonly measure capacity and "
                "order books in MVA (megavolt-amperes) rather than unit count, because one large "
                "power transformer can represent the energy capacity of dozens of small pole-mounted units."
            ),
            "claim_type": "fact",
            "bullets": [
                "Static machines — no main spinning motor, yet built to run reliably for decades.",
                "Bridge two distinct worlds: high-voltage bulk transmission (power transformers) and local delivery (distribution transformers).",
                "Demand closely follows infrastructure capex: grid expansion, renewables, data centres, railways, and industry.",
                "Success depends on raw-material management, utility pre-qualification, test-bay capacity, and working-capital discipline.",
            ],
        },
        # --- Section 2: Industry Classification ---
        "industry_classification": {
            "is_standalone_sector": False,
            "verdict": "Transformers are the research subject inside Heavy Electrical Equipment — NOT an independent top-level macro-sector.",
            "why_classified_here": (
                "NSE Indices, the Ministry of Heavy Industries, NIC-2008, and GICS each group "
                "transformer manufacturing inside broader electrical/capital-goods frameworks. "
                "Importantly, these systems do NOT use identical hierarchy levels or codes — "
                "NIC-2008 code 27102 identifies a manufacturing activity (not an NSE sector code), "
                "and not every company making transformers shares the same GICS classification."
            ),
            "macro_sector": "Industrials",
            "functional_ecosystem": {
                "macro_sector": "Energy & Power",
                "industry": "Power Transmission & Distribution",
                "segment": "Transformers",
                "explanation": "This describes what transformers do in the electricity system. It is a discovery lens, not a claim that equipment makers are formally classified as power utilities.",
            },
            "parent_sector": "Capital Goods",
            "industry": "Electrical Equipment",
            "sub_sector": "Heavy Electrical Equipment → Transformers",
            "conceptual_hierarchy_note": (
                "BizSamjho's conceptual hierarchy tree (separating product categories from "
                "components, processes, and customers) is intentionally kept distinct from official "
                "external classification systems (NSE Indices, MHI, NIC-2008, and GICS)."
            ),
            "source_note": (
                "Cross-checked against NSE Indices Industry Classification, Ministry of Heavy "
                "Industries (Capital Goods / Electrical Equipment scope), NIC-2008 (MoSPI), and "
                "MSCI/S&P GICS methodology."
            ),
            "last_verified_date": "2026-12-21",
            "frameworks": [
                {
                    "standard": "NSE Indices / AMFI (India Equity)",
                    "code": "Basic Industry",
                    "source_name": "NSE Indices Industry Classification / AMFI",
                    "verified_date": "2026-12-21",
                    "level_1": "Industrials (Macro-Economic Sector)",
                    "level_2": "Capital Goods (Sector)",
                    "level_3": "Electrical Equipment (Industry)",
                    "level_4": "Heavy Electrical Equipment (Basic Industry)",
                    "note": "Official Indian equity-market classification. Does NOT use NIC code 27102.",
                },
                {
                    "standard": "Ministry of Heavy Industries (Policy)",
                    "code": "Electrical Equipment",
                    "source_name": "Ministry of Heavy Industries, Government of India",
                    "verified_date": "2026-12-21",
                    "level_1": "Capital Goods / Heavy Engineering",
                    "level_2": "Electrical Equipment Industry",
                    "level_3": "Transmission & Distribution Equipment",
                    "level_4": "Power & Distribution Transformers",
                    "note": "Policy and industrial-programme framing alongside switchgear, cables, motors, and turbines.",
                },
                {
                    "standard": "NIC-2008 (Manufacturing Activity)",
                    "code": "27102",
                    "source_name": "MoSPI — National Industrial Classification 2008",
                    "verified_date": "2026-12-21",
                    "level_1": "Section C: Manufacturing",
                    "level_2": "Division 27: Electrical equipment",
                    "level_3": "Group/Class 271 / 2710",
                    "level_4": "Sub-class 27102: Distribution transformers, arc-welding, regulators",
                    "note": "Identifies a plant's manufacturing activity — NOT an NSE equity classification code. Distinct from switchgear (27104) and motors (27103).",
                },
                {
                    "standard": "GICS — MSCI / S&P (Global Equity)",
                    "code": "20104020 (Typical)",
                    "source_name": "MSCI / S&P Global Industry Classification Standard",
                    "verified_date": "2026-12-21",
                    "level_1": "Industrials (20)",
                    "level_2": "Capital Goods (2010)",
                    "level_3": "Electrical Equipment (201040)",
                    "level_4": "Heavy Electrical Equipment (20104020)",
                    "note": "Not every transformer manufacturer automatically receives 20104020 — smaller component or accessories firms may be placed in 20104010 depending on primary revenue.",
                },
            ],
            "sibling_segments": [
                "Switchgear & Circuit Breakers (NIC 27104)",
                "Cables, Conductors & Insulators",
                "Substations & Power EPC Services",
                "Electric Motors & Industrial Drives (NIC 27103)",
                "Generators & Turbines (NIC 27101)",
                "Grid Automation & Metering",
            ],
        },
        # --- Reusable 'Follow the Product' 7-Stage Journey ---
        "product_journey": [
            {
                "step": 1,
                "name": "Raw Materials",
                "short_label": "Metals, steel & oil",
                "what_happens": "Specialized CRGO electrical steel, electrolytic copper/aluminium, insulating oil, kraft paper, pressboard, and mild steel plate are sourced.",
                "participants": [
                    "Global CRGO steel mills & slitters",
                    "Copper & aluminium smelters/fabricators",
                    "Base-oil refiners",
                    "Insulation paper mills",
                ],
                "inputs_required": [
                    "Prime CRGO sheets",
                    "Copper/aluminium rods",
                    "IS 335 / ester fluids",
                    "Cellulose insulation",
                ],
                "cost_and_quality_drivers": "Global commodity prices, USD/INR exchange rate, steel grain quality, and import lead times.",
                "value_created": "High-purity magnetic and conductive materials determine how much power the finished transformer saves as heat over decades.",
            },
            {
                "step": 2,
                "name": "Component Manufacturing",
                "short_label": "Bushings, OLTC & tanks",
                "what_happens": "Precision subsystems — condenser bushings, on-load tap changers (OLTC), radiators, valves, relays, and welded steel tanks — are fabricated.",
                "participants": [
                    "Specialist OLTC & bushing makers",
                    "Fabrication & radiator shops",
                    "Relay & sensor vendors",
                ],
                "inputs_required": [
                    "Porcelain/polymer/RIP insulation",
                    "Precision CNC alloys",
                    "Mild steel plates & coatings",
                ],
                "cost_and_quality_drivers": "Machining precision, dielectric reliability, and supplier qualification.",
                "value_created": "Critical sub-assemblies carry strong engineering moats — one faulty bushing or OLTC can disable an entire substation.",
            },
            {
                "step": 3,
                "name": "Transformer Manufacturing",
                "short_label": "Core, coil & drying",
                "what_happens": "CRGO cores are step-lap stacked, coils wound and insulated, assembled together, dried inside vacuum/VPD autoclaves, tanked, and oil-filled under vacuum.",
                "participants": [
                    "Power & distribution transformer OEMs",
                    "Design engineers & skilled winding technicians",
                ],
                "inputs_required": [
                    "Slit CRGO laminations",
                    "Wound HV/LV coils",
                    "Sub-components",
                    "Autoclaves & clean-rooms",
                ],
                "cost_and_quality_drivers": "Design yield, moisture removal below safe ppm limits, workmanship, and factory utilization.",
                "value_created": "Core manufacturing turns commodity metals into custom, utility-grade grid hardware designed for multi-decade reliability.",
            },
            {
                "step": 4,
                "name": "Testing & Certification",
                "short_label": "Routine & type tests",
                "what_happens": "Every completed unit undergoes mandatory Routine Tests; prototype designs undergo rigorous Type Tests (lightning impulse, temperature rise, short-circuit).",
                "participants": [
                    "OEM factory test labs",
                    "Accredited third-party HV labs",
                    "Utility witness inspectors",
                ],
                "inputs_required": [
                    "IS 1180 / IS 2026 / IEC standards",
                    "High-voltage test bays",
                    "BIS & BEE compliance specs",
                ],
                "cost_and_quality_drivers": "Accredited test-bay slot availability and passing impulse/loss tolerances on the first attempt.",
                "value_created": "Certification converts factory metal into bankable, insurable grid infrastructure accepted by utilities.",
            },
            {
                "step": 5,
                "name": "Transportation & Logistics",
                "short_label": "Heavy-haul delivery",
                "what_happens": "Finished transformers (especially heavy power units) are drained/nitrogen-filled if needed, loaded by crane onto specialized trailers, and moved to sites or ports.",
                "participants": [
                    "Heavy-haul multi-axle logistics firms",
                    "Port/export forwarders",
                    "Transit insurers",
                ],
                "inputs_required": [
                    "Route & bridge surveys",
                    "Shock/impact recorders",
                    "Transit insurance & permits",
                ],
                "cost_and_quality_drivers": "Unit weight/dimensions, distance, road clearances, and impact-free handling.",
                "value_created": "Safe, on-time arrival protects multi-month production investments and triggers customer billing milestones.",
            },
            {
                "step": 6,
                "name": "Installation & Commissioning",
                "short_label": "Site hookup & energization",
                "what_happens": "Transformers are placed on concrete plinths, oil processed/tested again, bushings/radiators re-mounted, relays wired, and safely energized.",
                "participants": [
                    "Substation EPC contractors",
                    "OEM field commissioning engineers",
                    "Utility operations teams",
                ],
                "inputs_required": [
                    "Ready civil foundations",
                    "Oil filtration machines",
                    "Protection relays & SCADA links",
                ],
                "cost_and_quality_drivers": "Site readiness, clean oil filling on-site, and coordination with grid shutdown windows.",
                "value_created": "Turns delivered hardware into an active, revenue-enabling grid asset.",
            },
            {
                "step": 7,
                "name": "Operations & Maintenance",
                "short_label": "Diagnostics & service",
                "what_happens": "Units operate continuously with periodic oil BDV checks, dissolved-gas analysis (DGA), thermal imaging, filtration, repairs, and eventual retrofits.",
                "participants": [
                    "Utilities & plant maintenance teams",
                    "OEM service divisions",
                    "Independent DGA & repair specialists",
                ],
                "inputs_required": [
                    "DGA sensors/kits",
                    "Filtration rigs",
                    "Spare bushings/gaskets",
                    "Skilled field engineers",
                ],
                "cost_and_quality_drivers": "Response speed, early fault detection, and preventive upkeep discipline.",
                "value_created": "Extends asset lifespan and prevents costly unplanned power outages.",
            },
        ],
        # --- Reusable 'Follow the Money' Commercial Flow ---
        "money_flow": {
            "overview": (
                "Money does NOT flow in one identical path for every transformer order. Small "
                "distribution units may pass through dealers or direct tenders, while huge "
                "high-voltage substation units flow through utility contracts and EPC packages."
            ),
            "commercial_note": (
                "Important: Commercial structures differ sharply across industries — e.g., Banking "
                "earns lending spreads, whereas Automobiles rely heavily on retail dealerships. "
                "This diagram represents the typical Indian Transformer ecosystem."
            ),
            "participants": [
                {
                    "id": "suppliers",
                    "role": "Upstream",
                    "short_title": "Raw Material & Component Suppliers",
                    "sells_to": "Transformer OEMs (and repair shops for spares).",
                    "provides": "CRGO steel, copper/aluminium, insulating oil, condenser bushings, OLTCs, and pressboard.",
                    "paid_by": "Transformer OEMs via supply contracts (often shorter credit terms or LC-backed imports).",
                    "revenue_drivers": "Global metal/steel prices, OEM production volumes (MVA), and BIS efficiency shifts.",
                    "profitability_drivers": "Specialty product scarcity (e.g., OLTC/bushing precision) vs. commodity metal pass-through.",
                    "major_costs_and_risks": "Imported raw material cycles, forex swings, and OEM demand cyclicality.",
                },
                {
                    "id": "oems",
                    "role": "Core Maker",
                    "short_title": "Transformer OEMs",
                    "sells_to": "Power utilities, EPC contractors, renewable developers, data centres & industrial buyers.",
                    "provides": "Custom-engineered, factory-tested transformers (plus warranties and commissioning support).",
                    "paid_by": "Utilities/developers/EPCs on dispatch or milestone completion (sometimes with retention amounts).",
                    "revenue_drivers": "Order-book execution (MVA × realization), product mix (EHV/IDT/dry-type vs. std oil), and exports.",
                    "profitability_drivers": "Contract Price Variation Clauses (PVC), factory utilization, and backward integration.",
                    "major_costs_and_risks": "Metal volatility on fixed-price bids, warranty defects, and stretched receivable days.",
                },
                {
                    "id": "epc",
                    "role": "Project Integrator",
                    "short_title": "EPC & Substation Contractors",
                    "sells_to": "Central/state transmission utilities, solar/wind IPPs, railways & mega-plants.",
                    "provides": "Turnkey substation design, civil work, transformer erection, switchgear, cabling & testing.",
                    "paid_by": "Project owners via milestone-linked turnkey contract bills.",
                    "revenue_drivers": "Grid capex budgets, renewable-corridor awards, and timely project milestones.",
                    "profitability_drivers": "On-time execution, cost control on civil/subcontract work, and avoiding liquidated damages.",
                    "major_costs_and_risks": "Land/right-of-way delays, working capital stuck in unbilled revenue, and retention money.",
                },
                {
                    "id": "distributors",
                    "role": "Channel",
                    "short_title": "Distributors & Channel Partners",
                    "sells_to": "Small factories, commercial builders, local contractors & replacement buyers.",
                    "provides": "Local stock availability, quick delivery of smaller kVA units, and basic sales/credit facilitation.",
                    "paid_by": "End buyers via invoice margin or trade discount (less common for large MVA power units).",
                    "revenue_drivers": "Local real-estate, small-industry & urgent replacement demand.",
                    "profitability_drivers": "Inventory turnover, product range, and tight credit collection.",
                    "major_costs_and_risks": "Slow-moving stock and small-buyer bad-debt risk.",
                },
                {
                    "id": "buyers",
                    "role": "End Customer",
                    "short_title": "Utilities & End-User Buyers",
                    "sells_to": "Electricity consumers (homes, shops, factories, cloud customers, rail passengers).",
                    "provides": "Reliable electricity supply, transmission access, renewable power, or industrial output.",
                    "paid_by": "End consumers through regulated tariffs, PPAs, rail fares, or product/service pricing.",
                    "revenue_drivers": "Electricity consumption growth, uptime SLAs, and industrial/digital output.",
                    "profitability_drivers": "Lower T&D energy losses, fewer outages, and efficient capital deployment.",
                    "major_costs_and_risks": "DISCOM financial health, tariff politics, and outage penalties.",
                },
                {
                    "id": "services",
                    "role": "Aftermarket",
                    "short_title": "Service, Repair & DGA Providers",
                    "sells_to": "Utilities, industrial plants, renewable parks & data-centre operators.",
                    "provides": "Oil testing, DGA fault diagnostics, filtration, rewinding, retrofits & emergency repairs.",
                    "paid_by": "Asset owners via annual maintenance contracts (AMCs) or per-incident service bills.",
                    "revenue_drivers": "Size & age of the installed transformer fleet plus uptime criticality.",
                    "profitability_drivers": "Skilled technician utilization, rapid response capability, and recurring AMC contracts.",
                    "major_costs_and_risks": "Skilled labour retention and irregular breakdown timing.",
                },
            ],
        },
        # --- Side-by-Side Segment Comparison Matrix (9 Dimensions) ---
        "segment_comparison": [
            {
                "id": "power",
                "name": "Power Transformers",
                "applications": "Power stations, EHV/UHV substations (132–765 kV+), HVDC corridors.",
                "typical_customers": "Central/state transmission utilities, power generators, large EPCs.",
                "manufacturing_complexity": "Very High — custom electromagnetic design, VPD autoclaves, heavy cranes.",
                "capital_requirements": "Very High — large land, heavy-bay buildings & accredited HV test labs.",
                "technical_capabilities": "Deep insulation physics, short-circuit bracing & HVDC AC+DC engineering.",
                "testing_infrastructure": "High-voltage impulse, induced overvoltage & short-circuit witness labs.",
                "customer_approvals": "Strict multi-year utility pre-qualification & proven grid operating history.",
                "working_capital": "High — long build cycles, site-readiness delays & bank guarantees.",
                "new_entrant_opportunities": "Minimal greenfield at 400 kV+; better via components, JVs, or gradual step-up.",
            },
            {
                "id": "distribution",
                "name": "Distribution Transformers",
                "applications": "Local neighbourhoods, agricultural feeders, commercial buildings, EV plazas.",
                "typical_customers": "State DISCOMs, real-estate builders, industrial estates, contractors.",
                "manufacturing_complexity": "Moderate — standardized ratings, higher volume batch production.",
                "capital_requirements": "Moderate — smaller floor, winding lines, oven & routine-test setup.",
                "technical_capabilities": "Loss optimization for BIS IS 1180 / BEE star ratings; dry-type casting.",
                "testing_infrastructure": "Routine test bench for every unit plus periodic prototype type tests.",
                "customer_approvals": "Mandatory BIS/BEE marks; DISCOM empanelment for utility tenders.",
                "working_capital": "Medium to High — state DISCOM receivable cycles can stretch cash.",
                "new_entrant_opportunities": "Good regionally for star-rated, ester-oil & indoor dry-type building units.",
            },
            {
                "id": "instrument",
                "name": "Instrument Transformers",
                "applications": "Substation metering, billing accuracy & fault-protection relays (CT/PT).",
                "typical_customers": "Utilities, switchgear OEMs, EPC contractors & industrial panels.",
                "manufacturing_complexity": "Moderate — precision core matching & moisture-free casting.",
                "capital_requirements": "Moderate — smaller footprint than bulk MVA transformers.",
                "technical_capabilities": "Tight accuracy-class calibration & reliable fault-current sensing.",
                "testing_infrastructure": "Ratio-error calibration benches & dielectric impulse test access.",
                "customer_approvals": "Switchgear OEM & utility protection-team qualification.",
                "working_capital": "Moderate — shorter manufacturing cycle than large power units.",
                "new_entrant_opportunities": "Openings in digital/optical grid sensors & compact renewable-panel CTs.",
            },
            {
                "id": "special-purpose",
                "name": "Special-Purpose Transformers",
                "applications": "Solar/wind parks (IDT), BESS, steel furnaces, railways, data centres.",
                "typical_customers": "Renewable IPPs, solar EPCs, steelmakers, railways, cloud operators.",
                "manufacturing_complexity": "High — custom multi-winding, shock bracing & harmonic shielding.",
                "capital_requirements": "Medium to High — custom tooling, winding precision & IEC/ANSI certification.",
                "technical_capabilities": "Power-electronics harmonics, thermal cycling & extreme surge design.",
                "testing_infrastructure": "Full routine/type testing tailored to renewable, rail, or industrial specs.",
                "customer_approvals": "Developer technical audits, RDSO (rail), or international export marks.",
                "working_capital": "Moderate to High — project schedules tied to solar/rail/plant milestones.",
                "new_entrant_opportunities": "Strongest manufacturing opening for agile engineering-led specialists.",
            },
        ],
        # --- Optional Beginner Learning Checkpoints ---
        "learning_checkpoints": [
            {
                "id": "cp-generate",
                "question": "Can a transformer generate new electricity?",
                "options": [
                    "Yes — it multiplies power inside the copper coils.",
                    "No — it only changes voltage levels to move existing electricity efficiently.",
                    "Only during peak daytime solar generation.",
                ],
                "correct_index": 1,
                "explanation": "A transformer never creates energy. It uses electromagnetic induction between coils to raise (step up) or lower (step down) voltage so the same power moves with lower heat loss.",
                "related_term_slug": "step-up-step-down",
            },
            {
                "id": "cp-voltage",
                "question": "Why is voltage increased (stepped up) for long-distance transmission?",
                "options": [
                    "To make overhead cables physically lighter.",
                    "To lower electrical current and reduce energy lost as heat along long wires.",
                    "Because solar panels only produce ultra-high voltage.",
                ],
                "correct_index": 1,
                "explanation": "For the same amount of power, higher voltage means lower current — and heat loss in wires rises sharply with current. Stepping voltage up saves electricity across long distances.",
                "related_term_slug": "step-up-step-down",
            },
            {
                "id": "cp-crgo",
                "question": "What is the main role of CRGO electrical steel inside a transformer?",
                "options": [
                    "It acts as the outer painted weatherproof box.",
                    "It forms a specialized magnetic core that minimizes wasted heat.",
                    "It replaces copper in high-voltage power cables.",
                ],
                "correct_index": 1,
                "explanation": "Cold-Rolled Grain-Oriented (CRGO) steel aligns its internal crystal grains so magnetic energy flows smoothly between coils with low core loss. It is a major cost and import-dependence driver in India.",
                "related_term_slug": "crgo-steel",
            },
            {
                "id": "cp-barriers",
                "question": "Are entry barriers always higher for physically larger products?",
                "options": [
                    "Yes — bigger equipment always means higher barriers.",
                    "No — compact precision parts like OLTCs & bushings carry high moats, while heavy on-site servicing has lower barriers.",
                ],
                "correct_index": 1,
                "explanation": "Entry barriers depend on reliability risk, certifications, tooling, approvals, and track record — not just size. One faulty bushing or OLTC can destroy an entire substation transformer.",
                "related_term_slug": "oltc",
            },
        ],
        # --- Strictly Layered Interactive Hierarchy Tree ---
        "hierarchy_tree": {
            "id": "industrials",
            "name": "Industrials",
            "level_label": "Macro-Sector",
            "code": "GICS 20 · AMFI",
            "description": "Broad economic sector covering manufacturing, engineering, infrastructure, and transport.",
            "children": [
                {
                    "id": "capital-goods",
                    "name": "Capital Goods",
                    "level_label": "Parent Sector",
                    "code": "GICS 2010 · AMFI",
                    "description": "Heavy machinery and equipment bought by businesses and governments to build infrastructure.",
                    "children": [
                        {
                            "id": "electrical-equipment",
                            "name": "Electrical Equipment",
                            "level_label": "Industry",
                            "code": "GICS 201040 · NIC Div. 27",
                            "description": "Equipment generating, controlling, transmitting, and distributing electrical power.",
                            "children": [
                                {
                                    "id": "power-td-equipment",
                                    "name": "Power Transmission & Distribution (T&D)",
                                    "level_label": "Industry Segment",
                                    "code": "Heavy Electrical",
                                    "description": "Grid hardware moving electricity from power plants to end users (alongside switchgear, cables, and substation automation).",
                                    "children": [
                                        {
                                            "id": "transformers-root",
                                            "name": "Transformers",
                                            "level_label": "Sub-Sector",
                                            "code": "GICS 20104020 · NIC 27102",
                                            "description": "Static electromagnetic machines adjusting AC voltage levels — no moving main parts.",
                                            "is_target": True,
                                            "children": [
                                                {
                                                    "id": "cat-distribution",
                                                    "name": "Distribution Transformers",
                                                    "level_label": "Product Category",
                                                    "code": "≤ 33 kV · kVA-scale",
                                                    "description": "Last-mile step-down units supplying neighbourhoods, buildings, farms, and small industry.",
                                                    "segment_ref": "distribution-transformers",
                                                    "children": [
                                                        {
                                                            "id": "sub-dist-oil",
                                                            "name": "Oil-Immersed (Mineral / Ester)",
                                                            "level_label": "Subcategory",
                                                            "description": "IS 1180 compliant pole- and pad-mounted units common in utility grids.",
                                                        },
                                                        {
                                                            "id": "sub-dist-dry",
                                                            "name": "Dry-Type (Cast Resin / VPI)",
                                                            "level_label": "Subcategory",
                                                            "description": "Fire-safe indoor units for hospitals, high-rises, metros, and data centres.",
                                                        },
                                                        {
                                                            "id": "sub-dist-compact",
                                                            "name": "Compact / Packaged Substations",
                                                            "level_label": "Subcategory",
                                                            "description": "Factory-assembled enclosures bundling transformer, switchgear, and metering.",
                                                        },
                                                    ],
                                                },
                                                {
                                                    "id": "cat-power",
                                                    "name": "Power Transformers",
                                                    "level_label": "Product Category",
                                                    "code": "> 33 kV · MVA-scale",
                                                    "description": "Heavy high-voltage substation units moving bulk power across regions and states.",
                                                    "segment_ref": "power-transformers",
                                                    "children": [
                                                        {
                                                            "id": "sub-pwr-gsu",
                                                            "name": "Generator Step-Up (GSU)",
                                                            "level_label": "Subcategory",
                                                            "description": "Installed right beside thermal, hydro, or nuclear plants to boost voltage for export.",
                                                        },
                                                        {
                                                            "id": "sub-pwr-substation",
                                                            "name": "Substation Power (132–765 kV+)",
                                                            "level_label": "Subcategory",
                                                            "description": "Backbone EHV/UHV grid transformers managed by central and state utilities.",
                                                        },
                                                        {
                                                            "id": "sub-pwr-auto",
                                                            "name": "Auto-Transformers",
                                                            "level_label": "Subcategory",
                                                            "description": "Single shared-winding design interconnecting nearby transmission voltages efficiently.",
                                                        },
                                                        {
                                                            "id": "sub-pwr-hvdc",
                                                            "name": "HVDC Converter Transformers",
                                                            "level_label": "Subcategory",
                                                            "description": "Specialized ultra-high-voltage units handling combined AC and DC stresses.",
                                                        },
                                                    ],
                                                },
                                                {
                                                    "id": "cat-instrument",
                                                    "name": "Instrument Transformers",
                                                    "level_label": "Product Category",
                                                    "code": "Measurement & Protection",
                                                    "description": "Precision sensing transformers — never carry bulk load power.",
                                                    "segment_ref": "instrument-transformers",
                                                    "children": [
                                                        {
                                                            "id": "sub-inst-ct",
                                                            "name": "Current Transformers (CT)",
                                                            "level_label": "Subcategory",
                                                            "description": "Scales huge grid currents down safely for meters and protection relays.",
                                                        },
                                                        {
                                                            "id": "sub-inst-pt",
                                                            "name": "Potential / Voltage Transformers (PT / VT)",
                                                            "level_label": "Subcategory",
                                                            "description": "Steps high voltages down accurately for billing and monitoring.",
                                                        },
                                                        {
                                                            "id": "sub-inst-combo",
                                                            "name": "Combined CT / PT Units",
                                                            "level_label": "Subcategory",
                                                            "description": "Integrated metering bays used at substation feeders.",
                                                        },
                                                    ],
                                                },
                                                {
                                                    "id": "cat-special",
                                                    "name": "Special-Purpose Transformers",
                                                    "level_label": "Product Category",
                                                    "code": "Custom Loads & Environments",
                                                    "description": "Engineered for harsh surges, power-electronics harmonics, or niche applications.",
                                                    "segment_ref": "special-purpose-transformers",
                                                    "children": [
                                                        {
                                                            "id": "sub-spec-idt",
                                                            "name": "Solar / Wind Inverter-Duty (IDT)",
                                                            "level_label": "Subcategory",
                                                            "description": "Built to absorb DC offsets and harmonics from renewable inverters.",
                                                        },
                                                        {
                                                            "id": "sub-spec-furnace",
                                                            "name": "Furnace & Rectifier Transformers",
                                                            "level_label": "Subcategory",
                                                            "description": "High-current shock-duty units for steel, aluminium, and chemical plants.",
                                                        },
                                                        {
                                                            "id": "sub-spec-traction",
                                                            "name": "Railway & Metro Traction",
                                                            "level_label": "Subcategory",
                                                            "description": "Trackside substations and onboard locomotive transformers.",
                                                        },
                                                        {
                                                            "id": "sub-spec-dc",
                                                            "name": "Data-Centre & Isolation Units",
                                                            "level_label": "Subcategory",
                                                            "description": "Low-loss harmonic-filtering units protecting Tier-3/4 IT halls.",
                                                        },
                                                    ],
                                                },
                                            ],
                                        }
                                    ],
                                }
                            ],
                        }
                    ],
                }
            ],
        },
        # --- Drill-Down Profiles for the 4 Core Product Segments ---
        "segment_profiles": [
            {
                "id": "power-transformers",
                "name": "Power Transformers",
                "short_label": "High-Voltage Grid Backbone",
                "voltage_band": "> 33 kV (132 kV to 765 kV+ · MVA-scale)",
                "plain_summary": "The giant substation machines moving bulk electricity across states, power plants, and renewable corridors.",
                "entry_barrier": "very_high",
                "subcategories": [
                    "Generator Step-Up (GSU)",
                    "Substation Power (132–765 kV)",
                    "Auto-Transformers",
                    "HVDC Converter Transformers",
                ],
                "applications": [
                    "Thermal, hydro & nuclear power stations",
                    "National & state transmission substations",
                    "Inter-state renewable evacuation corridors",
                    "HVDC long-distance bulk transmission links",
                ],
                "manufacturing_requirements": [
                    "Heavy multi-tonne overhead cranes & climate-controlled winding shops",
                    "Vapour-Phase Drying (VPD) autoclaves for deep insulation dehydration",
                    "Accredited high-voltage routine & impulse type-testing bays",
                    "Multi-axle heavy-haul logistics planning",
                ],
                "key_raw_materials": [
                    "Prime imported CRGO electrical steel",
                    "Electrolytic copper windings & pressboard insulation",
                    "Condenser bushings & precision On-Load Tap Changers (OLTC)",
                    "Degassed mineral or ester insulating oil & heavy steel tanks",
                ],
                "major_players": [
                    "Hitachi Energy India Ltd.",
                    "GE Vernova T&D India Ltd.",
                    "Siemens Energy India Ltd.",
                    "Bharat Heavy Electricals Ltd. (BHEL)",
                    "CG Power & Industrial Solutions Ltd.",
                    "Transformers & Rectifiers (India) Ltd. (TARIL)",
                ],
                "competitive_landscape": (
                    "Concentrated among technically qualified domestic OEMs, PSU giant BHEL, and "
                    "MNC grid leaders. Competition focuses heavily on past track record, test-bay "
                    "approvals, delivery reliability, and energy-loss guarantees rather than lowest price alone."
                ),
                "new_entrant_opportunity": (
                    "Very difficult for greenfield entrants in 400 kV+ / HVDC classes. Practical "
                    "openings exist mainly via upstream component localization (bushings, OLTCs, "
                    "tanks), testing services, or gradual voltage-class step-ups from 66/132 kV."
                ),
                "time_to_credibility": "Long (typically multi-year cycle for type tests, factory audits & utility track record).",
            },
            {
                "id": "distribution-transformers",
                "name": "Distribution Transformers",
                "short_label": "Last-Mile Everyday Delivery",
                "voltage_band": "Up to 33 kV (kVA-scale, e.g. IS 1180)",
                "plain_summary": "The familiar pole-mounted, pad-mounted, or indoor units that drop voltage down safely for homes, shops, farms, and buildings.",
                "entry_barrier": "medium",
                "subcategories": [
                    "Oil-Immersed (Mineral / Ester, IS 1180)",
                    "Dry-Type (Cast Resin / VPI)",
                    "Pole / Pad-Mounted & Packaged Substations",
                ],
                "applications": [
                    "Urban neighbourhoods & rural agricultural feeders",
                    "Commercial buildings, malls, airports & hospitals",
                    "EV fast-charging plazas & small industrial estates",
                    "Indoor data-hall power distribution (dry-type)",
                ],
                "manufacturing_requirements": [
                    "Core cutting/stacking & copper/aluminium coil-winding lines",
                    "Vacuum drying ovens, tank fabrication & leak/oil-filling stations",
                    "Mandatory BIS certification (IS 1180) & BEE Star-Rating compliance",
                ],
                "key_raw_materials": [
                    "CRGO steel (or amorphous alloy core for ultra-low loss units)",
                    "Aluminium (common in smaller units) or copper conductors",
                    "Mineral / ester insulating oil & mild steel corrugated/radiator tanks",
                ],
                "major_players": [
                    "Voltamp Transformers Ltd.",
                    "CG Power & Industrial Solutions Ltd.",
                    "Bharat Bijlee Ltd.",
                    "Shilchar Technologies Ltd.",
                    "Regional organized & MSME manufacturers across India",
                ],
                "competitive_landscape": (
                    "Fragmented and price-sensitive in standard oil-immersed utility tenders; "
                    "stronger brand loyalty and healthier quality differentiation in dry-type, "
                    "industrial, and commercial-building orders."
                ),
                "new_entrant_opportunity": (
                    "Meaningful room for compliant regional makers, ester-oil low-loss specialists, "
                    "compact EV-ready substations, and dry-type units serving growing urban buildings."
                ),
                "time_to_credibility": "Moderate (BIS/BEE approvals and initial utility/contractor empanelment).",
            },
            {
                "id": "instrument-transformers",
                "name": "Instrument Transformers",
                "short_label": "Grid Measurement & Protection",
                "voltage_band": "Low to Extra-High Voltage (signal-scale output)",
                "plain_summary": "The grid's 'measuring tape' — scaling huge voltages and currents down safely so meters and relays can monitor and protect networks.",
                "entry_barrier": "medium",
                "subcategories": [
                    "Current Transformers (CT)",
                    "Potential / Voltage Transformers (PT / VT)",
                    "Combined CT / PT Metering Units",
                ],
                "applications": [
                    "Substation protection & fault-isolation relays",
                    "Utility revenue metering & billing accuracy",
                    "Industrial switchgear panels & renewable tie-ins",
                ],
                "manufacturing_requirements": [
                    "Precision accuracy-class calibration labs & epoxy/oil casting setups",
                    "Strict dielectric impulse & ratio-error testing",
                    "Utility and OEM switchgear-maker approvals",
                ],
                "key_raw_materials": [
                    "Precision magnetic alloy / CRGO cores",
                    "Enamelled copper wire & porcelain/polymer/epoxy insulation",
                    "Hermetic sealing enclosures",
                ],
                "major_players": [
                    "Integrated grid OEMs (Hitachi Energy, GE Vernova, Siemens Energy)",
                    "Specialized CT/PT & switchgear-component manufacturers",
                ],
                "competitive_landscape": (
                    "Less capital-intensive than MVA power transformers, yet buyers care intensely "
                    "about metering accuracy and reliability — because faulty protection relays can "
                    "fail to trip during dangerous grid faults."
                ),
                "new_entrant_opportunity": (
                    "Good specialist opportunities in smart-grid optical/electronic sensors, "
                    "renewable-panel CTs, and compact epoxy-moulded metering units."
                ),
                "time_to_credibility": "Moderate (precision type-testing & switchgear-OEM qualification).",
            },
            {
                "id": "special-purpose-transformers",
                "name": "Special-Purpose Transformers",
                "short_label": "Renewables, Rail & Heavy Industry",
                "voltage_band": "Custom voltages & heavy shock/harmonic duties",
                "plain_summary": "Custom-engineered workhorses built for solar/wind inverters, electric arc furnaces, railways, metros, and Tier-3/4 data centres.",
                "entry_barrier": "high",
                "subcategories": [
                    "Solar / Wind Inverter-Duty (IDT)",
                    "Furnace & Rectifier Transformers",
                    "Railway & Metro Traction",
                    "Data-Centre & Isolation Units",
                ],
                "applications": [
                    "Utility-scale solar, wind & battery energy storage (BESS) parks",
                    "Steel arc furnaces, aluminium smelters & chemical electrolysis",
                    "Indian Railways locomotives, freight corridors & urban metros",
                    "Hyperscale cloud & AI data centres",
                ],
                "manufacturing_requirements": [
                    "Domain-specific harmonic, thermal & short-circuit mechanical engineering",
                    "Custom multi-winding bracing & reinforced insulation shields",
                    "Export-grade IEC/ANSI compliance for global renewable developers",
                ],
                "key_raw_materials": [
                    "High-grade electrolytic copper & low-loss CRGO steel",
                    "Specialized insulating barriers, cooling systems & tap changers",
                ],
                "major_players": [
                    "Transformers & Rectifiers (India) Ltd. (TARIL)",
                    "Shilchar Technologies Ltd. (strong IDT & export focus)",
                    "Voltamp Transformers Ltd. (industrial & dry-type)",
                    "CG Power & Industrial Solutions Ltd. (railways)",
                    "Global grid leaders (specialized high-duty projects)",
                ],
                "competitive_landscape": (
                    "Higher engineering customization reduces pure commodity bidding compared with "
                    "standard distribution units. Relationships with solar EPCs, steelmakers, and "
                    "global data-centre operators create sticky repeat business."
                ),
                "new_entrant_opportunity": (
                    "Attractive for agile, engineering-led specialists targeting niches like "
                    "compact BESS skid transformers, harmonic-mitigating data-centre units, or "
                    "export-certified renewable IDTs."
                ),
                "time_to_credibility": "Moderate to Long (application references & international certifications).",
            },
        ],
        # --- Independent Entry Barrier Matrix (Qualitative 1–4 Rubric) ---
        "entry_barriers_note": (
            "Qualitative analyst framework — NOT derived from proprietary financial filings. "
            "Scores use a 1–4 scale (1 = Low, 2 = Medium, 3 = High, 4 = Very High). Notice that "
            "barriers do NOT always increase with physical size: compact OLTCs/bushings carry "
            "High engineering moats, while heavy on-site servicing carries Low entry barriers."
        ),
        "entry_barriers": [
            {
                "id": "barrier-services",
                "segment": "Repair, Retrofits & DGA Diagnostics",
                "layer": "service",
                "overall_rating": "low",
                "rating_reason": "Low fixed-asset requirement; competes on field expertise, turnaround speed, and diagnostics.",
                "scores": {
                    "capital_and_machinery": 1,
                    "technical_expertise": 2,
                    "testing_and_certifications": 2,
                    "customer_approvals": 2,
                    "working_capital_and_scale": 1,
                    "raw_material_access": 1,
                },
                "difficulty_summary": "Easiest ecosystem entry point for skilled engineers or diagnostic startups.",
                "investments_and_capabilities": "Mobile oil-filtration rigs, dissolved-gas analysis (DGA) kits, IoT sensors, and experienced electrical field crews.",
                "time_to_credibility": "Short — regional reliability wins repeat industrial & utility maintenance contracts.",
                "incumbent_advantages": "OEMs own original design drawings and warranty-period relationships.",
                "opportunity_for_new_entrants": "Strong opening for predictive-monitoring software, ester-oil retrofits, and rapid emergency repair teams.",
            },
            {
                "id": "barrier-dist-oil",
                "segment": "Distribution Transformers (Standard Oil)",
                "layer": "product_category",
                "overall_rating": "medium",
                "rating_reason": "Manageable capex for small kVA ratings, tempered by BIS/BEE compliance, tender competition, and payment delays.",
                "scores": {
                    "capital_and_machinery": 2,
                    "technical_expertise": 2,
                    "testing_and_certifications": 3,
                    "customer_approvals": 2,
                    "working_capital_and_scale": 3,
                    "raw_material_access": 2,
                },
                "difficulty_summary": "Achievable to enter, tough to earn high margins without scale or cost discipline.",
                "investments_and_capabilities": "Core-stacking/winding floor, drying oven, oil-filling line, tank welding, routine-test setup, and BIS IS 1180 / BEE approvals.",
                "time_to_credibility": "Moderate — gaining state DISCOM empanelment and passing sample inspections takes patience.",
                "incumbent_advantages": "Bulk metal purchasing, established utility payment navigation, and wide approved rating lists.",
                "opportunity_for_new_entrants": "Regional low-loss star-rated units, ester-fluid models, and fast-turnaround private contractor supply.",
                "segment_ref": "distribution-transformers",
            },
            {
                "id": "barrier-instrument",
                "segment": "Instrument Transformers (CT / PT)",
                "layer": "product_category",
                "overall_rating": "medium",
                "rating_reason": "Smaller factories than bulk power units, but metering accuracy and protection reliability demand strict QA.",
                "scores": {
                    "capital_and_machinery": 2,
                    "technical_expertise": 3,
                    "testing_and_certifications": 3,
                    "customer_approvals": 3,
                    "working_capital_and_scale": 2,
                    "raw_material_access": 2,
                },
                "difficulty_summary": "Requires precision testing culture more than massive heavy-crane infrastructure.",
                "investments_and_capabilities": "Epoxy/oil casting rigs, accuracy-class calibration benches, impulse testing access, and switchgear-OEM approvals.",
                "time_to_credibility": "Moderate — proving consistent accuracy and zero protection failures builds trust.",
                "incumbent_advantages": "Bundled selling alongside switchgear and existing substation contracts.",
                "opportunity_for_new_entrants": "Digital/electronic optical sensors and compact renewable-panel metering units.",
                "segment_ref": "instrument-transformers",
            },
            {
                "id": "barrier-dry-type",
                "segment": "Dry-Type & Data-Centre Distribution",
                "layer": "product_category",
                "overall_rating": "medium",
                "rating_reason": "Vacuum resin-casting tooling and indoor fire-safety specs raise entry slightly above basic oil units.",
                "scores": {
                    "capital_and_machinery": 2,
                    "technical_expertise": 3,
                    "testing_and_certifications": 3,
                    "customer_approvals": 2,
                    "working_capital_and_scale": 2,
                    "raw_material_access": 2,
                },
                "difficulty_summary": "Moderate capex with stronger differentiation and cleaner private-sector customer mix.",
                "investments_and_capabilities": "Cast-resin vacuum casting or VPI impregnation chambers, partial-discharge test setup, and clean-room winding controls.",
                "time_to_credibility": "Moderate — consultant specs (hospitals, airports, Tier-3/4 data centres) unlock higher-value orders.",
                "incumbent_advantages": "Approved vendor status with major real-estate, metro, and hyperscale data-centre builders.",
                "opportunity_for_new_entrants": "Growing urban safety mandates and AI data-centre demand reward nimble quality-focused entrants.",
                "segment_ref": "distribution-transformers",
            },
            {
                "id": "barrier-idt",
                "segment": "Solar / Wind Inverter-Duty (IDT)",
                "layer": "product_category",
                "overall_rating": "high",
                "rating_reason": "Harmonic/thermal engineering, renewable developer audits, and export standards elevate difficulty.",
                "scores": {
                    "capital_and_machinery": 3,
                    "technical_expertise": 3,
                    "testing_and_certifications": 3,
                    "customer_approvals": 3,
                    "working_capital_and_scale": 3,
                    "raw_material_access": 3,
                },
                "difficulty_summary": "Higher technical hurdle than standard distribution, though far more accessible than 400 kV+ power.",
                "investments_and_capabilities": "Multi-winding harmonic design expertise, robust cooling & copper margins, automated winding, and IEC/export certifications.",
                "time_to_credibility": "Moderate to Long — passing developer technical audits and executing multi-MW park deliveries.",
                "incumbent_advantages": "Live field-failure history across desert/coastal solar sites and fast delivery during seasonal build surges.",
                "opportunity_for_new_entrants": "Agile specialists targeting BESS skids, hybrid parks, and overseas utility/solar exports.",
                "segment_ref": "special-purpose-transformers",
            },
            {
                "id": "barrier-speciality",
                "segment": "Speciality Industrial (Furnace / Rail)",
                "layer": "product_category",
                "overall_rating": "high",
                "rating_reason": "Repeated short-circuit shocks, custom engineering, and sticky factory buyers guard incumbent share.",
                "scores": {
                    "capital_and_machinery": 3,
                    "technical_expertise": 4,
                    "testing_and_certifications": 3,
                    "customer_approvals": 3,
                    "working_capital_and_scale": 3,
                    "raw_material_access": 3,
                },
                "difficulty_summary": "Niche engineering moat; mistakes can halt an entire steel mill or rail corridor.",
                "investments_and_capabilities": "Deep electromagnetic/mechanical bracing simulation, heavy copper fabrication, and custom high-current test setups.",
                "time_to_credibility": "Long — customers hesitate to risk plant downtime on unproven custom designs.",
                "incumbent_advantages": "Proprietary reference designs, railway/RDSO approvals, and multi-decade industrial accounts.",
                "opportunity_for_new_entrants": "Focused engineering boutiques serving specialized retrofits or fast-expanding metro/rail sub-segments.",
                "segment_ref": "special-purpose-transformers",
            },
            {
                "id": "barrier-components",
                "segment": "Precision Components (OLTC / Bushings)",
                "layer": "sub_component",
                "overall_rating": "high",
                "rating_reason": "Physically smaller than a power transformer, yet ONE faulty bushing or OLTC can destroy a substation unit.",
                "scores": {
                    "capital_and_machinery": 3,
                    "technical_expertise": 4,
                    "testing_and_certifications": 4,
                    "customer_approvals": 4,
                    "working_capital_and_scale": 2,
                    "raw_material_access": 3,
                },
                "difficulty_summary": "High reliability & qualification moat despite smaller physical footprint — proves size != barrier.",
                "investments_and_capabilities": "Precision CNC machining, resin-impregnated paper (RIP) / condenser winding tech, clean-rooms, and endurance test rigs.",
                "time_to_credibility": "Long — transformer OEMs and utilities rigorously qualify every critical sub-assembly.",
                "incumbent_advantages": "Global specialty oligopoly trust, switching reluctance, and long service-life data.",
                "opportunity_for_new_entrants": "High-value import-substitution and domestic localization for India's expanding OEM base.",
            },
            {
                "id": "barrier-power",
                "segment": "Power Transformers (132–765 kV)",
                "layer": "product_category",
                "overall_rating": "very_high",
                "rating_reason": "Heavy capex, vapour-phase autoclaves, accredited HV labs, years of utility approvals, and steep working capital.",
                "scores": {
                    "capital_and_machinery": 4,
                    "technical_expertise": 4,
                    "testing_and_certifications": 4,
                    "customer_approvals": 4,
                    "working_capital_and_scale": 4,
                    "raw_material_access": 4,
                },
                "difficulty_summary": "Formidable moat — very few new domestic entrants break into EHV/UHV classes.",
                "investments_and_capabilities": "Multi-tonne crane bays, VPD drying autoclaves, accredited impulse & short-circuit testing access, heavy-haul logistics, and strong bank-guarantee limits.",
                "time_to_credibility": "Very Long — years of type testing, pilot orders, and clean grid-operating history required.",
                "incumbent_advantages": "Pre-qualification with central/state transmission utilities, CRGO procurement scale, and balance-sheet backing.",
                "opportunity_for_new_entrants": "Extremely tough greenfield; realistic paths include partnerships, JVs, acquisitions, or scaling gradually upward from 66 kV.",
                "segment_ref": "power-transformers",
            },
            {
                "id": "barrier-hvdc",
                "segment": "HVDC Converter Transformers",
                "layer": "product_category",
                "overall_rating": "very_high",
                "rating_reason": "Ultra-complex AC+DC insulation physics, scarce global R&D/test labs, and massive project-liability stakes.",
                "scores": {
                    "capital_and_machinery": 4,
                    "technical_expertise": 4,
                    "testing_and_certifications": 4,
                    "customer_approvals": 4,
                    "working_capital_and_scale": 4,
                    "raw_material_access": 4,
                },
                "difficulty_summary": "Highest barrier in the entire ecosystem — limited to a tiny global elite.",
                "investments_and_capabilities": "Decades of AC+DC dielectric R&D, specialized HVDC test infrastructure, ultra-clean assembly halls, and mega-project financial backing.",
                "time_to_credibility": "Very Long — often relies on global technology licensing or multinational engineering parentage.",
                "incumbent_advantages": "End-to-end HVDC converter station integration (power electronics + transformers + controls).",
                "opportunity_for_new_entrants": "Negligible standalone entry; realistic roles are localized fabrication, cooling, tanks, and auxiliary subsystems.",
                "segment_ref": "power-transformers",
            },
        ],
        # --- Section 3: How It Works ---
        "how_it_works_steps": [
            "Alternating current (AC) enters the primary copper or aluminium coil wound tightly around a laminated electrical steel core.",
            "Because AC reverses direction continuously, it creates a constantly shifting magnetic field inside the core.",
            "That changing magnetic field crosses the secondary coil and induces a new voltage — higher if the secondary has more turns (step-up), lower if fewer turns (step-down).",
            "Insulating oil (or cast resin in dry-type units) prevents electrical shorts and carries heat away to cooling radiators.",
            "Tap changers adjust the active coil turn ratio slightly so output voltage stays steady even as customer demand rises and falls.",
        ],
        # --- Section 4: Types of Transformers ---
        "transformer_types": [
            {
                "id": "power",
                "name": "Power Transformer",
                "group": "grid",
                "voltage_role": "Extra-High / High Voltage (>33 kV; commonly 132 kV–765 kV)",
                "cooling_insulation": "Mineral or ester insulating oil with forced/natural radiators",
                "typical_applications": "Generating stations, regional transmission substations, grid interconnection",
                "key_differentiator": "Very high efficiency near full load; long manufacturing & test lead times; high entry barriers",
                "beginner_note": "The giant substation machines moving bulk electricity across cities and states.",
            },
            {
                "id": "distribution",
                "name": "Distribution Transformer",
                "group": "grid",
                "voltage_role": "Medium to Low Voltage (up to 33 kV; kVA-scale, e.g., up to 2,500 kVA under IS 1180)",
                "cooling_insulation": "Oil-immersed (IS 1180) or dry-type",
                "typical_applications": "Local neighbourhoods, agricultural feeders, commercial buildings, EV hubs",
                "key_differentiator": "High unit volume, BEE star-rating norms, fragmented market including MSMEs",
                "beginner_note": "The familiar pole- or pad-mounted box that drops voltage down for homes and shops.",
            },
            {
                "id": "auto",
                "name": "Auto-Transformer",
                "group": "grid",
                "voltage_role": "High-voltage grid tie (e.g., 220 kV/132 kV, 400 kV/220 kV, 765 kV/400 kV)",
                "cooling_insulation": "Oil-immersed",
                "typical_applications": "Interconnecting two nearby high-voltage transmission levels",
                "key_differentiator": "Single shared winding saves copper and steel vs. two-winding designs (no full electrical isolation)",
                "beginner_note": "A compact, material-saving cousin used when two voltage levels are close together.",
            },
            {
                "id": "hvdc",
                "name": "HVDC Converter Transformer",
                "group": "grid",
                "voltage_role": "Ultra-high-voltage AC/DC converter stations",
                "cooling_insulation": "Specialized oil & reinforced solid insulation for AC + DC stress",
                "typical_applications": "Long-distance bulk corridors linking remote renewable parks to urban load centres",
                "key_differentiator": "Extreme engineering complexity; narrow pool of qualified global/domestic suppliers",
                "beginner_note": "The heavy-duty gateway converting power between AC grids and long-distance DC highways.",
            },
            {
                "id": "inverter-duty",
                "name": "Inverter-Duty Transformer (IDT)",
                "group": "renewables_data",
                "voltage_role": "Medium voltage stepping up solar/wind inverter output to grid voltage",
                "cooling_insulation": "Oil-immersed with reinforced shielding & thermal margins",
                "typical_applications": "Utility-scale solar parks, wind farms, battery energy storage systems (BESS)",
                "key_differentiator": "Built to withstand harmonic distortions, DC offsets, and fluctuating renewable loads",
                "beginner_note": "Specialized bridge helping solar and wind farms plug cleanly into the national grid.",
            },
            {
                "id": "dry-type",
                "name": "Dry-Type (Cast Resin / VPI)",
                "group": "renewables_data",
                "voltage_role": "Medium-to-low distribution voltages (indoor installations)",
                "cooling_insulation": "Epoxy cast resin or vacuum-pressure impregnated (no flammable oil)",
                "typical_applications": "Data centres, hospitals, metros, airports, high-rise towers, underground plants",
                "key_differentiator": "Minimal fire risk and lower spill/maintenance hazard indoors",
                "beginner_note": "Used inside busy buildings where oil leaks or fire risks are unacceptable.",
            },
            {
                "id": "speciality",
                "name": "Speciality (Furnace / Rectifier / Traction)",
                "group": "industrial_safety",
                "voltage_role": "Application-specific high-current or rail-traction voltages",
                "cooling_insulation": "Heavy-duty oil or dry-type engineered for shock loads",
                "typical_applications": "Electric arc furnaces (steel), electrolysis/aluminium, Indian Railways & metros",
                "key_differentiator": "Custom mechanical bracing for extreme repeated current surges and harmonics",
                "beginner_note": "Muscle-bound custom units built for tough factories and fast electric trains.",
            },
            {
                "id": "instrument",
                "name": "Instrument Transformer (CT / PT)",
                "group": "industrial_safety",
                "voltage_role": "Scales high grid voltage/current down to safe meter levels",
                "cooling_insulation": "Oil, SF6/dry, or cast resin",
                "typical_applications": "Substation metering, protection relays, billing & fault detection",
                "key_differentiator": "Precision measurement and protection rather than bulk power transfer",
                "beginner_note": "The grid's 'measuring tape' allowing meters and safety relays to read huge power safely.",
            },
        ],
        # --- Section 5: Components & Architecture ---
        "components": [
            {
                "id": "core",
                "name": "CRGO Electrical Steel Core",
                "role": "Provides the low-loss magnetic path linking primary and secondary coils.",
                "plain_analogy": "Like a smooth highway that guides magnetic energy from one coil to the other with minimal friction.",
                "material_or_type": "Laminated Cold-Rolled Grain-Oriented (CRGO) silicon steel sheets in step-lap joints.",
                "cost_or_reliability_note": "A major cost item; India relies heavily on specialized imports, creating price and lead-time exposure.",
                "svg_zone": "core",
            },
            {
                "id": "windings",
                "name": "HV & LV Windings (Coils)",
                "role": "Carry electrical current and determine the voltage step-up or step-down ratio.",
                "plain_analogy": "The runners carrying electrical energy around the magnetic track.",
                "material_or_type": "Paper-insulated electrolytic copper (common in power/high-efficiency units) or aluminium.",
                "cost_or_reliability_note": "Top raw-material cost driver; must withstand severe mechanical force during grid short-circuits.",
                "svg_zone": "windings",
            },
            {
                "id": "oil",
                "name": "Insulating Oil (or Dry Resin)",
                "role": "Electrically insulates live coils and carries heat outward toward radiators.",
                "plain_analogy": "Works like both engine coolant and a protective rubber glove inside the tank.",
                "material_or_type": "Mineral oil (IS 335) or biodegradable natural/synthetic ester fluid.",
                "cost_or_reliability_note": "Oil breakdown voltage (BDV) and moisture levels are vital health indicators.",
                "svg_zone": "oil",
            },
            {
                "id": "tank",
                "name": "Main Tank & Cooling Radiators",
                "role": "Encloses the core-coil assembly and oil; radiators dissipate operating heat into the air.",
                "plain_analogy": "The protective steel shell paired with finned heat-sinks like a car radiator.",
                "material_or_type": "Shot-blasted, welded, pressure-tested mild steel with weather-resistant coating.",
                "cost_or_reliability_note": "Must survive leaks, corrosion, and vacuum pressure during factory oil filling.",
                "svg_zone": "tank",
            },
            {
                "id": "bushings",
                "name": "HV / LV Bushings",
                "role": "Safely pass energized wires out through the grounded metal tank wall.",
                "plain_analogy": "Heavy insulated sleeves keeping high-voltage cables from touching the steel lid.",
                "material_or_type": "Porcelain, composite polymer, or oil-impregnated paper (OIP) condenser bushings.",
                "cost_or_reliability_note": "High-voltage condenser bushings are critical precision parts with specialized vendor supply.",
                "svg_zone": "bushings",
            },
            {
                "id": "tap-changer",
                "name": "Tap Changer (OLTC / OCTC)",
                "role": "Adjusts active coil turns slightly to stabilize output voltage under changing grid load.",
                "plain_analogy": "A fine-tuning gearbox knob keeping voltage steady at peak and off-peak hours.",
                "material_or_type": "Off-Circuit (OCTC, power-off) or On-Load Tap Changer (OLTC, live adjustment).",
                "cost_or_reliability_note": "OLTCs are high-precision mechanical assemblies often procured from specialist suppliers.",
                "svg_zone": "tap-changer",
            },
            {
                "id": "conservator",
                "name": "Conservator Tank & Breather",
                "role": "Gives warm oil room to expand; breather silica gel dries incoming air.",
                "plain_analogy": "A rooftop expansion tank fitted with a moisture-trapping air filter.",
                "material_or_type": "Cylindrical expansion vessel + silica-gel dehydrating breather.",
                "cost_or_reliability_note": "Prevents moisture from entering oil — moisture rapidly weakens insulation strength.",
                "svg_zone": "conservator",
            },
            {
                "id": "buchholz",
                "name": "Buchholz Relay & Protection",
                "role": "Detects gas bubbles or oil surges caused by internal faults and triggers alarms/trips.",
                "plain_analogy": "A built-in smoke detector sitting between the main tank and expansion vessel.",
                "material_or_type": "Float- and vane-operated gas-actuated protective relay (on oil-immersed units).",
                "cost_or_reliability_note": "Helps catch internal faults early before catastrophic tank failure occurs.",
                "svg_zone": "buchholz",
            },
        ],
        # --- Section 6: Manufacturing Process (9 Illustrated Factory Steps) ---
        "manufacturing_process": [
            {
                "step": 1,
                "name": "Core Cutting",
                "plain_explanation": "Ultra-thin electrical steel coils are slit and cut into exact mitred strips.",
                "technical_detail": "CNC slitting and shearing lines cut prime-grade CRGO silicon steel laminations to tight dimensional tolerances.",
                "quality_check": "Burr height, lamination thickness & edge-cut tolerance check.",
                "bottleneck_note": "Dependent on timely prime-grade CRGO steel availability.",
            },
            {
                "step": 2,
                "name": "Core Assembly",
                "plain_explanation": "Cut steel sheets are stacked layer by layer into a low-loss magnetic frame.",
                "technical_detail": "Laminations are stacked in step-lap mitred joints to minimize no-load core losses, magnetizing current, and acoustic hum.",
                "quality_check": "Core dimensional checks and inter-laminar loop test.",
                "bottleneck_note": "Precision stacking determines no-load loss efficiency.",
            },
            {
                "step": 3,
                "name": "Coil Winding",
                "plain_explanation": "Electrolytic copper or aluminium strips are wound evenly into cylindrical coils.",
                "technical_detail": "LV and HV windings (helical, disc, or layer coils) are wound on automated horizontal/vertical machines under uniform tension.",
                "quality_check": "Turns-ratio pre-check, conductor alignment & winding tension control.",
                "bottleneck_note": "Skilled winding technicians are essential for defect-free coils.",
            },
            {
                "step": 4,
                "name": "Insulation",
                "plain_explanation": "Special kraft paper, diamond-dotted paper, and pressboard barriers separate live turns.",
                "technical_detail": "Layered cellulose insulation and oil-cooling ducts are built between turns and HV/LV windings to withstand impulse surges.",
                "quality_check": "Clean-room dust control, dielectric clearance & spacer alignment.",
                "bottleneck_note": "Contamination or air gaps weaken high-voltage breakdown strength.",
            },
            {
                "step": 5,
                "name": "Active Part Assembly",
                "plain_explanation": "Finished coils slide onto the core limbs, clamped firmly with tap changers wired in.",
                "technical_detail": "Mechanical clamping, tie-rods, lead routing, brazing, and integration of OCTC/OLTC selector switches form the active part.",
                "quality_check": "Ratio, polarity, clamping torque & electrical clearance check.",
                "bottleneck_note": "Precision fitting of OLTCs and high-voltage leads.",
            },
            {
                "step": 6,
                "name": "Drying",
                "plain_explanation": "The core-coil assembly is baked inside a vacuum chamber to pull out hidden moisture.",
                "technical_detail": "Deep vacuum ovens or Vapour Phase Drying (VPD) autoclaves reduce cellulose insulation moisture (often below ~0.5%) to protect dielectric strength.",
                "quality_check": "Dew-point, insulation resistance & condensate-extraction tracking.",
                "bottleneck_note": "Large power units occupy VPD autoclaves for extended cycles.",
            },
            {
                "step": 7,
                "name": "Tanking",
                "plain_explanation": "The dried active part is lowered by crane into its fabricated, pressure-tested steel tank.",
                "technical_detail": "Shot-blasted, welded mild steel tanks with cooling radiators are leak-tested, then receive the dried core-coil assembly and top cover seal.",
                "quality_check": "Weld integrity, dye-penetration & tank air-pressure leak check.",
                "bottleneck_note": "Heavy crane capacity and rapid sealing to prevent moisture re-entry.",
            },
            {
                "step": 8,
                "name": "Oil Filling",
                "plain_explanation": "Purified, degassed insulating oil fills the sealed tank under deep vacuum.",
                "technical_detail": "Dehydrated IS 335 mineral oil (or ester fluid) is filled under vacuum to prevent micro-bubbles, followed by settling/impregnation.",
                "quality_check": "Oil breakdown voltage (BDV), moisture ppm & dissolved-gas baseline.",
                "bottleneck_note": "Adequate impregnation resting time before high-voltage testing.",
            },
            {
                "step": 9,
                "name": "Testing",
                "plain_explanation": "Every finished transformer passes mandatory electrical and safety checks before dispatch.",
                "technical_detail": "Mandatory Routine Tests on every unit plus Type Tests on prototype designs under IS 1180 / IS 2026 / IEC standards.",
                "quality_check": "Utility witness inspection, lab sign-off & dispatch clearance.",
                "bottleneck_note": "Accredited high-voltage test-bay slots are a key industry bottleneck.",
            },
        ],
        "testing_standards": [
            {
                "name": "Winding Resistance & Voltage Ratio / Vector Group",
                "category": "routine",
                "purpose": "Verifies coil continuity, exact phase sequence, and load-loss calculations across taps.",
                "plain_meaning": "Confirms the wiring is accurate and produces the exact right voltage.",
                "frequency": "Every unit",
            },
            {
                "name": "No-Load Loss & Load Loss / Impedance Voltage",
                "category": "routine",
                "purpose": "Measures core (iron) and copper losses against guaranteed IS 1180 / BEE efficiency limits.",
                "plain_meaning": "Checks how much electricity the transformer wastes as heat.",
                "frequency": "Every unit",
            },
            {
                "name": "Dielectric Withstand & Insulation Resistance (Megger)",
                "category": "routine",
                "purpose": "Applies high voltage (separate-source & induced overvoltage) to prove insulation integrity.",
                "plain_meaning": "Stress-tests insulation so electricity never jumps where it shouldn't.",
                "frequency": "Every unit",
            },
            {
                "name": "Oil BDV & Tank Leak Test",
                "category": "routine",
                "purpose": "Checks insulating-oil purity and verifies welds/gaskets stay leak-free under pressure.",
                "plain_meaning": "Makes sure the oil is clean and the steel tank never leaks.",
                "frequency": "Every unit",
            },
            {
                "name": "Lightning Impulse Withstand Test",
                "category": "type",
                "purpose": "Simulates sharp high-voltage surges caused by lightning strikes on overhead lines.",
                "plain_meaning": "Proves the design survives a simulated lightning bolt.",
                "frequency": "Prototype / design verification",
            },
            {
                "name": "Temperature Rise Test",
                "category": "type",
                "purpose": "Runs unit at sustained full load to prove oil and winding temperatures stay inside safe limits.",
                "plain_meaning": "Checks the cooling fins actually keep it from overheating.",
                "frequency": "Prototype / design verification",
            },
            {
                "name": "Short-Circuit Withstand Test",
                "category": "type",
                "purpose": "Validates mechanical clamping against violent electromagnetic forces during grid faults.",
                "plain_meaning": "Confirms the coils won't deform if a severe grid short occurs.",
                "frequency": "Prototype / design verification",
            },
            {
                "name": "Acoustic Sound Level Measurement",
                "category": "type",
                "purpose": "Measures operational decibel hum from core magnetostriction and cooling fans.",
                "plain_meaning": "Makes sure the transformer isn't noisier than allowed near neighbourhoods.",
                "frequency": "Prototype / design verification",
            },
        ],
        # --- Market Size & Growth ---
        "market_size_and_growth": {
            "title": "Qualitative demand context — quantitative figures pending primary ingestion",
            "summary": (
                "Exact rupee market size, national MVA production totals, and multi-year CAGR "
                "percentages are intentionally marked unavailable in this edition rather than "
                "copied from unverified secondary summaries."
            ),
            "details": (
                "Qualitatively, industry bodies such as IEEMA note strong order-book visibility "
                "tied to substation transformation additions, renewable evacuation corridors, "
                "distribution strengthening (RDSS), and data-centre expansion. Analysts seeking "
                "hard quantitative figures should cross-check dated CEA capacity-addition reports, "
                "IEEMA order-book publications, and audited annual reports on matching base years."
            ),
            "claim_type": "unavailable",
            "bullets": [
                "Verified market size (INR / USD): Not yet published in this edition.",
                "Verified historical CAGR: Pending comparable multi-year primary series.",
                "Capacity unit convention: Track order books and plant capacity in MVA alongside INR.",
                "Avoid mixing scopes across reports (power vs. distribution vs. IDTs vs. exports).",
            ],
        },
        # --- Industry Value Chain ---
        "value_chain": [
            {
                "step": 1,
                "name": "Raw Materials & Specialty Inputs",
                "plain_role": "Supplying CRGO steel, copper/aluminium, insulating oil, pressboard, and precision fittings.",
                "analyst_detail": (
                    "Core inputs include cold-rolled grain-oriented (CRGO) electrical steel (largely "
                    "imported in high grades), electrolytic copper/aluminium conductors, IS 335 oil, "
                    "condenser bushings, and on-load tap changers (OLTCs). Supply lead times and "
                    "commodity cycles heavily dictate delivery speed and margin stability."
                ),
                "key_inputs_or_players": [
                    "CRGO steel mills & slitters",
                    "Copper & aluminium fabricators",
                    "Oil, kraft paper & pressboard makers",
                    "Bushing & OLTC component specialists",
                ],
                "value_driver": "Import availability, commodity price swings, and vendor lead times.",
                "claim_type": "fact",
            },
            {
                "step": 2,
                "name": "Design, Manufacturing & Testing",
                "plain_role": "Converting drawings and metals into factory-tested transformers ready for dispatch.",
                "analyst_detail": (
                    "Higher-voltage classes demand specialized winding shops, vapour-phase drying "
                    "autoclaves, heavy cranes, clean-room controls, and accredited type-test bays "
                    "plus historical utility pre-qualification approvals."
                ),
                "key_inputs_or_players": [
                    "Power & distribution transformer OEMs",
                    "Electrical design & test engineers",
                    "Accredited high-voltage testing labs",
                ],
                "value_driver": "Factory utilization, voltage-class mix, backward integration & test capacity.",
                "claim_type": "fact",
            },
            {
                "step": 3,
                "name": "Tenders, EPC & Heavy Logistics",
                "plain_role": "Winning utility or project orders and moving massive units safely to sites.",
                "analyst_detail": (
                    "Central/state utilities, transmission licensees, and EPC contractors award "
                    "orders via tenders or direct negotiations. IEEMA Price Variation Clauses (PVC) "
                    "in contracts help protect margins from sudden metal or CRGO swings."
                ),
                "key_inputs_or_players": [
                    "Power utilities & procurement boards",
                    "EPC & substation contractors",
                    "Multi-axle heavy-haul logistics providers",
                ],
                "value_driver": "Contract pricing clauses (PVC vs. fixed price) and site-readiness scheduling.",
                "claim_type": "fact",
            },
            {
                "step": 4,
                "name": "Grid Use, Monitoring & Service",
                "plain_role": "Operating equipment reliably for decades with oil checks, diagnostics, and repairs.",
                "analyst_detail": (
                    "Commissioned transformers run continuously. Dissolved-gas analysis (DGA), "
                    "oil filtration, bushing diagnostics, refurbishment, and retrofits extend "
                    "asset life and lower unplanned outage risk."
                ),
                "key_inputs_or_players": [
                    "Transmission & distribution utilities",
                    "Solar/wind developers & data centres",
                    "Lifecycle service & monitoring specialists",
                ],
                "value_driver": "Uptime reliability, warranty performance, and digital health diagnostics.",
                "claim_type": "fact",
            },
        ],
        # --- Applications & End-User Industries ---
        "applications": [
            {
                "id": "utilities",
                "name": "Power Utilities & Transmission Grids",
                "summary": "Core substations stepping electricity up near generation plants and down for regional distribution.",
                "transformer_types_used": "Power, Auto, Distribution & Instrument (CT/PT)",
                "growth_catalyst": "Grid expansion, RDSS strengthening & ageing-asset replacement.",
            },
            {
                "id": "renewables",
                "name": "Solar, Wind & Battery Storage Parks",
                "summary": "Evacuates variable clean electricity from remote generation parks into high-voltage corridors.",
                "transformer_types_used": "Inverter-Duty (IDT), Power & HVDC Converter",
                "growth_catalyst": "India's non-fossil capacity expansion and green-energy corridors.",
            },
            {
                "id": "data-centres",
                "name": "Hyperscale Data Centres",
                "summary": "Delivers redundant, clean, fire-safe electricity blocks for cloud and AI compute halls.",
                "transformer_types_used": "Dry-Type (Cast Resin), Low-Loss Power & Isolation",
                "growth_catalyst": "Rapid data-centre build-out in Mumbai, Chennai, Bengaluru & NCR.",
            },
            {
                "id": "railways",
                "name": "Railways & Metro Electrification",
                "summary": "Powers traction substations, overhead catenary lines, and onboard locomotive propulsion.",
                "transformer_types_used": "Traction, Speciality & Dry-Type Auxiliary",
                "growth_catalyst": "Rail electrification, metro lines & dedicated freight corridors.",
            },
            {
                "id": "heavy-industry",
                "name": "Steel, Cement, Chemicals & Metals",
                "summary": "Supplies massive steady or pulsed current for furnaces, rolling mills, and electrolysis plants.",
                "transformer_types_used": "Furnace, Rectifier & Industrial Power/Distribution",
                "growth_catalyst": "Domestic manufacturing capex and industrial electrification.",
            },
            {
                "id": "commercial",
                "name": "Hospitals, Airports & Commercial Real Estate",
                "summary": "Steps medium-voltage feeds down safely inside dense, occupied buildings.",
                "transformer_types_used": "Dry-Type & Compact Packaged Substations",
                "growth_catalyst": "Urbanization, airports, malls & healthcare infrastructure.",
            },
            {
                "id": "ev",
                "name": "EV Charging Infrastructure",
                "summary": "Fast-charging plazas require dedicated step-down capacity to feed high-power DC chargers.",
                "transformer_types_used": "Compact Distribution & Dry-Type Units",
                "growth_catalyst": "Highway & fleet EV charging rollouts.",
            },
            {
                "id": "exports",
                "name": "Global Grid Exports",
                "summary": "Supplies utilities and industrial buyers across regions facing tight transformer supply.",
                "transformer_types_used": "Power, Distribution & Speciality (IEC/ANSI specs)",
                "growth_catalyst": "Ageing overseas grids and global supply-chain diversification.",
            },
        ],
        # --- Key Players & Ecosystem (Non-Ranked Archetypes) ---
        "ecosystem_player_groups": [
            {
                "group_name": "Global Grid Technology Leaders in India",
                "description": "Multinational engineering franchises active in extra-high-voltage, HVDC, and grid-automation systems.",
                "players": [
                    {
                        "name": "Hitachi Energy India Ltd.",
                        "ownership_type": "Listed MNC Subsidiary",
                        "focus_areas": "Power transformers, HVDC systems, grid components & automation",
                        "notable_strength": "Deep global R&D and high-voltage / HVDC engineering heritage.",
                    },
                    {
                        "name": "GE Vernova T&D India Ltd.",
                        "ownership_type": "Listed MNC Subsidiary",
                        "focus_areas": "Power transformers, GIS switchgear & substation systems",
                        "notable_strength": "Broad transmission equipment and turnkey substation capability.",
                    },
                    {
                        "name": "Siemens Energy India Ltd.",
                        "ownership_type": "MNC Energy Franchise",
                        "focus_areas": "High-voltage power transformers, grid technologies & transmission",
                        "notable_strength": "Integrated power-transmission and digital-grid portfolio.",
                    },
                ],
            },
            {
                "group_name": "Public Sector Enterprise (PSU)",
                "description": "State-backed heavy-engineering anchor supporting national utility and power-plant programmes.",
                "players": [
                    {
                        "name": "Bharat Heavy Electricals Ltd. (BHEL)",
                        "ownership_type": "Government PSU (Listed)",
                        "focus_areas": "Utility power transformers, auto-transformers & EHV equipment (up to 765 kV+)",
                        "notable_strength": "Scale across generation plants and national grid projects.",
                    },
                ],
            },
            {
                "group_name": "Diversified Indian Electrical OEMs",
                "description": "Multi-product domestic engineering firms manufacturing transformers alongside motors, drives, or switchgear.",
                "players": [
                    {
                        "name": "CG Power & Industrial Solutions Ltd.",
                        "ownership_type": "Listed Indian OEM",
                        "focus_areas": "Power, distribution & railway transformers plus industrial motors",
                        "notable_strength": "Legacy brand with broad domestic and international footprint.",
                    },
                    {
                        "name": "Bharat Bijlee Ltd.",
                        "ownership_type": "Listed Indian OEM",
                        "focus_areas": "Power & distribution transformers, motors & automation",
                        "notable_strength": "Long-standing industrial and utility equipment franchise.",
                    },
                ],
            },
            {
                "group_name": "Specialist Transformer Manufacturers",
                "description": "Focused pure-play firms targeting specific power, industrial, dry-type, or renewable niches.",
                "players": [
                    {
                        "name": "Transformers & Rectifiers (India) Ltd. (TARIL / TRIL)",
                        "ownership_type": "Listed Specialist",
                        "focus_areas": "Power (incl. high-voltage), furnace, rectifier & speciality transformers",
                        "notable_strength": "Wide voltage-class spectrum and ongoing backward-integration focus.",
                    },
                    {
                        "name": "Voltamp Transformers Ltd.",
                        "ownership_type": "Listed Specialist",
                        "focus_areas": "Oil-filled distribution/mid-power & cast-resin dry-type transformers",
                        "notable_strength": "Strong reputation across industrial, commercial & core-sector buyers.",
                    },
                    {
                        "name": "Shilchar Technologies Ltd.",
                        "ownership_type": "Listed Specialist",
                        "focus_areas": "Distribution, power & solar/wind inverter-duty transformers",
                        "notable_strength": "Focused renewable-energy and export-oriented product mix.",
                    },
                ],
            },
        ],
        # --- Emerging Technologies & Trends ---
        "emerging_trends": [
            {
                "title": "HVDC Bulk-Transmission Super-Highways",
                "category": "Transmission Tech",
                "summary": "Long-distance high-voltage DC lines carry renewable power from solar-rich regions to urban centres with lower loss.",
                "why_it_matters": "Raises demand for complex HVDC converter transformers with fewer qualified suppliers.",
                "claim_type": "fact",
            },
            {
                "title": "Solar & Wind Inverter-Duty Designs",
                "category": "Renewables",
                "summary": "Dedicated designs manage inverter harmonics, thermal swings, and fluctuating output — now tracked separately by IEEMA PV clauses.",
                "why_it_matters": "Creates higher-specification demand distinct from conventional distribution units.",
                "claim_type": "fact",
            },
            {
                "title": "Dry-Type & Fire-Safe Data-Centre Units",
                "category": "Digital Infrastructure",
                "summary": "AI and cloud data centres require high-efficiency, indoor-safe transformers minimizing downtime and fire risk.",
                "why_it_matters": "Opens premium industrial/commercial demand tied to digital capex rather than utility tenders.",
                "claim_type": "interpretation",
            },
            {
                "title": "Smart Diagnostics & Digital Twins",
                "category": "Grid Digitization",
                "summary": "Online dissolved-gas analysis (DGA), fibre-optic temperature probes, and bushings sensors flag faults before failure.",
                "why_it_matters": "Shifts utilities from scheduled maintenance toward predictive asset-life management.",
                "claim_type": "assumption",
            },
            {
                "title": "Natural & Synthetic Ester Fluids",
                "category": "Sustainability",
                "summary": "Biodegradable ester insulating liquids offer higher fire points and greener disposal profiles than mineral oil.",
                "why_it_matters": "Growing relevance for sensitive urban, indoor, coastal, and eco-regulated substations.",
                "claim_type": "assumption",
            },
            {
                "title": "Stricter Efficiency Norms (BEE / IS 1180)",
                "category": "Regulation",
                "summary": "Mandatory energy-efficiency levels push manufacturers toward better CRGO grades, precision step-lap cores, and tighter QA.",
                "why_it_matters": "Gradually raises standards and favours compliant, well-equipped factories over informal makers.",
                "claim_type": "fact",
            },
            {
                "title": "Backward Integration & Capacity Expansion",
                "category": "Strategy",
                "summary": "Manufacturers are investing in in-house tank fabrication, winding automation, core-slitting, and higher-voltage test labs.",
                "why_it_matters": "Reduces external bottlenecks, trims lead times, and helps capture higher-voltage margins.",
                "claim_type": "interpretation",
            },
        ],
        # --- Demand & Supply ---
        "demand_and_supply": {
            "overview": (
                "Transformer demand is cyclical and infrastructure-led, while supply is shaped by "
                "specialized raw-material availability (especially CRGO steel), test-lab capacity, "
                "and utility qualification cycles."
            ),
            "demand_factors": [
                {
                    "title": "Transmission & distribution network build-out",
                    "description": "National grid expansion, RDSS reforms, and substation upgrades drive recurring power and distribution orders.",
                    "time_horizon": "structural",
                    "claim_type": "interpretation",
                },
                {
                    "title": "Renewable generation & HVDC corridors",
                    "description": "Utility-scale solar, wind, and storage require step-up, inverter-duty, and HVDC converter transformers.",
                    "time_horizon": "structural",
                    "claim_type": "fact",
                },
                {
                    "title": "Data centres, railways & industrial capex",
                    "description": "Cloud/AI facilities, metro/rail electrification, and EV charging add diversified non-utility demand.",
                    "time_horizon": "medium_term",
                    "claim_type": "interpretation",
                },
            ],
            "supply_factors": [
                {
                    "title": "CRGO steel & specialty metal availability",
                    "description": "Prime CRGO electrical steel relies heavily on specialized imports, making lead times sensitive to global mills.",
                    "time_horizon": "near_term",
                    "claim_type": "fact",
                },
                {
                    "title": "Test-bay & vacuum-oven throughput",
                    "description": "Accredited high-voltage testing bays and vapour-phase drying autoclaves cap how fast factories ramp output.",
                    "time_horizon": "medium_term",
                    "claim_type": "fact",
                },
                {
                    "title": "Utility pre-qualification & type tests",
                    "description": "New entrants must pass design type tests and build track records before winning high-voltage utility tenders.",
                    "time_horizon": "structural",
                    "claim_type": "fact",
                },
            ],
            "bottlenecks": [
                "Global lead times on CRGO electrical steel, condenser bushings, and precision OLTC tap changers.",
                "Shortage of accredited high-voltage type-testing slots during peak order cycles.",
                "Working capital locked up when customer site readiness delays inspection, dispatch, or payment.",
            ],
        },
        "players_evaluation_framework": [
            "Voltage-class & product mix: Distribution (kVA) vs. power (EHV/UHV MVA) vs. speciality/IDT/dry-type.",
            "Customer mix & credit quality: Central utilities, state DISCOMs, private developers, industrials, or exports.",
            "Contract protection: Share of orders covered by IEEMA Price Variation Clauses (PVC) vs. fixed-price risk.",
            "Order-book visibility (INR & MVA) and historical execution / warranty track record.",
            "Backward integration: Control over fabrication, core cutting, drying autoclaves, and high-voltage test labs.",
            "Standalone vs. Consolidated basis: Always verify scope, currency, and reporting period before comparing peers.",
        ],
        "revenue_streams": [
            {
                "title": "Equipment supply contracts",
                "summary": "Core revenue from designing, manufacturing, testing, and delivering power, distribution, IDT, or speciality transformers.",
                "details": "Typically recognized on dispatch or milestone completion depending on contract terms and accounting policies.",
                "claim_type": "fact",
            },
            {
                "title": "Turnkey / EPC substation packages",
                "summary": "Bundled supply, installation, civil work, and commissioning alongside switchgear and protection equipment.",
                "details": "Raises revenue per project while adding site-delay, subcontractor, and working-capital execution risk.",
                "claim_type": "interpretation",
            },
            {
                "title": "Repair, servicing, retrofits & spares",
                "summary": "After-sales diagnostics, oil filtration, coil rewinding, DGA monitoring, and life-extension upgrades.",
                "details": "Smaller share than new equipment, yet supports customer stickiness and lifecycle margins.",
                "claim_type": "interpretation",
            },
        ],
        "cost_structure": [
            {
                "name": "Copper or aluminium windings",
                "category": "Direct Materials",
                "relative_importance": "high",
                "plain_explanation": "Conductive metal coils carry electrical current inside the transformer and move energy between circuits.",
                "cost_driver": "Global copper/aluminium spot prices, USD/INR exchange rate, and efficiency-loss targets.",
                "volatility_note": "High volatility — fixed-price orders without PVC face sharp margin swings.",
            },
            {
                "name": "CRGO electrical steel core",
                "category": "Direct Materials",
                "relative_importance": "high",
                "plain_explanation": "Specialized thin steel sheets guide the magnetic field while keeping heat loss low.",
                "cost_driver": "Global mill supply, import duties/logistics, and BIS/BEE loss specifications.",
                "volatility_note": "High import dependence creates both price and delivery-schedule sensitivity.",
            },
            {
                "name": "Oil, insulation, tanks, bushings & OLTC",
                "category": "Direct Materials",
                "relative_importance": "medium",
                "plain_explanation": "Insulating oil cools and insulates; tanks protect; bushings and OLTCs connect and fine-tune voltage.",
                "cost_driver": "Base-oil trends, steel fabrication prices, and specialist component vendor capacity.",
                "volatility_note": "Moderate price volatility; bushings & OLTCs often drive lead-time bottlenecks.",
            },
            {
                "name": "Factory labour, drying & testing QA",
                "category": "Conversion & Operations",
                "relative_importance": "medium",
                "plain_explanation": "Skilled technicians wind coils, operate vacuum autoclaves, and run mandatory safety tests.",
                "cost_driver": "Plant utilization, automation level, and testing-bay throughput.",
                "volatility_note": "Relatively stable; spreads better per unit when factories run near high utilization.",
            },
            {
                "name": "Freight, installation & warranty support",
                "category": "Delivery & Lifecycle",
                "relative_importance": "variable",
                "plain_explanation": "Heavy units require multi-axle trailers, cranes, commissioning teams, and defect warranties.",
                "cost_driver": "Weight/voltage class, distance, port freight (for exports), and site readiness.",
                "volatility_note": "Can spike unexpectedly if site delays prolong storage or field failures occur.",
            },
        ],
        "financial_metrics_guide": [
            {
                "slug": "ebitda",
                "name": "EBITDA",
                "short_label": "Core operating earnings",
                "simple_explanation": "What the business earns from core operations before interest, taxes, depreciation, and amortisation.",
                "detailed_definition": "Earnings Before Interest, Taxes, Depreciation, and Amortisation — useful for comparing factories with different debt or plant ages.",
                "why_it_matters_here": "Shows whether higher order execution translates into core earnings rather than being eaten by metal inflation or aggressive bidding.",
                "what_to_watch": "Check PVC protection and product-mix shift (distribution vs. higher-voltage power/IDT).",
                "data_status": "framework_only",
            },
            {
                "slug": "operating-margin",
                "name": "Operating Margin",
                "short_label": "Core profit per ₹100 of sales",
                "simple_explanation": "How many rupees of core operating profit remain from every ₹100 of revenue after production and operating costs.",
                "detailed_definition": "Operating profit (EBIT) divided by revenue, expressed as a percentage.",
                "why_it_matters_here": "Reflects pricing power, supply-tightness cycles, and voltage-class mix.",
                "what_to_watch": "Evaluate across a full capex cycle, not just one peak demand year.",
                "data_status": "framework_only",
            },
            {
                "slug": "roce",
                "name": "ROCE",
                "short_label": "Efficiency of capital used",
                "simple_explanation": "How efficiently a company uses its total money and long-term resources to generate operating profits.",
                "detailed_definition": "EBIT ÷ (Total Assets − Current Liabilities) × 100.",
                "why_it_matters_here": "Testing bays, autoclaves, and inventory tie up real capital — ROCE shows whether expansion earns true economic value.",
                "what_to_watch": "Compare asset turns (sales relative to fixed assets) alongside margins.",
                "data_status": "framework_only",
            },
            {
                "slug": "working-capital",
                "name": "Working Capital",
                "short_label": "Day-to-day operating money",
                "simple_explanation": "The money needed to buy raw materials, keep units in production, and bridge waiting time for customer payments.",
                "detailed_definition": "Current Assets minus Current Liabilities (closely watched via inventory, receivable, and payable days).",
                "why_it_matters_here": "Long build cycles plus utility/DISCOM payment delays can tie up cash even when profits look strong.",
                "what_to_watch": "Track receivable days and customer advances alongside revenue growth.",
                "data_status": "framework_only",
            },
            {
                "slug": "debt-to-equity",
                "name": "Debt-to-Equity",
                "short_label": "Borrowed money vs. owner funds",
                "simple_explanation": "How much borrowed money a company uses compared with money belonging to its shareholders.",
                "detailed_definition": "Total Debt ÷ Shareholders' Equity.",
                "why_it_matters_here": "Lower leverage gives cyclical equipment makers breathing room if tender awards slow or payments stretch.",
                "what_to_watch": "Check non-fund limits too (bank guarantees and performance bonds common in utility contracts).",
                "data_status": "framework_only",
            },
            {
                "slug": "free-cash-flow",
                "name": "Free Cash Flow",
                "short_label": "Cash left after reinvestment",
                "simple_explanation": "Actual cash generated after running the business and paying for plant, machinery, or lab upgrades.",
                "detailed_definition": "Cash Flow from Operations − Capital Expenditures (CapEx).",
                "why_it_matters_here": "Tests whether reported accounting profits actually turn into spendable cash after working capital and expansion.",
                "what_to_watch": "Distinguish disciplined growth CapEx from persistent cash stuck in unpaid bills.",
                "data_status": "framework_only",
            },
        ],
        "future_outlook": [
            {
                "title": "Sustained grid & renewable build-out",
                "summary": "Long-term electricity demand, green-energy corridors, and storage integration support continued need for power, IDT, and HVDC transformers.",
                "details": "Pace depends on future transmission-auction execution, land/right-of-way clearances, and utility capital budgets.",
                "claim_type": "assumption",
            },
            {
                "title": "Higher-efficiency & smarter grid assets",
                "summary": "Loss-reduction mandates, digital DGA sensors, and ester fluids may steadily raise technical content per transformer.",
                "details": "Adoption depends on total-cost-of-ownership calculations and regulatory timelines.",
                "claim_type": "assumption",
            },
            {
                "title": "Export & supply-chain localization opportunities",
                "summary": "Qualified Indian manufacturers may capture overseas demand and localize more core/component supply over time.",
                "details": "Outcome depends on international certification timelines, global competitors, and domestic CRGO/component investments.",
                "claim_type": "assumption",
            },
        ],
        "data_availability": [
            {
                "metric_or_topic": "Industry classification, tech, types, components & process",
                "status": "included",
                "explanation": "Cross-checked against AMFI/NSE, GICS, NIC-2008, IS 1180 / IS 2026, IEEMA, BEE, and CEA frameworks.",
                "recommended_source": "NIC-2008, MSCI/S&P GICS, BIS, IEEMA, CEA & BEE.",
            },
            {
                "metric_or_topic": "Named company ecosystem archetypes",
                "status": "qualitative_only",
                "explanation": "Real listed Indian & MNC participants grouped by business model — deliberately NOT ranked by market share.",
                "recommended_source": "Audited annual reports & stock-exchange disclosures.",
            },
            {
                "metric_or_topic": "Market size (INR/USD), MVA output & CAGR",
                "status": "unavailable",
                "explanation": "Omitted until a unified, dated primary-source series with consistent scope is ingested.",
                "recommended_source": "CEA statistical reports & IEEMA order-book publications.",
            },
            {
                "metric_or_topic": "Company financial ratios (EBITDA, ROCE, FCF, margins)",
                "status": "qualitative_only",
                "explanation": "Definitions and analytical relevance included; no company numbers fabricated.",
                "recommended_source": "Audited annual reports (verify period, INR units & Standalone vs. Consolidated).",
            },
        ],
        "key_terms": [
            "ebitda",
            "operating-margin",
            "roce",
            "working-capital",
            "debt-to-equity",
            "free-cash-flow",
            "step-up-step-down",
            "crgo-steel",
            "oltc",
            "hvdc",
            "inverter-duty-transformer",
            "kva-mva-rating",
            "price-variation-clause",
            "standalone-vs-consolidated",
        ],
        "insights": [
            {
                "id": "transformer-subsector",
                "title": "Transformers sit inside Heavy Electrical Equipment — not alone",
                "summary": "Under AMFI/NSE, GICS (20104020), and NIC-2008 (27102), transformers share capital-goods cycles with switchgear, substations, and grid tech.",
                "section_anchor": "industry-classification",
                "audience": "both",
                "claim_type": "fact",
            },
            {
                "id": "transformer-commodity-pvc",
                "title": "Why two transformer makers can see very different margins",
                "summary": "Copper and imported CRGO steel swing sharply. Whether contracts carry IEEMA price-variation clauses (PVC) often decides who absorbs the shock.",
                "section_anchor": "raw-materials-costs",
                "audience": "both",
                "claim_type": "interpretation",
            },
            {
                "id": "transformer-new-demand",
                "title": "Renewables & data centres are reshaping product mix",
                "summary": "Solar/wind inverter-duty units, HVDC converters, and fire-safe dry-type units bring distinct engineering demands beyond classic utility transformers.",
                "section_anchor": "transformer-types",
                "audience": "analyst",
                "claim_type": "interpretation",
            },
        ],
        "source_verification_guidance": [
            "Confirm reporting period (FY25 vs. FY26), currency (INR crore / USD million), and Standalone vs. Consolidated statements before comparing companies.",
            "Check whether order books and capacities are stated in INR or MVA, and whether product scope includes distribution, power, IDT, or turnkey EPC.",
            "Cross-check IS 1180 / IS 2026 compliance, BEE efficiency norms, and IEEMA PV clauses when evaluating pricing or compliance shifts.",
            "Treat YouTube/secondary explainers as starting orientation — validate every quantitative figure directly against audited filings or official agencies.",
        ],
        "reporting_metadata": {
            "scope": "Qualitative sub-sector field guide (India)",
            "classification": "Industrials → Capital Goods → Electrical Equipment → Heavy Electrical Equipment (NIC 27102 / GICS 20104020)",
            "currency_basis": "INR (for conceptual metric examples; no numeric market figures published)",
            "statement_basis": "Not applicable — no company financial statements aggregated in this edition",
            "publication_date": "2026-12-01",
            "verification_date": "2026-12-21",
            "editorial_status": "Enriched & cross-checked qualitative guide",
        },
    },
}
