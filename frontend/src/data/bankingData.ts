import type {
  ScenarioArchetype,
  TimelineEvent,
} from '../components/intelligence/ScenarioAndTimelineSections';

export const BANKING_VERIFIED_META = {
  ratesAsOf: 'December 2026 MPC',
  fsrAsOf: 'March 2026 (RBI FSR)',
  bankResultsAsOf: 'FY26 (ended March 31, 2026)',
  lastVerifiedDate: '2026-12-27',
  sourceLabel: 'Reserve Bank of India (rbi.org.in)',
};

export const RBI_POLICY_RATES = [
  { code: 'Repo Rate', value: '6.00%', note: '+50 bps in Dec 2026 MPC · Calibrated Tightening' },
  { code: 'SDF / MSF', value: '5.75% / 6.25%', note: 'Policy corridor floor & ceiling (Bank Rate: 6.25%)' },
  { code: 'CRR', value: '3.00%', note: 'Cash parked with RBI (earns zero interest)' },
  { code: 'SLR', value: '18.00%', note: 'Mandatory liquid govt. securities / gold' },
];

export const BANKING_HEALTH_KPIS = [
  { label: 'GNPA Ratio (SCBs)', value: '1.8%', note: 'Multi-decadal low (Mar 2026, RBI FSR)', tone: 'positive' as const },
  { label: 'System CRAR / CET-1', value: '17.7% / 15.3%', note: 'Well above 9% regulatory floor', tone: 'positive' as const },
  { label: 'Bank Credit Growth', value: '~14.5% YoY', note: 'Broad-based demand (Mar 2026)', tone: 'default' as const },
  { label: 'System ROA / ROE', value: '>1.3% / ~13.3%', note: 'Near decadal-high profitability', tone: 'positive' as const },
];

export const BANK_CATEGORIES = [
  {
    name: 'Public Sector Banks (PSBs)',
    examples: 'SBI, Bank of Baroda, Canara Bank, Union Bank',
    customers: 'Mass retail, rural households, PSUs, infra & mid-corporates',
    fundingEdge: 'Vast branch & rural low-cost deposit franchise',
    loanMix: 'Corporate, infra, retail mortgages, agriculture & MSME',
    revenueModel: 'Interest spread (~80%+) + treasury gains + govt. business fees',
    modelNote: 'Clean post-IBC balance sheets, >1% ROA, strong dividend yields & sovereign deposit trust.',
  },
  {
    name: 'Large Private Sector Banks',
    examples: 'HDFC Bank, ICICI Bank, Axis Bank, Kotak Mahindra',
    customers: 'Salaried urban retail, affluent/HNI, SMEs & top-rated corporates',
    fundingEdge: 'Strong urban CASA, salary accounts & digital cross-sell',
    loanMix: 'Balanced retail (home/auto/cards), SME & high-rated corporates',
    revenueModel: 'Interest spread + strong fee/commission engine (cards, wealth, FX)',
    modelNote: 'Higher fee intensity, disciplined underwriting & premium P/B multiples when ROA stays >1.6%.',
  },
  {
    name: 'Small Finance Banks (SFBs)',
    examples: 'AU SFB, Equitas, Ujjivan, Suryoday',
    customers: 'Under-banked MSMEs, micro-entrepreneurs, semi-urban borrowers',
    fundingEdge: 'Higher-rate term deposits & steadily rising retail CASA',
    loanMix: 'Microfinance, affordable housing, used vehicles & small MSMEs',
    revenueModel: 'High-yield lending spreads (NIM ~5%–7%+) offset by higher opex & credit cost',
    modelNote: 'Growth-oriented niche lenders; AU SFB is scaling toward universal-banking breadth.',
  },
  {
    name: 'Foreign Banks',
    examples: 'HSBC, Standard Chartered, DBS, Citi (institutional)',
    customers: 'Multinationals, exporters/importers, ultra-HNI & global funds',
    fundingEdge: 'Corporate/wealth deposits & global parent balance sheets',
    loanMix: 'Trade finance, treasury, derivatives, M&A advisory & MNC credit',
    revenueModel: 'High non-interest fee income (FX, advisory, trade letters of credit)',
    modelNote: 'Light physical branch footprint; profit driven by global corridors and treasury flows.',
  },
  {
    name: 'Payments Banks, RRBs & Co-ops',
    examples: 'Airtel Payments Bank, IPPB, regional rural & urban co-op banks',
    customers: 'Rural farmers, daily-wage earners, small merchants & communities',
    fundingEdge: 'Small-ticket deposits (Payments Banks cannot lend directly)',
    loanMix: 'Fee/distribution focus (Payments) vs. farm/local community credit (RRBs/Co-ops)',
    revenueModel: 'Transaction commissions, product distribution (Payments) or local agri spreads',
    modelNote: 'Essential last-mile financial inclusion rails rather than large universal lenders.',
  },
  {
    name: 'NBFCs (Shadow Lenders & Bank Partners)',
    examples: 'Bajaj Finance, Shriram Finance, PFC, Cholamandalam',
    customers: 'Consumer durables, CVs, gold, housing & power/infra projects',
    fundingEdge: 'Cannot take public CASA deposits — borrow from banks, bonds & CPs',
    loanMix: 'Specialized fast-turnaround credit where banks have slower reach',
    revenueModel: 'Higher loan yields over wholesale borrowing costs (co-lending with banks)',
    modelNote: 'Tightly linked to banks: NBFC funding shocks ripple straight into bank wholesale loan books.',
  },
];

