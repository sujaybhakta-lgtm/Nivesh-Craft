import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { MUTUAL_FUND_FLOW_STEPS, formatINRCompact } from '../data/wealthData';

export function MutualFundGuide() {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [previewYears, setPreviewYears] = useState<number>(15);

  // Quick interactive compounding illustration: ₹10,000/month @ 12% p.a. vs 6.5% FD
  const monthly = 10000;
  const calcFutureValue = (annualRate: number, years: number) => {
    const r = annualRate / 12 / 100;
    const n = years * 12;
    return monthly * (((Math.pow(1 + r, n) - 1) / r) * (1 + r));
  };

  const invested = monthly * previewYears * 12;
  const mfValue = calcFutureValue(12, previewYears);
  const fdValue = calcFutureValue(6.5, previewYears);
  const extraWealth = mfValue - fdValue;

  return (
    <section id="mutual-funds" className="py-4 lg:py-5 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Highlighted Mutual Fund Definition Block */}
        <div className="bg-emerald-50/75 border border-emerald-200/80 border-b-0 rounded-t-2xl p-6 sm:p-10 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-emerald-800 mb-3">
                Foundation · Core Definition
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight leading-tight text-emerald-950"
                style={{ textWrap: 'balance' }}
              >
                <span className="text-emerald-950">What Is a </span>
                <span className="bg-gradient-to-r from-emerald-700 via-emerald-600 to-amber-600 bg-clip-text text-transparent">
                  Mutual Fund
                </span>
                <span className="text-amber-700"> Investment?</span>
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-base sm:text-lg leading-relaxed font-bold tracking-[-0.01em] text-emerald-950">
                A{' '}
                <span className="bg-gradient-to-r from-emerald-700 via-emerald-600 to-amber-600 bg-clip-text text-transparent underline decoration-amber-500/75 decoration-2 underline-offset-4">
                  Mutual Fund
                </span>{' '}
                is a professionally managed investment trust{' '}
                <span className="text-emerald-700">regulated by SEBI</span> that pools money from
                thousands of individual investors and invests it across a{' '}
                <span className="text-amber-700">
                  diversified basket of stocks, corporate bonds, government securities, and
                  money-market instruments
                </span>
                .
              </p>
              <p className="text-sm sm:text-base leading-relaxed font-bold tracking-[-0.005em] text-emerald-900">
                Instead of spending hours picking individual stocks or leaving hard-earned money
                idle in low-yield savings accounts, you own{' '}
                <span className="text-emerald-700">proportional units</span> of a broad portfolio.
                Every rupee works simultaneously across{' '}
                <span className="text-amber-700">India’s leading businesses</span>, priced
                transparently every day through its{' '}
                <span className="bg-gradient-to-r from-emerald-700 via-emerald-600 to-amber-600 bg-clip-text text-transparent">
                  Net Asset Value (NAV)
                </span>
                .
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-emerald-900">
                <span>Regulated by SEBI</span>
                <span aria-hidden="true">·</span>
                <span>Daily NAV Transparency</span>
                <span aria-hidden="true">·</span>
                <span>Professionally Diversified</span>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Diagram: How a Mutual Fund Works */}
        <div className="bg-white border border-slate-200 rounded-b-2xl px-6 py-5 sm:px-8 sm:py-6 lg:px-10 lg:py-7">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
            <div>
              <p className="text-xs font-medium text-slate-500 mb-2">
                Interactive Flow Diagram · Click Any Stage
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-slate-950">
                How Your Money Moves Inside a Mutual Fund
              </h3>
            </div>
            <p className="text-xs text-slate-500 max-w-sm">
              Select each stage below to trace how disciplined contributions become compounded,
              diversified wealth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            {MUTUAL_FUND_FLOW_STEPS.map((item, idx) => {
              const isActive = activeStepIdx === idx;
              const stageThemes = [
                {
                  card: isActive
                    ? 'bg-emerald-900 text-white border-emerald-950 ring-2 ring-emerald-500 ring-offset-2'
                    : 'bg-emerald-900 text-white border-emerald-800 hover:bg-emerald-950',
                  stepText: 'text-emerald-200',
                  subtitleText: 'text-emerald-100',
                  arrowWrap: 'bg-amber-400 text-emerald-950 shadow-sm',
                },
                {
                  card: isActive
                    ? 'bg-sky-200/85 text-slate-950 border-sky-500 ring-2 ring-sky-500/60 ring-offset-2'
                    : 'bg-sky-100/80 text-slate-950 border-sky-300 hover:bg-sky-100',
                  stepText: 'text-sky-800',
                  subtitleText: 'text-sky-950/80',
                  arrowWrap: 'bg-sky-600 text-white shadow-sm',
                },
                {
                  card: isActive
                    ? 'bg-purple-200/85 text-slate-950 border-purple-500 ring-2 ring-purple-500/60 ring-offset-2'
                    : 'bg-purple-100/80 text-slate-950 border-purple-300 hover:bg-purple-100',
                  stepText: 'text-purple-800',
                  subtitleText: 'text-purple-950/80',
                  arrowWrap: 'bg-purple-600 text-white shadow-sm',
                },
                {
                  card: isActive
                    ? 'bg-orange-200/85 text-slate-950 border-orange-500 ring-2 ring-orange-500/60 ring-offset-2'
                    : 'bg-orange-100/80 text-slate-950 border-orange-300 hover:bg-orange-100',
                  stepText: 'text-orange-800',
                  subtitleText: 'text-orange-950/80',
                  arrowWrap: 'bg-orange-600 text-white shadow-sm',
                },
              ];
              const theme = stageThemes[idx] ?? stageThemes[0];

              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStepIdx(idx)}
                  className={`text-left p-5 rounded-xl border transition-all duration-150 cursor-pointer relative focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 ${theme.card}`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className={`font-mono text-xs font-bold tabular-nums ${theme.stepText}`}>
                      Step {item.step}
                    </span>
                    {idx < MUTUAL_FUND_FLOW_STEPS.length - 1 && (
                      <span
                        className={`inline-flex items-center justify-center w-8 h-8 rounded-full shrink-0 ${theme.arrowWrap}`}
                        aria-hidden="true"
                      >
                        <ArrowRight className="w-5 h-5" strokeWidth={2.75} />
                      </span>
                    )}
                  </div>
                  <p className="font-display text-lg font-semibold leading-snug mb-1.5">
                    {item.title}
                  </p>
                  <p className={`text-xs leading-relaxed ${theme.subtitleText}`}>
                    {item.subtitle}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-5 pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-emerald-800">
                Stage {MUTUAL_FUND_FLOW_STEPS[activeStepIdx].step} Insight —{' '}
                {MUTUAL_FUND_FLOW_STEPS[activeStepIdx].title}
              </p>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed max-w-3xl">
                {MUTUAL_FUND_FLOW_STEPS[activeStepIdx].detail}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setActiveStepIdx((prev) => (prev + 1) % MUTUAL_FUND_FLOW_STEPS.length)
                }
                className="px-4 py-2 text-xs font-semibold text-emerald-900 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Next Stage
              </button>
            </div>
          </div>
        </div>

        {/* Why Mutual Funds Are Good For You — Asymmetric Bento Grid */}
        <div className="mt-3 sm:mt-4 space-y-4">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-emerald-800 mb-2">
              Investor Advantage · Long-Term Edge
            </p>
            <h3
              className="font-display text-2xl sm:text-3xl font-semibold text-slate-950"
              style={{ textWrap: 'balance' }}
            >
              Why Mutual Funds Are Good for Everyday Investors
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Marquee Wide Card: Interactive Inflation-Beating Compounding */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <h4 className="font-display text-xl sm:text-2xl font-semibold text-slate-950">
                    01. Beats Inflation Through Compounding
                  </h4>
                  <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                    {[10, 15, 20].map((yr) => (
                      <button
                        key={yr}
                        type="button"
                        onClick={() => setPreviewYears(yr)}
                        className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          previewYears === yr
                            ? 'bg-white text-emerald-900 shadow-sm'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {yr} Yrs
                      </button>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Traditional bank savings barely match 6% annual inflation. See how investing{' '}
                  <strong className="text-slate-900">₹10,000 every month</strong> for{' '}
                  <strong className="text-slate-900">{previewYears} years</strong> in a 12%
                  equity SIP compares against a 6.5% fixed deposit:
                </p>
              </div>

              <div className="space-y-4">
                {/* Bar 1: Total Invested */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-slate-600">Your Total Cash Invested</span>
                    <span className="font-mono font-semibold text-slate-900 tabular-nums">
                      {formatINRCompact(invested)}
                    </span>
                  </div>
                  <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-slate-400 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(100, (invested / mfValue) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* Bar 2: Bank FD @ 6.5% */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-slate-600">Recurring Deposit / FD (~6.5% p.a.)</span>
                    <span className="font-mono font-semibold text-slate-800 tabular-nums">
                      {formatINRCompact(fdValue)}
                    </span>
                  </div>
                  <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-amber-500 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(100, (fdValue / mfValue) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* Bar 3: Equity Mutual Fund SIP @ 12% */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-medium">
                    <span className="text-emerald-900 font-semibold">
                      Equity Mutual Fund SIP (~12% p.a.)
                    </span>
                    <span className="font-mono font-bold text-emerald-800 tabular-nums">
                      {formatINRCompact(mfValue)}
                    </span>
                  </div>
                  <div className="h-3 bg-emerald-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-700 rounded-full w-full" />
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs sm:text-sm">
                  <span className="text-slate-600">Extra wealth advantage over FD:</span>
                  <span className="font-mono font-semibold text-emerald-800 tabular-nums">
                    +{formatINRCompact(extraWealth)}
                  </span>
                </div>
              </div>
            </div>

            {/* Right stacked asymmetric column */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-3">
                <h4 className="font-display text-xl font-semibold text-slate-950">
                  02. Instant Diversification Across 50+ Companies
                </h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Even a ₹500 SIP gives you fractional ownership in India’s strongest banks, IT
                  exporters, consumer brands, and infrastructure leaders—sharply lowering
                  single-company risk.
                </p>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 space-y-3">
                <h4 className="font-display text-xl font-semibold text-slate-950">
                  03. Full Liquidity, Tax Edge &amp; Goal Flexibility
                </h4>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>No lock-in on open-ended funds—redeem straight to bank in 1–3 working days.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>Lower long-term capital gains tax vs. slab-rate FD interest taxation.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>Combine SIP, SWP &amp; STP seamlessly as your life stage evolves.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
