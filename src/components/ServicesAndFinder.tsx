import { useMemo, useState } from 'react';
import { ArrowUpRight, Check, Compass } from 'lucide-react';
import { BRAND, Language, SERVICE_PILLARS } from '../data/naboriData';

interface ServicesAndFinderProps {
  lang: Language;
  onSelectPricingTab: (tab: 'monthly' | 'specialized') => void;
}

type GradeStage = 'k5' | '6_8' | '9_12' | 'uni';
type GoalType = 'grades' | 'college' | 'homeschool' | 'therapy';

export function ServicesAndFinder({ lang, onSelectPricingTab }: ServicesAndFinderProps) {
  const [grade, setGrade] = useState<GradeStage>('9_12');
  const [goal, setGoal] = useState<GoalType>('college');

  const recommendation = useMemo(() => {
    if (goal === 'therapy') {
      return {
        title:
          lang === 'es'
            ? 'Evaluación Inicial + Terapia Educativa o del Habla'
            : 'Initial Assessment + Educational or Speech Therapy',
        detail:
          lang === 'es'
            ? 'Recomendamos iniciar con una Evaluación del Habla (60 min, $80) o una sesión individual de Terapia Educativa (45 min, $32) con plan personalizado.'
            : 'We recommend starting with a Speech Evaluation (60 min, $80) or an individual Educational Therapy session (45 min, $32) with a tailored plan.',
        ctaText: lang === 'es' ? 'Ver tarifas de terapia' : 'View therapy rates',
        action: () => {
          onSelectPricingTab('specialized');
          document.getElementById('precios')?.scrollIntoView({ behavior: 'smooth' });
        },
      };
    }

    if (goal === 'college' || grade === '9_12') {
      return {
        title:
          lang === 'es'
            ? 'Repaso 1 a 1 College Board (PAA) / SAT + CDAN'
            : '1-on-1 College Board (PAA) / SAT Prep + CDAN',
        detail:
          lang === 'es'
            ? 'Combina paquetes de 4, 8 o 10 sesiones individuales con práctica adaptativa en CDAN según el diagnóstico por destreza.'
            : 'Combine 4, 8, or 10 individual coaching sessions with adaptive practice inside CDAN based on skill diagnostics.',
        ctaText: lang === 'es' ? 'Ver paquetes PAA / SAT' : 'View PAA / SAT packages',
        action: () => {
          onSelectPricingTab('specialized');
          document.getElementById('precios')?.scrollIntoView({ behavior: 'smooth' });
        },
      };
    }

    if (goal === 'homeschool') {
      return {
        title:
          lang === 'es'
            ? 'Programa de Homeschooling Estructurado (Plan AVANZA)'
            : 'Structured Homeschooling Program (AVANZA Plan)',
        detail:
          lang === 'es'
            ? 'Acompañamiento curricular bilingüe con Hojas de Progreso mensuales y supervisión académica continua para familias.'
            : 'Bilingual curricular oversight with monthly Progress Sheets and continuous academic supervision for families.',
        ctaText: lang === 'es' ? 'Ver planes mensuales' : 'View monthly plans',
        action: () => {
          onSelectPricingTab('monthly');
          document.getElementById('precios')?.scrollIntoView({ behavior: 'smooth' });
        },
      };
    }

    return {
      title:
        lang === 'es'
          ? 'Plan NEXO — Tutorías Académicas 1 a 1'
          : 'NEXO Plan — 1-on-1 Academic Tutoring',
      detail:
        lang === 'es'
          ? 'Refuerzo semanal en vivo para cerrar brechas en Matemáticas, Español, Inglés o Ciencias, con informe mensual de progreso.'
          : 'Weekly live instruction to close gaps in Math, Spanish, English, or Science, including a monthly parent progress report.',
      ctaText: lang === 'es' ? 'Explorar Plan NEXO' : 'Explore NEXO Plan',
      action: () => {
        onSelectPricingTab('monthly');
        document.getElementById('precios')?.scrollIntoView({ behavior: 'smooth' });
      },
    };
  }, [goal, grade, lang, onSelectPricingTab]);

  const gradeOptions: { id: GradeStage; label: Record<Language, string> }[] = [
    { id: 'k5', label: { es: 'K–5to', en: 'K–5th' } },
    { id: '6_8', label: { es: '6to–8vo', en: '6th–8th' } },
    { id: '9_12', label: { es: '9no–12mo', en: '9th–12th' } },
    { id: 'uni', label: { es: 'Universidad', en: 'University' } },
  ];

  const goalOptions: { id: GoalType; label: Record<Language, string> }[] = [
    { id: 'grades', label: { es: 'Refuerzo académico', en: 'Subject mastery' } },
    { id: 'college', label: { es: 'College Board / SAT', en: 'College Board / SAT' } },
    { id: 'homeschool', label: { es: 'Homeschooling', en: 'Homeschooling' } },
    { id: 'therapy', label: { es: 'Terapia educativa / habla', en: 'Edu / speech therapy' } },
  ];

  return (
    <section id="servicios" className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Guided Pathway Finder */}
        <div className="mb-16 rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 sm:p-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#254EDB]">
                <Compass className="h-4 w-4 shrink-0" />
                <span>
                  {lang === 'es'
                    ? 'Selector guiado de servicio'
                    : 'Guided program matcher'}
                </span>
              </div>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F2347] [text-wrap:balance]">
                {lang === 'es'
                  ? 'Encuentra el acompañamiento adecuado en 15 segundos'
                  : 'Find the right academic path in 15 seconds'}
              </h2>

              <div className="mt-5 space-y-4">
                <div>
                  <p className="mb-2 text-xs font-semibold text-slate-600">
                    {lang === 'es' ? '1. Etapa del estudiante' : '1. Student grade stage'}
                  </p>
                  <div className="flex flex-wrap gap-1.5 rounded-lg bg-slate-200/70 p-1 w-fit">
                    {gradeOptions.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setGrade(opt.id)}
                        className={`min-h-[36px] cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                          grade === opt.id
                            ? 'bg-white text-[#0F2347] shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {opt.label[lang]}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-semibold text-slate-600">
                    {lang === 'es' ? '2. Meta principal' : '2. Primary goal'}
                  </p>
                  <div className="flex flex-wrap gap-1.5 rounded-lg bg-slate-200/70 p-1 w-fit">
                    {goalOptions.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setGoal(opt.id)}
                        className={`min-h-[36px] cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                          goal === opt.id
                            ? 'bg-white text-[#0F2347] shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {opt.label[lang]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5">
              <p className="text-xs font-medium text-slate-500">
                {lang === 'es' ? 'Ruta recomendada' : 'Recommended match'}
              </p>
              <h3 className="mt-1.5 font-display text-lg font-bold text-[#0F2347]">
                {recommendation.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {recommendation.detail}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={recommendation.action}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#0F2347] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1E3A6E]"
                >
                  {recommendation.ctaText}
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </button>
                <a
                  href={BRAND.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center text-sm font-semibold text-[#254EDB] whitespace-nowrap shrink-0 hover:underline"
                >
                  {lang === 'es' ? 'O agendar orientación gratis' : 'Or book free consultation'}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Core Educational Pillars */}
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F2347] [text-wrap:balance]">
            {lang === 'es'
              ? 'Cuatro líneas especializadas bajo una misma dirección clínica y académica'
              : 'Four specialized pathways under unified academic and clinical oversight'}
          </h2>
          <p className="mt-3 text-base text-slate-600">
            {lang === 'es'
              ? 'Todos los servicios parten de una evaluación inicial gratuita para diseñar metas medibles.'
              : 'Every program begins with a complimentary diagnostic session to establish measurable milestones.'}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {SERVICE_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
            >
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-slate-100 pb-4">
                  <span className="font-mono text-sm font-semibold text-[#254EDB] tabular-nums">
                    {pillar.index}
                  </span>
                  <span className="text-xs font-medium text-slate-500">
                    {pillar.audience[lang]}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-[#0F2347]">
                  {pillar.title[lang]}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {pillar.summary[lang]}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {pillar.outcomes[lang].map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                <span className="text-xs font-medium text-slate-500">
                  {pillar.modality[lang]}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    if (pillar.targetSection === 'cdan') {
                      document.getElementById('cdan')?.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      onSelectPricingTab(pillar.id === 'therapy' ? 'specialized' : 'monthly');
                      document.getElementById('precios')?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#254EDB] whitespace-nowrap shrink-0 hover:underline"
                >
                  {pillar.ctaLabel[lang]}
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
