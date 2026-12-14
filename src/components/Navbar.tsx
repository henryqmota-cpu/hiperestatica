import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { NAV_TABS, tabHref, type TabId } from '../navigation';

interface NavbarProps {
  activeTab: TabId;
  onNavigate: (tab: TabId) => void;
}

export function BrandMark({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
      <path d="M7 25V7H10.2V14.2H21.8V7H25V25H21.8V17.4H10.2V25H7Z" fill="#F8FAFC" />
      <path
        d="M10.2 15.8C13.5 19.6 18.5 19.6 21.8 15.8"
        stroke="#2563EB"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="8.6" cy="15.8" r="1.8" fill="#F59E0B" />
      <circle cx="23.4" cy="15.8" r="1.8" fill="#F59E0B" />
    </svg>
  );
}

export function Navbar({ activeTab, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Fecha o menu mobile ao trocar de aba (inclusive via voltar/avançar)
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [activeTab]);

  const go = (event: React.MouseEvent, tab: TabId) => {
    event.preventDefault();
    onNavigate(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Marca */}
        <a
          href={tabHref('inicio')}
          onClick={(e) => go(e, 'inicio')}
          aria-current={activeTab === 'inicio' ? 'page' : undefined}
          className="group flex shrink-0 items-center gap-3 rounded-lg focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none"
          aria-label={`${PROFILE.brandName} — Ir para o início`}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900 transition-colors group-hover:border-amber-500/60">
            <BrandMark />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-base font-bold tracking-tight text-white">
              {PROFILE.brandName}
            </span>
            <span className="font-mono text-[10px] tracking-wider text-slate-500">
              {PROFILE.domain}
            </span>
          </span>
        </a>

        {/* Abas — desktop */}
        <nav className="hidden md:block" aria-label="Navegação principal">
          <ul className="flex items-center gap-1">
            {NAV_TABS.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <li key={tab.id}>
                  <a
                    href={tabHref(tab.id)}
                    onClick={(e) => go(e, tab.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`relative block rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none ${
                      active
                        ? 'bg-slate-900 text-amber-300'
                        : 'text-slate-300 hover:bg-slate-900/70 hover:text-white'
                    }`}
                  >
                    {tab.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 -bottom-[13px] h-0.5 rounded-full transition-colors ${
                        active ? 'bg-amber-400' : 'bg-transparent'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href="/blog/"
                className="relative block rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-slate-900/70 hover:text-white focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none"
              >
                Blog
              </a>
            </li>
          </ul>
        </nav>

        {/* Botão do menu mobile */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900/90 p-2 text-slate-200 transition-colors hover:border-slate-700 hover:text-white md:hidden"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>

      {/* Menu mobile */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-menu"
          className="border-t border-slate-800 bg-slate-950 px-4 pt-2 pb-4 md:hidden"
          aria-label="Navegação mobile"
        >
          <ul className="flex flex-col gap-1">
            {NAV_TABS.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <li key={tab.id}>
                  <a
                    href={tabHref(tab.id)}
                    onClick={(e) => go(e, tab.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center justify-between rounded-lg border-l-2 px-3 py-2.5 text-sm font-medium transition-colors ${
                      active
                        ? 'border-amber-400 bg-slate-900 text-amber-300'
                        : 'border-transparent text-slate-200 hover:bg-slate-900 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href="/blog/"
                className="flex items-center justify-between rounded-lg border-l-2 border-transparent px-3 py-2.5 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-900 hover:text-white"
              >
                Blog
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
