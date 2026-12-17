import { useEffect, useState } from 'react';
import { Language } from '../data/naboriData';

interface CookieConsentBarProps {
  lang: Language;
  onOpenPrivacy: () => void;
}

const CONSENT_KEY = 'nabori_cookie_consent_2027';

export function CookieConsentBar({ lang, onOpenPrivacy }: CookieConsentBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(CONSENT_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(false);
    }
  }, []);

  const handleChoice = (choice: 'accepted' | 'essential') => {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Ignore storage errors in restricted contexts
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label={lang === 'es' ? 'Preferencias de cookies' : 'Cookie preferences'}
      className="fixed right-4 bottom-4 left-4 z-40 mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-4 shadow-lg sm:left-auto"
    >
      <p className="text-xs leading-relaxed text-slate-600">
        {lang === 'es'
          ? 'Usamos cookies esenciales para recordar tu idioma y preferencia de sesión. No activamos analítica sin tu consentimiento.'
          : 'We use essential storage to remember your language preference. Optional analytics remain off without your consent.'}{' '}
        <button
          type="button"
          onClick={onOpenPrivacy}
          className="cursor-pointer font-semibold text-[#254EDB] hover:underline"
        >
          {lang === 'es' ? 'Ver privacidad' : 'Privacy policy'}
        </button>
      </p>

      <div className="mt-3 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => handleChoice('essential')}
          className="min-h-[36px] cursor-pointer rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          {lang === 'es' ? 'Solo esenciales' : 'Essential only'}
        </button>
        <button
          type="button"
          onClick={() => handleChoice('accepted')}
          className="min-h-[36px] cursor-pointer rounded-lg bg-[#0F2347] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1E3A6E]"
        >
          {lang === 'es' ? 'Aceptar' : 'Accept'}
        </button>
      </div>
    </aside>
  );
}
