export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 pb-16 sm:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <a href="#top" className="font-display text-xl font-semibold text-slate-950">
              NiveshCraft
            </a>
            <p className="text-xs text-slate-500 mt-1 max-w-md">
              Clarity-first mutual fund education and personal face-to-face wealth planning for
              SIP, SWP, and STP investors.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-sm text-slate-600">
            <a href="#mutual-funds" className="hover:text-emerald-800 transition-colors">
              Mutual Funds
            </a>
            <a href="#sip-swp-stp" className="hover:text-emerald-800 transition-colors">
              SIP · SWP · STP
            </a>
            <a href="#calculators" className="hover:text-emerald-800 transition-colors">
              Calculators
            </a>
            <a href="#returns" className="hover:text-emerald-800 transition-colors">
              Returns
            </a>
            <a
              href="#whatsapp-connect"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white whitespace-nowrap shrink-0 bg-gradient-to-b from-[#25D366] via-[#1EBE5D] to-[#128C7E] hover:from-[#28DF6E] hover:via-[#22C55E] hover:to-[#0E7A6D] border border-[#149650] shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),inset_0_-2px_2px_rgba(7,94,84,0.35),0_3px_8px_rgba(18,140,126,0.35)] active:translate-y-px transition-all duration-150"
            >
              <span
                className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#075E54]/25 shadow-[inset_0_1px_2px_rgba(0,0,0,0.32),0_1px_0_rgba(255,255,255,0.32)] shrink-0"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 32 32"
                  className="w-3.5 h-3.5 fill-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.3)]"
                  focusable="false"
                >
                  <path d="M16.01 3C8.84 3 3 8.84 3 16.01c0 2.53.73 4.99 2.1 7.11L3.73 29l6.04-1.58a12.96 12.96 0 0 0 6.24 1.6h.01C23.18 29.02 29 23.18 29 16.01S23.18 3 16.01 3Zm7.57 18.35c-.32.9-1.87 1.72-2.59 1.82-.67.1-1.52.14-2.45-.16-.57-.18-1.3-.42-2.23-.82-3.93-1.7-6.5-5.67-6.7-5.93-.19-.26-1.6-2.13-1.6-4.07 0-1.94 1.01-2.89 1.37-3.28.36-.39.79-.49 1.05-.49.26 0 .52 0 .75.01.24.01.56-.09.88.67.32.78 1.1 2.7 1.2 2.9.1.2.16.43.03.69-.13.26-.2.43-.39.66-.2.23-.41.51-.59.69-.2.2-.4.41-.17.81.23.39 1.03 1.7 2.21 2.75 1.52 1.36 2.8 1.78 3.2 1.98.39.2.62.16.85-.1.23-.26.98-1.15 1.25-1.54.26-.39.52-.33.88-.2.36.13 2.29 1.08 2.68 1.28.39.2.66.29.75.46.1.16.1.95-.22 1.85Z" />
                </svg>
              </span>
              <span className="drop-shadow-[0_1px_1px_rgba(7,94,84,0.45)]">
                WhatsApp Consultation
              </span>
            </a>
          </nav>
        </div>

        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-500 leading-relaxed">
          <p className="max-w-3xl">
            <strong>Disclaimer:</strong> Mutual fund investments are subject to market risks. Read
            all scheme-related documents carefully before investing. Historical return bands and
            calculator projections shown on this website are strictly for educational illustration
            and do not guarantee future performance.
          </p>
          <p className="whitespace-nowrap shrink-0">
            © {new Date().getFullYear()} NiveshCraft Advisory
          </p>
        </div>
      </div>
    </footer>
  );
}
