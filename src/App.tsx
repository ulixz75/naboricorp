import { useEffect, useState } from 'react';
import { Language, LegalDocId } from './data/naboriData';
import { AnnouncementBar } from './components/AnnouncementBar';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ServicesAndFinder } from './components/ServicesAndFinder';
import { CdanInteractive } from './components/CdanInteractive';
import { PricingSection } from './components/PricingSection';
import { FounderAndProof } from './components/FounderAndProof';
import { Footer } from './components/Footer';
import { LegalModal } from './components/LegalModal';
import { CookieConsentBar } from './components/CookieConsentBar';

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem('nabori_lang');
      return saved === 'en' ? 'en' : 'es';
    } catch {
      return 'es';
    }
  });

  const [pricingTab, setPricingTab] = useState<'rates' | 'specialized'>('rates');
  const [openLegalDoc, setOpenLegalDoc] = useState<LegalDocId | null>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem('nabori_lang', lang);
    } catch {
      // Ignore storage failures
    }
  }, [lang]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && openLegalDoc) {
        setOpenLegalDoc(null);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [openLegalDoc]);

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-slate-900">
      <AnnouncementBar lang={lang} />
      <Navbar lang={lang} onOpenLegal={(doc) => setOpenLegalDoc(doc)} />

      <main>
        <HeroSection lang={lang} onChangeLang={setLang} />

        <ServicesAndFinder
          lang={lang}
          onSelectPricingTab={(tab) => setPricingTab(tab)}
        />

        <CdanInteractive lang={lang} />

        <PricingSection
          lang={lang}
          activeTab={pricingTab}
          onChangeTab={setPricingTab}
          onOpenLegal={(doc) => setOpenLegalDoc(doc)}
        />

        <FounderAndProof lang={lang} />
      </main>

      <Footer lang={lang} onOpenLegal={(doc) => setOpenLegalDoc(doc)} />

      <LegalModal
        openDoc={openLegalDoc}
        lang={lang}
        onSelectDoc={(doc) => setOpenLegalDoc(doc)}
        onClose={() => setOpenLegalDoc(null)}
      />

      <CookieConsentBar
        lang={lang}
        onOpenPrivacy={() => setOpenLegalDoc('privacy')}
      />
    </div>
  );
}

export default App;
