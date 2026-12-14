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
            <a href="#whatsapp-connect" className="hover:text-emerald-800 transition-colors">
              WhatsApp Consultation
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
