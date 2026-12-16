import { useEffect, useState } from 'react';
import { ArrowRight, Calculator, MessageCircle, Pause, Play } from 'lucide-react';

interface HeroSectionProps {
  onConnectClick: () => void;
  onExploreCalculators: () => void;
}

const HERO_BENCHMARKS = [
  {
    label: 'Equity SIP (10-Yr Avg)',
    value: '12% – 15%',
    detail: 'Compounded annual growth across diversified Indian equity funds',
    valueColorClass: 'bg-gradient-to-r from-emerald-800 via-emerald-600 to-emerald-500 bg-clip-text text-transparent',
  },
  {
    label: 'Hybrid SWP Core',
    value: '8% – 11%',
    detail: 'Balanced growth supporting 6%–7.5% steady monthly withdrawals',
    valueColorClass: 'bg-gradient-to-r from-amber-700 via-amber-600 to-amber-500 bg-clip-text text-transparent',
  },
  {
    label: 'Debt STP Source',
    value: '6.5% – 7.5%',
    detail: 'Accrual yield earned while lump sum transitions into equity',
    valueColorClass: 'bg-gradient-to-r from-blue-800 via-blue-700 to-sky-600 bg-clip-text text-transparent',
  },
  {
    label: 'Entry Discipline',
    value: '₹500 / mo',
    detail: 'Accessible starting point with full liquidity & SEBI oversight',
    valueColorClass: 'bg-gradient-to-r from-emerald-800 via-emerald-600 to-amber-600 bg-clip-text text-transparent',
  },
];

const HERO_STAGES = [
  {
    id: 0,
    yearLabel: 'Year 1 · Getting Started',
    shortLabel: 'Yr 1 · Start',
    src: '/src/assets/images/hero_stage_start_1797255631965.jpg',
    caption:
      'Every wealth journey begins calmly—setting up your disciplined SIP, SWP, and STP foundation.',
    durationMs: 1400,
  },
  {
    id: 1,
    yearLabel: 'Year 7 · Steady Compounding',
    shortLabel: 'Yr 7 · Growing',
    src: '/src/assets/images/hero_stage_mid_1797255630288.jpg',
    caption:
      'Confidence builds as diversified Equity, Hybrid, and Debt portfolios sprout steady returns.',
    durationMs: 1500,
  },
  {
    id: 2,
    yearLabel: 'Year 15 · Compounding Wealth',
    shortLabel: 'Yr 15 · Peak',
    src: '/assets/aistudio/for_nivesh_craft_5f19598e.png',
    caption:
      'See how SEBI-regulated Equity, Hybrid, Debt, and Bond portfolios compound over time—guided by personalised face-to-face advisory.',
    durationMs: 2400,
  },
];