export const REVENUE_PILLARS = [
  {
    label: 'Net Interest Income (NII)',
    typicalShare: '68%–82%',
    summary: 'Interest earned on loans and bonds minus interest paid on deposits and borrowings.',
    watchFor: 'Sensitive to repo-rate reset speed, CASA mix, and deposit competition.',
  },
  {
    label: 'Fee & Commission Income',
    typicalShare: '12%–22%',
    summary: 'Everyday charges like loan processing fees, card swipes, money transfers, and selling insurance or mutual funds.',
    watchFor: 'Banks earn these fees without lending extra money — private and foreign banks do this best.',
  },
  {
    label: 'Treasury & Investment Income',
    typicalShare: '4%–12%',
    summary: 'Interest and trading profits from buying safe government bonds (G-Secs) and corporate bonds.',
    watchFor: 'Bond prices go up when interest rates fall, so this profit jumps during rate cuts and dips during rate hikes.',
  },
  {
    label: 'Wholesale & Investment Banking',
    typicalShare: '3%–8%',
    summary: 'Bond underwriting, syndicated loans, M&A advisory, and hedging solutions for corporates.',
    watchFor: 'Cyclical with equity/debt capital markets and corporate capex pipelines.',
  },
];

export const BANKING_INSTITUTIONS = [
  { code: 'RBI', name: 'Reserve Bank of India', role: 'Central Bank & Regulator', note: 'Sets repo rate, CRR/SLR, banking licenses, Basel III rules & oversees asset quality.' },
  { code: 'MoF', name: 'Ministry of Finance', role: 'Policy & PSB Owner', note: 'Sets fiscal borrowing, PSB reforms, recapitalisation & financial inclusion policy.' },
  { code: 'NABARD', name: 'NABARD', role: 'Agri & Rural Refinance', note: 'Supervises RRBs/rural co-ops and refinances farm & rural infrastructure credit.' },
  { code: 'SIDBI', name: 'SIDBI', role: 'MSME Development Bank', note: 'Refinances and supports small-enterprise lending and credit guarantee schemes.' },
  { code: 'NPCI', name: 'NPCI', role: 'Retail Payment Rails', note: 'Operates nationwide instant settlement and card rails connecting Indian banks.' },
  { code: 'DICGC', name: 'DICGC', role: 'Deposit Insurance', note: 'Insures eligible bank deposits up to ₹5 lakh per depositor per bank.' },
];

