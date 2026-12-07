import type { ServiceId } from '../../data/profile';

/**
 * Passagem de contexto entre abas (ex.: Softwares → Serviços).
 * Uma página grava o pedido e navega; a ServicesPage consome ao montar.
 */
export interface ConsultHandoff {
  service: ServiceId;
  context?: string;
}

let pending: ConsultHandoff | null = null;

export function setConsultHandoff(handoff: ConsultHandoff): void {
  pending = handoff;
}

/** Lê o pedido pendente sem consumi-lo (seguro em StrictMode). */
export function peekConsultHandoff(): ConsultHandoff | null {
  return pending;
}

export function clearConsultHandoff(): void {
  pending = null;
}
