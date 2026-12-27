/**
 * Extended verified historical, credit-exposure, global-dependency, and
 * company-level banking intelligence for BizSamjho.
 *
 * All figures record their reporting period, basis, and source so curated
 * benchmarks are never confused with live API data.
 */

export interface ScbHistoricalPoint {
  period: string;
  gnpa: number;
  nnpa: number;
  crar: number;
  roa: number;
  roe: number;
  creditGrowth: number;
  depositGrowth: number;
}

/**
 * Historical Scheduled Commercial Bank (SCB) trajectory.
 * Sources: RBI Financial Stability Reports (FSR), Report on Trend and Progress
 * of Banking in India, and PIB banking updates (Mar 2026 verified headline).
 */
export const SCB_HISTORICAL_TREND: ScbHistoricalPoint[] = [
  { period: 'FY18', gnpa: 11.4, nnpa: 6.0, crar: 13.8, roa: -0.2, roe: -2.8, creditGrowth: 10.3, depositGrowth: 6.2 },
  { period: 'FY20', gnpa: 8.2, nnpa: 2.8, crar: 14.8, roa: 0.2, roe: 1.5, creditGrowth: 6.1, depositGrowth: 7.9 },
  { period: 'FY22', gnpa: 5.8, nnpa: 1.7, crar: 16.8, roa: 0.9, roe: 10.1, creditGrowth: 9.6, depositGrowth: 8.9 },
  { period: 'FY23', gnpa: 3.9, nnpa: 1.0, crar: 17.1, roa: 1.1, roe: 12.6, creditGrowth: 15.0, depositGrowth: 9.6 },
  { period: 'FY24', gnpa: 2.7, nnpa: 0.6, crar: 16.8, roa: 1.3, roe: 13.8, creditGrowth: 16.3, depositGrowth: 12.9 },
  { period: 'Mar 25', gnpa: 2.2, nnpa: 0.5, crar: 17.4, roa: 1.4, roe: 13.5, creditGrowth: 11.0, depositGrowth: 10.7 },
  { period: 'Sep 25', gnpa: 2.1, nnpa: 0.5, crar: 17.2, roa: 1.3, roe: 12.5, creditGrowth: 10.2, depositGrowth: 10.5 },
  { period: 'Mar 26', gnpa: 1.8, nnpa: 0.5, crar: 17.7, roa: 1.35, roe: 13.3, creditGrowth: 14.5, depositGrowth: 11.6 },
];

export interface RateHistoryPoint {
  period: string;
  repoRate: number;
  gsec10y: number;
  cycle: string;
}

/**
 * RBI Repo Rate vs. India 10-Year G-Sec Bond Yield (approx. year-end / snapshot).
 * Sources: RBI MPC statements & FBIL/RBI G-Sec yield releases (2022–Dec 2026).
 */
export const REPO_AND_GSEC_HISTORY: RateHistoryPoint[] = [
  { period: 'Jan 22', repoRate: 4.0, gsec10y: 6.5, cycle: 'Pandemic Low' },
  { period: 'Dec 22', repoRate: 6.25, gsec10y: 7.32, cycle: 'Aggressive Hikes' },
  { period: 'Dec 23', repoRate: 6.5, gsec10y: 7.22, cycle: 'Peak Pause' },
  { period: 'Dec 24', repoRate: 6.5, gsec10y: 6.88, cycle: 'Extended Hold' },
  { period: 'Dec 25', repoRate: 5.25, gsec10y: 6.68, cycle: 'Easing (−125 bps)' },
  { period: 'Oct 26', repoRate: 5.5, gsec10y: 7.05, cycle: 'Tightening Begins' },
  { period: 'Dec 26', repoRate: 6.0, gsec10y: 7.27, cycle: 'Calibrated Tightening' },
];

export interface FundingProfile {
  group: string;
  typicalCasa: string;
  cdRatioRange: string;
  depositCost: string;
  fundingRisk: string;
  repricingNote: string;
}