export const LENDING_SEGMENTS = [
  { name: 'Home Loans (Mortgages)', risk: 'Low', yield: 'Moderate', growthNote: 'Steady double-digit', note: 'Collateralized, long-tenure (15–25 yrs), low NPA; anchor of retail loan books.' },
  { name: 'Vehicle Loans', risk: 'Low–Moderate', yield: 'Moderate', growthNote: 'Tracks auto sales', note: 'Secured by car/2W/CV; tied closely to SIAM dispatches & repo-rate EMI sensitivity.' },
  { name: 'Corporate & Infra Loans', risk: 'Cyclical', yield: 'Low–Moderate', growthNote: 'Capex-cycle led', note: 'Large ticket sizes; sensitive to power/infra capex cycles & concentration risk.' },
  { name: 'MSME / Business Loans', risk: 'Moderate', yield: 'Higher', growthNote: 'Healthy formalization', note: 'Higher spreads & Priority Sector Lending (PSL) relevance; sensitive to cash-flow cycles.' },
  { name: 'Personal Loans & Credit Cards', risk: 'Higher (Unsecured)', yield: 'Very High', growthNote: 'Moderated post-RBI rules', note: 'No collateral — RBI raised risk weights to curb overheating in unsecured retail.' },
  { name: 'Agriculture & Gold Loans', risk: 'Low (Gold) / Seasonal (Agri)', yield: 'Moderate–High', growthNote: 'Strong gold demand', note: 'Gold loans have strong collateral; farm loans face monsoon & waiver risk.' },
];

export const NPA_STAGES = [
  { step: '01', name: 'Standard', days: '0 days overdue', meaning: 'Borrower pays principal & interest on time. Bank earns steady accrual income.', color: '#22b573' },
  { step: '02', name: 'SMA-0 / 1 / 2', days: '1–90 days overdue', meaning: 'Early warning buckets (SMA-0: 1–30d, SMA-1: 31–60d, SMA-2: 61–90d). Collections intensify.', color: '#d9a04a' },
  { step: '03', name: 'NPA (Sub-Std)', days: '>90 days overdue', meaning: 'Interest accrual stops. Loan becomes Non-Performing Asset (Sub-standard → Doubtful → Loss).', color: '#f28b82' },
  { step: '04', name: 'Provisioned (PCR)', days: 'Profit hit', meaning: 'Bank sets aside earnings to cover expected losses. Higher PCR protects future book value.', color: '#c99738' },
  { step: '05', name: 'Recovery / Write-Off', days: 'IBC / SARFAESI', meaning: 'Collateral auctioned (SARFAESI), resolved via IBC tribunals, or written off to clean the book.', color: '#58a6c9' },
];

