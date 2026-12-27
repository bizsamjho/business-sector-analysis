import type {
  ScenarioArchetype,
  TimelineEvent,
} from '../components/intelligence/ScenarioAndTimelineSections';

export const BANKING_VERIFIED_META = {
  ratesAsOf: 'December 2026 MPC',
  fsrAsOf: 'March 2026 (RBI FSR)',
  lastVerifiedDate: '2026-12-26',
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
    fundingEdge: 'Vast branch & rural low-cost deposit franchise',
    loanMix: 'Corporate, infra, retail mortgages, agriculture & MSME',
    modelNote: 'Lower valuations historically, strong recent asset-quality cleanup & dividend support.',
  },
  {
    name: 'Large Private Sector Banks',
    examples: 'HDFC Bank, ICICI Bank, Axis Bank, Kotak Mahindra',
    fundingEdge: 'Strong urban CASA, affluent salaries & digital cross-sell',
    loanMix: 'Balanced retail (home/auto/cards), SME & high-rated corporates',
    modelNote: 'Higher fee income, tighter cost control & premium P/B valuations when ROA >1.6%.',
  },
  {
    name: 'Small Finance Banks (SFBs)',
    examples: 'AU SFB, Equitas, Ujjivan, Suryoday',
    fundingEdge: 'Higher-rate term deposits & growing retail CASA',
    loanMix: 'Microfinance, affordable housing, used vehicles & small MSMEs',
    modelNote: 'Very high yields & NIMs paired with higher operating & credit costs.',
  },
  {
    name: 'Foreign Banks',
    examples: 'Citi (corp), HSBC, Standard Chartered, DBS',
    fundingEdge: 'Corporate/wealth deposits & global balance sheets',
    loanMix: 'Trade finance, treasury, M&A advisory & multinational clients',
    modelNote: 'High fee intensity, FX/correspondent banking focus, minimal mass rural branches.',
  },
  {
    name: 'Payments Banks & RRBs / Co-ops',
    examples: 'Airtel Payments Bank, IPPB, regional rural & cooperative banks',
    fundingEdge: 'Small-ticket deposits (Payments Banks cannot lend directly)',
    loanMix: 'Fee/distribution focus (Payments) vs. agri/local community credit (RRBs/Co-ops)',
    modelNote: 'Essential last-mile financial inclusion channels rather than universal lenders.',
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
  { name: 'Home Loans (Mortgages)', risk: 'Low', yield: 'Moderate', note: 'Collateralized, long-tenure (15–25 yrs), low NPA; anchor of retail loan books.' },
  { name: 'Vehicle Loans', risk: 'Low–Moderate', yield: 'Moderate', note: 'Secured by car/2W/CV; tied closely to SIAM sales & repo-rate EMI sensitivity.' },
  { name: 'Corporate & Infra Loans', risk: 'Cyclical', yield: 'Low–Moderate', note: 'Large ticket sizes; sensitive to capex cycles, project delays & concentration risk.' },
  { name: 'MSME / Business Loans', risk: 'Moderate', yield: 'Higher', note: 'Higher spreads & Priority Sector Lending (PSL) relevance; sensitive to cash-flow cycles.' },
  { name: 'Personal Loans & Credit Cards', risk: 'Higher (Unsecured)', yield: 'Very High', note: 'No collateral — RBI flagged rapid unsecured growth for tighter risk weights.' },
  { name: 'Agriculture & Gold Loans', risk: 'Low (Gold) / Seasonal (Agri)', yield: 'Moderate–High', note: 'Gold loans have strong collateral; farm loans face monsoon & political waiver risk.' },
];

