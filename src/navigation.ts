import { useCallback, useEffect, useRef, useState } from 'react';

export type TabId = 'inicio' | 'noticias' | 'cursos' | 'softwares' | 'servicos' | 'sobre';

export const DEFAULT_TAB: TabId = 'noticias';

export const TABS: { id: TabId; label: string }[] = [
  { id: 'noticias', label: 'Notícias' },
  { id: 'inicio', label: 'Início' },
  { id: 'cursos', label: 'Cursos' },
  { id: 'softwares', label: 'Softwares' },
  { id: 'servicos', label: 'Serviços' },
  { id: 'sobre', label: 'Sobre' },
];

/** Abas exibidas nos menus de navegação (Início é acessado pelo logo). */
export const NAV_TABS = TABS.filter((t) => t.id !== 'inicio');

export interface PageProps {
  onNavigate: (tab: TabId) => void;
}

const TAB_IDS = new Set<string>(TABS.map((t) => t.id));

export function isTabId(value: string): value is TabId {
  return TAB_IDS.has(value);
}

export function tabHref(tab: TabId): string {
  return tab === DEFAULT_TAB ? '#' : `#${tab}`;
}

function readTabFromHash(): TabId {
  if (typeof window === 'undefined') return DEFAULT_TAB;
  const raw = decodeURIComponent(window.location.hash.replace(/^#\/?/, '')).toLowerCase();
  return isTabId(raw) ? raw : DEFAULT_TAB;
}

/**
 * Aba ativa sincronizada com location.hash (#inicio, #cursos...; sem hash = 'noticias').
 * Suporta voltar/avançar do navegador e rola ao topo ao trocar de aba.
 */
export function useActiveTab(): [TabId, (tab: TabId) => void] {
  const [activeTab, setActiveTab] = useState<TabId>(readTabFromHash);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const sync = () => setActiveTab(readTabFromHash());
    window.addEventListener('hashchange', sync);
    window.addEventListener('popstate', sync); // cobre voltar para URL sem hash
    return () => {
      window.removeEventListener('hashchange', sync);
      window.removeEventListener('popstate', sync);
    };
  }, []);

  // Rola ao topo depois que a nova aba renderizou
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [activeTab]);

  const navigate = useCallback((tab: TabId) => {
    if (tab === readTabFromHash()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const url = tab === DEFAULT_TAB
      ? window.location.pathname + window.location.search
      : `#${tab}`;
    // pushState evita o salto nativo para elementos com id igual ao hash
    window.history.pushState(null, '', url);
    setActiveTab(tab);
  }, []);

  return [activeTab, navigate];
}
