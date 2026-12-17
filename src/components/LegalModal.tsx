import { X } from 'lucide-react';
import { BRAND, Language, LegalDocId } from '../data/naboriData';

interface LegalModalProps {
  openDoc: LegalDocId | null;
  lang: Language;
  onSelectDoc: (doc: LegalDocId) => void;
  onClose: () => void;
}

export function LegalModal({
  openDoc,
  lang,
  onSelectDoc,
  onClose,
}: LegalModalProps) {
  if (!openDoc) return null;

  const tabs: { id: LegalDocId; label: Record<Language, string> }[] = [
    { id: 'privacy', label: { es: 'Privacidad (COPPA/FERPA)', en: 'Privacy (COPPA/FERPA)' } },
    { id: 'terms', label: { es: 'Términos de Servicio', en: 'Terms of Service' } },
    { id: 'refunds', label: { es: 'Cancelación y Reembolsos', en: 'Cancellations & Refunds' } },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="legal-modal-title" className="font-display text-lg font-bold text-[#0F2347]">
              {lang === 'es' ? 'Marco Legal y Cumplimiento' : 'Legal & Compliance Center'}
            </h2>
            <p className="text-xs text-slate-500">
              NABORI Corp · Reg. Estado PR #{BRAND.regNumber} · {BRAND.address}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Document Switcher */}
        <div className="border-b border-slate-200 bg-[#FAFBFD] px-6 py-3">
          <div className="flex flex-wrap gap-1.5">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectDoc(tab.id)}
                className={`min-h-[36px] cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                  openDoc === tab.id
                    ? 'bg-[#0F2347] text-white'
                    : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900'
                }`}
              >
                {tab.label[lang]}
              </button>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto px-6 py-6 text-sm leading-relaxed text-slate-700 space-y-5">
          {openDoc === 'privacy' && (
            <>
              <p className="text-xs text-slate-500">
                {lang === 'es'
                  ? 'Última actualización: diciembre de 2026 · Vigente para Puerto Rico y EE. UU.'
                  : 'Last updated: December 2026 · Applicable to Puerto Rico & United States'}
              </p>

              <section className="space-y-2">
                <h3 className="font-display text-base font-bold text-[#0F2347]">
                  {lang === 'es'
                    ? '1. Responsable y Alcance'
                    : '1. Controller & Scope'}
                </h3>
                <p>
                  {lang === 'es'
                    ? `NABORI Corp (Reg. Dept. Estado PR #${BRAND.regNumber}, ${BRAND.address}) protege la privacidad de familias, estudiantes y tutores legales que utilizan nuestros servicios educativos y terapéuticos presenciales, remotos y digitales.`
                    : `NABORI Corp (PR Dept. of State Reg. #${BRAND.regNumber}, ${BRAND.address}) protects the privacy of families, students, and legal guardians using our remote, in-person, and digital educational and therapy services.`}
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display text-base font-bold text-[#0F2347]">
                  {lang === 'es'
                    ? '2. Protección de Menores (COPPA y FERPA)'
                    : '2. Children’s Privacy (COPPA & FERPA Alignment)'}
                </h3>
                <p>
                  {lang === 'es'
                    ? 'Nuestros programas abarcan estudiantes desde Kindergarten hasta Universidad. Sin embargo, toda contratación, autorización de servicios, creación de cuentas y procesamiento de pagos debe ser realizada exclusivamente por un padre, madre o tutor legal mayor de 18 años. Para estudiantes menores de 13 años (COPPA), requerimos consentimiento parental verificable antes de recopilar datos de progreso o evaluaciones. Los informes académicos y Hojas de Progreso se manejan bajo principios de confidencialidad educativa equivalentes a FERPA y nunca se venden ni se utilizan para publicidad dirigida.'
                    : 'While our educational programs serve students from Kindergarten through University, all enrollment, service authorization, account setup, and payments must be completed exclusively by a parent or legal guardian aged 18 or older. For students under 13 (COPPA), verifiable parental consent is required prior to collecting progress or assessment data. Academic records and Progress Sheets follow FERPA-aligned confidentiality standards and are never sold or used for targeted advertising.'}
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display text-base font-bold text-[#0F2347]">
                  {lang === 'es'
                    ? '3. Confidencialidad en Terapia Educativa y del Habla'
                    : '3. Clinical & Speech-Language Confidentiality'}
                </h3>
                <p>
                  {lang === 'es'
                    ? 'Los informes diagnósticos, evaluaciones del habla y lenguaje y planes terapéuticos se tratan como información sensible de uso estrictamente clínico-educativo entre el especialista asignado y los padres o tutores autorizados.'
                    : 'Diagnostic reports, speech-language evaluations, and intervention plans are treated as confidential records shared strictly between the assigned licensed specialist and authorized parents or guardians.'}
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display text-base font-bold text-[#0F2347]">
                  {lang === 'es'
                    ? '4. Proveedores de Pago y Tecnología (Subprocesadores)'
                    : '4. Payment & Technology Providers'}
                </h3>
                <p>
                  {lang === 'es'
                    ? 'Los pagos con tarjeta son procesados directamente por Stripe (NABORI Corp no almacena números completos de tarjeta). Para coordinación local en Puerto Rico se ofrece ATH Móvil, y para agenda y formularios utilizamos Vercel, Setmore y Jotform bajo sus respectivas políticas de seguridad. Las herramientas de analítica opcionales solo se activan si el usuario otorga consentimiento.'
                    : 'Card payments are processed directly by Stripe (NABORI Corp never stores full card numbers). Local payments in Puerto Rico may use ATH Móvil, and scheduling/intake tools operate via Vercel, Setmore, and Jotform. Optional analytics remain disabled unless user consent is granted.'}
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display text-base font-bold text-[#0F2347]">
                  {lang === 'es' ? '5. Derechos de Acceso y Eliminación' : '5. Access & Deletion Rights'}
                </h3>
                <p>
                  {lang === 'es'
                    ? `Los padres o tutores pueden solicitar acceso, corrección o eliminación de registros escribiendo a ${BRAND.email} o llamando al ${BRAND.phones[0]}.`
                    : `Parents or guardians may request access, correction, or deletion of records at any time by emailing ${BRAND.email} or calling ${BRAND.phones[0]}.`}
                </p>
              </section>
            </>
          )}

          {openDoc === 'terms' && (
            <>
              <p className="text-xs text-slate-500">
                {lang === 'es'
                  ? 'Última actualización: diciembre de 2026 · Ley aplicable: Estado Libre Asociado de Puerto Rico'
                  : 'Last updated: December 2026 · Governing law: Commonwealth of Puerto Rico'}
              </p>

              <section className="space-y-2">
                <h3 className="font-display text-base font-bold text-[#0F2347]">
                  {lang === 'es' ? '1. Naturaleza de los Servicios' : '1. Scope of Services'}
                </h3>
                <p>
                  {lang === 'es'
                    ? 'NABORI Corp presta servicios de tutoría académica, preparación para exámenes estandarizados (College Board PAA / SAT), acompañamiento de homeschooling, terapia educativa y evaluación/terapia del habla y lenguaje. La tutoría académica y preparación de exámenes no constituyen diagnóstico médico ni sustituyen evaluaciones escolares oficiales salvo en los servicios clínicos explícitamente contratados con especialista licenciado.'
                    : 'NABORI Corp provides academic tutoring, standardized test prep (College Board PAA / SAT), homeschooling guidance, educational therapy, and speech-language evaluation/therapy. Academic tutoring and test prep do not constitute medical diagnosis except where formal clinical evaluation is explicitly contracted with a licensed specialist.'}
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display text-base font-bold text-[#0F2347]">
                  {lang === 'es' ? '2. Contratación por Adultos Responsables' : '2. Contracting by Authorized Adults'}
                </h3>
                <p>
                  {lang === 'es'
                    ? 'Toda suscripción mensual, compra de paquete de sesiones o autorización de evaluación para menores de 18 años debe ser formalizada por su padre, madre o tutor legal.'
                    : 'All monthly subscriptions, session packages, or evaluation authorizations for students under age 18 must be executed by a parent or legal guardian.'}
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display text-base font-bold text-[#0F2347]">
                  {lang === 'es' ? '3. Uso de Plataformas (CDAN y Recursos)' : '3. Platform & Materials Use'}
                </h3>
                <p>
                  {lang === 'es'
                    ? 'El acceso a CDAN, guías de práctica y Hojas de Progreso es personal e intransferible para el estudiante inscrito. Queda prohibida la reproducción comercial o redistribución no autorizada.'
                    : 'Access to CDAN, practice materials, and Progress Sheets is strictly for the enrolled student. Commercial reproduction or unauthorized redistribution is prohibited.'}
                </p>
              </section>
            </>
          )}

          {openDoc === 'refunds' && (
            <>
              <p className="text-xs text-slate-500">
                {lang === 'es'
                  ? 'Última actualización: diciembre de 2026 · Transparencia Stripe & DACO PR'
                  : 'Last updated: December 2026 · Stripe & PR Consumer Transparency'}
              </p>

              <section className="space-y-2">
                <h3 className="font-display text-base font-bold text-[#0F2347]">
                  {lang === 'es' ? '1. Reagendamiento de Sesiones' : '1. Session Rescheduling'}
                </h3>
                <p>
                  {lang === 'es'
                    ? 'Las sesiones individuales de tutoría, terapia educativa, terapia del habla o evaluación pueden reagendarse sin penalidad notificando con al menos 24 horas de anticipación por WhatsApp o correo electrónico. Ausencias sin previo aviso de 24 horas se consideran sesión consumida salvo emergencia médica justificada.'
                    : 'Individual tutoring, educational therapy, speech therapy, or evaluation sessions may be rescheduled without penalty with at least 24 hours advance notice via WhatsApp or email. Missed sessions without 24-hour notice count as completed unless due to documented emergency.'}
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display text-base font-bold text-[#0F2347]">
                  {lang === 'es' ? '2. Suscripciones Mensuales (Stripe)' : '2. Monthly Subscriptions (Stripe)'}
                </h3>
                <p>
                  {lang === 'es'
                    ? 'Los planes mensuales (BASE, NEXO, AVANZA) se renuevan automáticamente cada ciclo mediante Stripe hasta que el cliente solicite su cancelación. Puedes cancelar en cualquier momento antes de la fecha de renovación escribiendo a naboricorp6@gmail.com o desde el portal de cliente de Stripe sin penalidades por cancelación anticipada.'
                    : 'Monthly plans (BASE, NEXO, AVANZA) renew automatically via Stripe until canceled. You may cancel anytime prior to your next billing date by contacting naboricorp6@gmail.com or through the Stripe customer portal with zero early-termination penalties.'}
                </p>
              </section>

              <section className="space-y-2">
                <h3 className="font-display text-base font-bold text-[#0F2347]">
                  {lang === 'es' ? '3. Reembolsos de Paquetes y Evaluaciones' : '3. Packages & Evaluation Refunds'}
                </h3>
                <p>
                  {lang === 'es'
                    ? 'Las sesiones o evaluaciones ya impartidas no son reembolsables. En paquetes prepagados de 4, 8 o 10 sesiones no utilizados en su totalidad, se podrá solicitar reembolso proporcional de las sesiones pendientes no agendadas dentro de los primeros 30 días desde la compra o crédito para otro servicio familiar.'
                    : 'Completed sessions or evaluations are non-refundable. For prepaid 4, 8, or 10-session packages, unused unscheduled sessions remain eligible for a prorated refund within 30 days of purchase or transfer to a family credit.'}
                </p>
              </section>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
