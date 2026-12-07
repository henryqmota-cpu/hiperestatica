import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { DEFAULT_TAB, TABS, useActiveTab, type TabId, type PageProps } from './navigation';
import { AboutPage } from './pages/AboutPage';
import { CoursesPage } from './pages/CoursesPage';
import { HomePage } from './pages/HomePage';
import { NewsPage } from './pages/NewsPage';
import { ServicesPage } from './pages/ServicesPage';
import { SoftwarePage } from './pages/SoftwarePage';
import { useEffect, type ComponentType } from 'react';
import { PROFILE } from './data/profile';

const PAGES: Record<TabId, ComponentType<PageProps>> = {
  inicio: HomePage,
  noticias: NewsPage,
  cursos: CoursesPage,
  softwares: SoftwarePage,
  servicos: ServicesPage,
  sobre: AboutPage,
};

export default function App() {
  const [activeTab, navigate] = useActiveTab();
  const ActivePage = PAGES[activeTab];

  useEffect(() => {
    const label = TABS.find((t) => t.id === activeTab)?.label;
    document.title =
      activeTab === DEFAULT_TAB || !label
        ? `${PROFILE.brandName} — ${PROFILE.engineerName}`
        : `${label} | ${PROFILE.brandName}`;
  }, [activeTab]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <Navbar activeTab={activeTab} onNavigate={navigate} />

      <main className="flex-1 pt-16">
        <ActivePage key={activeTab} onNavigate={navigate} />
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}
