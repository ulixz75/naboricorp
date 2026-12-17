import { useState } from 'react';
import { ArrowRight, CalendarCheck, ShieldCheck } from 'lucide-react';
import heroPhoto from '../assets/images/hero_tutoring_session_1797507429389.jpg';
import { BRAND, Language } from '../data/naboriData';

interface HeroSectionProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

export function HeroSection({ lang, onChangeLang }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  const metrics =
    lang === 'es'
      ? [
          { value: '20+ años', label: 'Dirección doctoral en Educación Especial' },
          { value: 'K–Universidad', label: 'Tutorías, PAA/SAT, Homeschool y Terapia' },
          { value: '1 a 1', label: 'En vivo online y presencial en Dorado, PR' },
          { value: '#352078', label: 'Registro Dept. Estado de Puerto Rico' },
        ]
      : [
          { value: '20+ years', label: 'Doctoral leadership in Special Education' },
          { value: 'K–University', label: 'Tutoring, PAA/SAT, Homeschool & Therapy' },
          { value: '1-on-1', label: 'Live online & in-person in Dorado, PR' },
          { value: '#352078', label: 'Puerto Rico Dept. of State Registry' },
        ];

  return (
    <section id="top" className="border-b border-slate-200/80 bg-[#FAFBFD] pt-6 pb-16 sm:pt-8 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Quiet utility bar below header: regional metadata + interactive ES/EN control */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/70 pb-4">
          <p className="text-xs font-medium text-slate-600">
            <span>Puerto Rico &amp; Online</span>
            <span aria-hidden="true" className="mx-2 text-slate-400">
              ·
            </span>
            <span>
              {lang === 'es'
                ? 'Corporación registrada Reg. #352078'
                : 'Registered Corporation Reg. #352078'}
            </span>
            <span aria-hidden="true" className="mx-2 text-slate-400">
              ·
            </span>
            <span>{lang === 'es' ? 'Desde 2021' : 'Est. 2021'}</span>
          </p>

          <div
            role="group"
            aria-label={lang === 'es' ? 'Selector de idioma' : 'Language selector'}
            className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1"
          >
            <button
              type="button"
              onClick={() => onChangeLang('es')}
              className={`min-h-[32px] cursor-pointer rounded-md px-3 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                lang === 'es'
                  ? 'bg-white text-[#0F2347] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Español
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`min-h-[32px] cursor-pointer rounded-md px-3 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                lang === 'en'
                  ? 'bg-white text-[#0F2347] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              English
            </button>
          </div>
        </div>

        {/* Main 2-column Hero Split */}
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <h1
              className="font-display font-bold tracking-tight text-[#0F2347] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.35rem)', lineHeight: 1.08 }}
            >
              {lang === 'es'
                ? 'Educación 1 a 1 diseñada para el potencial real de cada estudiante.'
                : '1-on-1 instruction built around each student’s real potential.'}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {lang === 'es'
                ? 'Tutorías académicas, preparación College Board (PAA) y SAT, homeschooling y terapia educativa y del habla en Puerto Rico y online, dirigidos por la Dra. Lilliam Vega Lassús.'
                : 'Personalized tutoring, College Board (PAA) & SAT prep, structured homeschooling, and educational & speech therapy in Puerto Rico and online, led by Dr. Lilliam Vega Lassús.'}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={BRAND.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#254EDB] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1D3FB8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#254EDB]"
              >
                <CalendarCheck className="h-4 w-4 shrink-0" />
                {lang === 'es' ? 'Agendar Evaluación Gratis' : 'Schedule Free Assessment'}
              </a>

              <a
                href="#precios"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0F2347] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#254EDB]"
              >
                {lang === 'es' ? 'Ver Planes y Tarifas' : 'View Plans & Pricing'}
                <ArrowRight className="h-4 w-4 shrink-0" />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                <ShieldCheck className="h-4 w-4 text-[#047857]" />
                {lang === 'es'
                  ? 'Evaluación inicial sin compromiso'
                  : 'Complimentary initial assessment'}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {lang === 'es'
                  ? 'Pagos seguros con Stripe y ATH Móvil'
                  : 'Secure checkout with Stripe & ATH Móvil'}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              {!imgError ? (
                <img
                  src={heroPhoto}
                  alt={
                    lang === 'es'
                      ? 'Estudiante trabajando en sesión educativa personalizada en escritorio iluminado'
                      : 'Student working attentively in a personalized tutoring session'
                  }
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-8 text-center">
                  <p className="font-display text-xl font-semibold text-[#0F2347]">NABORI Corp</p>
                  <p className="mt-2 text-sm text-slate-600">
                    {lang === 'es'
                      ? 'La diversidad transformando vidas'
                      : 'Diversity transforming lives'}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-width 4-column Credibility Strip */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-slate-200 bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.value} className="bg-white px-5 py-5">
              <p className="font-mono text-xl font-semibold tracking-tight text-[#0F2347] tabular-nums">
                {m.value}
              </p>
              <p className="mt-1 text-sm text-slate-600">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
