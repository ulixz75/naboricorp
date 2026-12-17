import { useState } from 'react';
import { ArrowUpRight, ExternalLink, ShieldCheck, Star } from 'lucide-react';
import founderPortrait from '../assets/images/founder_educator_portrait_1797507430682.jpg';
import { BRAND, Language, TESTIMONIALS } from '../data/naboriData';

interface FounderAndProofProps {
  lang: Language;
}

export function FounderAndProof({ lang }: FounderAndProofProps) {
  const [imgError, setImgError] = useState(false);

  const steps =
    lang === 'es'
      ? [
          {
            num: '01.',
            title: 'Evaluación diagnóstica gratis',
            body: 'Conversa con la Dra. Vega para identificar metas académicas o necesidades de terapia sin compromiso.',
          },
          {
            num: '02.',
            title: 'Plan 1 a 1 y horario flexible',
            body: 'Asignamos al especialista ideal y definimos la frecuencia semanal remota o presencial.',
          },
          {
            num: '03.',
            title: 'Pago seguro y seguimiento mensual',
            body: 'Activa tu plan con Stripe o ATH Móvil y recibe informes de progreso continuos.',
          },
        ]
      : [
          {
            num: '01.',
            title: 'Complimentary diagnostic',
            body: 'Meet with Dr. Vega to assess academic goals or therapy needs with zero obligation.',
          },
          {
            num: '02.',
            title: '1-on-1 plan & flexible schedule',
            body: 'We match the right specialist and set weekly remote or in-person sessions.',
          },
          {
            num: '03.',
            title: 'Secure checkout & monthly reports',
            body: 'Enroll via Stripe or ATH Móvil and track measurable progress month by month.',
          },
        ];

  return (
    <section id="nosotros" className="border-b border-slate-200/80 bg-[#FAFBFD] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* 3-Step Process Strip */}
        <div className="mb-16">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F2347] sm:text-3xl">
            {lang === 'es' ? 'Cómo comenzamos en 3 pasos' : 'How we start in 3 steps'}
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.num}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <span className="font-mono text-sm font-semibold text-[#254EDB] tabular-nums">
                  {step.num}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-[#0F2347]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Founder Leadership & Credentials */}
        <div className="grid items-stretch gap-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              {!imgError ? (
                <img
                  src={founderPortrait}
                  alt="Dra. Lilliam Vega Lassús, Fundadora de NABORI Corp"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center p-6 text-center">
                  <p className="font-display text-lg font-bold text-[#0F2347]">
                    Dra. Lilliam Vega Lassús
                  </p>
                  <p className="mt-1 text-sm text-slate-600">PhD Educación Especial</p>
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-semibold text-[#254EDB]">
              {lang === 'es' ? 'Dirección Académica y Clínica' : 'Academic & Clinical Leadership'}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F2347]">
              Dra. Lilliam Vega Lassús
            </h2>
            <p className="mt-2 text-sm font-medium text-slate-500">
              {lang === 'es'
                ? 'Doctorado en Educación Especial · 20+ años de trayectoria · PR, EE. UU., Brasil y España'
                : 'PhD in Special Education · 20+ years experience · PR, US, Brazil & Spain'}
            </p>

            <p className="mt-5 text-base leading-relaxed text-slate-600">
              {lang === 'es'
                ? 'Fundada en 2021 en Dorado, Puerto Rico, NABORI Corp une rigor pedagógico, empatía y relaciones saludables para que cada estudiante —desde kindergarten hasta universidad— alcance su máximo potencial académico, emocional y comunicativo.'
                : 'Founded in 2021 in Dorado, Puerto Rico, NABORI Corp brings together pedagogical rigor, empathy, and healthy mentorship so every student—from kindergarten through university—reaches their full academic and communicative potential.'}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-[#FAFBFD] px-4 py-3 text-sm text-slate-700">
              <ShieldCheck className="h-5 w-5 shrink-0 text-[#047857]" />
              <span>
                {lang === 'es'
                  ? 'Corporación registrada en el Departamento de Estado de Puerto Rico · Núm. '
                  : 'Registered in the Puerto Rico Department of State · Reg. '}
                <strong className="font-mono text-[#0F2347] tabular-nums">
                  #{BRAND.regNumber}
                </strong>
              </span>
              <a
                href={BRAND.regUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#254EDB] hover:underline"
              >
                {lang === 'es' ? 'Verificar registro' : 'Verify registry'}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={BRAND.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0F2347] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#1E3A6E]"
              >
                {lang === 'es' ? 'Reservar con la Dra. Vega' : 'Book with Dr. Vega'}
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0F2347] whitespace-nowrap hover:bg-slate-50"
              >
                WhatsApp (727-426-4414)
              </a>
            </div>
          </div>
        </div>

        {/* Family Outcomes & Reviews */}
        <div className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#0F2347]">
                {lang === 'es' ? 'Lo que reportan las familias' : 'What families experience'}
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                {lang === 'es'
                  ? 'Resultados acompañados por seguimiento mensual transparente.'
                  : 'Outcomes supported by transparent monthly progress reporting.'}
              </p>
            </div>
            <a
              href={BRAND.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0F2347] whitespace-nowrap hover:bg-slate-50"
            >
              <Star className="h-4 w-4 text-amber-500" />
              {lang === 'es' ? 'Ver o dejar reseña en Google' : 'Read or leave a Google Review'}
            </a>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <p className="text-xs font-semibold text-[#254EDB]">
                    {item.program[lang]}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">
                    “{item.quote[lang]}”
                  </p>
                </div>

                <footer className="mt-6 border-t border-slate-100 pt-4">
                  <p className="font-display text-sm font-bold text-[#0F2347]">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.role[lang]}</p>
                  <p className="mt-1.5 text-xs font-medium text-[#047857]">
                    {item.outcome[lang]}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