export const NPA_STAGES = [
  { step: '01', name: 'Standard', days: '0 days overdue', meaning: 'Borrower pays principal & interest on time. Bank earns steady accrual income.', color: '#22b573' },
  { step: '02', name: 'SMA-0 / 1 / 2', days: '1–90 days overdue', meaning: 'Early warning buckets (SMA-0: 1–30d, SMA-1: 31–60d, SMA-2: 61–90d). Collections intensify.', color: '#d9a04a' },
  { step: '03', name: 'NPA (Sub-Std)', days: '>90 days overdue', meaning: 'Interest accrual stops. Loan becomes Non-Performing Asset (Sub-standard → Doubtful → Loss).', color: '#f28b82' },
  { step: '04', name: 'Provisioned (PCR)', days: 'Profit hit', meaning: 'Bank sets aside earnings to cover expected losses. Higher PCR protects future book value.', color: '#c99738' },
  { step: '05', name: 'Recovery / Write-Off', days: 'IBC / SARFAESI', meaning: 'Collateral auctioned (SARFAESI), resolved via IBC tribunals, or written off to clean the book.', color: '#58a6c9' },
];

export const BANKING_METRICS_DECODER = [
  { code: 'NII', name: 'Net Interest Income', formula: 'Interest Earned − Interest Paid', why: 'Core top-line engine of any commercial bank before fees and operating costs.' },
  { code: 'NIM', name: 'Net Interest Margin', formula: 'NII ÷ Average Earning Assets', why: 'Shows the lending spread per ₹100 of assets. Healthy large Indian banks sit ~3%–4%+.' },
  { code: 'CASA', name: 'CASA Ratio', formula: '(Current + Savings) ÷ Total Deposits', why: 'Higher CASA means cheaper, stickier funding — protecting NIMs when rates rise.' },
  { code: 'CD Ratio', name: 'Credit-to-Deposit Ratio', formula: 'Total Loans ÷ Total Deposits', why: 'Measures liquidity stretch; very high CD ratios trigger fierce deposit competition.' },
  { code: 'GNPA / NNPA', name: 'Gross & Net NPA', formula: 'Bad Loans ÷ Total Loans', why: 'GNPA measures total stress; NNPA shows unprovided stress left after provisions.' },
  { code: 'PCR', name: 'Provision Coverage Ratio', formula: 'Provisions ÷ Gross NPAs', why: 'Measures how well bad loans are already cushioned on the balance sheet.' },
  { code: 'Credit Cost', name: 'Credit Cost', formula: 'Loan Provisions ÷ Avg Loans', why: 'Annual profit drag from bad loans — lower credit cost drives ROE booms.' },
  { code: 'ROA / ROE', name: 'Return on Assets / Equity', formula: 'Net Profit ÷ Avg Assets (or Equity)', why: 'ROA shows true asset profitability; ROE adds leverage (ROA × Assets/Equity).' },
  { code: 'CRAR / CET1', name: 'Capital Adequacy', formula: 'Eligible Capital ÷ Risk-Weighted Assets', why: 'Regulatory safety cushion (India SCB CRAR: 17.7%, CET-1: 15.3%, Mar 2026).' },
  { code: 'C/I', name: 'Cost-to-Income Ratio', formula: 'Operating Expenses ÷ Net Income', why: 'Efficiency gauge — lower C/I means more revenue flows into profit.' },
  { code: 'P/B', name: 'Price-to-Book Ratio', formula: 'Market Cap ÷ Book Value of Equity', why: 'Primary bank valuation metric — higher sustainable ROE & clean books earn higher P/B.' },
  { code: 'BVPS', name: 'Book Value Per Share', formula: 'Net Worth ÷ Shares Outstanding', why: 'Core balance-sheet value backing each share; grows steadily via retained profits.' },
];

export const BANK_COMPARISON_SNAPSHOT = [
  { bank: 'SBI', type: 'PSB Leader', strength: 'Unmatched deposit franchise, sovereign trust & massive scale across retail/corporate.' },
  { bank: 'HDFC Bank', type: 'Large Private', strength: 'Premier retail execution, balanced mortgages post-merger; focus on deposit mobilization & CD ratio.' },
  { bank: 'ICICI Bank', type: 'Large Private', strength: 'Strong CASA, disciplined underwriting, diversified fee engine & high ROA.' },
  { bank: 'Axis Bank / Kotak', type: 'Large Private', strength: 'Strong affluent retail & corporate banking; Kotak historically known for low-cost deposits & caution.' },
  { bank: 'Bank of Baroda / Canara / Union', type: 'Major PSBs', strength: 'Beneficiaries of clean balance sheets, lower legacy NPAs & steady credit growth.' },
  { bank: 'AU Small Finance Bank', type: 'SFB Leader', strength: 'High-yield secured retail/MSME focus transitioning toward broader universal-banking scale.' },
];

