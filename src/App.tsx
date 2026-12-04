import { useCallback, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import type { ServiceId } from './data/profile';
import { BeamLabSection } from './features/beam-solver/BeamLabSection';
import { DiagnosticSection } from './features/triage/DiagnosticSection';
import { ContentHubSection } from './sections/ContentHubSection';
import { CredentialsSection } from './sections/CredentialsSection';
import { HeroSection } from './sections/HeroSection';
import { ServicesSection } from './sections/ServicesSection';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceId | undefined>(undefined);
  const [prefilledContext, setPrefilledContext] = useState<string>('');

  const scrollToDiagnostic = useCallback(() => {
    const target = document.getElementById('diagnostico');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectService = useCallback(
    (serviceId: ServiceId) => {
      setSelectedService(serviceId);
      scrollToDiagnostic();
    },
    [scrollToDiagnostic],
  );

  const handleRequestConsult = useCallback(
    (contextSummary: string) => {
      setSelectedService('consultoria');
      setPrefilledContext(contextSummary);
      scrollToDiagnostic();
    },
    [scrollToDiagnostic],
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-900">
      <Navbar />

      <main className="pt-18">
        <HeroSection onNavigateToService={handleSelectService} />
        <CredentialsSection />
        <ServicesSection onSelectService={handleSelectService} />
        <BeamLabSection onRequestConsult={handleRequestConsult} />
        <ContentHubSection />
        <DiagnosticSection
          selectedService={selectedService}
          prefilledContext={prefilledContext}
        />
      </main>

      <Footer />
    </div>
  );
}
