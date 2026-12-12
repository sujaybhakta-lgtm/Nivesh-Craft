export type PlanKey = 'SIP' | 'SWP' | 'STP';

export interface PlanDefinition {
  key: PlanKey;
  index: string;
  fullName: string;
  shortRole: string;
  accentHex: string;
  surfaceClass: string;
  textAccentClass: string;
  flowSource: string;
  flowTarget: string;
  flowLabel: string;
  definition: string;
  whyGoodForYou: string[];
  returnRange: string;
  returnNote: string;
  idealFor: string;
  taxNote: string;
  horizon: string;
}

export const PLAN_DEFINITIONS: PlanDefinition[] = [
  {
    key: 'SIP',
    index: '01',
    fullName: 'Systematic Investment Plan',
    shortRole: 'Wealth Creation & Accumulation',
    accentHex: '#047857',
    surfaceClass: 'bg-emerald-50/70',
    textAccentClass: 'text-emerald-800',
    flowSource: 'Your Bank Account',
    flowTarget: 'Mutual Fund Scheme',
    flowLabel: 'Fixed monthly or weekly inflow',
    definition:
      'A Systematic Investment Plan (SIP) lets you invest a fixed amount at regular intervals—monthly, quarterly, or weekly—directly from your bank account into a chosen mutual fund scheme. Instead of waiting to accumulate a large sum or guessing market bottoms, SIP automates disciplined wealth creation.',
    whyGoodForYou: [
      'Rupee Cost Averaging automatically buys more units when markets dip and fewer when markets peak, lowering average purchase cost.',
      'Power of compounding accelerates returns dramatically over 7 to 20+ years, turning modest monthly savings into substantial wealth.',
      'Starts from as little as ₹500 per month with full flexibility to step up, pause, or redeem when goals arrive.',
    ],
    returnRange: '12% – 15% p.a.',
    returnNote: 'Historical 10-yr rolling average for diversified equity SIPs',
    idealFor: 'Salaried professionals, young earners, and long-term goal builders',
    taxNote: 'Each SIP installment is taxed independently based on its holding period (LTCG > 12 months for equity).',
    horizon: '5 – 20+ Years',
  },
  {
    key: 'SWP',
    index: '02',
    fullName: 'Systematic Withdrawal Plan',
    shortRole: 'Predictable Cash Flow & Retirement Income',
    accentHex: '#B45309',
    surfaceClass: 'bg-amber-50/70',
    textAccentClass: 'text-amber-800',
    flowSource: 'Mutual Fund Corpus',
    flowTarget: 'Your Bank Account',
    flowLabel: 'Fixed regular payout to bank',
    definition:
      'A Systematic Withdrawal Plan (SWP) is the exact reverse of an SIP. It allows you to withdraw a fixed, predetermined amount every month or quarter from your existing mutual fund corpus straight into your bank account, while the remaining balance stays invested and continues compounding.',
    whyGoodForYou: [
      'Creates a reliable monthly salary-like pension or passive income stream tailored to your exact household budget.',
      'Far more tax-efficient than Fixed Deposit interest: only the capital gain component of each withdrawal is taxed, with zero TDS for resident Indians.',
      'When your withdrawal rate (6%–8% p.a.) stays below fund returns (9%–11% p.a.), your principal corpus can survive and even grow over decades.',
    ],
    returnRange: '8% – 11% p.a.',
    returnNote: 'Typical blended return band for Hybrid & Equity Savings SWP portfolios',
    idealFor: 'Retirees, senior citizens, and families seeking steady monthly income',
    taxNote: 'Tax applies solely on the profit portion of redeemed units—not on your withdrawn principal.',
    horizon: '5 – 25+ Years',
  },
  {
    key: 'STP',
    index: '03',
    fullName: 'Systematic Transfer Plan',
    shortRole: 'Smart Lump-Sum Deployment & Rebalancing',
    accentHex: '#1D4ED8',
    surfaceClass: 'bg-blue-50/70',
    textAccentClass: 'text-blue-800',
    flowSource: 'Source Debt / Liquid Fund',
    flowTarget: 'Target Equity Fund (Same AMC)',
    flowLabel: 'Scheduled automated shift',
    definition:
      'A Systematic Transfer Plan (STP) enables you to park a lump sum in a low-volatility liquid or short-duration debt fund and automatically transfer a fixed amount periodically into an equity mutual fund within the same Asset Management Company (AMC).',
    whyGoodForYou: [
      'Protects large windfalls—such as bonuses, property sale proceeds, or retirement payouts—from sudden market crashes on day one.',
      'Your unallocated money never sits idle in a 3% savings account; it earns ~6.5%–7.5% inside a liquid/debt fund while awaiting transfer.',
      'Also works in reverse (Equity -> Debt) 2 to 3 years before a major goal like education or retirement to lock in gains safely.',
    ],
    returnRange: '7% Debt + 12%–14% Equity',
    returnNote: 'Dual-engine yield during transition + long-term equity upside',
    idealFor: 'Investors with a lump sum (₹2L+) wanting staggered, low-stress equity entry',
    taxNote: 'Each automated transfer counts as a redemption from the source fund and triggers capital gains tax on that tranche.',
    horizon: '1 – 3 Yr Transfer + 5+ Yr Hold',
  },
];

