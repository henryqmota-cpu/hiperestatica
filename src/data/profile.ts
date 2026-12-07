export type ServiceId = 'laudos' | 'mentorias' | 'cursos' | 'consultoria';

export interface SocialProfile {
  instagramHandle: string;
  instagramUrl: string;
  whatsappHandle: string;
  /**
   * Opcional: preencha com DDI + DDD + número somente dígitos (ex: "5592999999999")
   * para abrir o WhatsApp diretamente via link wa.me. Se vazio, o site copia o
   * briefing técnico e direciona para o nickname oficial @engenheiroestrutural.
   */
  whatsappPhone: string;
  youtubeHandle: string;
  youtubeUrl: string;
}

export interface ProfileConfig {
  brandName: string;
  /** Nome profissional exibido junto à foto de perfil. */
  engineerName: string;
  domain: string;
  tagline: string;
  location: string;
  roleHeadline: string;
  /**
   * Atualize aqui com o número definitivo do seu registro CREA-AM quando desejar exibir na página.
   */
  creaPlaceholder: string;
  social: SocialProfile;
}

export const PROFILE: ProfileConfig = {
  brandName: 'Hiperestática',
  engineerName: 'Eng. Henrique Mota',
  domain: 'hiperestatica.com.br',
  tagline:
    'Engenharia Estrutural de Precisão — Rigor Acadêmico, Experiência Pública e Didática Aplicada.',
  location: 'Manaus, AM • Atendimento presencial no Amazonas e remoto para todo o Brasil',
  roleHeadline:
    'Engenheiro Civil (UFAM) • Analista da SEMED Manaus • Mestrado em Estruturas (UFAM)',
  creaPlaceholder: 'Engenharia Civil • Registro Profissional CREA-AM',
  social: {
    instagramHandle: '@engenhariaestrutural',
    instagramUrl: 'https://instagram.com/engenhariaestrutural',
    whatsappHandle: '@engenheiroestrutural',
    whatsappPhone: '',
    youtubeHandle: '@engenheirodeestruturas',
    youtubeUrl: 'https://youtube.com/@engenheirodeestruturas',
  },
};
