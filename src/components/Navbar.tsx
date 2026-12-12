import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onConnectClick: () => void;
}

const NAV_LINKS = [
  { label: 'Mutual Funds', href: '#mutual-funds' },
  { label: 'SIP · SWP · STP', href: '#sip-swp-stp' },
  { label: 'Calculators', href: '#calculators' },
  { label: 'Returns', href: '#returns' },
];

export function Navbar({ onConnectClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Graceful corporate investment logo + unique brand wordmark */}
        <a
          href="#top"
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 rounded-sm group"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 shrink-0 logo-emblem-glow">
            <svg
              viewBox="0 0 44 44"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-9 h-9"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="ncShieldBg" x1="4" y1="4" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#065F46" />
                  <stop offset="55%" stopColor="#047857" />
                  <stop offset="100%" stopColor="#022C22" />
                </linearGradient>
                <linearGradient id="ncGoldArc" x1="10" y1="31" x2="34" y2="11" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FDE68A" />
                  <stop offset="50%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#FBBF24" />
                </linearGradient>
                <linearGradient id="ncBorder" x1="2" y1="2" x2="42" y2="42" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#34D399" />
                  <stop offset="50%" stopColor="#D97706" />
                  <stop offset="100%" stopColor="#10B981" />
                </linearGradient>
              </defs>
              {/* Graceful corporate investment shield crest */}
              <path
                d="M22 3L37 9.2V21.5C37 30.8 30.6 37.9 22 41C13.4 37.9 7 30.8 7 21.5V9.2L22 3Z"
                fill="url(#ncShieldBg)"
                stroke="url(#ncBorder)"
                strokeWidth="1.6"
              />
              {/* Stepped SIP / SWP / STP compounding wealth bars */}
              <rect x="13" y="25" width="4" height="7" rx="1.2" fill="#A7F3D0" fillOpacity="0.88" />
              <rect x="20" y="20.5" width="4" height="11.5" rx="1.2" fill="#6EE7B7" />
              <rect x="27" y="15.5" width="4" height="16.5" rx="1.2" fill="#FDE68A" />
              {/* Ascending golden investment growth curve & apex arrow */}
              <path
                d="M12.5 22.5C17.2 21.2 22.5 18.2 30.5 11.5"
                stroke="url(#ncGoldArc)"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <path
                d="M26.2 11.2H31.2V16.2"
                stroke="url(#ncGoldArc)"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="font-brand text-xl sm:text-[1.35rem] font-bold tracking-[0.04em] leading-none">
            <span className="text-emerald-950">Nivesh</span>
            <span className="bg-gradient-to-r from-emerald-600 via-emerald-700 to-amber-600 bg-clip-text text-transparent">
              Craft
            </span>
          </span>
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-[16.5px] font-bold tracking-tight bg-gradient-to-r from-emerald-900 via-emerald-600 to-amber-600 bg-clip-text text-transparent hover:from-emerald-700 hover:via-emerald-500 hover:to-amber-500 border-b-2 border-emerald-500/45 hover:border-amber-500 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-700 rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onConnectClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
          >
            Book Consultation
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-emerald-800 rounded-lg"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onConnectClick();
            }}
            className="w-full mt-2 px-4 py-3 text-sm font-medium text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors cursor-pointer"
          >
            Book Consultation
          </button>
        </div>
      )}
    </header>
  );
}
