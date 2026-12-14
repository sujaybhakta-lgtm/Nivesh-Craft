import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowRight, MessageCircle, RotateCcw } from 'lucide-react';
import { PlanKey, formatINRCompact, formatINRFull } from '../data/wealthData';

interface InteractiveCalculatorsProps {
  activeTab: PlanKey;
  onTabChange: (tab: PlanKey) => void;
  onSendPlanToWhatsApp: (planKey: PlanKey, summary: string) => void;
}

interface DonutDatum {
  name: string;
  value: number;
  color: string;
}

export function InteractiveCalculators({
  activeTab,
  onTabChange,
  onSendPlanToWhatsApp,
}: InteractiveCalculatorsProps) {
  // 01. SIP state
  const [sipMonthly, setSipMonthly] = useState(15000);
  const [sipReturn, setSipReturn] = useState(12.5);
  const [sipYears, setSipYears] = useState(15);

  // 02. SWP state
  const [swpCorpus, setSwpCorpus] = useState(5000000); // ₹50 Lakh
  const [swpMonthlyWithdraw, setSwpMonthlyWithdraw] = useState(30000);
  const [swpReturn, setSwpReturn] = useState(9.5);
  const [swpYears, setSwpYears] = useState(15);

  // 03. STP state
  const [stpLumpSum, setStpLumpSum] = useState(1500000); // ₹15 Lakh
  const [stpMonthlyTransfer, setStpMonthlyTransfer] = useState(50000);
  const [stpDebtReturn, setStpDebtReturn] = useState(7.0);
  const [stpEquityReturn, setStpEquityReturn] = useState(13.0);
  const [stpMonths, setStpMonths] = useState(24);

  // Kinetic animation replay & scroll-into-view trigger
  const chartsContainerRef = useRef<HTMLDivElement | null>(null);
  const [animKey, setAnimKey] = useState(0);
  const hasTriggeredScrollAnim = useRef(false);

  useEffect(() => {
    setAnimKey((prev) => prev + 1);
  }, [activeTab]);

  useEffect(() => {
    const node = chartsContainerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasTriggeredScrollAnim.current) {
          hasTriggeredScrollAnim.current = true;
          setAnimKey((prev) => prev + 1);
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // SIP Calculations
  const sipResult = useMemo(() => {
    const monthlyRate = sipReturn / 12 / 100;
    const series: { label: string; invested: number; totalValue: number }[] = [];
    let runningValue = 0;

    for (let yr = 1; yr <= sipYears; yr++) {
      for (let m = 0; m < 12; m++) {
        runningValue = (runningValue + sipMonthly) * (1 + monthlyRate);
      }
      series.push({
        label: `Yr ${yr}`,
        invested: Math.round(sipMonthly * yr * 12),
        totalValue: Math.round(runningValue),
      });
    }

    const totalInvested = sipMonthly * sipYears * 12;
    const totalValue = Math.round(runningValue);
    const estReturns = Math.max(0, totalValue - totalInvested);

    return {
      totalInvested,
      estReturns,
      totalValue,
      gainPercent: totalValue > 0 ? Math.round((estReturns / totalValue) * 100) : 0,
      series,
      donut: [
        { name: 'Total Invested', value: totalInvested, color: '#2563EB' },
        { name: 'Estimated Wealth Gained', value: estReturns, color: '#10B981' },
      ] as DonutDatum[],
      summaryText: `SIP Plan: ${formatINRFull(sipMonthly)}/month for ${sipYears} years at ${sipReturn}% p.a. (Total Invested: ${formatINRCompact(totalInvested)}, Est. Corpus: ${formatINRCompact(totalValue)})`,
    };
  }, [sipMonthly, sipReturn, sipYears]);

  // SWP Calculations
  const swpResult = useMemo(() => {
    const monthlyRate = swpReturn / 12 / 100;
    const series: { label: string; corpusLeft: number; cumulativeWithdrawn: number }[] = [];
    let balance = swpCorpus;
    let withdrawn = 0;
    let depletedYear: number | null = null;

    for (let yr = 1; yr <= swpYears; yr++) {
      for (let m = 0; m < 12; m++) {
        if (balance <= 0) {
          balance = 0;
          break;
        }
        balance = balance * (1 + monthlyRate);
        const actualDraw = Math.min(balance, swpMonthlyWithdraw);
        balance -= actualDraw;
        withdrawn += actualDraw;
        if (balance <= 1 && depletedYear === null) {
          depletedYear = yr;
          balance = 0;
        }
      }
      series.push({
        label: `Yr ${yr}`,
        corpusLeft: Math.round(balance),
        cumulativeWithdrawn: Math.round(withdrawn),
      });
    }

    const finalCorpus = Math.round(balance);
    const totalWithdrawn = Math.round(withdrawn);
    const totalBenefit = finalCorpus + totalWithdrawn;
    const annualWithdrawalRate = ((swpMonthlyWithdraw * 12) / swpCorpus) * 100;

    return {
      totalWithdrawn,
      finalCorpus,
      totalBenefit,
      depletedYear,
      annualWithdrawalRate,
      series,
      donut: [
        { name: 'Total Cash Withdrawn', value: totalWithdrawn, color: '#E11D48' },
        { name: 'Remaining Active Corpus', value: Math.max(0, finalCorpus), color: '#10B981' },
      ] as DonutDatum[],
      summaryText: `SWP Plan: ${formatINRCompact(swpCorpus)} corpus drawing ${formatINRFull(swpMonthlyWithdraw)}/month for ${swpYears} years at ${swpReturn}% p.a. (Total Withdrawn: ${formatINRCompact(totalWithdrawn)}, Remaining Corpus: ${formatINRCompact(finalCorpus)})`,
    };
  }, [swpCorpus, swpMonthlyWithdraw, swpReturn, swpYears]);

  // STP Calculations
  const stpResult = useMemo(() => {
    const debtMonthlyRate = stpDebtReturn / 12 / 100;
    const eqMonthlyRate = stpEquityReturn / 12 / 100;

    let debtBalance = stpLumpSum;
    let equityBalance = 0;
    let totalTransferred = 0;
    let totalDebtInterest = 0;

    const series: { label: string; debtFund: number; equityFund: number; total: number }[] = [];

    for (let m = 1; m <= stpMonths; m++) {
      const debtInterest = debtBalance * debtMonthlyRate;
      totalDebtInterest += debtInterest;
      debtBalance += debtInterest;

      const transferAmt = Math.min(debtBalance, stpMonthlyTransfer);
      debtBalance -= transferAmt;
      totalTransferred += transferAmt;

      equityBalance = (equityBalance + transferAmt) * (1 + eqMonthlyRate);

      if (m % Math.max(1, Math.floor(stpMonths / 12)) === 0 || m === stpMonths) {
        series.push({
          label: `Mo ${m}`,
          debtFund: Math.round(debtBalance),
          equityFund: Math.round(equityBalance),
          total: Math.round(debtBalance + equityBalance),
        });
      }
    }

    const totalFinalValue = Math.round(debtBalance + equityBalance);
    const totalGain = Math.max(0, totalFinalValue - stpLumpSum);
    const debtGain = Math.round(totalDebtInterest);
    const equityGain = Math.max(0, totalGain - debtGain);

    return {
      finalDebt: Math.round(debtBalance),
      finalEquity: Math.round(equityBalance),
      totalTransferred: Math.round(totalTransferred),
      totalFinalValue,
      totalGain,
      debtGain,
      equityGain,
      series,
      donut: [
        { name: 'Original Lump Sum', value: stpLumpSum, color: '#2563EB' },
        { name: 'Source Debt Interest', value: debtGain, color: '#E11D48' },
        { name: 'Target Equity Gains', value: equityGain, color: '#10B981' },
      ] as DonutDatum[],
      summaryText: `STP Plan: ${formatINRCompact(stpLumpSum)} lump sum transferring ${formatINRFull(stpMonthlyTransfer)}/month over ${stpMonths} months (${stpDebtReturn}% Debt -> ${stpEquityReturn}% Equity; Est. Combined Value: ${formatINRCompact(totalFinalValue)})`,
    };
  }, [stpLumpSum, stpMonthlyTransfer, stpDebtReturn, stpEquityReturn, stpMonths]);

  const activeDonut =
    activeTab === 'SIP' ? sipResult.donut : activeTab === 'SWP' ? swpResult.donut : stpResult.donut;

  const activeCenterLabel =
    activeTab === 'SIP'
      ? formatINRCompact(sipResult.totalValue)
      : activeTab === 'SWP'
      ? formatINRCompact(swpResult.totalBenefit)
      : formatINRCompact(stpResult.totalFinalValue);

  const activeCenterCaption =
    activeTab === 'SIP'
      ? 'Estimated Value'
      : activeTab === 'SWP'
      ? 'Total Value Realised'
      : 'Combined Corpus';

  const activeSummaryText =
    activeTab === 'SIP'
      ? sipResult.summaryText
      : activeTab === 'SWP'
      ? swpResult.summaryText
      : stpResult.summaryText;

  return (
    <section id="calculators" className="py-5 lg:py-6 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        {/* Header & Segmented Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-emerald-800 mb-2">
              Interactive Wealth Studio · Live Donut &amp; Growth Charts
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Simulate Your SIP, SWP &amp; STP Returns
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Calculator type"
            className="inline-flex max-w-full overflow-x-auto items-center gap-1 p-1.5 bg-slate-200/80 rounded-xl self-start"
          >
            {(
              [
                { key: 'SIP', label: '01. SIP Calculator' },
                { key: 'SWP', label: '02. SWP Calculator' },
                { key: 'STP', label: '03. STP Calculator' },
              ] as { key: PlanKey; label: string }[]
            ).map((tab) => (
              <button
                key={tab.key}
                role="tab"
                aria-selected={activeTab === tab.key}
                type="button"
                onClick={() => onTabChange(tab.key)}
                className={`px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === tab.key
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Calculator Canvas */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left Controls Panel */}
            <div className="lg:col-span-5 space-y-7">
              {activeTab === 'SIP' && (
                <>
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200">
                    <div>
                      <h3 className="font-display text-xl font-semibold text-slate-950">
                        SIP Wealth Builder
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Monthly systematic investment compounding
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      {[
                        { label: '9%', val: 9 },
                        { label: '12%', val: 12 },
                        { label: '15%', val: 15 },
                      ].map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => setSipReturn(preset.val)}
                          className={`px-2.5 py-1 text-xs font-mono font-medium rounded-md border transition-colors cursor-pointer ${
                            sipReturn === preset.val
                              ? 'bg-emerald-800 text-white border-emerald-800'
                              : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Monthly Investment Slider */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="sip-monthly" className="text-sm font-medium text-slate-700">
                        Monthly Investment
                      </label>
                      <span className="font-mono text-base font-semibold text-emerald-900 bg-emerald-50 px-3 py-1 rounded-md tabular-nums">
                        {formatINRFull(sipMonthly)}
                      </span>
                    </div>
                    <input
                      id="sip-monthly"
                      type="range"
                      min={1000}
                      max={100000}
                      step={1000}
                      value={sipMonthly}
                      onChange={(e) => setSipMonthly(Number(e.target.value))}
                      className="wealth-slider"
                    />
                    <div className="flex justify-between text-xs text-slate-400 font-mono">
                      <span>₹1,000</span>
                      <span>₹1,00,000</span>
                    </div>
                  </div>

                  {/* Expected Return Slider */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="sip-return" className="text-sm font-medium text-slate-700">
                        Expected Annual Return
                      </label>
                      <span className="font-mono text-base font-semibold text-emerald-900 bg-emerald-50 px-3 py-1 rounded-md tabular-nums">
                        {sipReturn.toFixed(1)}% p.a.
                      </span>
                    </div>
                    <input
                      id="sip-return"
                      type="range"
                      min={6}
                      max={18}
                      step={0.5}
                      value={sipReturn}
                      onChange={(e) => setSipReturn(Number(e.target.value))}
                      className="wealth-slider"
                    />
                    <div className="flex justify-between text-xs text-slate-400 font-mono">
                      <span>6%</span>
                      <span>18%</span>
                    </div>
                  </div>

                  {/* Duration Slider */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="sip-years" className="text-sm font-medium text-slate-700">
                        Investment Horizon
                      </label>
                      <span className="font-mono text-base font-semibold text-emerald-900 bg-emerald-50 px-3 py-1 rounded-md tabular-nums">
                        {sipYears} Years
                      </span>
                    </div>
                    <input
                      id="sip-years"
                      type="range"
                      min={1}
                      max={30}
                      step={1}
                      value={sipYears}
                      onChange={(e) => setSipYears(Number(e.target.value))}
                      className="wealth-slider"
                    />
                    <div className="flex justify-between text-xs text-slate-400 font-mono">
                      <span>1 Yr</span>
                      <span>30 Yrs</span>
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'SWP' && (
                <>
                  <div className="pb-4 border-b border-slate-200">
                    <h3 className="font-display text-xl font-semibold text-slate-950">
                      SWP Monthly Income Planner
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Draw steady monthly cash flow while the rest compounds
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="swp-corpus" className="text-sm font-medium text-slate-700">
                        Initial Mutual Fund Corpus
                      </label>
                      <span className="font-mono text-base font-semibold text-amber-900 bg-amber-50 px-3 py-1 rounded-md tabular-nums">
                        {formatINRCompact(swpCorpus)}
                      </span>
                    </div>
                    <input
                      id="swp-corpus"
                      type="range"
                      min={500000}
                      max={30000000}
                      step={500000}
                      value={swpCorpus}
                      onChange={(e) => setSwpCorpus(Number(e.target.value))}
                      className="wealth-slider"
                    />
                    <div className="flex justify-between text-xs text-slate-400 font-mono">
                      <span>₹5 L</span>
                      <span>₹3 Cr</span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="swp-withdraw" className="text-sm font-medium text-slate-700">
                        Monthly Withdrawal
                      </label>
                      <span className="font-mono text-base font-semibold text-amber-900 bg-amber-50 px-3 py-1 rounded-md tabular-nums">
                        {formatINRFull(swpMonthlyWithdraw)}
                      </span>
                    </div>
                    <input
                      id="swp-withdraw"
                      type="range"
                      min={5000}
                      max={150000}
                      step={2500}
                      value={swpMonthlyWithdraw}
                      onChange={(e) => setSwpMonthlyWithdraw(Number(e.target.value))}
                      className="wealth-slider"
                    />
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>Annual withdrawal rate:</span>
                      <span className="font-mono font-semibold tabular-nums">
                        {swpResult.annualWithdrawalRate.toFixed(1)}% / yr
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <label htmlFor="swp-return" className="text-xs font-medium text-slate-700">
                          Expected Return
                        </label>
                        <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                          {swpReturn.toFixed(1)}%
                        </span>
                      </div>
                      <input
                        id="swp-return"
                        type="range"
                        min={6}
                        max={14}
                        step={0.5}
                        value={swpReturn}
                        onChange={(e) => setSwpReturn(Number(e.target.value))}
                        className="wealth-slider"
                      />
                    </div>

                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <label htmlFor="swp-years" className="text-xs font-medium text-slate-700">
                          Withdrawal Tenure
                        </label>
                        <span className="font-mono text-xs font-semibold text-slate-900 tabular-nums">
                          {swpYears} Yrs
                        </span>
                      </div>
                      <input
                        id="swp-years"
                        type="range"
                        min={3}
                        max={30}
                        step={1}
                        value={swpYears}
                        onChange={(e) => setSwpYears(Number(e.target.value))}
                        className="wealth-slider"
                      />
                    </div>
                  </div>

                  <div
                    className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
                      swpResult.depletedYear
                        ? 'bg-rose-50 border-rose-200 text-rose-900'
                        : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    }`}
                  >
                    {swpResult.depletedYear ? (
                      <>
                        <strong>Sustainability Alert:</strong> At this withdrawal rate, corpus
                        depletes around Year {swpResult.depletedYear}. Consider lowering monthly
                        payout below 8% p.a.
                      </>
                    ) : (
                      <>
                        <strong>Sustainable Cash Flow:</strong> Your corpus supports all{' '}
                        {swpYears} years of payouts and still leaves{' '}
                        <span className="font-mono font-semibold">
                          {formatINRCompact(swpResult.finalCorpus)}
                        </span>{' '}
                        invested.
                      </>
                    )}
                  </div>
                </>
              )}

              {activeTab === 'STP' && (
                <>
                  <div className="pb-4 border-b border-slate-200">
                    <h3 className="font-display text-xl font-semibold text-slate-950">
                      STP Lump-Sum Transition Simulator
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Shift capital steadily from Liquid/Debt into Equity
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="stp-lumpsum" className="text-sm font-medium text-slate-700">
                        Lump Sum in Source Debt Fund
                      </label>
                      <span className="font-mono text-base font-semibold text-blue-900 bg-blue-50 px-3 py-1 rounded-md tabular-nums">
                        {formatINRCompact(stpLumpSum)}
                      </span>
                    </div>
                    <input
                      id="stp-lumpsum"
                      type="range"
                      min={200000}
                      max={10000000}
                      step={100000}
                      value={stpLumpSum}
                      onChange={(e) => setStpLumpSum(Number(e.target.value))}
                      className="wealth-slider"
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="stp-transfer" className="text-sm font-medium text-slate-700">
                        Monthly Transfer to Equity
                      </label>
                      <span className="font-mono text-base font-semibold text-blue-900 bg-blue-50 px-3 py-1 rounded-md tabular-nums">
                        {formatINRFull(stpMonthlyTransfer)}
                      </span>
                    </div>
                    <input
                      id="stp-transfer"
                      type="range"
                      min={10000}
                      max={300000}
                      step={5000}
                      value={stpMonthlyTransfer}
                      onChange={(e) => setStpMonthlyTransfer(Number(e.target.value))}
                      className="wealth-slider"
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="stp-months" className="text-sm font-medium text-slate-700">
                        Transfer Duration
                      </label>
                      <span className="font-mono text-base font-semibold text-blue-900 bg-blue-50 px-3 py-1 rounded-md tabular-nums">
                        {stpMonths} Months
                      </span>
                    </div>
                    <input
                      id="stp-months"
                      type="range"
                      min={6}
                      max={60}
                      step={3}
                      value={stpMonths}
                      onChange={(e) => setStpMonths(Number(e.target.value))}
                      className="wealth-slider"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <label htmlFor="stp-debt" className="text-slate-600">
                          Debt Return
                        </label>
                        <span className="font-mono font-semibold tabular-nums">
                          {stpDebtReturn.toFixed(1)}%
                        </span>
                      </div>
                      <input
                        id="stp-debt"
                        type="range"
                        min={5.5}
                        max={8.5}
                        step={0.5}
                        value={stpDebtReturn}
                        onChange={(e) => setStpDebtReturn(Number(e.target.value))}
                        className="wealth-slider"
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <label htmlFor="stp-eq" className="text-slate-600">
                          Equity Return
                        </label>
                        <span className="font-mono font-semibold tabular-nums">
                          {stpEquityReturn.toFixed(1)}%
                        </span>
                      </div>
                      <input
                        id="stp-eq"
                        type="range"
                        min={10}
                        max={16}
                        step={0.5}
                        value={stpEquityReturn}
                        onChange={(e) => setStpEquityReturn(Number(e.target.value))}
                        className="wealth-slider"
                      />
                    </div>
                  </div>
                </>
              )}

              {/* Direct Plan-to-WhatsApp Conversion Hook */}
              <div className="pt-4 border-t border-slate-200">
                <button
                  type="button"
                  onClick={() => onSendPlanToWhatsApp(activeTab, activeSummaryText)}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Discuss This {activeTab} Plan on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>

            {/* Right Charts Panel: Donut Chart + Year-by-Year Curve + KPI Summary */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              {/* Top 3 KPI Readouts */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {activeTab === 'SIP' && (
                  <>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                      <p className="text-xs text-slate-500">Total Invested</p>
                      <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums mt-1">
                        {formatINRCompact(sipResult.totalInvested)}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200/80">
                      <p className="text-xs text-emerald-800">Estimated Gains ({sipResult.gainPercent}%)</p>
                      <p className="font-mono text-xl font-semibold text-emerald-900 tabular-nums mt-1">
                        {formatINRCompact(sipResult.estReturns)}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-950 text-white">
                      <p className="text-xs text-slate-300">Projected Corpus</p>
                      <p className="font-mono text-xl font-semibold tabular-nums mt-1">
                        {formatINRCompact(sipResult.totalValue)}
                      </p>
                    </div>
                  </>
                )}

                {activeTab === 'SWP' && (
                  <>
                    <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200/80">
                      <p className="text-xs text-amber-900">Total Cash Withdrawn</p>
                      <p className="font-mono text-xl font-semibold text-amber-950 tabular-nums mt-1">
                        {formatINRCompact(swpResult.totalWithdrawn)}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                      <p className="text-xs text-slate-500">Remaining Corpus</p>
                      <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums mt-1">
                        {formatINRCompact(swpResult.finalCorpus)}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-950 text-white">
                      <p className="text-xs text-slate-300">Total Value Realised</p>
                      <p className="font-mono text-xl font-semibold tabular-nums mt-1">
                        {formatINRCompact(swpResult.totalBenefit)}
                      </p>
                    </div>
                  </>
                )}

                {activeTab === 'STP' && (
                  <>
                    <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200/80">
                      <p className="text-xs text-blue-900">Target Equity Value</p>
                      <p className="font-mono text-xl font-semibold text-blue-950 tabular-nums mt-1">
                        {formatINRCompact(stpResult.finalEquity)}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                      <p className="text-xs text-slate-500">Source Debt Balance</p>
                      <p className="font-mono text-xl font-semibold text-slate-900 tabular-nums mt-1">
                        {formatINRCompact(stpResult.finalDebt)}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-950 text-white">
                      <p className="text-xs text-slate-300">Total Combined Wealth</p>
                      <p className="font-mono text-xl font-semibold tabular-nums mt-1">
                        {formatINRCompact(stpResult.totalFinalValue)}
                      </p>
                    </div>
                  </>
                )}
              </div>

              {/* Dual Chart Row: Kinetic Multicolor Donut Chart + Growing Area Chart */}
              <div
                ref={chartsContainerRef}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center pt-2"
              >
                {/* Kinetic Multicolor Donut Chart */}
                <div className="md:col-span-5 flex flex-col items-center">
                  <div className="relative w-full h-56 kinetic-donut-wrap">
                    {/* Subtle dual-color rotating kinetic orbital ring */}
                    <svg
                      viewBox="0 0 220 220"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 w-full h-full kinetic-orbit-ring opacity-65"
                    >
                      <defs>
                        <linearGradient id="kineticOrbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop
                            offset="0%"
                            stopColor={activeTab === 'SWP' ? '#E11D48' : '#2563EB'}
                          />
                          <stop offset="100%" stopColor="#10B981" />
                        </linearGradient>
                      </defs>
                      <circle
                        cx="110"
                        cy="110"
                        r="102"
                        fill="none"
                        stroke="url(#kineticOrbitGrad)"
                        strokeWidth="2"
                        strokeDasharray="10 8"
                      />
                    </svg>

                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart key={`donut-${activeTab}-${animKey}`}>
                        <defs>
                          <linearGradient id="donutBlueGrad" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#3B82F6" />
                            <stop offset="100%" stopColor="#1D4ED8" />
                          </linearGradient>
                          <linearGradient id="donutGreenGrad" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#34D399" />
                            <stop offset="100%" stopColor="#047857" />
                          </linearGradient>
                          <linearGradient id="donutRedGrad" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#FB7185" />
                            <stop offset="100%" stopColor="#BE123C" />
                          </linearGradient>
                        </defs>
                        <Pie
                          data={activeDonut}
                          dataKey="value"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          startAngle={90}
                          endAngle={-270}
                          innerRadius={60}
                          outerRadius={90}
                          paddingAngle={4}
                          cornerRadius={6}
                          stroke="#ffffff"
                          strokeWidth={2}
                          isAnimationActive={true}
                          animationBegin={80}
                          animationDuration={1350}
                          animationEasing="ease-out"
                        >
                          {activeDonut.map((entry) => {
                            const gradFill =
                              entry.color === '#2563EB'
                                ? 'url(#donutBlueGrad)'
                                : entry.color === '#E11D48'
                                ? 'url(#donutRedGrad)'
                                : 'url(#donutGreenGrad)';
                            return <Cell key={entry.name} fill={gradFill} />;
                          })}
                        </Pie>
                        <Tooltip
                          formatter={(value) => formatINRFull(Number(value ?? 0))}
                          contentStyle={{
                            borderRadius: '10px',
                            border: '1px solid #e2e8f0',
                            fontSize: '12px',
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                      <span className="text-[11px] font-medium text-slate-500">
                        {activeCenterCaption}
                      </span>
                      <span className="font-mono text-base sm:text-lg font-bold text-slate-950 tabular-nums">
                        {activeCenterLabel}
                      </span>
                    </div>
                  </div>

                  {/* Clean Two-Color Legend */}
                  <div className="w-full space-y-2 mt-2">
                    {activeDonut.map((slice) => (
                      <div
                        key={slice.name}
                        className="flex items-center justify-between text-xs gap-2"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            className="w-3 h-3 rounded-xs shrink-0"
                            style={{ backgroundColor: slice.color }}
                          />
                          <span className="text-slate-700 font-medium truncate">{slice.name}</span>
                        </div>
                        <span className="font-mono font-semibold text-slate-900 tabular-nums shrink-0">
                          {formatINRCompact(slice.value)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Kinetic Growing Area Trajectory Chart */}
                <div className="md:col-span-7">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <p className="text-xs font-semibold text-slate-700">
                      {activeTab === 'SIP' && 'Compounding Growth Curve (Blue Invested vs Green Wealth)'}
                      {activeTab === 'SWP' && 'Corpus vs Cash Flow (Green Balance vs Red Withdrawn)'}
                      {activeTab === 'STP' && 'Transition Curve (Blue Debt vs Green Equity)'}
                    </p>
                    <button
                      type="button"
                      onClick={() => setAnimKey((prev) => prev + 1)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>Replay Growth</span>
                    </button>
                  </div>

                  <div className="relative w-full h-60 kinetic-area-wrap overflow-hidden rounded-xl">
                    {/* Subtle kinetic rising light sheen gliding across the growth curve */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/3 z-10 kinetic-area-sweep"
                      style={{
                        background:
                          activeTab === 'SWP'
                            ? 'linear-gradient(90deg, transparent 0%, rgba(16, 185, 129, 0.14) 45%, rgba(225, 29, 72, 0.12) 60%, transparent 100%)'
                            : 'linear-gradient(90deg, transparent 0%, rgba(37, 99, 235, 0.13) 40%, rgba(16, 185, 129, 0.16) 60%, transparent 100%)',
                      }}
                    />

                    <ResponsiveContainer width="100%" height="100%">
                      {activeTab === 'SIP' ? (
                        <AreaChart
                          key={`area-sip-${animKey}`}
                          data={sipResult.series}
                          margin={{ top: 8, right: 10, left: 0, bottom: 0 }}
                        >
                          <defs>
                            <linearGradient id="sipGreenFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10B981" stopOpacity={0.45} />
                              <stop offset="95%" stopColor="#10B981" stopOpacity={0.04} />
                            </linearGradient>
                            <linearGradient id="sipBlueFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#2563EB" stopOpacity={0.38} />
                              <stop offset="95%" stopColor="#2563EB" stopOpacity={0.05} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                          <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#64748b' }} />
                          <YAxis
                            tickFormatter={(v) => formatINRCompact(Number(v))}
                            tick={{ fontSize: 11, fill: '#64748b' }}
                            width={68}
                          />
                          <Tooltip
                            formatter={(value) => formatINRFull(Number(value ?? 0))}
                            contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                          />
                          <Area
                            type="monotone"
                            dataKey="totalValue"
                            name="Total Wealth"
                            stroke="#059669"
                            strokeWidth={3}
                            fill="url(#sipGreenFill)"
                            activeDot={{ r: 6, fill: '#10B981', stroke: '#ffffff', strokeWidth: 2 }}
                            isAnimationActive={true}
                            animationDuration={1500}
                            animationEasing="ease-out"
                          />
                          <Area
                            type="monotone"
                            dataKey="invested"
                            name="Amount Invested"
                            stroke="#2563EB"
                            strokeWidth={3}
                            fill="url(#sipBlueFill)"
                            activeDot={{ r: 6, fill: '#2563EB', stroke: '#ffffff', strokeWidth: 2 }}
                            isAnimationActive={true}
                            animationBegin={180}
                            animationDuration={1300}
                            animationEasing="ease-out"
                          />
                        </AreaChart>
                      ) : activeTab === 'SWP' ? (
                        <AreaChart
                          key={`area-swp-${animKey}`}
                          data={swpResult.series}
                          margin={{ top: 8, right: 10, left: 0, bottom: 0 }}
                        >
                          <defs>
                            <linearGradient id="swpGreenFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10B981" stopOpacity={0.42} />
                              <stop offset="95%" stopColor="#10B981" stopOpacity={0.04} />
                            </linearGradient>
                            <linearGradient id="swpRedFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#E11D48" stopOpacity={0.38} />
                              <stop offset="95%" stopColor="#E11D48" stopOpacity={0.05} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                          <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#64748b' }} />
                          <YAxis
                            tickFormatter={(v) => formatINRCompact(Number(v))}
                            tick={{ fontSize: 11, fill: '#64748b' }}
                            width={68}
                          />
                          <Tooltip
                            formatter={(value) => formatINRFull(Number(value ?? 0))}
                            contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                          />
                          <Area
                            type="monotone"
                            dataKey="corpusLeft"
                            name="Remaining Corpus"
                            stroke="#059669"
                            strokeWidth={3}
                            fill="url(#swpGreenFill)"
                            activeDot={{ r: 6, fill: '#10B981', stroke: '#ffffff', strokeWidth: 2 }}
                            isAnimationActive={true}
                            animationDuration={1500}
                            animationEasing="ease-out"
                          />
                          <Area
                            type="monotone"
                            dataKey="cumulativeWithdrawn"
                            name="Cumulative Withdrawn"
                            stroke="#E11D48"
                            strokeWidth={3}
                            fill="url(#swpRedFill)"
                            activeDot={{ r: 6, fill: '#E11D48', stroke: '#ffffff', strokeWidth: 2 }}
                            isAnimationActive={true}
                            animationBegin={180}
                            animationDuration={1300}
                            animationEasing="ease-out"
                          />
                        </AreaChart>
                      ) : (
                        <AreaChart
                          key={`area-stp-${animKey}`}
                          data={stpResult.series}
                          margin={{ top: 8, right: 10, left: 0, bottom: 0 }}
                        >
                          <defs>
                            <linearGradient id="stpGreenFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10B981" stopOpacity={0.44} />
                              <stop offset="95%" stopColor="#10B981" stopOpacity={0.04} />
                            </linearGradient>
                            <linearGradient id="stpBlueFill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#2563EB" stopOpacity={0.38} />
                              <stop offset="95%" stopColor="#2563EB" stopOpacity={0.05} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                          <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#64748b' }} />
                          <YAxis
                            tickFormatter={(v) => formatINRCompact(Number(v))}
                            tick={{ fontSize: 11, fill: '#64748b' }}
                            width={68}
                          />
                          <Tooltip
                            formatter={(value) => formatINRFull(Number(value ?? 0))}
                            contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0', fontSize: '12px' }}
                          />
                          <Area
                            type="monotone"
                            dataKey="equityFund"
                            name="Target Equity Fund"
                            stroke="#059669"
                            strokeWidth={3}
                            fill="url(#stpGreenFill)"
                            activeDot={{ r: 6, fill: '#10B981', stroke: '#ffffff', strokeWidth: 2 }}
                            isAnimationActive={true}
                            animationDuration={1500}
                            animationEasing="ease-out"
                          />
                          <Area
                            type="monotone"
                            dataKey="debtFund"
                            name="Source Debt Fund"
                            stroke="#2563EB"
                            strokeWidth={3}
                            fill="url(#stpBlueFill)"
                            activeDot={{ r: 6, fill: '#2563EB', stroke: '#ffffff', strokeWidth: 2 }}
                            isAnimationActive={true}
                            animationBegin={180}
                            animationDuration={1300}
                            animationEasing="ease-out"
                          />
                        </AreaChart>
                      )}
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
