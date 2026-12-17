import { BRAND, Language, LegalDocId } from '../data/naboriData';

interface FooterProps {
  lang: Language;
  onOpenLegal: (doc: LegalDocId) => void;
}

export function Footer({ lang, onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-[#0F2347] py-14 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <p className="font-display text-lg font-bold text-white">NABORI Corp</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              {lang === 'es'
                ? 'Servicios educativos y terapéuticos 1 a 1 en Puerto Rico y online desde 2021. La diversidad transformando vidas.'
                : '1-on-1 educational and therapeutic services in Puerto Rico and online since 2021. Diversity transforming lives.'}
            </p>
            <p className="mt-4 font-mono text-xs text-slate-400">
              Reg. Dept. Estado PR #{BRAND.regNumber} · {BRAND.address}
            </p>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              {lang === 'es' ? 'Contacto Directo' : 'Direct Contact'}
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="font-mono text-xs text-slate-300 tabular-nums">
                {BRAND.phones.join(' · ')}
              </li>
              <li>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-white hover:underline"
                >
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline"
                >
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={BRAND.clubVipUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline"
                >
                  {lang === 'es' ? 'Club de Ofertas VIP' : 'Academic Offers List'}
                </a>
              </li>
            </ul>
          </div>

          {/* Ecosystem Column */}
          <div className="md:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white">
              {lang === 'es' ? 'Ecosistema' : 'Ecosystem'}
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              {BRAND.ecosystem.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Social Column */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white">
              {lang === 'es' ? 'Legal y Redes' : 'Legal & Social'}
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('privacy')}
                  className="cursor-pointer hover:text-white hover:underline"
                >
                  {lang === 'es' ? 'Política de Privacidad' : 'Privacy Policy'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('terms')}
                  className="cursor-pointer hover:text-white hover:underline"
                >
                  {lang === 'es' ? 'Términos de Servicio' : 'Terms of Service'}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenLegal('refunds')}
                  className="cursor-pointer hover:text-white hover:underline"
                >
                  {lang === 'es' ? 'Cancelación y Reembolsos' : 'Cancellation & Refunds'}
                </button>
              </li>
              <li className="pt-2 flex items-center gap-4 text-xs text-slate-400">
                {BRAND.socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline"
                  >
                    {soc.label}
                  </a>
                ))}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-400">
          <p>© 2021–2027 NABORI Corp. {lang === 'es' ? 'Todos los derechos reservados.' : 'All rights reserved.'}</p>
          <a
            href={BRAND.regUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white hover:underline"
          >
            {lang === 'es'
              ? 'Verificar Registro Oficial PR #352078'
              : 'Verify PR Official Registry #352078'}
          </a>
        </div>
      </div>
    </footer>
  );
}
