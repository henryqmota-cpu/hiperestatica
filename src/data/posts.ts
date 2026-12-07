/**
 * POSTS — conteúdo da aba "Notícias".
 *
 * COMO ADICIONAR UM NOVO POST:
 * 1. Copie um dos objetos abaixo e cole no INÍCIO do array `POSTS`
 *    (a página também ordena por data automaticamente, do mais recente ao mais antigo).
 * 2. Use um `id` único, em minúsculas e sem espaços (ex.: 'nova-norma-ventos').
 * 3. `category` deve ser uma de: 'Notícias' | 'Novidades' | 'Boas práticas' | 'Normas'.
 * 4. `date` no formato 'AAAA-MM-DD'.
 * 5. `content` é uma lista de parágrafos — cada string vira um parágrafo na leitura.
 * 6. Opcional: `featured: true` coloca o post no card de destaque (o mais recente
 *    marcado como destaque é usado; se nenhum estiver marcado, usa-se o mais recente).
 *
 * Observação: os posts abaixo são exemplos fictícios para demonstração do portal.
 */

export type PostCategory = 'Notícias' | 'Novidades' | 'Boas práticas' | 'Normas';

export const POST_CATEGORIES: PostCategory[] = ['Notícias', 'Novidades', 'Boas práticas', 'Normas'];

export interface Post {
  id: string;
  title: string;
  category: PostCategory;
  /** Data de publicação no formato AAAA-MM-DD. */
  date: string;
  summary: string;
  /** Tempo estimado de leitura, em minutos. */
  readingMinutes: number;
  tags: string[];
  /** Cada item é um parágrafo do texto completo. */
  content: string[];
  featured?: boolean;
}

