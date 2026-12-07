/**
 * COURSES — catálogo da aba "Cursos".
 *
 * Para adicionar um curso, copie um objeto abaixo e ajuste os campos.
 * - `price`: texto livre ('R$ 297' ou 'Em breve').
 * - `link`: URL da página de inscrição/plataforma. Enquanto não houver, deixe '' —
 *   o botão passa a levar o interessado para a aba Serviços (contato).
 *
 * Observação: os cursos abaixo são fictícios, para demonstração do portal.
 */

export type CourseLevel = 'Básico' | 'Intermediário' | 'Avançado';
export type CourseStatus = 'Inscrições abertas' | 'Em breve' | 'Lista de espera';

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  level: CourseLevel;
  /** Carga horária total, em horas. */
  workloadHours: number;
  modules: string[];
  price: string;
  status: CourseStatus;
  description: string;
  /** Link de inscrição (placeholder). Vazio = direciona para contato. */
  link: string;
  highlight?: boolean;
}

export const COURSES: Course[] = [
  {
    id: 'isostatica',
    title: 'Isostática',
    subtitle: 'Fundamentos da análise de estruturas',
    level: 'Básico',
    workloadHours: 24,
    modules: [
      'Vínculos, graus de liberdade e estaticidade',
      'Reações de apoio e equilíbrio',
      'Diagramas de esforço cortante e momento fletor',
      'Pórticos, treliças e vigas Gerber',
    ],
    price: 'R$ 197',
    status: 'Inscrições abertas',
    description:
      'Do conceito de vínculo ao traçado seguro de DEC e DMF. Base indispensável para quem está começando em estruturas ou quer rever os fundamentos com rigor.',
    link: '',
    highlight: true,
  },
  {
    id: 'resistencia-dos-materiais',
    title: 'Resistência dos Materiais',
    subtitle: 'Tensões, deformações e dimensionamento',
    level: 'Intermediário',
    workloadHours: 36,
    modules: [
      'Tensão e deformação; lei de Hooke',
      'Esforço normal, torção e flexão',
      'Cisalhamento na flexão e flexão composta',
      'Flambagem e deslocamentos em vigas',
    ],
    price: 'R$ 297',
    status: 'Inscrições abertas',
    description:
      'Entenda como os esforços se transformam em tensões e deformações nos elementos estruturais, com exercícios resolvidos no estilo de provas e concursos.',
    link: '',
  },
  {
    id: 'hiperestatica-metodo-forcas',
    title: 'Hiperestática: Método das Forças',
    subtitle: 'Estruturas indeterminadas sem mistério',
    level: 'Avançado',
    workloadHours: 30,
    modules: [
      'Grau de hiperestaticidade e sistema principal',
      'Princípio dos trabalhos virtuais',
      'Equações de compatibilidade',
      'Vigas contínuas e pórticos hiperestáticos',
    ],
    price: 'Em breve',
    status: 'Lista de espera',
    description:
      'O curso que dá nome ao portal: resolução de vigas e pórticos hiperestáticos pelo Método das Forças, com interpretação física dos resultados.',
    link: '',
  },
  {
    id: 'concreto-armado-pratico',
    title: 'Concreto Armado na Prática',
    subtitle: 'Dimensionamento de vigas e lajes pela NBR 6118',
    level: 'Intermediário',
    workloadHours: 40,
    modules: [
      'Materiais, durabilidade e cobrimentos',
      'Flexão simples em vigas',
      'Cisalhamento e detalhamento',
      'Lajes maciças e verificação de flechas',
    ],
    price: 'Em breve',
    status: 'Em breve',
    description:
      'Aplicação direta da norma no dimensionamento dos elementos mais comuns, com foco em detalhamento executável e erros frequentes de projeto.',
    link: '',
  },
];