export const FUNDING_GROUP_COMPARISON: FundingProfile[] = [
  {
    group: 'Public Sector Banks (PSBs)',
    typicalCasa: '30%–42%',
    cdRatioRange: '72%–79%',
    depositCost: 'Low–Moderate',
    fundingRisk: 'Low (surplus liquidity)',
    repricingNote: 'Strong rural/semi-urban deposit stickiness gives headroom to grow loans without straining CD ratios.',
  },
  {
    group: 'Large Private Sector Banks',
    typicalCasa: '36%–45%',
    cdRatioRange: '83%–102%',
    depositCost: 'Moderate',
    fundingRisk: 'Moderate (deposit race)',
    repricingNote: 'Fierce competition for retail FDs & salary accounts; HDFC Bank normalizing post-merger CD ratio.',
  },
  {
    group: 'Small Finance Banks (SFBs)',
    typicalCasa: '27%–33%',
    cdRatioRange: '85%–94%',
    depositCost: 'High (term-deposit heavy)',
    fundingRisk: 'Higher rate sensitivity',
    repricingNote: 'Offer higher FD rates to attract deposits; funding costs stay stickier when repo rates shift.',
  },
];

export interface CreditSectorExposure {
  id: string;
  sector: string;
  shareIndicativePct: number;
  riskTier: 'Low' | 'Moderate' | 'Cyclical' | 'High';
  rateSensitivity: 'High' | 'Moderate' | 'Low';
  typicalYield: string;
  lendersExposed: string;
  rippleRisk: string;
}

/**
 * Indicative sectoral credit-exposure map showing which parts of the Indian
 * economy rely on bank balance sheets and how stress transmits to lenders.
 */
export const SECTOR_CREDIT_EXPOSURE: CreditSectorExposure[] = [
  {
    id: 'housing',
    sector: 'Housing & Mortgages',
    shareIndicativePct: 16,
    riskTier: 'Low',
    rateSensitivity: 'High',
    typicalYield: '8.5%–9.5%',
    lendersExposed: 'HDFC Bank, SBI, ICICI, LIC HF',
    rippleRisk: 'Sharp rate hikes raise EMIs or stretch tenures; collateral value keeps ultimate credit losses very low.',
  },
  {
    id: 'msme',
    sector: 'MSME & Business Credit',
    shareIndicativePct: 15,
    riskTier: 'Moderate',
    rateSensitivity: 'High',
    typicalYield: '9.5%–12.5%',
    lendersExposed: 'SBI, BoB, ICICI, AU SFB',
    rippleRisk: 'Working-capital squeezes, delayed payments, or export slowdowns quickly lift SMA-1/2 delinquencies.',
  },
  {
    id: 'nbfc-services',
    sector: 'NBFCs & Trade Services',
    shareIndicativePct: 14,
    riskTier: 'Moderate',
    rateSensitivity: 'Moderate',
    typicalYield: '8.5%–10.5%',
    lendersExposed: 'PSBs & large private banks',
    rippleRisk: 'Because NBFCs borrow from banks, liquidity or asset-quality shocks at an NBFC ripple straight to bank books.',
  },
  {
    id: 'agri',
    sector: 'Agriculture & Allied',
    shareIndicativePct: 12,
    riskTier: 'Moderate',
    rateSensitivity: 'Low',
    typicalYield: '7.0%–9.5% (subvented)',
    lendersExposed: 'SBI, Canara, Union, RRBs',
    rippleRisk: 'Weak monsoons or state loan-waiver announcements distort repayment discipline and boost seasonal NPAs.',
  },
  {
    id: 'personal-cards',
    sector: 'Personal Loans & Cards',
    shareIndicativePct: 11,
    riskTier: 'High',
    rateSensitivity: 'Moderate',
    typicalYield: '11%–36%+',
    lendersExposed: 'HDFC, ICICI, Axis, SBI Card',
    rippleRisk: 'Unsecured — zero collateral means urban layoffs or over-leveraging hit credit costs immediately.',
  },
  {
    id: 'power-infra',
    sector: 'Power, Roads & Infra',
    shareIndicativePct: 11,
    riskTier: 'Cyclical',
    rateSensitivity: 'Moderate',
    typicalYield: '8.5%–10.0%',
    lendersExposed: 'SBI, BoB, Canara, Union, PFC',
    rippleRisk: 'Long gestation projects face tariff delays, fuel shocks, and DISCOM payment lags (classic 2015–18 NPA driver).',
  },
  {
    id: 'vehicle',
    sector: 'Vehicle & Auto Loans',
    shareIndicativePct: 7,
    riskTier: 'Low',
    rateSensitivity: 'High',
    typicalYield: '8.5%–11.5%',
    lendersExposed: 'HDFC, ICICI, Kotak, Axis',
    rippleRisk: 'Tracks SIAM auto dispatches directly; repo hikes slow entry-level car and 2W financing demand.',
  },
  {
    id: 'industry-metals',
    sector: 'Metals, Chemicals & Mfg',
    shareIndicativePct: 9,
    riskTier: 'Cyclical',
    rateSensitivity: 'Moderate',
    typicalYield: '8.2%–9.8%',
    lendersExposed: 'SBI, ICICI, Axis, BoB',
    rippleRisk: 'Global commodity price crashes or cheap imports compress borrower EBITDA and interest-coverage ratios.',
  },
  {
    id: 'real-estate',
    sector: 'Commercial Real Estate',
    shareIndicativePct: 5,
    riskTier: 'High',
    rateSensitivity: 'High',
    typicalYield: '9.5%–12.0%',
    lendersExposed: 'Select private banks & HFCs',
    rippleRisk: 'Developer execution delays and high leverage create lumpy defaults if unsold inventory rises.',
  },
];

