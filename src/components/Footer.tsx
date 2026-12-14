import { Instagram, MapPin, MessageCircle, Youtube } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { NAV_TABS, tabHref, type TabId } from '../navigation';
import { BrandMark } from './Navbar';

interface FooterProps {
  onNavigate: (tab: TabId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const whatsappHref = PROFILE.social.whatsappPhone
    ? `https://wa.me/${PROFILE.social.whatsappPhone}`
    : '#servicos';
  const whatsappIsExternal = Boolean(PROFILE.social.whatsappPhone);

  const socials = [
    { label: 'Instagram', handle: PROFILE.social.instagramHandle, href: PROFILE.social.instagramUrl, icon: Instagram, external: true },
    { label: 'YouTube', handle: PROFILE.social.youtubeHandle, href: PROFILE.social.youtubeUrl, icon: Youtube, external: true },
    { label: 'WhatsApp', handle: PROFILE.social.whatsappHandle, href: whatsappHref, icon: MessageCircle, external: whatsappIsExternal },
  ];

  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          {/* Marca */}
          <div className="max-w-sm">
            <a
              href={tabHref('inicio')}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('inicio');
              }}
              aria-label={`${PROFILE.brandName} — Ir para o início`}
              className="group inline-flex items-center gap-3 rounded-lg focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 transition-colors group-hover:border-amber-500/60">
                <BrandMark />
              </span>
              <div>
                <p className="font-display text-base font-bold tracking-tight text-white">{PROFILE.brandName}</p>
                <p className="font-mono text-[11px] text-slate-500">{PROFILE.engineerName}</p>
              </div>
            </a>
            <p className="mt-3 flex items-center gap-2 text-xs">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-amber-400" aria-hidden="true" />
              Manaus, AM • Atendimento presencial e remoto
            </p>
          </div>

          {/* Abas */}
          <nav aria-label="Navegação do rodapé">
            <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm sm:grid-cols-3">
              {NAV_TABS.map((tab) => (
                <li key={tab.id}>
                  <a
                    href={tabHref(tab.id)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(tab.id);
                    }}
                    className="transition-colors hover:text-amber-300"
                  >
                    {tab.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="/blog/" className="transition-colors hover:text-amber-300">
                  Blog
                </a>
              </li>
            </ul>
          </nav>

          {/* Redes */}
          <ul className="flex items-center gap-2">
            {socials.map(({ label, handle, href, icon: Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                  onClick={
                    external
                      ? undefined
                      : (e) => {
                          e.preventDefault();
                          onNavigate('servicos');
                        }
                  }
                  aria-label={`${label} ${handle}`}
                  title={`${label} ${handle}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition-colors hover:border-amber-500/60 hover:text-amber-300"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-slate-800/80 pt-5 text-[11px] text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {PROFILE.brandName} • {PROFILE.domain}
          </p>
          <p className="max-w-xl sm:text-right">
            Ferramentas com finalidade didática e de pré-análise. Projetos e laudos exigem ART de profissional habilitado (NBR 6118).
          </p>
        </div>
      </div>
    </footer>
  );
}
