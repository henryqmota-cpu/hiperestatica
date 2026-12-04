import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface NavLinkItem {
  label: string;
  href: string;
  code: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { label: 'Credenciais', href: '#credenciais', code: '01' },
  { label: 'Serviços', href: '#servicos', code: '02' },
  { label: 'Laboratório', href: '#laboratorio', code: '03' },
  { label: 'Conteúdo', href: '#conteudo', code: '04' },
  { label: 'Diagnóstico', href: '#diagnostico', code: '05' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand mark */}
        <a
          href="#"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label={`${PROFILE.brandName} — Início`}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900 shadow-inner transition-colors group-hover:border-blue-500/70">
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
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-tight text-white">
              {PROFILE.brandName}
            </span>
            <span className="font-mono text-[11px] tracking-wider text-slate-400">
              {PROFILE.domain}
            </span>
          </div>
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegação principal">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-900 hover:text-white"
            >
              <span className="font-mono text-[10px] text-blue-400/80 transition-colors group-hover:text-amber-400">
                {item.code}
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#diagnostico"
            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-500 focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-slate-950 focus:outline-none"
          >
            <span>Solicitar Atendimento</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900/90 p-2 text-slate-200 transition-colors hover:border-slate-700 hover:text-white lg:hidden"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileMenuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-slate-800 bg-slate-950/98 px-4 pt-3 pb-5 lg:hidden"
        >
          <nav className="flex flex-col gap-1" aria-label="Navegação mobile">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-900 hover:text-white"
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-slate-500">{item.code}</span>
              </a>
            ))}
          </nav>

          <div className="mt-4 border-t border-slate-800 pt-4">
            <a
              href="#diagnostico"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
            >
              <span>Solicitar Atendimento</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