export interface GlobalDriverItem {
  factor: string;
  direction: 'Macro / FX' | 'Global Rates' | 'Capital Flows' | 'Geopolitics';
  mechanism: string;
  affectedBanks: string;
  severity: 'High' | 'Medium';
}

export const BANKING_GLOBAL_DRIVERS: GlobalDriverItem[] = [
  {
    factor: 'USD/INR Exchange Rate',
    direction: 'Macro / FX',
    mechanism: 'Rupee depreciation raises overseas borrowing/hedging costs for Indian corporates and increases FX volatility on Nostro/trade books.',
    affectedBanks: 'SBI, ICICI, HDFC, foreign banks (large FX/trade desks)',
    severity: 'High',
  },
  {
    factor: 'US Fed & ECB Interest Rates',
    direction: 'Global Rates',
    mechanism: 'Higher global yields narrow India-US rate differentials, pressuring the INR and limiting how fast the RBI can ease domestic policy rates.',
    affectedBanks: 'All SCBs (bond yields, FCNR deposits & wholesale rates)',
    severity: 'High',
  },
  {
    factor: 'FII Equity & Bond Flows',
    direction: 'Capital Flows',
    mechanism: 'Foreign institutional investors own a major slice of Indian private banks; global risk-off outflows swing P/B valuations even if earnings hold up.',
    affectedBanks: 'HDFC Bank, ICICI, Kotak, Axis (high FII ownership)',
    severity: 'High',
  },
  {
    factor: 'Overseas Borrowing (ECBs) & Global Bonds',
    direction: 'Global Rates',
    mechanism: 'Banks with foreign branches issue USD bonds to fund exporters and MNCs; wider global credit spreads raise marginal funding costs.',
    affectedBanks: 'SBI, Bank of Baroda, ICICI, Axis (international books)',
    severity: 'Medium',
  },
  {
    factor: 'Trade Finance & Cross-Border Remittances',
    direction: 'Macro / FX',
    mechanism: 'Letters of Credit (LCs), export packing credit, and Gulf/US diaspora remittances drive sticky low-cost NRI deposits and fee income.',
    affectedBanks: 'SBI, HDFC, ICICI, Kerala/South-heavy banks',
    severity: 'Medium',
  },
  {
    factor: 'Sanctions, Shipping & Contagion Risks',
    direction: 'Geopolitics',
    mechanism: 'Energy spikes lift Indian inflation (prompting RBI tightening), while US/EU bank stress triggers tighter global liquidity and compliance scrutiny.',
    affectedBanks: 'Treasury desks, trade-finance banks & energy-exposed lenders',
    severity: 'Medium',
  },
];

export interface BankDeepProfile {
  id: string;
  name: string;
  ticker: string;
  category: 'Large Private' | 'PSB' | 'SFB';
  basis: string;
  period: string;
  nim: number;
  nimLabel: string;
  casa: number;
  casaLabel: string;
  gnpa: number;
  gnpaLabel: string;
  nnpa: number;
  roa: number;
  roaLabel: string;
  roe: number;
  roeLabel: string;
  crarLabel: string;
  cdRatioLabel: string;
  businessModel: string;
  depositMix: string;
  lendingMix: string;
  revenueSources: string;
  keyDevelopment: string;
  competitiveEdge: string;
  keyRisk: string;
}

/**
 * FY26 comparative research profiles for 9 major listed Indian banks.
 * Figures represent reported full-year FY26 benchmarks / midpoint ranges
 * from official bank disclosures, RBI filings, and exchange releases.
 */
