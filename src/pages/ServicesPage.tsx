import { useCallback, useEffect, useState } from 'react';
import type { ServiceId } from '../data/profile';
import { DiagnosticSection } from '../features/triage/DiagnosticSection';
import { clearConsultHandoff, peekConsultHandoff } from '../features/triage/consultHandoff';
import type { PageProps } from '../navigation';
import { ServicesSection } from '../sections/ServicesSection';

function scrollToDiagnostic() {
  document.getElementById('diagnostico')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function ServicesPage(_props: PageProps) {
  // Pedido vindo de outra aba (ex.: "solicitar consultoria" no solucionador de vigas)
  const [handoff] = useState(peekConsultHandoff);
  const [selectedService, setSelectedService] = useState<ServiceId | undefined>(handoff?.service);
  const prefilledContext = handoff?.context ?? '';

  useEffect(() => {
    if (!handoff) return;
    clearConsultHandoff();
    // aguarda a troca de aba (que rola ao topo) antes de descer ao formulário
    const timer = window.setTimeout(scrollToDiagnostic, 80);
    return () => window.clearTimeout(timer);
  }, [handoff]);

  const handleSelectService = useCallback((serviceId: ServiceId) => {
    setSelectedService(serviceId);
    scrollToDiagnostic();
  }, []);

  return (
    <>
      <ServicesSection onSelectService={handleSelectService} />
      <DiagnosticSection selectedService={selectedService} prefilledContext={prefilledContext} />
    </>
  );
}