export interface ComparisonRow {
  feature: string;
  sip: string;
  swp: string;
  stp: string;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Primary Objective',
    sip: 'Long-term wealth accumulation',
    swp: 'Regular periodic income / cash flow',
    stp: 'Risk-controlled lump-sum deployment & rebalancing',
  },
  {
    feature: 'Direction of Money',
    sip: 'Bank Account -> Mutual Fund',
    swp: 'Mutual Fund -> Bank Account',
    stp: 'Source Fund -> Target Fund (Same AMC)',
  },
  {
    feature: 'Starting Capital Needed',
    sip: 'Small regular amounts (from ₹500/mo)',
    swp: 'Existing invested corpus (typically ₹5L+)',
    stp: 'Lump sum parked in source fund (typically ₹1L+)',
  },
  {
    feature: 'Typical Return Range',
    sip: '12% – 15% p.a. (Equity Funds)',
    swp: '8% – 11% p.a. (Hybrid / Balanced)',
    stp: '6.5%–7.5% (Source) -> 12%–14% (Target)',
  },
  {
    feature: 'Volatility Advantage',
    sip: 'Rupee Cost Averaging across market cycles',
    swp: 'Cushions sequence risk via hybrid allocation',
    stp: 'Eliminates one-day market timing risk',
  },
  {
    feature: 'Tax Treatment',
    sip: 'Each installment taxed by its own holding period',
    swp: 'Only capital gain portion taxed; no TDS',
    stp: 'Each transfer treated as redemption + fresh buy',
  },
  {
    feature: 'Best Investor Stage',
    sip: 'Early & mid-career wealth builders',
    swp: 'Retirees & secondary income seekers',
    stp: 'Bonus, business profit, or maturity recipients',
  },
];

export interface BenchmarkAvenue {
  name: string;
  shortName: string;
  category: string;
  annualReturn: number;
  riskLevel: 'Very Low' | 'Low' | 'Moderate' | 'Moderately High' | 'High';
  valueOf10LIn10Yrs: number;
  color: string;
  description: string;
}

export const BENCHMARK_AVENUES: BenchmarkAvenue[] = [
  {
    name: 'Savings Bank Account',
    shortName: 'Savings A/c',
    category: 'Bank Deposit',
    annualReturn: 3.5,
    riskLevel: 'Very Low',
    valueOf10LIn10Yrs: 1410599,
    color: '#94A3B8',
    description: 'High liquidity, but trails consumer inflation (~5.5%–6%), eroding real purchasing power.',
  },
  {
    name: 'Bank Fixed Deposit (FD)',
    shortName: 'Bank FD',
    category: 'Fixed Income',
    annualReturn: 6.8,
    riskLevel: 'Low',
    valueOf10LIn10Yrs: 1930690,
    color: '#64748B',
    description: 'Predictable returns, though annual interest is taxed at your full income tax slab rate.',
  },
  {
    name: 'Debt & Liquid Mutual Funds',
    shortName: 'Debt Funds',
    category: 'Ideal STP Source',
    annualReturn: 7.4,
    riskLevel: 'Low',
    valueOf10LIn10Yrs: 2041955,
    color: '#2563EB',
    description: 'Steady accrual yield from sovereign bonds & AAA corporate debt; ideal parking bay for STP.',
  },
  {
    name: 'Balanced Advantage / Hybrid',
    shortName: 'Hybrid Funds',
    category: 'Ideal SWP Core',
    annualReturn: 10.5,
    riskLevel: 'Moderate',
    valueOf10LIn10Yrs: 2714081,
    color: '#D97706',
    description: 'Dynamic mix of equity and debt that cushions drawdowns—widely used for sustainable SWP income.',
  },
  {
    name: 'Large-Cap Equity Mutual Funds',
    shortName: 'Large-Cap Eq.',
    category: 'Core Equity SIP',
    annualReturn: 12.5,
    riskLevel: 'Moderately High',
    valueOf10LIn10Yrs: 3247321,
    color: '#059669',
    description: 'Invests in India’s top 100 blue-chip leaders for resilient, inflation-beating long-term compounding.',
  },
  {
    name: 'Flexi-Cap & Mid-Cap SIP',
    shortName: 'Flexi / Mid SIP',
    category: 'High-Growth SIP',
    annualReturn: 14.5,
    riskLevel: 'High',
    valueOf10LIn10Yrs: 3873129,
    color: '#064E3B',
    description: 'Captures India’s emerging market leaders over 7–15+ years via disciplined rupee cost averaging.',
  },
];

export interface ModelPortfolio {
  id: PlanKey;
  title: string;
  subtitle: string;
  expectedReturn: string;
  riskProfile: string;
  idealHorizon: string;
  summary: string;
  slices: {
    name: string;
    value: number;
    color: string;
    role: string;
  }[];
}

