import { useState } from 'react';
import { ArrowUpRight, Check, CreditCard, Smartphone, Sparkles, X } from 'lucide-react';
import {
  BRAND,
  Language,
  RATE_PLANS,
  SPECIALIZED_SERVICES,
} from '../data/naboriData';

interface PricingSectionProps {
  lang: Language;
  activeTab: 'rates' | 'specialized';
  onChangeTab: (tab: 'rates' | 'specialized') => void;
  onOpenLegal: (doc: 'refunds') => void;
}

export function PricingSection({
  lang,
  activeTab,
  onChangeTab,
  onOpenLegal,
}: PricingSectionProps) {
  const [selectedOptions, setSelectedOptions] = useState<Record<string, number>>({
    'edu-therapy': 0,
    'speech-therapy': 0,
    'speech-eval': 0,
    'college-board-prep': 0,
  });
  const [activeCardId, setActiveCardId] = useState<string | null>(null);
  const [athModalOpen, setAthModalOpen] = useState(false);
  const [athImgError, setAthImgError] = useState(false);

  return (
    <section id="precios" className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F2347] [text-wrap:balance]">
              {lang === 'es'
                ? 'Tarifas y sesiones especializadas'
                : 'Rates and specialized sessions'}
            </h2>
            <p className="mt-2.5 text-base text-slate-600">
              {lang === 'es'
                ? 'Paga con tarjeta, Apple Pay o Google Pay vía Stripe Checkout, o coordina tu pago local en Puerto Rico por ATH Móvil.'
                : 'Pay securely by card, Apple Pay, or Google Pay via Stripe Checkout, or pay locally in Puerto Rico via ATH Móvil.'}
            </p>
          </div>

          {/* Segmented Tab Switcher */}
          <div
            role="tablist"
            aria-label={lang === 'es' ? 'Categorías de precios' : 'Pricing categories'}
            className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1 w-fit"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'rates'}
              onClick={() => onChangeTab('rates')}
              className={`min-h-[38px] cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                activeTab === 'rates'
                  ? 'bg-white text-[#0F2347] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lang === 'es' ? 'Tarifas' : 'Rates'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'specialized'}
              onClick={() => onChangeTab('specialized')}
              className={`min-h-[38px] cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                activeTab === 'specialized'
                  ? 'bg-white text-[#0F2347] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lang === 'es' ? 'Sesiones y Evaluaciones' : 'Sessions & Assessments'}
            </button>
          </div>
        </div>

        {/* View 1: Custom Rate Cards matching the exact live Stripe Pricing Table */}
        {activeTab === 'rates' && (
          <div className="mt-10 grid gap-6 md:grid-cols-2 md:items-stretch">
            {RATE_PLANS.map((plan) => {
              const isSelected = activeCardId === plan.id;

              if (plan.highlighted) {
                return (
                  <div
                    key={plan.id}
                    onClick={() => setActiveCardId(plan.id)}
                    onMouseEnter={() => setActiveCardId(plan.id)}
                    onMouseLeave={() => setActiveCardId(null)}
                    className={`group relative flex flex-col justify-between rounded-2xl border-2 p-6 sm:p-8 text-white transition-all duration-200 cursor-pointer hover:-translate-y-0.5 active:scale-[0.99] ${
                      isSelected
                        ? 'border-[#38F9D7] bg-[#0F2A56] shadow-[0_0_30px_rgba(0,240,255,0.68),0_0_10px_rgba(56,249,215,0.9)]'
                        : 'border-[#00F0FF] bg-[#0B1B38] shadow-[0_0_20px_rgba(0,240,255,0.45),0_0_5px_rgba(0,240,255,0.85)] hover:border-[#38F9D7] hover:bg-[#0F2A56] hover:shadow-[0_0_30px_rgba(0,240,255,0.68),0_0_10px_rgba(56,249,215,0.9)] active:border-[#38F9D7] active:bg-[#0F2A56]'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-2xl font-bold text-white">
                          {plan.name[lang]}
                        </h3>
                        {plan.badge && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-[#00F0FF] uppercase transition-colors duration-200 group-hover:text-[#38F9D7]">
                            <Sparkles className="h-3.5 w-3.5 shrink-0" />
                            {plan.badge[lang]}
                          </span>
                        )}
                      </div>

                      <div className="mt-4 flex flex-wrap items-baseline gap-2">
                        <span className="font-display text-4xl font-extrabold tracking-tight text-white tabular-nums">
                          {plan.price}
                        </span>
                        <span className="font-mono text-sm font-medium text-[#7CFEE5]">
                          {plan.priceUnit[lang]}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-[#00F0FF]">
                        {plan.priceNote[lang]}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-slate-200">
                        {plan.description[lang]}
                      </p>

                      <div className="my-6 border-t border-white/15" />

                      <ul className="space-y-2.5">
                        {plan.features[lang].map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2.5 text-sm leading-snug text-slate-100"
                          >
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38F9D7]" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8">
                      <a
                        href={plan.stripeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#00F0FF] px-5 py-2.5 text-sm font-bold text-[#0B1B38] whitespace-nowrap transition-colors duration-200 hover:bg-[#38F9D7] active:bg-[#7CFEE5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38F9D7]"
                      >
                        <CreditCard className="h-4 w-4 shrink-0" />
                        {plan.ctaLabel[lang]}
                      </a>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={plan.id}
                  onClick={() => setActiveCardId(plan.id)}
                  onMouseEnter={() => setActiveCardId(plan.id)}
                  onMouseLeave={() => setActiveCardId(null)}
                  className={`group flex flex-col justify-between rounded-2xl border-2 p-6 sm:p-8 transition-all duration-200 cursor-pointer hover:-translate-y-0.5 active:scale-[0.99] ${
                    isSelected
                      ? 'border-[#254EDB] bg-[#EEF4FF] shadow-md'
                      : 'border-slate-200 bg-white hover:border-[#254EDB] hover:bg-[#EEF4FF] hover:shadow-md active:border-[#254EDB] active:bg-[#E0ECFF]'
                  }`}
                >
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#0F2347]">
                      {plan.name[lang]}
                    </h3>

                    <div className="mt-4 flex flex-wrap items-baseline gap-2">
                      <span className="font-display text-4xl font-extrabold tracking-tight text-[#0F2347] tabular-nums">
                        {plan.price}
                      </span>
                      <span className="font-mono text-sm font-medium text-slate-600">
                        {plan.priceUnit[lang]}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-semibold text-[#254EDB]">
                      {plan.priceNote[lang]}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-slate-600">
                      {plan.description[lang]}
                    </p>

                    <div className="my-6 border-t border-slate-200/80" />

                    <ul className="space-y-2.5">
                      {plan.features[lang].map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm leading-snug text-slate-700"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8">
                    <a
                      href={plan.stripeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className={`inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#254EDB] ${
                        isSelected
                          ? 'bg-[#254EDB]'
                          : 'bg-[#0F2347] group-hover:bg-[#254EDB] active:bg-[#1D3FB8]'
                      }`}
                    >
                      <CreditCard className="h-4 w-4 shrink-0" />
                      {plan.ctaLabel[lang]}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* View 2: Specialized Individual Services & Packages */}
        {activeTab === 'specialized' && (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {SPECIALIZED_SERVICES.map((svc) => {
              const selectedIdx = selectedOptions[svc.id] ?? 0;
              const activeOption = svc.options[selectedIdx] ?? svc.options[0];

              const isSelected = activeCardId === svc.id;

              return (
                <div
                  key={svc.id}
                  onClick={() => setActiveCardId(svc.id)}
                  onMouseEnter={() => setActiveCardId(svc.id)}
                  onMouseLeave={() => setActiveCardId(null)}
                  className={`flex flex-col justify-between rounded-2xl border-2 p-6 sm:p-8 transition-all duration-200 cursor-pointer hover:-translate-y-0.5 active:scale-[0.99] ${
                    isSelected
                      ? 'border-[#254EDB] bg-[#EEF4FF] shadow-md'
                      : 'border-slate-200 bg-white hover:border-[#254EDB] hover:bg-[#EEF4FF] hover:shadow-md active:border-[#254EDB] active:bg-[#E0ECFF]'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-100 pb-4">
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#0F2347]">
                          {svc.title[lang]}
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {svc.subtitle[lang]}
                        </p>
                      </div>
                      <span className="font-mono text-lg font-semibold text-[#0F2347] tabular-nums">
                        {svc.priceSummary}
                      </span>
                    </div>

                    <ul className="mt-5 space-y-2.5">
                      {svc.bullets[lang].map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm text-slate-700"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {svc.options.length > 1 && (
                      <div className="mt-5">
                        <label
                          htmlFor={`select-${svc.id}`}
                          className="mb-1.5 block text-xs font-semibold text-slate-600"
                        >
                          {lang === 'es' ? 'Selecciona duración o paquete' : 'Select duration or package'}
                        </label>
                        <select
                          id={`select-${svc.id}`}
                          value={selectedIdx}
                          onChange={(e) =>
                            setSelectedOptions((prev) => ({
                              ...prev,
                              [svc.id]: Number(e.target.value),
                            }))
                          }
                          className="min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-[#254EDB] focus:outline-none"
                        >
                          {svc.options.map((opt, idx) => (
                            <option key={opt.stripeUrl} value={idx}>
                              {opt.label[lang]} ({opt.price})
                            </option>
                          ))}
                        </select>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <p className="mb-3 text-xs text-slate-500">{svc.modality[lang]}</p>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={activeOption.stripeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#0F2347] px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors duration-150 hover:bg-[#1E3A6E]"
                      >
                        <CreditCard className="h-4 w-4 shrink-0" />
                        {lang === 'es' ? 'Pagar con Stripe' : 'Pay with Stripe'}
                      </a>

                      {svc.secondaryBookingUrl && (
                        <a
                          href={svc.secondaryBookingUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#0F2347] whitespace-nowrap hover:bg-slate-50"
                        >
                          {lang === 'es' ? 'Formulario' : 'Intake Form'}
                          <ArrowUpRight className="h-4 w-4 shrink-0" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Unified ATH Móvil Bar for Puerto Rico */}
        <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-200 bg-[#FAFBFD] p-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-4">
            {!athImgError ? (
              <img
                src="/images/athMovil.png"
                alt="ATH Móvil"
                referrerPolicy="no-referrer"
                onError={() => setAthImgError(true)}
                className="h-10 w-auto shrink-0 object-contain"
              />
            ) : (
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white">
                <Smartphone className="h-5 w-5 text-[#0F2347]" />
              </div>
            )}
            <div>
              <h3 className="font-display text-base font-bold text-[#0F2347]">
                {lang === 'es'
                  ? '¿Prefieres pagar con ATH Móvil en Puerto Rico?'
                  : 'Prefer paying with ATH Móvil in Puerto Rico?'}
              </h3>
              <p className="mt-0.5 text-sm text-slate-600">
                {lang === 'es' ? (
                  <>
                    Envía o coordina tu pago al{' '}
                    <span className="font-mono font-semibold text-[#0F2347] tabular-nums">
                      {BRAND.athMovilNumber}
                    </span>{' '}
                    y confirma tu horario sin cargos adicionales.
                  </>
                ) : (
                  <>
                    Send or coordinate your payment to{' '}
                    <span className="font-mono font-semibold text-[#0F2347] tabular-nums">
                      {BRAND.athMovilNumber}
                    </span>{' '}
                    and confirm your schedule directly.
                  </>
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setAthModalOpen(true)}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#0F2347] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-400 hover:bg-slate-50"
          >
            <Smartphone className="h-4 w-4 shrink-0" />
            {lang === 'es' ? 'Pagar con ATH Móvil' : 'Pay via ATH Móvil'}
          </button>
        </div>

        {/* Refund / Cancellation Policy Reminder */}
        <p className="mt-5 text-xs text-slate-500">
          {lang === 'es'
            ? 'Todas las transacciones con tarjeta son procesadas directamente por Stripe. Antes de contratar, puedes revisar nuestra '
            : 'All card transactions are processed directly by Stripe. Before checkout, please review our '}
          <button
            type="button"
            onClick={() => onOpenLegal('refunds')}
            className="cursor-pointer font-semibold text-[#254EDB] hover:underline"
          >
            {lang === 'es'
              ? 'Política de Cancelación, Reagendamiento y Reembolsos'
              : 'Cancellation, Rescheduling & Refund Policy'}
          </button>
          .
        </p>
      </div>

      {/* ATH Móvil Coordination Modal */}
      {athModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ath-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={() => setAthModalOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 id="ath-modal-title" className="font-display text-xl font-bold text-[#0F2347]">
                  {lang === 'es' ? 'Pago con ATH Móvil' : 'ATH Móvil Payment'}
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  {lang === 'es'
                    ? 'Coordinación directa para familias en Puerto Rico'
                    : 'Direct coordination for families in Puerto Rico'}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setAthModalOpen(false)}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-4 rounded-xl border border-slate-200 bg-[#FAFBFD] p-4 text-sm text-slate-700">
              <p>
                <span className="font-semibold text-[#0F2347]">1.</span>{' '}
                {lang === 'es'
                  ? 'Abre el formulario oficial de servicio para seleccionar tu plan, o realiza la transferencia desde tu app ATH Móvil al número:'
                  : 'Open the official service selection form, or transfer from your ATH Móvil app to:'}
              </p>
              <p className="font-mono text-lg font-bold text-[#0F2347] tabular-nums">
                {BRAND.athMovilNumber}
              </p>
              <p>
                <span className="font-semibold text-[#0F2347]">2.</span>{' '}
                {lang === 'es'
                  ? 'Incluye el nombre completo del estudiante en el mensaje y envía confirmación por WhatsApp para asignar tu horario.'
                  : 'Include the student’s full name in the note and send confirmation via WhatsApp to schedule your sessions.'}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={BRAND.athFormsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#0F2347] px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap hover:bg-[#1E3A6E]"
              >
                {lang === 'es' ? 'Abrir Formulario ATH Móvil' : 'Open ATH Móvil Form'}
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
              <a
                href={BRAND.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-[#0F2347] whitespace-nowrap hover:bg-slate-50"
              >
                {lang === 'es' ? 'Confirmar por WhatsApp' : 'Confirm via WhatsApp'}
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
