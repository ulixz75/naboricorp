import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND, Language } from '../data/naboriData';

interface NavbarProps {
  lang: Language;
  onOpenLegal: (doc: 'privacy' | 'terms' | 'refunds') => void;
}

export function Navbar({ lang, onOpenLegal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks =
    lang === 'es'
      ? [
          { label: 'Servicios', href: '#servicios' },
          { label: 'Precios', href: '#precios' },
          { label: 'CDAN', href: '#cdan' },
          { label: 'Nosotros', href: '#nosotros' },
        ]
      : [
          { label: 'Services', href: '#servicios' },
          { label: 'Pricing', href: '#precios' },
          { label: 'CDAN', href: '#cdan' },
          { label: 'About', href: '#nosotros' },
        ];

  const ctaLabel = lang === 'es' ? 'Evaluación Gratis' : 'Free Assessment';
  const legalLabel = lang === 'es' ? 'Legal' : 'Legal';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#FAFBFD]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-4 sm:px-6">
        {/* Zone 1: Single-element clean wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#0F2347] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#254EDB]"
        >
          NABORI Corp
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label={lang === 'es' ? 'Navegación principal' : 'Primary navigation'}
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#0F2347] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#254EDB]"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => onOpenLegal('privacy')}
            className="whitespace-nowrap shrink-0 cursor-pointer py-1 transition-colors duration-150 hover:text-[#0F2347] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#254EDB]"
          >
            {legalLabel}
          </button>
        </nav>

        {/* Zone 3: Single primary action + mobile menu trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={BRAND.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-[#0F2347] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1E3A6E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#254EDB]"
          >
            {ctaLabel}
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#254EDB]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0F2347]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenLegal('privacy');
              }}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-left text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0F2347]"
            >
              {lang === 'es' ? 'Privacidad, Términos y Reembolsos' : 'Privacy, Terms & Refunds'}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
