/**
 * Vitrine de softwares / webapps da aba "Softwares".
 *
 * Para adicionar uma nova ferramenta, inclua um objeto no array SOFTWARE abaixo.
 * - `embedded: true` indica que a ferramenta roda dentro do próprio site
 *   (hoje apenas o solucionador de vigas — id 'beam-solver').
 * - `link` (opcional) é usado para ferramentas hospedadas externamente.
 */

export type SoftwareStatus = 'disponivel' | 'beta' | 'em-desenvolvimento';

export interface SoftwareItem {
  id: string;
  name: string;
  /** Frase curta exibida abaixo do nome. */
  tagline: string;
  description: string;
  status: SoftwareStatus;
  tags: string[];
  /** Link externo opcional (quando a ferramenta não roda embutida no site). */
  link?: string;
  /** Ferramenta executada dentro da própria aba. */
  embedded?: boolean;
}

export const SOFTWARE_STATUS_LABEL: Record<SoftwareStatus, string> = {
  disponivel: 'Disponível',
  beta: 'Beta',
  'em-desenvolvimento': 'Em desenvolvimento',
};

export const SOFTWARE: SoftwareItem[] = [
  {
    id: 'beam-solver',
    name: 'Beam Lab — Solucionador de Vigas',
    tagline: 'Reações, DEC, DMF e linha elástica em segundos.',
    description:
      'Calculadora interativa de vigas isostáticas e hiperestáticas com cargas pontuais e distribuídas, seção retangular de concreto (NBR 6118) e diagramas de esforços e deslocamentos gerados em tempo real.',
    status: 'disponivel',
    tags: ['Vigas', 'Hiperestática', 'DEC / DMF', 'NBR 6118'],
    embedded: true,
  },
  {
    id: 'cotacao-tcu',
    name: 'Cotação TCU — Pesquisa de Preços',
    tagline: 'Pesquisa mercadológica com mediana e saneamento de outliers.',
    description:
      'Ferramenta para consolidar cotações de insumos de obras públicas, aplicar critérios de saneamento e adotar a mediana conforme orientações do TCU e da Lei nº 14.133/2021, gerando memória de cálculo para o processo.',
    status: 'beta',
    tags: ['Lei 14.133', 'TCU', 'Orçamento', 'Obras públicas'],
  },
  {
    id: 'medicao-fiscal',
    name: 'Fiscal de Contratos — Medições',
    tagline: 'Boletins de medição e controle de saldo contratual.',
    description:
      'Apoio à fiscalização de contratos de manutenção predial: registro de serviços executados, boletins de medição, controle de saldo, aditivos e checklist de conformidade documental.',
    status: 'em-desenvolvimento',
    tags: ['Fiscalização', 'Manutenção predial', 'Medições'],
  },
  {
    id: 'portico-2d',
    name: 'Pórtico 2D',
    tagline: 'Análise matricial de pórticos planos no navegador.',
    description:
      'Modelagem de pórticos e treliças planas pelo método dos deslocamentos (rigidez direta), com visualização da deformada e dos diagramas de esforços por barra.',
    status: 'em-desenvolvimento',
    tags: ['Método dos Deslocamentos', 'Pórticos', 'Treliças'],
  },
  {
    id: 'avaliacao-imoveis',
    name: 'Avaliador de Imóveis',
    tagline: 'Homogeneização de amostras segundo a NBR 14653.',
    description:
      'Planilha inteligente para avaliação de imóveis urbanos pelo método comparativo direto, com fatores de homogeneização, tratamento estatístico e enquadramento de grau de fundamentação.',
    status: 'em-desenvolvimento',
    tags: ['NBR 14653', 'Avaliação', 'Estatística'],
  },
];