export const BANK_SCENARIO_ARCHETYPES: ScenarioArchetype[] = [
  { name: 'Large Private Bank', baseMarginPct: 4.1, commoditySensBps: 0, fxSensBps: -5, demandSensBps: 12, rateSensBps: 10 },
  { name: 'PSB (SBI/Peers)', baseMarginPct: 3.1, commoditySensBps: 0, fxSensBps: -5, demandSensBps: 15, rateSensBps: 14 },
  { name: 'Small Finance Bank', baseMarginPct: 5.8, commoditySensBps: 0, fxSensBps: 0, demandSensBps: 18, rateSensBps: -18 },
];

export const BANKING_TIMELINE_EVENTS: TimelineEvent[] = [
  {
    date: '2016–2020',
    category: 'Policy',
    title: 'IBC Insolvency Framework & Asset Quality Review',
    summary: 'Forced recognition of corporate bad loans, recapitalisation of PSBs, and bank mergers cleaned up legacy NPAs.',
    affected: 'Corporate-heavy PSBs & large private banks',
    source: 'RBI / Ministry of Finance',
  },
  {
    date: '2023–2024',
    category: 'Policy',
    title: 'RBI Higher Risk Weights on Unsecured Retail',
    summary: 'RBI tightened capital norms on rapid personal-loan and credit-card growth to prevent future retail slippage spikes.',
    affected: 'Unsecured lenders, NBFC-linked books & credit-card issuers',
    source: 'RBI Notifications',
  },
  {
    date: 'Mar 2026',
    category: 'Milestone',
    title: 'GNPA Falls to 1.8% & CRAR Reaches 17.7%',
    summary: 'Indian Scheduled Commercial Banks hit multi-decadal low bad loans with >1.3% ROA and ~14.5% YoY credit growth.',
    affected: 'Entire SCB system (PSBs & private banks)',
    source: 'RBI Financial Stability Report (2026)',
  },
  {
    date: 'Dec 2026',
    category: 'Policy',
    title: 'RBI MPC Hikes Repo Rate +50 bps to 6.00%',
    summary: 'Shift to "Calibrated Tightening" lifted SDF to 5.75% and MSF to 6.25% while keeping CRR at 3.00% and SLR at 18.00%.',
    affected: 'EBLR borrowers, deposit costs & bank NIMs',
    source: 'RBI MPC Statement (Dec 2026)',
  },
];

export const BANKING_DATA_SOURCES = [
  { name: 'RBI DBIE', scope: 'Deposits, credit, NPAs, money supply & rates', access: 'Web UI / Excel / CSV', cost: 'Free (no official REST API)', url: 'https://data.rbi.org.in/DBIE/' },
  { name: 'RBI FSR & Press Releases', scope: 'GNPA, CRAR, stress tests & MPC rates', access: 'PDF / HTML Reports', cost: 'Free', url: 'https://www.rbi.org.in/' },
  { name: 'FRED (St. Louis Fed)', scope: 'Global/US Fed rates, yields & FX series', access: 'REST API (free key)', cost: 'Free', url: 'https://fred.stlouisfed.org/' },
  { name: 'ECB Data Portal', scope: 'Eurozone policy rates & banking balance sheets', access: 'SDMX REST API', cost: 'Free (no key)', url: 'https://data.ecb.europa.eu/' },
  { name: 'BIS Data Portal', scope: 'Global credit-to-GDP, liquidity & debt ratios', access: 'SDMX REST API / Bulk CSV', cost: 'Free (no key)', url: 'https://data.bis.org/' },
  { name: 'World Bank API v2', scope: 'Financial inclusion & credit % of GDP', access: 'REST API', cost: 'Free (no key)', url: 'https://api.worldbank.org/v2/' },
  { name: 'NSE / BSE Filings', scope: 'Quarterly NIM, CASA, GNPA, PCR & investor decks', access: 'PDF / Exchange Filings', cost: 'Free', url: 'https://www.nseindia.com/' },
];
