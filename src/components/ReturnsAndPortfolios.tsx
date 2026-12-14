import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  BENCHMARK_AVENUES,
  MODEL_PORTFOLIOS,
  PlanKey,
  formatINRCompact,
} from '../data/wealthData';

export function ReturnsAndPortfolios() {
  const [selectedAvenueIdx, setSelectedAvenueIdx] = useState(5);
  const [activePortfolioId, setActivePortfolioId] = useState<PlanKey>('SIP');

  const selectedAvenue = BENCHMARK_AVENUES[selectedAvenueIdx];
  const activePortfolio =
    MODEL_PORTFOLIOS.find((p) => p.id === activePortfolioId) ?? MODEL_PORTFOLIOS[0];

  return (
    <section id="returns" className="py-5 lg:py-6 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Part 1: Historical Return Percentages Across Asset Categories */}
        <div className="space-y-4">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-emerald-800 mb-2">
              Historical Category Benchmarks · Annualized Return %
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-950 leading-tight mb-3"
              style={{ textWrap: 'balance' }}
            >
              What Percentage Return Can Investors Expect?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Returns depend on portfolio mix, market cycles, and holding duration. Select any
              investment category below to compare typical 10-year historical averages and see how{' '}
              <strong className="text-slate-900">₹10 Lakh</strong> compounds over a decade.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Horizontal Return Bar Chart */}
            <div className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-lg font-semibold text-slate-950">
                  Illustrative Annual Return (% p.a.)
                </h3>
                <span className="text-xs text-slate-500">Click a bar or category</span>
              </div>

              <div className="w-full h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={BENCHMARK_AVENUES}
                    layout="vertical"
                    margin={{ top: 4, right: 24, left: 8, bottom: 4 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
                    <XAxis
                      type="number"
                      domain={[0, 16]}
                      tickFormatter={(v) => `${v}%`}
                      tick={{ fontSize: 11, fill: '#64748b' }}
                    />
                    <YAxis
                      type="category"
                      dataKey="shortName"
                      width={98}
                      tick={{ fontSize: 12, fill: '#1e293b', fontWeight: 500 }}
                    />
                    <Tooltip
                      formatter={(val) => [`${val ?? 0}% p.a.`, 'Historical Avg']}
                      contentStyle={{
                        borderRadius: '10px',
                        border: '1px solid #e2e8f0',
                        fontSize: '12px',
                      }}
                    />
                    <Bar
                      dataKey="annualReturn"
                      radius={[0, 6, 6, 0]}
                      barSize={26}
                      onClick={(_, index) => {
                        if (typeof index === 'number') setSelectedAvenueIdx(index);
                      }}
                      className="cursor-pointer"
                    >
                      {BENCHMARK_AVENUES.map((entry, idx) => (
                        <Cell
                          key={entry.name}
                          fill={entry.color}
                          fillOpacity={selectedAvenueIdx === idx ? 1 : 0.65}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Quick Category Selector Buttons */}
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200 mt-4">
                {BENCHMARK_AVENUES.map((item, idx) => (
                  <button
                    key={item.shortName}
                    type="button"
                    onClick={() => setSelectedAvenueIdx(idx)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedAvenueIdx === idx
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {item.shortName} ({item.annualReturn}%)
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Avenue Deep-Dive Panel */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div className="space-y-5">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    {selectedAvenue.category} · Risk Profile: {selectedAvenue.riskLevel}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-slate-950 mt-1">
                    {selectedAvenue.name}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                    <p className="text-xs text-slate-500">Avg. Annual Return</p>
                    <p
                      className="font-mono text-2xl sm:text-3xl font-bold tabular-nums mt-1"
                      style={{ color: selectedAvenue.color }}
                    >
                      {selectedAvenue.annualReturn}%
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                    <p className="text-xs text-slate-500">₹10L after 10 Yrs</p>
                    <p className="font-mono text-2xl sm:text-3xl font-bold text-slate-950 tabular-nums mt-1">
                      {formatINRCompact(selectedAvenue.valueOf10LIn10Yrs)}
                    </p>
                  </div>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {selectedAvenue.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200 text-xs text-slate-500 leading-relaxed">
                Note: Figures represent illustrative long-term Indian category averages for
                educational clarity. Mutual fund returns are market-linked and not guaranteed.
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: Interactive Model Portfolio Allocation Donut Charts */}
        <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-emerald-800 mb-2">
                Portfolio Blueprints · Interactive Asset Allocation Donuts
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-slate-950">
                Sample Mutual Fund Portfolios for SIP, SWP &amp; STP
              </h3>
            </div>

            <div className="inline-flex max-w-full overflow-x-auto items-center gap-1 p-1 bg-slate-200/80 rounded-xl self-start">
              {MODEL_PORTFOLIOS.map((portfolio, idx) => (
                <button
                  key={portfolio.id}
                  type="button"
                  onClick={() => setActivePortfolioId(portfolio.id)}
                  className={`px-3 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activePortfolioId === portfolio.id
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  0{idx + 1}. {portfolio.id} Mix
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Multi-Slice Portfolio Donut Chart */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={activePortfolio.slices}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={106}
                      paddingAngle={3}
                      stroke="none"
                    >
                      {activePortfolio.slices.map((slice) => (
                        <Cell key={slice.name} fill={slice.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(val) => [`${val ?? 0}% Allocation`, 'Weight']}
                      contentStyle={{
                        borderRadius: '10px',
                        border: '1px solid #e2e8f0',
                        fontSize: '12px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                  <span className="text-[11px] font-medium text-slate-500">Target Band</span>
                  <span className="font-mono text-sm sm:text-base font-bold text-slate-950 tabular-nums mt-0.5">
                    {activePortfolio.expectedReturn}
                  </span>
                </div>
              </div>
            </div>

            {/* Portfolio Breakdown Details */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h4 className="font-display text-xl sm:text-2xl font-semibold text-slate-950">
                  {activePortfolio.title}
                </h4>
                <p className="text-sm text-slate-600 mt-1">{activePortfolio.summary}</p>
              </div>

              <div className="space-y-3">
                {activePortfolio.slices.map((slice) => (
                  <div
                    key={slice.name}
                    className="flex items-center justify-between gap-4 p-3.5 bg-white border border-slate-200 rounded-xl"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <span
                        className="w-3 h-3 rounded-xs shrink-0 mt-1"
                        style={{ backgroundColor: slice.color }}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-900">{slice.name}</p>
                        <p className="text-xs text-slate-500">{slice.role}</p>
                      </div>
                    </div>
                    <span className="font-mono text-base font-bold text-slate-950 tabular-nums shrink-0">
                      {slice.value}%
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600 pt-1">
                <span>
                  Risk Profile: <strong className="text-slate-900">{activePortfolio.riskProfile}</strong>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Ideal Horizon:{' '}
                  <strong className="font-mono text-slate-900">{activePortfolio.idealHorizon}</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
