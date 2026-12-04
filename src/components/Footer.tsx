import { ArrowUpRight, Instagram, MapPin, MessageCircle, ShieldCheck, Youtube } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappHref = PROFILE.social.whatsappPhone
    ? `https://wa.me/${PROFILE.social.whatsappPhone}`
    : '#diagnostico';

  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand & credentials summary */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900">
                <svg
                  viewBox="0 0 32 32"
                  className="h-6 w-6"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M7 25V7H10.2V14.2H21.8V7H25V25H21.8V17.4H10.2V25H7Z"
                    fill="#F8FAFC"
                  />
                  <path
                    d="M10.2 15.8C13.5 19.6 18.5 19.6 21.8 15.8"
                    stroke="#2563EB"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="8.6" cy="15.8" r="1.8" fill="#F59E0B" />
                  <circle cx="23.4" cy="15.8" r="1.8" fill="#F59E0B" />
                </svg>
              </span>
              <div>
                <p className="font-display text-lg font-bold tracking-tight text-white">
                  {PROFILE.brandName}
                </p>
                <p className="font-mono text-xs text-blue-400">{PROFILE.domain}</p>
              </div>
            </div>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              {PROFILE.tagline}
            </p>

            <div className="mt-5 space-y-2 text-xs text-slate-400">
              <p className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                <span>{PROFILE.roleHeadline}</span>
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                <span>{PROFILE.location}</span>
              </p>
              <p className="font-mono text-[11px] text-slate-500">{PROFILE.creaPlaceholder}</p>
            </div>
          </div>

          {/* Navigation links */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold tracking-widest text-slate-400 uppercase">
              Navegação Técnica
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#credenciais" className="text-slate-300 transition-colors hover:text-white">
                  01 // Credenciais &amp; 1º Lugares
                </a>
              </li>
              <li>
                <a href="#servicos" className="text-slate-300 transition-colors hover:text-white">
                  02 // Laudos, Consultoria &amp; Ensino
                </a>
              </li>
              <li>
                <a href="#laboratorio" className="text-slate-300 transition-colors hover:text-white">
                  03 // Laboratório Hiperestático
                </a>
              </li>
              <li>
                <a href="#conteudo" className="text-slate-300 transition-colors hover:text-white">
                  04 // Conteúdo &amp; Canais Oficiais
                </a>
              </li>
              <li>
                <a href="#diagnostico" className="text-slate-300 transition-colors hover:text-white">
                  05 // Diagnóstico &amp; Atendimento
                </a>
              </li>
            </ul>
          </div>

          {/* Official Channels */}
          <div className="lg:col-span-4">
            <h2 className="font-mono text-xs font-semibold tracking-widest text-slate-400 uppercase">
              Canais Oficiais
            </h2>
            <div className="mt-4 space-y-3">
              <a
                href={PROFILE.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm transition-colors hover:border-blue-500/60 hover:bg-slate-900"
              >
                <span className="flex items-center gap-3">
                  <Instagram className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  <span>
                    <span className="block font-medium text-white">Instagram</span>
                    <span className="font-mono text-xs text-slate-400">
                      {PROFILE.social.instagramHandle}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.social.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm transition-colors hover:border-blue-500/60 hover:bg-slate-900"
              >
                <span className="flex items-center gap-3">
                  <Youtube className="h-4 w-4 text-amber-400" aria-hidden="true" />
                  <span>
                    <span className="block font-medium text-white">YouTube</span>
                    <span className="font-mono text-xs text-slate-400">
                      {PROFILE.social.youtubeHandle}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
              </a>

              <a
                href={whatsappHref}
                target={PROFILE.social.whatsappPhone ? '_blank' : undefined}
                rel={PROFILE.social.whatsappPhone ? 'noopener noreferrer' : undefined}
                className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/70 px-4 py-3 text-sm transition-colors hover:border-emerald-500/60 hover:bg-slate-900"
              >
                <span className="flex items-center gap-3">
                  <MessageCircle className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  <span>
                    <span className="block font-medium text-white">WhatsApp Direto</span>
                    <span className="font-mono text-xs text-slate-400">
                      {PROFILE.social.whatsappHandle}
                    </span>
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Technical disclaimer & configuration note */}
        <div className="mt-12 rounded-xl border border-slate-800/90 bg-slate-900/50 p-4 text-xs leading-relaxed text-slate-400">
          <p>
            <strong className="font-semibold text-slate-200">Aviso Técnico:</strong> O Laboratório
            Hiperestático interativo tem finalidade demonstrativa, didática e de pré-análise
            elástica linear. O dimensionamento definitivo, verificação de estados limites (ELU/ELS)
            e emissão de laudos ou projetos estruturais exigem análise específica em conformidade
            com as normas da ABNT (NBR 6118, NBR 6120, NBR 16747) e emissão de ART por profissional
            habilitado.
          </p>
          <p className="mt-2 font-mono text-[11px] text-slate-500">
            Dados institucionais, registro CREA e número de redirecionamento direto do WhatsApp
            centralizados em <code className="text-slate-300">src/data/profile.ts</code>.
          </p>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {PROFILE.brandName} ({PROFILE.domain}). Todos os direitos reservados.
          </p>
          <p className="font-mono text-[11px] text-slate-500">
            ENGENHARIA ESTRUTURAL • MANAUS/AM • BRASIL
          </p>
        </div>
      </div>
    </footer>
  );
}
