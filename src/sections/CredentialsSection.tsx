import {
  Award,
  BookOpen,
  Building2,
  Compass,
  GraduationCap,
  Landmark,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import perfilFoto from '../assets/perfil.jpg';
import { PROFILE } from '../data/profile';

interface Milestone {
  index: string;
  badge: string;
  tag?: string;
  title: string;
  institution: string;
  summary: string;
  proofPoint: string;
  icon: typeof GraduationCap;
}

interface TechnicalPillar {
  code: string;
  title: string;
  description: string;
  norms?: string[];
  icon: typeof ShieldCheck;
}

const MILESTONES: Milestone[] = [
  {
    index: '01.A',
    badge: '1º LUGAR',
    title: 'Vestibular UFAM — Engenharia Civil',
    institution: 'Universidade Federal do Amazonas (UFAM)',
    summary:
      'Classificação em 1º lugar geral no vestibular de acesso à Engenharia Civil na UFAM. Base quantitativa sólida desde o ingresso, construída sobre domínio consistente de física, cálculo e mecânica aplicada.',
    proofPoint: 'Graduação em Engenharia Civil pela UFAM',
    icon: GraduationCap,
  },
  {
    index: '01.B',
    badge: '1º LUGAR',
    tag: 'CARGO ATUAL',
    title: 'Concurso Público — Analista da SEMED Manaus',
    institution: 'Secretaria Municipal de Educação de Manaus',
    summary:
      'Aprovação em 1º lugar no concurso público para Analista da SEMED Manaus, função exercida atualmente. Vivência prática contínua em vistorias, análise técnica de infraestrutura, fiscalização e tomada de decisão com responsabilidade pública.',
    proofPoint: 'Atuação ativa no serviço público municipal',
    icon: Landmark,
  },
  {
    index: '01.C',
    badge: '1º LUGAR',
    title: 'Mestrado em Engenharia Civil — Eixo de Estruturas',
    institution: 'PPGEC • Universidade Federal do Amazonas (UFAM)',
    summary:
      'Conquista do 1º lugar na seleção do Mestrado em Engenharia Civil no eixo de Estruturas pela UFAM. Aprofundamento em análise hiperestática, comportamento de estruturas de concreto armado e pesquisa aplicada à segurança estrutural.',
    proofPoint: 'Rigor acadêmico em Estruturas • UFAM',
    icon: Building2,
  },
];

const TECHNICAL_PILLARS: TechnicalPillar[] = [
  {
    code: 'P-01',
    title: 'Rigor Normativo Integral',
    description:
      'Todo laudo, parecer ou revisão de projeto é estruturado com rastreabilidade direta às normas brasileiras vigentes — sem achismos e com critérios verificáveis.',
    norms: ['ABNT NBR 6118', 'ABNT NBR 6120', 'ABNT NBR 16747'],
    icon: ShieldCheck,
  },
  {
    code: 'P-02',
    title: 'Domínio em Estruturas Hiperestáticas',
    description:
      'Compreensão profunda do equilíbrio, compatibilidade de deformações e redistribuição de esforços para validar criticamente qualquer modelo computacional.',
    norms: ['Método das Forças', 'Deslocamentos', 'Linha Elástica'],
    icon: Compass,
  },
  {
    code: 'P-03',
    title: 'Didática Aplicada de Alto Nível',
    description:
      'Capacidade de traduzir conceitos densos de mecânica das estruturas e editais exigentes em método claro, aplicável tanto na sala de aula quanto no canteiro.',
    norms: ['Mentorias', 'Cursos Técnicos', 'Concursos & Pós'],
    icon: BookOpen,
  },
  {
    code: 'P-04',
    title: 'Decisão Baseada em Evidência',
    description:
      'Diagnósticos fundamentados em vistoria criteriosa, levantamento patológico objetivo e memória de cálculo transparente para proteger vidas e patrimônio.',
    norms: ['Vistoria In Loco', 'Memória de Cálculo', 'Parecer Técnico'],
    icon: Scale,
  },
];

export function CredentialsSection() {
  return (
    <section
      id="credenciais"
      aria-labelledby="credenciais-heading"
      className="bg-slate-50 py-20 sm:py-24 lg:py-28 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header + Foto de Perfil */}
        <div className="flex flex-col-reverse gap-10 md:flex-row md:items-center md:justify-between">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
            01 // TRAJETÓRIA &amp; AUTORIDADE
          </p>
          <h2
            id="credenciais-heading"
            className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight"
          >
            Três seleções decisivas. Três primeiros lugares.
          </h2>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600">
            Na engenharia estrutural, autoridade não se constrói com discurso — comprova-se com
            desempenho mensurável, formação sólida na UFAM e responsabilidade técnica exercida na
            prática.
          </p>
        </div>

          <figure className="mx-auto w-48 shrink-0 sm:w-56 md:mx-0 lg:w-64">
            <div className="relative rounded-lg border border-slate-200 bg-white p-2 shadow-xs">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 rounded-t-lg bg-amber-500"
              />
              <img
                src={perfilFoto}
                alt={PROFILE.engineerName}
                width={300}
                height={400}
                loading="lazy"
                decoding="async"
                className="block aspect-[3/4] w-full rounded-md object-cover object-top"
              />
            </div>
            <figcaption className="mt-3 text-center md:text-left">
              <span className="block text-base font-bold text-slate-900">
                {PROFILE.engineerName}
              </span>
              <span className="mt-0.5 block font-mono text-[11px] uppercase tracking-wider text-slate-500">
                Engenheiro Civil • Estruturas (UFAM)
              </span>
            </figcaption>
          </figure>
        </div>

        {/* Triple 1st Place Milestone Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {MILESTONES.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.index}
                className="relative flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 sm:p-7 shadow-xs hover:border-slate-300 transition-colors"
              >
                {/* Top Amber Precision Accent Line */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-1 rounded-t-lg bg-amber-500"
                />

                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-sm border border-amber-500/35 bg-amber-50 px-2.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-700">
                        <Award className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                        {item.badge}
                      </span>
                      {item.tag && (
                        <span className="inline-flex items-center rounded-sm border border-blue-200 bg-blue-50 px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-blue-700">
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-xs text-slate-400">{item.index}</span>
                  </div>

                  <div className="mt-5 flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-700">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-slate-500">
                        {item.institution}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600">{item.summary}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium text-slate-700">
                    {item.proofPoint}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
                </div>
              </article>
            );
          })}
        </div>

        {/* Pilares da Atuação Técnica */}
        <div className="mt-16 rounded-lg border border-slate-200 bg-white p-6 sm:p-8 lg:p-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 border-b border-slate-200 pb-6">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-500">
                MÉTODO &amp; CRITÉRIO TÉCNICO
              </p>
              <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Pilares da Atuação Técnica
              </h3>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              A mesma precisão exigida na pesquisa de mestrado e no serviço público aplicada a
              cada entrega profissional e didática.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TECHNICAL_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.code}
                  className="flex flex-col justify-between rounded-md border border-slate-200/90 bg-slate-50/70 p-5"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-9 w-9 items-center justify-center rounded border border-blue-200 bg-white text-blue-600">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-[11px] text-slate-400">{pillar.code}</span>
                    </div>

                    <h4 className="mt-4 text-base font-bold text-slate-900">{pillar.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>

                  {pillar.norms && (
                    <div className="mt-4 pt-3 border-t border-slate-200/80 flex flex-wrap gap-1.5">
                      {pillar.norms.map((norm) => (
                        <span
                          key={norm}
                          className="rounded bg-white border border-slate-200 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600"
                        >
                          {norm}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