const RAW_POSTS: Post[] = [
  {
    id: 'revisao-nbr-6118',
    title: 'Revisão da NBR 6118: o que acompanhar no projeto de estruturas de concreto',
    category: 'Normas',
    date: '2026-11-28',
    summary:
      'Um panorama dos pontos em discussão na atualização da norma de projeto de estruturas de concreto e como se preparar desde já.',
    readingMinutes: 6,
    tags: ['NBR 6118', 'Concreto armado', 'Projeto'],
    featured: true,
    content: [
      'A ABNT NBR 6118 é a principal referência para o projeto de estruturas de concreto no Brasil, e cada ciclo de revisão movimenta escritórios de projeto, construtoras e órgãos públicos. Acompanhar a discussão desde cedo evita retrabalho e ajuda a entender a intenção por trás de cada mudança.',
      'Entre os temas que costumam ganhar atenção estão a durabilidade (classes de agressividade, cobrimentos e controle de fissuração), a análise estrutural com não linearidade física e geométrica e a compatibilização com normas correlatas, como a NBR 8681 (ações e segurança) e a NBR 15575 (desempenho).',
      'Para quem projeta, a recomendação prática é revisar as planilhas e rotinas de cálculo próprias, identificando onde há parâmetros “fixos” que dependem diretamente do texto normativo — coeficientes, limites de flecha, cobrimentos mínimos. Centralizar esses valores facilita a atualização quando a nova versão for publicada.',
      'Também vale lembrar: até a publicação oficial, a versão vigente continua sendo a referência contratual e legal. Projetos em andamento devem declarar explicitamente a edição da norma adotada no memorial de cálculo.',
    ],
  },
  {
    id: 'patologias-amazonia',
    title: 'Patologias em estruturas de concreto no clima amazônico',
    category: 'Boas práticas',
    date: '2026-11-14',
    summary:
      'Umidade elevada, chuvas intensas e altas temperaturas aceleram mecanismos de deterioração. Veja os mais comuns em Manaus e como preveni-los.',
    readingMinutes: 7,
    tags: ['Patologia', 'Durabilidade', 'Manaus'],
    content: [
      'O clima equatorial úmido impõe condições severas às estruturas: umidade relativa frequentemente acima de 80%, ciclos de molhagem e secagem e temperaturas elevadas durante todo o ano. Esses fatores favorecem a corrosão de armaduras, a proliferação de fungos e a lixiviação do concreto.',
      'Nas vistorias em Manaus, é comum encontrar cobrimentos insuficientes em vigas e pilares de fachada, desplacamento de concreto em marquises e manchas de eflorescência em reservatórios e lajes de cobertura sem impermeabilização adequada.',
      'A prevenção começa no projeto: adotar a classe de agressividade ambiental compatível com a realidade local, especificar relação água/cimento e cobrimento coerentes e detalhar pingadeiras, caimentos e juntas. Na execução, o controle de cura é decisivo — o calor acelera a evaporação e aumenta o risco de fissuras por retração plástica.',
      'Na manutenção, inspeções periódicas com registro fotográfico e mapeamento de fissuras permitem agir antes que a corrosão comprometa a seção resistente. Uma intervenção precoce custa uma fração de uma recuperação estrutural.',
    ],
  },
  {
    id: 'lei-14133-obras',
    title: 'Lei 14.133/2021 na prática: o papel do projeto nas obras públicas',
    category: 'Notícias',
    date: '2026-10-30',
    summary:
      'A nova Lei de Licitações reforça o planejamento. Entenda por que projetos completos e orçamentos bem fundamentados são a base de contratações seguras.',
    readingMinutes: 5,
    tags: ['Lei 14.133', 'Obras públicas', 'Orçamento'],
    content: [
      'Com a Lei nº 14.133/2021 plenamente em vigor, a fase preparatória das contratações ganhou protagonismo. Estudo técnico preliminar, anteprojeto, projeto básico e projeto executivo deixam de ser formalidades e passam a sustentar toda a contratação.',
      'Para obras e serviços de engenharia, a qualidade do projeto impacta diretamente o orçamento de referência, a matriz de riscos e a quantidade de aditivos ao longo da execução. Projetos estruturais incompletos ou mal compatibilizados estão entre as causas mais frequentes de paralisações.',
      'Na formação de preços, a pesquisa de mercado deve seguir parâmetros objetivos, com fontes diversificadas e tratamento estatístico — o uso da mediana, por exemplo, é amplamente aceito pelos órgãos de controle por reduzir a influência de valores extremos.',
      'Para o engenheiro que atua no setor público ou presta serviços a ele, dominar esses fundamentos é tão importante quanto o conhecimento técnico de cálculo: é o que garante que a boa engenharia chegue efetivamente à obra.',
    ],
  },
  {
    id: 'dicas-pre-dimensionamento-vigas',
    title: '5 dicas para um pré-dimensionamento de vigas mais confiável',
    category: 'Boas práticas',
    date: '2026-10-16',
    summary:
      'Regras práticas para estimar seções antes da análise, evitando surpresas com flechas, armaduras congestionadas e incompatibilidades arquitetônicas.',
    readingMinutes: 4,
    tags: ['Dimensionamento', 'Vigas', 'Concreto armado'],
    content: [
      '1) Comece pelos vãos e pelas condições de apoio: a relação altura/vão é um ponto de partida, mas vigas contínuas e em balanço pedem critérios diferentes de vigas biapoiadas.',
      '2) Verifique a flecha cedo. Em vãos maiores, o estado-limite de serviço costuma governar a altura da seção — não a resistência. Uma estimativa rápida da flecha imediata e diferida evita redimensionar no fim do projeto.',
      '3) Pense no detalhamento: larguras muito pequenas dificultam o espaçamento entre barras e a concretagem. Garanta espaço para vibrador e cobrimento adequado.',
      '4) Compatibilize com a arquitetura e as instalações desde o início. Furos e rebaixos não previstos são fonte clássica de patologias e reforços emergenciais.',
      '5) Confira o equilíbrio com um modelo simples. Um diagrama de momentos feito à mão (ou com uma ferramenta como o solucionador de vigas do site) serve de controle de ordem de grandeza para os resultados do software.',
    ],
  },
  {
    id: 'solucionador-vigas-novidade',
    title: 'Novidade: solucionador de vigas interativo no portal',
    category: 'Novidades',
    date: '2026-10-02',
    summary:
      'Monte vigas, aplique cargas e visualize reações e diagramas diretamente no navegador. Uma ferramenta didática para estudo e conferência rápida.',
    readingMinutes: 3,
    tags: ['Software', 'Análise estrutural', 'Didática'],
    content: [
      'O portal Hiperestática ganhou um solucionador de vigas interativo, disponível na aba Softwares. A ferramenta permite definir apoios e carregamentos e visualizar reações de apoio e diagramas de esforços em tempo real.',
      'O objetivo é didático: apoiar estudantes de Isostática e Resistência dos Materiais e oferecer aos profissionais um meio rápido de conferir ordens de grandeza.',
      'Novas funcionalidades estão em desenvolvimento, incluindo vigas hiperestáticas e exportação dos resultados. Sugestões são bem-vindas pelos canais oficiais.',
    ],
  },
  {
    id: 'nbr-15575-desempenho',
    title: 'Norma de desempenho (NBR 15575): o que cabe ao projetista estrutural',
    category: 'Normas',
    date: '2026-09-18',
    summary:
      'Vida útil de projeto, deslocamentos e segurança estrutural: os requisitos da norma de desempenho que impactam diretamente o cálculo.',
    readingMinutes: 5,
    tags: ['NBR 15575', 'Desempenho', 'Vida útil'],
    content: [
      'A NBR 15575 estabelece requisitos de desempenho para edificações habitacionais e atribui responsabilidades a todos os agentes: incorporador, projetistas, construtor e usuário.',
      'Para o projetista estrutural, destacam-se a vida útil de projeto (VUP) mínima para a estrutura, os limites de deslocamentos compatíveis com os elementos não estruturais e a exigência de que a estrutura atenda às normas específicas de projeto, como a NBR 6118 e a NBR 8800.',
      'Na prática, isso significa documentar no memorial as premissas adotadas — classe de agressividade, VUP considerada e critérios de deslocamento — e fornecer orientações de uso e manutenção para o manual do proprietário.',
    ],
  },
  {
    id: 'inspecao-predial-manaus',
    title: 'Inspeção predial ganha espaço na gestão de edifícios públicos',
    category: 'Notícias',
    date: '2026-09-04',
    summary:
      'Órgãos públicos têm investido em inspeções periódicas para priorizar manutenções e evitar interdições. Entenda como funciona o processo.',
    readingMinutes: 4,
    tags: ['Inspeção predial', 'Manutenção', 'Setor público'],
    content: [
      'A gestão de grandes carteiras de imóveis públicos — escolas, unidades de saúde, prédios administrativos — exige critérios objetivos para priorizar recursos de manutenção. A inspeção predial, orientada pela NBR 16747, vem se consolidando como ferramenta para isso.',
      'O processo envolve levantamento documental, vistoria sistemática, classificação das anomalias por grau de risco e elaboração de um plano de ações com prioridades. O resultado é um retrato técnico que orienta o orçamento de manutenção.',
      'Para os gestores, o ganho é duplo: reduz-se o risco de intervenções emergenciais e passa-se a ter justificativa técnica clara para cada contratação de reparo ou reforço.',
    ],
  },
  {
    id: 'checklist-memorial-calculo',
    title: 'Checklist: o que não pode faltar em um memorial de cálculo estrutural',
    category: 'Boas práticas',
    date: '2026-08-21',
    summary:
      'Normas adotadas, ações, combinações, materiais e critérios de verificação: um roteiro para memoriais claros e auditáveis.',
    readingMinutes: 4,
    tags: ['Memorial', 'Documentação', 'Projeto'],
    content: [
      'Um bom memorial de cálculo permite que outro engenheiro entenda e reproduza as decisões do projeto. Ele é peça-chave em análises de órgãos de controle, perícias e futuras reformas.',
      'Itens essenciais: normas e edições adotadas; descrição do sistema estrutural; materiais e classes de resistência; classe de agressividade e cobrimentos; ações permanentes, variáveis e excepcionais; combinações de ações; modelo de análise e softwares utilizados; critérios de verificação de ELU e ELS.',
      'Inclua também as hipóteses simplificadoras e suas justificativas. Uma premissa explícita, mesmo conservadora, vale mais do que um resultado sem rastreabilidade.',
    ],
  },
];

/** Posts ordenados do mais recente para o mais antigo. */
export const POSTS: Post[] = [...RAW_POSTS].sort((a, b) => b.date.localeCompare(a.date));

/** Formata 'AAAA-MM-DD' como '28 nov. 2026' (pt-BR), sem problemas de fuso horário. */
export function formatPostDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}