export function HeroSection({ onConnectClick, onExploreCalculators }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const currentDuration = HERO_STAGES[stageIndex].durationMs;
    const timer = window.setTimeout(() => {
      setStageIndex((prev) => (prev + 1) % HERO_STAGES.length);
    }, currentDuration);
    return () => window.clearTimeout(timer);
  }, [stageIndex, isPlaying]);

  const activeStage = HERO_STAGES[stageIndex];

  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-6 pt-8 pb-4 lg:pt-10 lg:pb-6">
        <p className="text-xs font-medium tracking-wide text-emerald-800 mb-3">
          Mutual Fund Investor Guide · SIP · SWP · STP
        </p>

        {/* Two-column hero split: top of artwork aligned horizontally with top of Master SIP headline */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(360px,4.35fr)_7.65fr] gap-8 lg:gap-8 items-start">
          <div className="flex flex-col justify-between">
            <div>
              <h1
                className="font-display font-semibold tracking-tight text-slate-950 leading-[1.08] mb-5"
                style={{
                  fontSize: 'clamp(2.2rem, 3.3vw, 3.15rem)',
                  textWrap: 'balance',
                }}
              >
                Master SIP, SWP &amp; STP to Build Lasting Wealth
              </h1>

              <p className="text-base text-slate-600 leading-relaxed max-w-lg mb-7">
                Understand how mutual funds multiply everyday savings, compare systematic investing,
                monthly withdrawals, and smart lump-sum transfers with live donut charts—then meet
                an advisor face-to-face to craft your personal roadmap.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onConnectClick}
                  className="floating-whatsapp-cta inline-flex items-center gap-2 min-h-[48px] px-5 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Connect on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={onExploreCalculators}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
                >
                  <Calculator className="w-4 h-4 shrink-0 text-emerald-200" />
                  <span>Run Interactive Calculators</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-slate-200 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
              <span>SEBI-Regulated Mutual Fund Frameworks</span>
              <span aria-hidden="true">·</span>
              <span>Interactive SIP, SWP &amp; STP Simulators</span>
              <span aria-hidden="true">·</span>
              <span>Direct WhatsApp &amp; In-Person Advisory</span>
            </div>
          </div>

          <div className="w-full lg:mt-[3px]">
            <div className="w-full rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
              {/* Larger uncropped 16:9 animated chronological stage */}
              <div className="relative w-full aspect-video overflow-hidden bg-slate-100">
                {!imgError ? (
                  <>
                    {HERO_STAGES.map((stage, idx) => (
                      <img
                        key={stage.id}
                        src={stage.src}
                        alt={`NiveshCraft wealth progression — ${stage.yearLabel}`}
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="absolute inset-0 w-full h-full object-contain transition-opacity duration-1000 ease-in-out"
                        style={{
                          opacity: stageIndex === idx ? 1 : 0,
                          zIndex: stageIndex === idx ? 2 : 1,
                        }}
                      />
                    ))}

                    {/* Soothing upward compounding light shimmer & floating golden sparkles */}
                    {isPlaying && (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
                      >
                        <div
                          className="hero-shimmer-beam absolute -bottom-1/3 left-1/4 w-1/2 h-[170%]"
                          style={{
                            background:
                              'linear-gradient(90deg, transparent 0%, rgba(167, 243, 208, 0.24) 45%, rgba(253, 230, 138, 0.28) 55%, transparent 100%)',
                          }}
                        />
                        <span
                          className="hero-sparkle-dot absolute bottom-[34%] left-[44%] w-2 h-2 rounded-full bg-amber-200/90 shadow-[0_0_10px_rgba(251,191,36,0.9)]"
                          style={{ animationDelay: '0s' }}
                        />
                        <span
                          className="hero-sparkle-dot absolute bottom-[46%] left-[55%] w-2.5 h-2.5 rounded-full bg-emerald-200/90 shadow-[0_0_12px_rgba(52,211,153,0.9)]"
                          style={{ animationDelay: '0.9s' }}
                        />
                        <span
                          className="hero-sparkle-dot absolute bottom-[58%] left-[63%] w-2 h-2 rounded-full bg-amber-100/95 shadow-[0_0_10px_rgba(253,224,71,0.9)]"
                          style={{ animationDelay: '1.7s' }}
                        />
                      </div>
                    )}
                  </>
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-emerald-950 via-emerald-900 to-slate-900 flex flex-col items-center justify-center p-8 text-white">
                    <span className="font-display text-2xl font-semibold">NiveshCraft</span>
                    <span className="text-sm text-emerald-200 mt-2">
                      Disciplined Mutual Fund Architecture
                    </span>
                  </div>
                )}
              </div>

              {/* Synced caption & interactive chronological timeline below the uncropped artwork */}
              <div className="bg-emerald-950 px-5 py-4 sm:px-7 sm:py-5 text-white border-t border-emerald-900/60 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    {HERO_STAGES.map((stage, idx) => (
                      <button
                        key={stage.id}
                        type="button"
                        onClick={() => setStageIndex(idx)}
                        className={`px-2.5 py-1 text-[11px] font-mono font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          stageIndex === idx
                            ? 'bg-emerald-600 text-white'
                            : 'bg-white/10 text-emerald-200/80 hover:bg-white/15 hover:text-white'
                        }`}
                      >
                        {stage.shortLabel}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsPlaying((prev) => !prev)}
                    aria-label={isPlaying ? 'Pause growth animation' : 'Play growth animation'}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium text-emerald-200 hover:text-white bg-white/10 hover:bg-white/15 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-3 h-3" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3 h-3" />
                        <span>Play</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Smooth chronological growth progress bar */}
                <div className="h-1 w-full bg-white/15 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-400 via-emerald-300 to-amber-300 rounded-full transition-all duration-700 ease-out"
                    style={{ width: `${((stageIndex + 1) / HERO_STAGES.length) * 100}%` }}
                  />
                </div>

                <div>
                  <p className="text-xs font-medium text-emerald-300 mb-0.5">
                    {activeStage.yearLabel} · SIP · SWP · STP
                  </p>
                  <p className="font-display text-sm sm:text-base font-medium leading-snug text-white">
                    {activeStage.caption}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column benchmark summary strip below the hero split */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HERO_BENCHMARKS.map((item) => (
            <div key={item.label} className="space-y-1.5">
              <p className="text-lg font-bold tracking-tight text-emerald-950 leading-snug">
                {item.label}
              </p>
              <p
                className={`font-mono text-2xl sm:text-3xl font-bold tracking-tight tabular-nums ${item.valueColorClass}`}
              >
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
