import { createElement, useEffect, useState } from 'react';
import { ArrowUpRight, Check, CreditCard, Smartphone, X } from 'lucide-react';
import {
  BRAND,
  Language,
  MONTHLY_PLANS,
  SPECIALIZED_SERVICES,
} from '../data/naboriData';

interface PricingSectionProps {
  lang: Language;
  activeTab: 'monthly' | 'specialized' | 'stripe-table';
  onChangeTab: (tab: 'monthly' | 'specialized' | 'stripe-table') => void;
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
  const [athModalOpen, setAthModalOpen] = useState(false);
  const [athImgError, setAthImgError] = useState(false);

  // Dynamically load Stripe Pricing Table script only when needed
  useEffect(() => {
    if (activeTab !== 'stripe-table') return;
    const existing = document.querySelector(
      'script[src="https://js.stripe.com/v3/pricing-table.js"]'
    );
    if (!existing) {
      const script = document.createElement('script');
      script.src = 'https://js.stripe.com/v3/pricing-table.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, [activeTab]);

  return (
    <section id="precios" className="border-b border-slate-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0F2347] [text-wrap:balance]">
              {lang === 'es'
                ? 'Planes transparentes y sesiones especializadas'
                : 'Transparent plans and specialized sessions'}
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
              aria-selected={activeTab === 'monthly'}
              onClick={() => onChangeTab('monthly')}
              className={`min-h-[38px] cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                activeTab === 'monthly'
                  ? 'bg-white text-[#0F2347] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lang === 'es' ? 'Planes Mensuales' : 'Monthly Plans'}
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
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'stripe-table'}
              onClick={() => onChangeTab('stripe-table')}
              className={`min-h-[38px] cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                activeTab === 'stripe-table'
                  ? 'bg-white text-[#0F2347] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lang === 'es' ? 'Tabla Stripe' : 'Stripe Table'}
            </button>
          </div>
        </div>

        {/* View 1: Monthly Plans */}
        {activeTab === 'monthly' && (
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {MONTHLY_PLANS.map((plan) => (
              <div
                key={plan.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 sm:p-8 ${
                  plan.highlighted
                    ? 'border-[#254EDB] bg-[#FAFBFD]'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-[#0F2347]">
                      {plan.name}
                    </h3>
                    <span className="text-xs font-semibold text-[#254EDB]">
                      {plan.tagline[lang]}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {plan.idealFor[lang]}
                  </p>

                  <div className="my-6 border-t border-slate-200/80" />

                  <ul className="space-y-3">
                    {plan.features[lang].map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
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
                    className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-150 ${
                      plan.highlighted
                        ? 'bg-[#254EDB] text-white hover:bg-[#1D3FB8]'
                        : 'bg-[#0F2347] text-white hover:bg-[#1E3A6E]'
                    }`}
                  >
                    <CreditCard className="h-4 w-4 shrink-0" />
                    {lang === 'es' ? 'Continuar con Stripe' : 'Continue with Stripe'}
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* View 2: Specialized Individual Services & Packages */}
        {activeTab === 'specialized' && (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {SPECIALIZED_SERVICES.map((svc) => {
              const selectedIdx = selectedOptions[svc.id] ?? 0;
              const activeOption = svc.options[selectedIdx] ?? svc.options[0];

              return (
                <div
                  key={svc.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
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

        {/* View 3: Embedded Stripe Official Pricing Table */}
        {activeTab === 'stripe-table' && (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-[#FAFBFD] p-4 sm:p-6">
            {createElement('stripe-pricing-table', {
              'pricing-table-id': BRAND.stripePricingTableId,
              'publishable-key': BRAND.stripePublishableKey,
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