export const BANKING_METRICS_DECODER = [
  { code: 'NII', name: 'Net Interest Income', formula: 'Interest Earned − Interest Paid', why: 'The core money a bank makes from lending, before staff costs, rent, and fees.' },
  { code: 'NIM', name: 'Net Interest Margin', formula: 'NII ÷ Average Earning Assets', why: 'Shows how much a bank earns per ₹100 lent after paying depositors. Large Indian banks typically earn ₹2.6 to ₹4.5 per ₹100.' },
  { code: 'CASA', name: 'CASA Ratio', formula: '(Current + Savings) ÷ Total Deposits', why: 'Money in savings and current accounts costs banks less than Fixed Deposits (FDs). Higher CASA means cheaper funding.' },
  { code: 'CD Ratio', name: 'Credit-to-Deposit Ratio', formula: 'Total Loans ÷ Total Deposits', why: 'Shows how much of its deposits a bank has lent out. If this gets too high, banks must fight harder to attract new deposits.' },
  { code: 'GNPA / NNPA', name: 'Gross & Net NPA', formula: 'Bad Loans ÷ Total Loans', why: 'A loan becomes an NPA when payments stop for 90+ days. GNPA is total bad loans; NNPA is what remains after setting aside safety money.' },
  { code: 'PCR', name: 'Provision Coverage Ratio', formula: 'Provisions ÷ Gross NPAs', why: 'Shows how much cash a bank has already kept aside to absorb bad loans — higher means safer profits ahead.' },
  { code: 'Credit Cost', name: 'Credit Cost', formula: 'Loan Provisions ÷ Avg Loans', why: 'How much profit a bank loses each year because of bad loans. Falling credit cost helps bank profits jump.' },
  { code: 'ROA / ROE', name: 'Return on Assets / Equity', formula: 'Net Profit ÷ Avg Assets (or Equity)', why: 'ROA shows profit earned on every ₹100 of assets. ROE shows profit earned for shareholders’ money.' },
  { code: 'CRAR / CET1', name: 'Capital Adequacy', formula: 'Eligible Capital ÷ Risk-Weighted Assets', why: 'A safety cushion so a bank survives sudden loan losses (Indian banks averaged 17.7% vs. 9% minimum, Mar 2026).' },
  { code: 'C/I', name: 'Cost-to-Income Ratio', formula: 'Operating Expenses ÷ Net Income', why: 'Shows how much of each ₹100 earned goes to staff, branches, and tech. Lower means a more efficient bank.' },
  { code: 'P/B', name: 'Price-to-Book Ratio', formula: 'Market Cap ÷ Book Value of Equity', why: 'The main way investors value banks — safe, profitable banks usually trade at a higher multiple of their net worth.' },
  { code: 'BVPS', name: 'Book Value Per Share', formula: 'Net Worth ÷ Shares Outstanding', why: 'The net asset value behind each share of the bank, which grows each year as profits are kept inside the business.' },
];

export const BANK_SCENARIO_ARCHETYPES: ScenarioArchetype[] = [
  { name: 'Large Private Bank', baseMarginPct: 4.1, commoditySensBps: 0, fxSensBps: -5, demandSensBps: 12, rateSensBps: 10 },
  { name: 'PSB (SBI/Peers)', baseMarginPct: 3.0, commoditySensBps: 0, fxSensBps: -5, demandSensBps: 15, rateSensBps: 14 },
  { name: 'Small Finance Bank', baseMarginPct: 5.9, commoditySensBps: 0, fxSensBps: 0, demandSensBps: 18, rateSensBps: -18 },
];

