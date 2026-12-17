import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { COMPARISON_ROWS, PLAN_DEFINITIONS, PlanKey } from '../data/wealthData';

interface SipSwpStpSectionProps {
  onSimulatePlan: (plan: PlanKey) => void;
}

export function SipSwpStpSection({ onSimulatePlan }: SipSwpStpSectionProps) {
  const [selectedFlow, setSelectedFlow] = useState<PlanKey>('SIP');
  const [highlightedRow, setHighlightedRow] = useState<number | null>(null);

  const activePlan = PLAN_DEFINITIONS.find((p) => p.key === selectedFlow) ?? PLAN_DEFINITIONS[0];

  return (
    <section id="sip-swp-stp" className="py-5 lg:py-6 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 lg:space-y-6">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-emerald-800 mb-3">
            Systematic Strategies · In Exact Investor Sequence
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-slate-950 leading-tight mb-4"
            style={{ textWrap: 'balance' }}
          >
            Understanding SIP, SWP &amp; STP
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            Every investor needs three systematic tools across life: <strong>SIP</strong> to build
            wealth from regular income, <strong>SWP</strong> to convert wealth into monthly cash
            flow, and <strong>STP</strong> to move lump sums safely between debt and equity.
          </p>
        </div>

        {/* Interactive Money-Flow Architecture Diagram */}
        <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium text-slate-500 mb-1">
                Interactive Money-Flow Blueprint
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-slate-950">
                How Capital Flows in {activePlan.key} ({activePlan.fullName})
              </h3>
            </div>

            {/* Segmented Mode Switcher in exact SIP -> SWP -> STP order */}
            <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start">
              {PLAN_DEFINITIONS.map((plan) => (
                <button
                  key={plan.key}
                  type="button"
                  onClick={() => setSelectedFlow(plan.key)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedFlow === plan.key
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {plan.index}. {plan.key}
                </button>
              ))}
            </div>
          </div>

          {/* Visual 3-Node Flow Diagram */}
          <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
            {/* Source Node */}
            <div className="md:col-span-4 bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-xs font-medium text-slate-500 mb-1">Source of Money</p>
              <p className="font-display text-lg font-semibold text-slate-950">
                {activePlan.flowSource}
              </p>
              <p className="text-xs text-slate-600 mt-1.5">
                {selectedFlow === 'SIP' && 'Auto-debit via NACH/UPI mandate on your chosen date.'}
                {selectedFlow === 'SWP' && 'Your accumulated mutual fund units stay invested.'}
                {selectedFlow === 'STP' && 'Lump sum parked safely earning ~6.5%–7.5% accrual.'}
              </p>
            </div>

            {/* Directional Connector */}
            <div className="md:col-span-3 flex flex-col items-center justify-center py-2 text-center">
              <span
                className="font-mono text-xs font-semibold px-3 py-1 rounded-md mb-2"
                style={{
                  backgroundColor: `${activePlan.accentHex}15`,
                  color: activePlan.accentHex,
                }}
              >
                {activePlan.key} Mechanism
              </span>
              <div className="w-full flex items-center justify-center gap-2">
                <div
                  className="h-0.5 flex-1 rounded-full"
                  style={{ backgroundColor: activePlan.accentHex }}
                />
                <ArrowRight
                  className="w-5 h-5 shrink-0"
                  style={{ color: activePlan.accentHex }}
                />
              </div>
              <p className="text-xs text-slate-600 mt-2">{activePlan.flowLabel}</p>
            </div>

            {/* Destination Node */}
            <div
              className="md:col-span-4 rounded-xl p-5 border text-white"
              style={{
                backgroundColor: activePlan.accentHex,
                borderColor: activePlan.accentHex,
              }}
            >
              <p className="text-xs font-medium text-white/80 mb-1">Destination &amp; Outcome</p>
              <p className="font-display text-lg font-semibold">{activePlan.flowTarget}</p>
              <p className="text-xs text-white/90 mt-1.5">
                Expected Return Band: <strong className="font-mono">{activePlan.returnRange}</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Highlighted Editorial Breakdown — Strictly Ordered: 01. SIP -> 02. SWP -> 03. STP */}
        <div className="space-y-3">
          {PLAN_DEFINITIONS.map((plan) => (
            <article
              key={plan.key}
              className={`rounded-2xl border border-slate-200 p-6 sm:p-8 lg:p-10 ${plan.surfaceClass}`}
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left Identity & Return Metric */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="flex items-baseline gap-3">
                    <span
                      className={`font-mono text-sm font-semibold tabular-nums ${plan.textAccentClass}`}
                    >
                      {plan.index}.
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-slate-950">
                      {plan.key}
                    </h3>
                  </div>

                  <p className="text-sm font-semibold text-slate-800">
                    {plan.fullName} · {plan.shortRole}
                  </p>

                  <div className="bg-white border border-slate-200/90 rounded-xl p-4 space-y-1">
                    <p className="text-xs text-slate-500">Illustrative Return Range</p>
                    <p
                      className="font-mono text-xl sm:text-2xl font-semibold tabular-nums"
                      style={{ color: plan.accentHex }}
                    >
                      {plan.returnRange}
                    </p>
                    <p className="text-xs text-slate-600">{plan.returnNote}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSimulatePlan(plan.key)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white rounded-lg transition-opacity hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
                    style={{ backgroundColor: plan.accentHex }}
                  >
                    <span>Calculate Your {plan.key} Plan</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Right Highlighted Definition & Investor Benefits */}
                <div className="lg:col-span-8 space-y-6">
                  <div>
                    <p className="text-xs font-semibold text-slate-500 mb-2">
                      Highlighted Definition
                    </p>
                    <p className="text-base text-slate-800 leading-relaxed">{plan.definition}</p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-slate-500 mb-3">
                      Why {plan.key} Is Good for an Investor
                    </p>
                    <ul className="space-y-2.5">
                      {plan.whyGoodForYou.map((point) => (
                        <li key={point} className="flex items-start gap-3 text-sm text-slate-700">
                          <Check
                            className="w-4 h-4 shrink-0 mt-0.5"
                            style={{ color: plan.accentHex }}
                          />
                          <span className="leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <p className="font-semibold text-slate-900 mb-0.5">Ideal For</p>
                      <p className="text-slate-600 leading-relaxed">{plan.idealFor}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 mb-0.5">Ideal Time Horizon</p>
                      <p className="font-mono text-slate-700 tabular-nums">{plan.horizon}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 mb-0.5">Taxation Snapshot</p>
                      <p className="text-slate-600 leading-relaxed">{plan.taxNote}</p>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Crisp Comparison Matrix Table (SIP vs SWP vs STP) */}
        <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-emerald-50/65 via-amber-50/40 to-blue-50/65 p-4 sm:p-6 space-y-5 shadow-sm">
          <div>
            <p className="text-xs font-bold text-emerald-800 mb-1.5">
              Side-by-Side Comparison Matrix
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-emerald-950">
              <span className="text-emerald-800">SIP</span>{' '}
              <span className="text-slate-500">vs</span>{' '}
              <span className="text-amber-700">SWP</span>{' '}
              <span className="text-slate-500">vs</span>{' '}
              <span className="text-blue-800">STP</span>{' '}
              <span className="bg-gradient-to-r from-emerald-900 via-emerald-700 to-amber-700 bg-clip-text text-transparent">
                at a Glance
              </span>
            </h3>
          </div>

          <div className="overflow-x-auto border border-slate-200/90 rounded-2xl bg-white shadow-xs">
            <table className="w-full text-left border-collapse min-w-[700px]">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-4 px-5 text-xs font-bold text-slate-800 bg-slate-100/90 w-1/4">
                    Parameter
                  </th>
                  <th className="py-4 px-5 text-xs font-bold text-emerald-950 bg-emerald-100/75 border-l border-emerald-200/70 w-1/4">
                    01. SIP (Invest)
                  </th>
                  <th className="py-4 px-5 text-xs font-bold text-amber-950 bg-amber-100/75 border-l border-amber-200/70 w-1/4">
                    02. SWP (Withdraw)
                  </th>
                  <th className="py-4 px-5 text-xs font-bold text-blue-950 bg-blue-100/75 border-l border-blue-200/70 w-1/4">
                    03. STP (Transfer)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 text-sm">
                {COMPARISON_ROWS.map((row, idx) => (
                  <tr
                    key={row.feature}
                    onMouseEnter={() => setHighlightedRow(idx)}
                    onMouseLeave={() => setHighlightedRow(null)}
                    className="transition-colors duration-150"
                  >
                    <td
                      className={`py-4 px-5 font-bold text-slate-900 transition-colors ${
                        highlightedRow === idx ? 'bg-slate-100/90' : 'bg-slate-50/75'
                      }`}
                    >
                      {row.feature}
                    </td>
                    <td
                      className={`py-4 px-5 font-medium text-emerald-950 tabular-nums border-l border-emerald-100/90 transition-colors ${
                        highlightedRow === idx ? 'bg-emerald-100/55' : 'bg-emerald-50/45'
                      }`}
                    >
                      {row.sip}
                    </td>
                    <td
                      className={`py-4 px-5 font-medium text-amber-950 tabular-nums border-l border-amber-100/90 transition-colors ${
                        highlightedRow === idx ? 'bg-amber-100/55' : 'bg-amber-50/45'
                      }`}
                    >
                      {row.swp}
                    </td>
                    <td
                      className={`py-4 px-5 font-medium text-blue-950 tabular-nums border-l border-blue-100/90 transition-colors ${
                        highlightedRow === idx ? 'bg-blue-100/55' : 'bg-blue-50/45'
                      }`}
                    >
                      {row.stp}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