export const INDIAN_BANKS_DEEP_PROFILES: BankDeepProfile[] = [
  {
    id: 'hdfc-bank',
    name: 'HDFC Bank',
    ticker: 'HDFCBANK',
    category: 'Large Private',
    basis: 'Standalone (post-merger)',
    period: 'FY26',
    nim: 3.4,
    nimLabel: '~3.35%–3.45%',
    casa: 37.0,
    casaLabel: '~36%–38%',
    gnpa: 1.2,
    gnpaLabel: '~1.15%–1.25%',
    nnpa: 0.35,
    roa: 1.92,
    roaLabel: '~1.90%–1.94%',
    roe: 14.15,
    roeLabel: '~14.0%–14.3%',
    crarLabel: '~17.0%–18.0%',
    cdRatioLabel: '~100%–104%',
    businessModel: 'India’s largest private universal bank combining mass retail, mortgages, cards, and corporate banking.',
    depositMix: 'Aggressive retail deposit mobilization to replace legacy HDFC Ltd. bond borrowings.',
    lendingMix: 'Balanced across home loans, retail auto/personal, commercial/rural banking & top corporates.',
    revenueSources: 'NII anchored by retail/mortgage scale + leading credit-card, payment & wealth fees.',
    keyDevelopment: 'Continued post-merger alignment bringing CD ratio gradually down while protecting ~1.9% ROA.',
    competitiveEdge: 'Unmatched distribution scale, pristine asset quality (lowest GNPA among top peers) & brand trust.',
    keyRisk: 'Sustained deposit competition keeping CD ratio elevated and capping near-term NIM expansion.',
  },
  {
    id: 'icici-bank',
    name: 'ICICI Bank',
    ticker: 'ICICIBANK',
    category: 'Large Private',
    basis: 'Standalone',
    period: 'FY26',
    nim: 4.35,
    nimLabel: '~4.30%–4.40%',
    casa: 40.0,
    casaLabel: '~39%–41%',
    gnpa: 1.7,
    gnpaLabel: '~1.65%–1.75%',
    nnpa: 0.42,
    roa: 2.2,
    roaLabel: '~2.15%–2.25%',
    roe: 15.8,
    roeLabel: '~15.0%–16.5%',
    crarLabel: '~16.5%–17.5%',
    cdRatioLabel: '~85%–88%',
    businessModel: 'High-ROA universal private bank focused on disciplined risk-adjusted return across retail, SME & corporate.',
    depositMix: 'Strong urban CASA + salaried franchise with disciplined term-deposit pricing.',
    lendingMix: 'High-yield business banking/SME, mortgages, auto, cards & granular top-rated corporate book.',
    revenueSources: 'Superior NIM (~4.35%) + diversified fee income across cards, FX, insurance & wealth.',
    keyDevelopment: 'Sustained industry-leading >2.1% ROA while maintaining healthy 85%–88% CD ratio.',
    competitiveEdge: 'Best-in-class digital stack, disciplined underwriting & balanced profit engines across cycles.',
    keyRisk: 'Normalizing credit costs in unsecured retail and margin sensitivity during rate-cut windows.',
  },
  {
    id: 'sbi',
    name: 'State Bank of India',
    ticker: 'SBIN',
    category: 'PSB',
    basis: 'Standalone',
    period: 'FY26',
    nim: 3.22,
    nimLabel: '~3.15%–3.30%',
    casa: 41.0,
    casaLabel: '~40%–42%',
    gnpa: 2.2,
    gnpaLabel: '~2.10%–2.30%',
    nnpa: 0.55,
    roa: 1.08,
    roaLabel: '~1.00%–1.15%',
    roe: 17.0,
    roeLabel: '~16.0%–18.0%',
    crarLabel: '~13.5%–14.5%',
    cdRatioLabel: '~74%–78%',
    businessModel: 'India’s largest bank — proxy for the entire Indian economy across retail, corporate, agri & treasury.',
    depositMix: 'Unrivaled low-cost household & sovereign-trusted deposit base across 22,000+ branches.',
    lendingMix: 'Largest home-loan book (YONO-led), PSU/infra corporates, SME & rural agriculture.',
    revenueSources: 'Scale NII + massive G-Sec treasury portfolio + subsidiaries (SBI Life, MF, Card).',
    keyDevelopment: 'Multi-year clean-up lifting ROE into ~16%–18% territory with comfortable ~76% CD ratio.',
    competitiveEdge: 'Massive funding moat, lowest CD ratio among top banks & unmatched national reach.',
    keyRisk: 'Slightly thinner CRAR (~14%) than top private peers; macro/infra exposure if capex slows.',
  },
  {
    id: 'axis-bank',
    name: 'Axis Bank',
    ticker: 'AXISBANK',
    category: 'Large Private',
    basis: 'Standalone',
    period: 'FY26',
    nim: 3.7,
    nimLabel: '~3.60%–3.80%',
    casa: 41.0,
    casaLabel: '~40%–42%',
    gnpa: 1.48,
    gnpaLabel: '~1.40%–1.55%',
    nnpa: 0.4,
    roa: 1.8,
    roaLabel: '~1.75%–1.85%',
    roe: 16.5,
    roeLabel: '~16.0%–17.0%',
    crarLabel: '~16.4%',
    cdRatioLabel: '~88%–90%',
    businessModel: 'Third-largest private sector bank scaling affluent retail, wealth (Burgundy), and corporate banking.',
    depositMix: 'Strong salary & affluent retail base boosted by integration of Citi India consumer franchise.',
    lendingMix: 'Retail mortgages, cards, SME/mid-corporate & domestic corporate working capital.',
    revenueSources: 'Solid NII spread + growing card/FX/wealth fee stream.',
    keyDevelopment: 'Post-Citi integration stabilizing credit quality (GNPA ~1.48%) and sustaining ~1.8% ROA.',
    competitiveEdge: 'Strong corporate + retail synergy and growing affluent card & wealth share.',
    keyRisk: 'Higher unsecured/card cyclicality and tight CD ratio (~89%) requiring steady deposit inflow.',
  },
  {
    id: 'kotak-bank',
    name: 'Kotak Mahindra Bank',
    ticker: 'KOTAKBANK',
    category: 'Large Private',
    basis: 'Standalone',
    period: 'FY26',
    nim: 4.52,
    nimLabel: '~4.50%–4.54%',
    casa: 44.0,
    casaLabel: '~43%–45%',
    gnpa: 1.4,
    gnpaLabel: '~1.35%–1.45%',
    nnpa: 0.37,
    roa: 2.05,
    roaLabel: '~2.00%–2.10%',
    roe: 13.0,
    roeLabel: '~12.5%–13.5%',
    crarLabel: '~21.0%–22.0%',
    cdRatioLabel: '~83%–86%',
    businessModel: 'Conservative, high-capital private bank paired with leading asset-management & brokerage arms.',
    depositMix: 'Industry-leading CASA (~44%) driven by disciplined low-cost savings acquisition.',
    lendingMix: 'Commercial vehicles, home loans, SME, tractor/rural & select corporate credit.',
    revenueSources: 'Highest NIM among large universal banks (~4.52%) + capital-markets/wealth subsidiaries.',
    keyDevelopment: 'Maintaining sector-best ~21%–22% CRAR cushion and >2.0% ROA.',
    competitiveEdge: 'Conservative risk culture, highest capital buffer & best-in-class CASA franchise.',
    keyRisk: 'Lower leverage tempers headline ROE (~13%) compared to peers with tighter capital cushions.',
  },
  {
    id: 'bob',
    name: 'Bank of Baroda',
    ticker: 'BANKBARODA',
    category: 'PSB',
    basis: 'Standalone / Global',
    period: 'FY26',
    nim: 2.89,
    nimLabel: '2.89% (Global)',
    casa: 38.9,
    casaLabel: '38.9% (Domestic)',
    gnpa: 1.89,
    gnpaLabel: '1.89%',
    nnpa: 0.45,
    roa: 1.06,
    roaLabel: '~1.06%',
    roe: 15.59,
    roeLabel: '~15.6%',
    crarLabel: '~16.0%+ (est.)',
    cdRatioLabel: '~81%–84%',
    businessModel: 'Second-largest PSB with meaningful international presence and balanced retail/corporate book.',
    depositMix: 'Healthy domestic CASA (~38.9%) supplemented by global NRI & overseas deposits.',
    lendingMix: 'Domestic retail, auto/housing, corporate & international syndicated trade loans.',
    revenueSources: 'Broad interest spread + international trade/FX & treasury income.',
    keyDevelopment: 'Pulled GNPA down to 1.89% and NNPA to 0.45%, crossing >1% ROA sustainably.',
    competitiveEdge: 'Stronger international franchise than most PSBs with sharp asset-quality improvement.',
    keyRisk: 'Overseas book sensitivity to US Fed/global rates and lower NIM vs. private peers.',
  },
  {
    id: 'canara-bank',
    name: 'Canara Bank',
    ticker: 'CANBK',
    category: 'PSB',
    basis: 'Standalone / Global',
    period: 'FY26',
    nim: 2.54,
    nimLabel: '2.54% (Global)',
    casa: 29.84,
    casaLabel: '29.8% (Domestic)',
    gnpa: 1.84,
    gnpaLabel: '1.84%',
    nnpa: 0.43,
    roa: 1.1,
    roaLabel: '~1.10%',
    roe: 16.0,
    roeLabel: '~16.0%',
    crarLabel: '~16.0%+ (est.)',
    cdRatioLabel: '~75%–79%',
    businessModel: 'Large South-India anchored PSB delivering strong RAM (Retail, Agri, MSME) & corporate scale.',
    depositMix: 'Higher share of term deposits (CASA ~29.8%), making funding cost more rate-sensitive.',
    lendingMix: 'Strong gold-loan, housing, MSME & diversified corporate lending portfolio.',
    revenueSources: 'Steady loan volume growth + treasury & recovery tailwinds.',
    keyDevelopment: 'Reduced GNPA to 1.84% (NNPA 0.43%) while holding ~1.10% ROA & ~16% ROE.',
    competitiveEdge: 'Strong regional franchise, gold-loan collateral buffer & rapid bad-loan reduction.',
    keyRisk: 'Lower CASA ratio limits NIM ceiling when deposit rates stay elevated.',
  },
  {
    id: 'union-bank',
    name: 'Union Bank of India',
    ticker: 'UNIONBANK',
    category: 'PSB',
    basis: 'Standalone',
    period: 'FY26',
    nim: 2.7,
    nimLabel: '~2.70%',
    casa: 35.21,
    casaLabel: '35.2% (Domestic)',
    gnpa: 2.82,
    gnpaLabel: '2.82%',
    nnpa: 0.48,
    roa: 1.25,
    roaLabel: '1.25%',
    roe: 15.86,
    roeLabel: '15.86%',
    crarLabel: '~16.5%+ (est.)',
    cdRatioLabel: '~74%–78%',
    businessModel: 'Consolidated PSB (post-Andhra & Corporation Bank merger) delivering steady profitability.',
    depositMix: 'Solid domestic CASA (~35.2%) with sticky semi-urban retail deposits.',
    lendingMix: 'Retail, agriculture, MSME & reviving corporate/infra loan books.',
    revenueSources: 'NII + strong legacy recovery income + treasury gains.',
    keyDevelopment: 'Achieved 1.25% ROA and 15.86% ROE with NNPA down to 0.48%.',
    competitiveEdge: 'Strong recovery momentum and low NNPA despite higher legacy GNPA (2.82%).',
    keyRisk: 'Headline GNPA remains slightly above peer PSBs; sensitive to corporate slippage cycles.',
  },
  {
    id: 'au-sfb',
    name: 'AU Small Finance Bank',
    ticker: 'AUBANK',
    category: 'SFB',
    basis: 'Standalone',
    period: 'FY26',
    nim: 5.94,
    nimLabel: '~5.94%',
    casa: 29.0,
    casaLabel: '~29.0%',
    gnpa: 2.03,
    gnpaLabel: '2.03%',
    nnpa: 0.74,
    roa: 1.57,
    roaLabel: '1.57%',
    roe: 14.2,
    roeLabel: '14.2%',
    crarLabel: '~18.0%+ (est.)',
    cdRatioLabel: '~88%–92%',
    businessModel: 'India’s largest Small Finance Bank transitioning toward full-scale universal banking.',
    depositMix: 'Growing retail term deposits & CASA (~29%) paying higher rates than large universal banks.',
    lendingMix: 'High-yield secured wheels, small business loans (SBL), affordable housing & microfinance.',
    revenueSources: 'Industry-high NIM (~5.94%) balancing higher branch opex and credit costs.',
    keyDevelopment: 'Sustained ~1.57% ROA and 14.2% ROE while broadening product suite and geography.',
    competitiveEdge: 'Deep underwriting edge in semi-urban secured MSME & used-vehicle financing.',
    keyRisk: 'Higher cost of deposits and sensitivity of microfinance/small-ticket borrowers to economic slowdowns.',
  },
];
