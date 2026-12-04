import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Layers,
  Users,
} from 'lucide-react';
import type { ServiceId } from '../data/profile';

export interface ServicesSectionProps {
  onSelectService: (serviceId: ServiceId) => void;
}

type FilterOption = 'all' | ServiceId;

interface ServiceItem {
  id: ServiceId;
  code: string;
  filterLabel: string;
  category: string;
  title: string;
  subtitle: string;
  audience: string;
  scopeTags: string[];
  deliverables: string[];
  ctaLabel: string;
  icon: typeof ClipboardCheck;
}

const FILTER_OPTIONS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'laudos', label: 'Laudos & Perícias' },
  { id: 'mentorias', label: 'Mentorias' },
  { id: 'cursos', label: 'Cursos' },
  { id: 'consultoria', label: 'Consultoria' },
];

const SERVICES: ServiceItem[] = [
  {
    id: 'laudos',
    code: 'SRV-01',
    filterLabel: 'Laudos & Perícias',
    category: 'Engenharia Diagnóstica',
    title: 'Laudos Técnicos, Inspeção Predial e Pareceres Estruturais',
    subtitle:
      'Investigação criteriosa de patologias construtivas, fissuras, trincas, corrosão de armaduras e avaliação de estabilidade para decisões seguras de recuperação ou reforço.',
    audience: 'Condomínios, proprietários, empresas, síndicos e demandas técnicas/periciais',
    scopeTags: ['ABNT NBR 16747', 'ABNT NBR 6118', 'Patologias & Fissuras', 'Reforço Estrutural'],
    deliverables: [
      'Vistoria técnica minuciosa com mapeamento fotográfico de manifestações patológicas',
      'Diagnóstico da causa raiz e classificação objetiva do grau de risco estrutural',
      'Laudo técnico fundamentado em normas ABNT com diretrizes de recuperação ou reforço',
      'Registro de responsabilidade técnica (ART) e reunião de esclarecimento conclusivo',
    ],
    ctaLabel: 'Solicitar Laudo ou Parecer',
    icon: ClipboardCheck,
  },
  {
    id: 'consultoria',
    code: 'SRV-02',
    filterLabel: 'Consultoria',
    category: 'Engenharia de Projetos',
    title: 'Consultoria & Revisão de Projetos Estruturais',
    subtitle:
      'Verificação independente de concepção estrutural em concreto armado, validação de esforços, otimização de elementos e parecer técnico de compatibilidade para obra.',
    audience: 'Construtoras, escritórios de engenharia, arquitetos e investidores',
    scopeTags: ['ABNT NBR 6118', 'ABNT NBR 6120', 'Concreto Armado', 'Otimização Estrutural'],
    deliverables: [
      'Auditoria crítica do modelo estrutural, vínculos, carregamentos e deslocamentos',
      'Análise de racionalização de seções e taxas de armadura sem comprometer segurança',
      'Parecer técnico de compatibilidade estrutural antes da execução ou em reforma',
      'Apoio técnico para resolução de não conformidades e adaptações em obra',
    ],
    ctaLabel: 'Solicitar Consultoria Estrutural',
    icon: Layers,
  },
  {
    id: 'mentorias',
    code: 'SRV-03',
    filterLabel: 'Mentorias',
    category: 'Estratégia & Alto Rendimento',
    title: 'Mentoria Estratégica em Engenharia Estrutural & Concursos',
    subtitle:
      'Direcionamento individualizado estruturado sobre a metodologia que rendeu o 1º lugar na SEMED Manaus e o 1º lugar no Mestrado em Estruturas da UFAM.',
    audience: 'Engenheiros civis, concurseiros de engenharia e candidatos a mestrado',
    scopeTags: ['Concursos Públicos', 'Ingresso no Mestrado', 'Carreira Estrutural', 'Acompanhamento 1:1'],
    deliverables: [
      'Diagnóstico de nível técnico e planejamento estratégico por edital ou objetivo',
      'Roteiro direcionado para domínio de teoria das estruturas e normas cobradas em banca',
      'Orientação para seleção de mestrado em Engenharia Civil e alinhamento de pesquisa',
      'Sessões de revisão de casos reais, métricas de evolução e ajuste fino de desempenho',
    ],
    ctaLabel: 'Aplicar para Mentoria',
    icon: Users,
  },
  {
    id: 'cursos',
    code: 'SRV-04',
    filterLabel: 'Cursos',
    category: 'Formação Técnica',
    title: 'Cursos & Formação em Análise Estrutural e Hiperestática',
    subtitle:
      'Do modelo mecânico ao dimensionamento real com clareza didática: domine diagramas de esforços, compatibilidade de deslocamentos e comportamento estrutural sem decoreba.',
    audience: 'Estudantes de Engenharia Civil, recém-formados e projetistas estruturais',
    scopeTags: ['Hiperestática', 'Método das Forças', 'DEC / DMF / Elástica', 'Aplicação Real'],
    deliverables: [
      'Módulos progressivos de isostática e hiperestática aplicados a vigas e pórticos',
      'Resolução detalhada passo a passo de esforços internos, reações e deformações',
      'Interpretação crítica de resultados de softwares à luz da mecânica clássica',
      'Listas comentadas, estudos de caso e material de consulta em padrão editorial',
    ],
    ctaLabel: 'Consultar Cursos e Turmas',
    icon: BookOpen,
  },
];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');

  const visibleServices =
    activeFilter === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.id === activeFilter);

  return (
    <section
      id="servicos"
      aria-labelledby="servicos-heading"
      className="bg-white py-20 sm:py-24 lg:py-28 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
              02 // SOLUÇÕES &amp; ATUAÇÃO
            </p>
            <h2
              id="servicos-heading"
              className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight"
            >
              Soluções técnicas para obras, projetos e formação de alto padrão.
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600">
              Selecione a frente de atendimento desejada para conhecer entregáveis, normas de
              referência e iniciar sua solicitação já pré-qualificada.
            </p>
          </div>

          {/* Interactive Service Filter Pills */}
          <div
            role="group"
            aria-label="Filtrar serviços por categoria"
            className="flex flex-wrap gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(option.id)}
                  className={`rounded-md px-3.5 py-2 text-xs sm:text-sm font-mono font-medium transition-colors cursor-pointer border ${
                    isSelected
                      ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-blue-500/50 hover:text-slate-900'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Cards Grid */}
        <div
          className={`mt-12 grid grid-cols-1 gap-6 ${
            visibleServices.length === 1 ? 'max-w-3xl' : 'lg:grid-cols-2'
          }`}
        >
          {visibleServices.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-slate-50/50 p-6 sm:p-8 hover:border-blue-500/45 hover:bg-white transition-all shadow-2xs"
              >
                <div>
                  {/* Card Top Meta */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-md border border-blue-200 bg-blue-50 text-blue-700 shrink-0">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="block font-mono text-[11px] font-semibold uppercase tracking-widest text-blue-600">
                          {service.category}
                        </span>
                        <span className="font-mono text-[10px] text-slate-400">
                          {service.code}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-5 text-xl sm:text-2xl font-bold tracking-tight text-slate-900 leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                    {service.subtitle}
                  </p>

                  {/* Scope / Norms Tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {service.scopeTags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Concrete Deliverables */}
                  <div className="mt-6 pt-5 border-t border-slate-200/80">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-500 mb-3">
                      Entregáveis Concretos
                    </p>
                    <ul className="space-y-2.5">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed"
                        >
                          <CheckCircle2
                            className="h-4 w-4 text-blue-600 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer & CTA */}
                <div className="mt-8 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-start gap-2 text-xs text-slate-500">
                    <Compass className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <strong className="font-medium text-slate-700">Indicado para:</strong>{' '}
                      {service.audience}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectService(service.id)}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors cursor-pointer"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