export const MODEL_PORTFOLIOS: ModelPortfolio[] = [
  {
    id: 'SIP',
    title: 'Long-Term Wealth Builder (SIP Focus)',
    subtitle: 'Designed for monthly investors compounding capital over 10+ years',
    expectedReturn: '12.5% – 14.5% p.a.',
    riskProfile: 'Moderately High',
    idealHorizon: '7 – 15+ Years',
    summary:
      'Tilts 85% toward diversified Indian equities (Large, Flexi, and Mid-Cap) while keeping a 15% short-duration debt cushion for stability and opportunistic rebalancing.',
    slices: [
      { name: 'Large-Cap Core Equity', value: 40, color: '#064E3B', role: 'Blue-chip stability & steady compounding' },
      { name: 'Flexi-Cap Growth Equity', value: 25, color: '#059669', role: 'Dynamic multi-sector alpha generation' },
      { name: 'Mid-Cap Opportunities', value: 20, color: '#10B981', role: 'High-growth wealth acceleration' },
      { name: 'Short-Duration Debt', value: 15, color: '#CBD5E1', role: 'Volatility buffer & liquidity reserve' },
    ],
  },
  {
    id: 'SWP',
    title: 'Monthly Cash-Flow Engine (SWP Focus)',
    subtitle: 'Structured for retirees & families drawing 6%–7.5% annually without depleting capital',
    expectedReturn: '9.0% – 11.0% p.a.',
    riskProfile: 'Moderate',
    idealHorizon: '10 – 25 Years',
    summary:
      'Balances growth and downside protection using Balanced Advantage and Equity Savings funds alongside 2 years of expenses in Liquid Debt so you never sell equity during a dip.',
    slices: [
      { name: 'Balanced Advantage Fund', value: 45, color: '#B45309', role: 'Auto-rebalancing equity-debt core' },
      { name: 'Equity Savings & Arbitrage', value: 25, color: '#D97706', role: 'Tax-efficient low-volatility yield' },
      { name: 'Short-Term Corporate Debt', value: 20, color: '#1E293B', role: 'Immediate 24-month payout bucket' },
      { name: 'Large-Cap Index Buffer', value: 10, color: '#059669', role: 'Inflation hedge over long retirement' },
    ],
  },
  {
    id: 'STP',
    title: 'Lump-Sum Transition Vault (STP Focus)',
    subtitle: 'Protects newly received capital while systematically shifting into high-growth equity',
    expectedReturn: '7.2% Base -> 13% Target',
    riskProfile: 'Low to Moderately High',
    idealHorizon: '12 – 24 Mo Transfer + 5 Yr Hold',
    summary:
      'Parks the lump sum inside Liquid & Ultra-Short Debt funds earning accrual returns, releasing fixed monthly tranches into Large & Flexi-Cap equity funds to eliminate timing regret.',
    slices: [
      { name: 'Liquid & Ultra-Short Debt (Source)', value: 50, color: '#1D4ED8', role: 'Capital safety + 6.8%–7.4% parking yield' },
      { name: 'Large-Cap Equity (Target)', value: 30, color: '#047857', role: 'Primary receiving growth engine' },
      { name: 'Flexi-Cap Equity (Target)', value: 20, color: '#0EA5E9', role: 'Secondary staggered growth allocation' },
    ],
  },
];

export const MUTUAL_FUND_FLOW_STEPS = [
  {
    step: '01',
    title: 'Investors Pool Savings',
    subtitle: 'Starting from ₹500/month or lump sum',
    detail:
      'Thousands of individual investors contribute money into a common professionally regulated fund trust, gaining institutional buying power from day one.',
  },
  {
    step: '02',
    title: 'SEBI-Regulated AMC & Fund Manager',
    subtitle: 'Research-backed active or index management',
    detail:
      'Experienced fund managers and research analysts evaluate company earnings, macroeconomic trends, and credit quality under strict SEBI oversight.',
  },
  {
    step: '03',
    title: 'Diversified Market Portfolio',
    subtitle: '40–70 stocks, government bonds & T-bills',
    detail:
      'Capital is spread across dozens of sectors—banking, IT, healthcare, infrastructure, sovereign debt—so no single company failure derails your wealth.',
  },
  {
    step: '04',
    title: 'Compounded NAV Growth & Flexibility',
    subtitle: 'SIP inflows, SWP payouts, or STP transfers',
    detail:
      'As underlying securities appreciate and pay dividends or interest, your Net Asset Value (NAV) grows transparently every business day.',
  },
];

export function formatINRCompact(amount: number): string {
  if (!Number.isFinite(amount)) return '₹0';
  const sign = amount < 0 ? '-' : '';
  const abs = Math.abs(amount);
  if (abs >= 10000000) {
    return `${sign}₹${(abs / 10000000).toFixed(2)} Cr`;
  }
  if (abs >= 100000) {
    return `${sign}₹${(abs / 100000).toFixed(2)} L`;
  }
  return `${sign}₹${Math.round(abs).toLocaleString('en-IN')}`;
}

export function formatINRFull(amount: number): string {
  if (!Number.isFinite(amount)) return '₹0';
  const sign = amount < 0 ? '-' : '';
  return `${sign}₹${Math.round(Math.abs(amount)).toLocaleString('en-IN')}`;
}
