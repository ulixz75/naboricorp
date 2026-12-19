import { useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { BRAND, Language } from '../data/naboriData';

interface AnnouncementBarProps {
  lang: Language;
}

const STORAGE_KEY = 'nabori_announcement_dismissed';

export function AnnouncementBar({ lang }: AnnouncementBarProps) {
  const [dismissed, setDismissed] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });

  if (dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Ignore storage failures
    }
  };

  return (
    <div
      role="region"
      aria-label={
        lang === 'es'
          ? 'Aviso de evaluación diagnóstica gratuita'
          : 'Free diagnostic assessment notice'
      }
      className="relative bg-[#0F2347] text-white"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-3 py-2 sm:grid sm:grid-cols-[32px_1fr_32px] sm:px-6 sm:py-2.5">
        <span className="hidden sm:block" aria-hidden="true" />

        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-center text-xs leading-snug sm:text-sm">
          {lang === 'es' ? (
            <>
              <span className="text-slate-100">
                <span className="sm:hidden">Evaluación diagnóstica </span>
                <span className="hidden sm:inline">Evaluación diagnóstica inicial </span>
                <strong className="font-display text-[13px] font-extrabold tracking-wider text-[#FCD34D] uppercase underline decoration-[#FCD34D]/60 decoration-2 underline-offset-2 sm:text-[15px]">
                  Gratis
                </strong>
                <span className="hidden md:inline text-slate-300">
                  {' '}
                  — Orientación personalizada para tu familia
                </span>
              </span>
              <a
                href={BRAND.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-white whitespace-nowrap shrink-0 underline decoration-white/60 underline-offset-3 transition-colors duration-150 hover:text-[#FCD34D] hover:decoration-[#FCD34D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCD34D]"
              >
                <span className="sm:hidden">Agendar</span>
                <span className="hidden sm:inline">Agendar orientación</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            </>
          ) : (
            <>
              <span className="text-slate-100">
                <span className="sm:hidden">Diagnostic assessment </span>
                <span className="hidden sm:inline">Initial diagnostic assessment </span>
                <strong className="font-display text-[13px] font-extrabold tracking-wider text-[#FCD34D] uppercase underline decoration-[#FCD34D]/60 decoration-2 underline-offset-2 sm:text-[15px]">
                  Free
                </strong>
                <span className="hidden md:inline text-slate-300">
                  {' '}
                  — Personalized guidance for your family
                </span>
              </span>
              <a
                href={BRAND.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-white whitespace-nowrap shrink-0 underline decoration-white/60 underline-offset-3 transition-colors duration-150 hover:text-[#FCD34D] hover:decoration-[#FCD34D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCD34D]"
              >
                <span className="sm:hidden">Book</span>
                <span className="hidden sm:inline">Book consultation</span>
                <ArrowRight className="h-3.5 w-3.5 shrink-0" />
              </a>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={handleDismiss}
          aria-label={lang === 'es' ? 'Cerrar aviso' : 'Dismiss notice'}
          className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-slate-300 transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCD34D]"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
