import { useState } from 'react';
import { ArrowRight, Calculator, MessageCircle } from 'lucide-react';

interface HeroSectionProps {
  onConnectClick: () => void;
  onExploreCalculators: () => void;
}

const HERO_BENCHMARKS = [
  {
    label: 'Equity SIP (10-Yr Avg)',
    value: '12% – 15%',
    detail: 'Compounded annual growth across diversified Indian equity funds',
  },
  {
    label: 'Hybrid SWP Core',
    value: '8% – 11%',
    detail: 'Balanced growth supporting 6%–7.5% steady monthly withdrawals',
  },
  {
    label: 'Debt STP Source',
    value: '6.5% – 7.5%',
    detail: 'Accrual yield earned while lump sum transitions into equity',
  },
  {
    label: 'Entry Discipline',
    value: '₹500 / mo',
    detail: 'Accessible starting point with full liquidity & SEBI oversight',
  },
];

export function HeroSection({ onConnectClick, onExploreCalculators }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-4 lg:pt-14 lg:pb-5">
        {/* Two-column balanced hero split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-wide text-emerald-800 mb-4">
                Mutual Fund Investor Guide · SIP · SWP · STP
              </p>

              <h1
                className="font-display font-semibold tracking-tight text-slate-950 leading-[1.1] mb-6"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.6rem)',
                  textWrap: 'balance',
                }}
              >
                Master SIP, SWP &amp; STP to Build Lasting Wealth
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-8">
                Understand how mutual funds multiply everyday savings, compare systematic investing,
                monthly withdrawals, and smart lump-sum transfers with live donut charts—then meet
                an advisor face-to-face to craft your personal roadmap.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onConnectClick}
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Connect on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={onExploreCalculators}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200/80 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-800"
                >
                  <Calculator className="w-4 h-4 shrink-0 text-emerald-800" />
                  <span>Run Interactive Calculators</span>
                </button>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
              <span>SEBI-Regulated Mutual Fund Frameworks</span>
              <span aria-hidden="true">·</span>
              <span>Interactive SIP, SWP &amp; STP Simulators</span>
              <span aria-hidden="true">·</span>
              <span>Direct WhatsApp &amp; In-Person Advisory</span>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[300px] lg:h-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_wealth_advisory_1797086967729.jpg"
                  alt="Modern private wealth advisory desk with green portfolio dossier in sunlit studio"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-900 flex flex-col items-center justify-center p-8 text-white">
                  <span className="font-display text-2xl font-semibold">NiveshCraft</span>
                  <span className="text-sm text-emerald-200 mt-2">Disciplined Mutual Fund Architecture</span>
                </div>
              )}

              {/* Measured scrim for legible overlay text */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-7 text-white">
                <p className="text-xs font-medium text-emerald-200 mb-1.5">
                  Personalised Wealth Consultation
                </p>
                <p className="font-display text-lg sm:text-xl font-medium leading-snug max-w-md">
                  Clarity online, followed by a tailored face-to-face review of your goals, taxes,
                  and asset allocation.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column benchmark summary strip below the hero split */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HERO_BENCHMARKS.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <p className="text-xs font-medium text-slate-500">{item.label}</p>
              <p className="font-mono text-2xl sm:text-3xl font-semibold tracking-tight text-slate-950 tabular-nums">
                {item.value}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