export const BANKING_TIMELINE_EVENTS: TimelineEvent[] = [
  {
    date: '2016–2020',
    category: 'Policy',
    title: 'IBC Insolvency Framework & Asset Quality Review',
    summary: 'Forced recognition of corporate bad loans (SCB GNPA peaked ~11.4% in FY18), recapitalisation of PSBs, and bank mergers cleaned up legacy NPAs.',
    affected: 'Corporate-heavy PSBs & large private banks',
    source: 'RBI / Ministry of Finance / PIB',
  },
  {
    date: '2022–2023',
    category: 'Policy',
    title: 'Post-Pandemic Inflation Shock & Repo Hike to 6.50%',
    summary: 'RBI hiked repo rate from 4.00% to 6.50% (+250 bps), driving initial NIM expansion via fast EBLR loan repricing before deposit costs caught up.',
    affected: 'EBLR borrowers, CASA-rich banks & fixed-income treasuries',
    source: 'RBI MPC Statements (2022–2023)',
  },
  {
    date: 'Jul 2023',
    category: 'Milestone',
    title: 'HDFC Ltd. – HDFC Bank Mega Merger',
    summary: 'Created one of the world’s largest banks by market cap; temporarily elevated CD ratio (~100%+) and shifted focus toward retail deposit mobilization.',
    affected: 'HDFC Bank, deposit competition & mortgage peers',
    source: 'BSE / NSE Filings',
  },
  {
    date: 'Nov 2023',
    category: 'Policy',
    title: 'Higher Risk Weights on Unsecured Retail & NBFC Lending',
    summary: 'RBI tightened capital norms on personal loans, credit cards, and bank lending to NBFCs to prevent overheating and future retail slippage spikes.',
    affected: 'Unsecured lenders, NBFC-linked books & credit-card issuers',
    source: 'RBI Prudential Notifications',
  },
  {
    date: '2025',
    category: 'Policy',
    title: 'RBI Easing Pivot: Cumulative −125 bps Cut to 5.25%',
    summary: 'As inflation moderated toward target, RBI cut the repo rate to 5.25% by Dec 2025; 10Y G-Sec yield cooled to ~6.68% and treasury books posted gains.',
    affected: 'Treasury desks, auto/home loan demand & SFB funding costs',
    source: 'RBI MPC Releases (2025)',
  },
  {
    date: 'Mar 2026',
    category: 'Milestone',
    title: 'SCB GNPA Falls to 1.8% & CRAR Reaches 17.7%',
    summary: 'Indian Scheduled Commercial Banks hit multi-decadal low bad loans with >1.3% ROA and ~14.5% YoY credit growth.',
    affected: 'Entire SCB system (PSBs & private banks)',
    source: 'RBI Financial Stability Report (2026)',
  },
  {
    date: 'Oct–Dec 2026',
    category: 'Policy',
    title: 'Calibrated Tightening: Repo Hiked to 6.00%',
    summary: 'Geopolitical risks & sticky inflation triggered a +25 bps move in Oct (5.50%) and +50 bps in Dec 2026 (6.00%); 10Y G-Sec moved to ~7.20%–7.34%.',
    affected: 'EBLR loan EMIs, term-deposit rates, bond MTM & NIMs',
    source: 'RBI MPC Statement (Dec 2026)',
  },
];

export const BANKING_DATA_SOURCES = [
  { name: 'RBI DBIE', scope: 'Deposits, credit, NPAs, money supply & rates', access: 'Web UI / Excel / CSV', cost: 'Free (no official REST API)', freq: 'Weekly / Monthly / Quarterly', url: 'https://data.rbi.org.in/DBIE/' },
  { name: 'RBI FSR & Trend & Progress', scope: 'SCB GNPA, NNPA, CRAR, stress tests & ROA/ROE', access: 'PDF / HTML Reports', cost: 'Free', freq: 'Semi-annual / Annual', url: 'https://www.rbi.org.in/' },
  { name: 'World Bank API v2 (Integrated)', scope: 'Private credit % GDP, NPL %, liquid reserves, lending rate', access: 'Live Backend REST API (24h cache)', cost: 'Free (no key)', freq: 'Annual', url: 'https://api.worldbank.org/v2/' },
  { name: 'FRED (St. Louis Fed)', scope: 'US Fed funds rate, Treasury yields & USD/INR FX', access: 'REST API (free key)', cost: 'Free', freq: 'Daily / Monthly', url: 'https://fred.stlouisfed.org/' },
  { name: 'ECB Data Portal', scope: 'Eurozone policy rates & banking balance sheets', access: 'SDMX REST API', cost: 'Free (no key)', freq: 'Daily / Monthly', url: 'https://data.ecb.europa.eu/' },
  { name: 'BIS Data Portal', scope: 'Global credit-to-GDP, liquidity & debt ratios', access: 'SDMX REST API / Bulk CSV', cost: 'Free (no key)', freq: 'Quarterly', url: 'https://data.bis.org/' },
  { name: 'NSE / BSE & Bank Filings', scope: 'FY26 standalone/consolidated NIM, CASA, GNPA, ROA, ROE', access: 'PDF / Exchange Filings', cost: 'Free', freq: 'Quarterly / Annual', url: 'https://www.nseindia.com/' },
  { name: 'NABARD & DICGC', scope: 'Rural/coop banking stats & deposit insurance coverage', access: 'Annual Reports / PDF', cost: 'Free', freq: 'Annual', url: 'https://www.dicgc.org.in/' },
];
