import {
  Award,
  BookOpen,
  Building2,
  Code2,
  Compass,
  GraduationCap,
  Instagram,
  Landmark,
  MapPin,
  Scale,
  ShieldCheck,
  Youtube,
} from 'lucide-react';
import perfilFoto from '../assets/perfil.jpg';
import { PROFILE } from '../data/profile';
import type { PageProps } from '../navigation';

interface Milestone {
  year: string;
  badge?: string;
  title: string;
  institution: string;
  detail: string;
  icon: typeof GraduationCap;
}

/** Conquistas extraídas de about.txt. */
const MILESTONES: Milestone[] = [
  {
    year: '2014',
    badge: '1º lugar',
    title: 'Ingresso em Engenharia Civil — PSE/2014',
    institution: 'Universidade Federal do Amazonas (UFAM)',
    detail: 'Aprovação em 1º lugar no PSE/2014 para o curso de Engenharia Civil.',
    icon: GraduationCap,
  },
  {
    year: '2019',
    title: 'Graduação em Engenharia Civil',
    institution: 'Universidade Federal do Amazonas (UFAM)',
    detail: 'Engenheiro Civil graduado pela UFAM.',
    icon: Building2,
  },
  {
    year: 'SEDUC/AM',
    title: 'Responsável Técnico de Engenharia',
    institution: 'Secretaria de Estado de Educação do Amazonas',
    detail: 'Atuação como Responsável Técnico de Engenharia na rede estadual de educação.',
    icon: Landmark,
  },
  {
    year: 'Atual',
    badge: '1º lugar',
    title: 'Engenheiro Civil — SEMED Manaus',
    institution: 'Secretaria Municipal de Educação de Manaus',
    detail: 'Cargo atual, no qual foi aprovado em 1º lugar.',
    icon: Landmark,
  },
  {
    year: 'CGM/Manaus',
    badge: '5º lugar',
    title: 'Auditor de Controle Interno (Obras Públicas)',
    institution: 'Controladoria-Geral do Município de Manaus',
    detail: 'Aprovado em 5º lugar, aguardando nomeação.',
    icon: Scale,
  },
  {
    year: 'PPGEC/2027',
    badge: '1º lugar',
    title: 'Mestrado em Engenharia Civil — Estruturas',
    institution: 'PPGEC • Universidade Federal do Amazonas (UFAM)',
    detail: '1º lugar na seleção do Mestrado em Engenharia Civil, eixo de Estruturas.',
    icon: Award,
  },
];

const EXPERTISE = [
  'Gestão e fiscalização de contratos de manutenção predial',
  'Elaboração de estudos técnicos',
  'Avaliação de imóveis',
  'Obras públicas',
  'Lei nº 14.133/2021',
  'Jurisprudência e acórdãos do TCU',
];

const PILLARS = [
  {
    title: 'Rigor normativo',
    description:
      'Laudos, pareceres e revisões com rastreabilidade às normas brasileiras vigentes e critérios verificáveis.',
    icon: ShieldCheck,
  },
  {
    title: 'Domínio em estruturas hiperestáticas',
    description:
      'Equilíbrio, compatibilidade de deformações e redistribuição de esforços para validar criticamente modelos computacionais.',
    icon: Compass,
  },
  {
    title: 'Didática aplicada',
    description:
      'Conceitos densos de mecânica das estruturas traduzidos em método claro, da sala de aula ao canteiro.',
    icon: BookOpen,
  },
  {
    title: 'Engenharia + tecnologia',
    description:
      'Desenvolvimento autoral de softwares e ferramentas técnicas desde antes das IAs generativas.',
    icon: Code2,
  },
];

export function AboutPage({ onNavigate }: PageProps) {
  const { social } = PROFILE;

  return (
    <div className="bg-slate-50 text-slate-900">
      {/* Cabeçalho: foto + bio */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-20 md:grid-cols-[auto_1fr] md:items-start lg:gap-14 lg:px-8">
          <figure className="mx-auto w-52 shrink-0 sm:w-60 md:mx-0 lg:w-72">
            <div className="relative rounded-lg border border-slate-200 bg-white p-2 shadow-xs">
              <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 rounded-t-lg bg-amber-500" />
              <img
                src={perfilFoto}
                alt={PROFILE.engineerName}
                width={300}
                height={400}
                decoding="async"
                className="block aspect-[3/4] w-full rounded-md object-cover object-top"
              />
            </div>
            <figcaption className="mt-3 text-center md:text-left">
              <span className="block text-base font-bold text-slate-900">{PROFILE.engineerName}</span>
              <span className="mt-0.5 block font-mono text-[11px] uppercase tracking-wider text-slate-500">
                Engenheiro Civil • Estruturas (UFAM)
              </span>
              <span className="mt-2 flex items-center justify-center gap-1.5 text-xs text-slate-500 md:justify-start">
                <MapPin className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" /> Manaus, AM
              </span>
            </figcaption>
            <div className="mt-4 flex flex-col gap-2">
              <a
                href={social.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-700 transition-colors hover:border-amber-500 hover:text-slate-900"
              >
                <Instagram className="h-4 w-4 text-amber-600" aria-hidden="true" />
                {social.instagramHandle}
              </a>
              <a
                href={social.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-700 transition-colors hover:border-amber-500 hover:text-slate-900"
              >
                <Youtube className="h-4 w-4 text-amber-600" aria-hidden="true" />
                {social.youtubeHandle}
              </a>
            </div>
          </figure>

          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-amber-600">Sobre</p>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">
              {PROFILE.engineerName}
            </h1>
            <div className="mt-6 space-y-5 text-justify hyphens-auto text-base leading-relaxed text-slate-700 sm:text-lg">
              <p>
                Engenheiro Civil graduado pela Universidade Federal do Amazonas (UFAM/2019), onde
                ingressou em <strong className="text-slate-900">1º lugar no PSE/2014</strong> e
                conquistou o <strong className="text-slate-900">1º lugar na seleção do Mestrado em
                Engenharia Civil</strong> (eixo de Estruturas) PPGEC/2027.
              </p>
              <p>
                Atualmente, atua como Eng. Civil na Secretaria Municipal de Educação (SEMED Manaus) —
                cargo no qual foi <strong className="text-slate-900">aprovado em 1º lugar</strong> — e
                atuou como Responsável Técnico de Engenharia na Secretaria de Estado de Educação do
                Amazonas (SEDUC/AM). Sua prática é voltada para a gestão e fiscalização de contratos
                de manutenção predial, elaboração de estudos técnicos e avaliação de imóveis, com
                sólida atuação em obras públicas, domínio da Nova Lei de Licitações e Contratos (Lei
                nº 14.133/2021) e alinhamento técnico à jurisprudência e aos acórdãos do Tribunal de
                Contas da União (TCU).
              </p>
              <p>
                Aliando a engenharia à tecnologia, possui amplo domínio de lógica e linguagens de
                programação, com histórico de desenvolvimento autoral de softwares e ferramentas
                técnicas ainda antes do advento das inteligências artificiais generativas.
              </p>
              <p>
                Complementando sua trajetória no setor público e na área de governança, foi aprovado
                em <strong className="text-slate-900">5º lugar</strong> para o cargo de Auditor de
                Controle Interno (Obras Públicas) na Controladoria-Geral do Município de Manaus
                (CGM/Manaus), aguardando nomeação.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {EXPERTISE.map((item) => (
                <span
                  key={item}
                  className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Linha do tempo */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-slate-500">Trajetória</p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Formação, aprovações e atuação pública
        </h2>
        <ol className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MILESTONES.map((m) => {
            const Icon = m.icon;
            return (
              <li
                key={m.title}
                className="relative rounded-lg border border-slate-200 bg-white p-6 shadow-xs"
              >
                <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 rounded-t-lg bg-amber-500" />
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-slate-500">{m.year}</span>
                  {m.badge && (
                    <span className="inline-flex items-center gap-1 rounded-sm border border-amber-500/35 bg-amber-50 px-2 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider text-amber-700">
                      <Award className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                      {m.badge}
                    </span>
                  )}
                </div>
                <div className="mt-4 flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-700">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-bold leading-snug text-slate-900">{m.title}</h3>
                    <p className="mt-1 font-mono text-xs text-slate-500">{m.institution}</p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{m.detail}</p>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Pilares + CTA */}
      <section className="bg-slate-950 text-slate-100">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-amber-400">
            Método &amp; critério técnico
          </p>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="rounded-lg border border-slate-800 bg-slate-900/60 p-5">
                  <Icon className="h-5 w-5 text-amber-400" aria-hidden="true" />
                  <h3 className="mt-3 font-bold text-white">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{p.description}</p>
                </div>
              );
            })}
          </div>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => onNavigate('servicos')}
              className="inline-flex items-center justify-center rounded-md bg-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 cursor-pointer"
            >
              Conhecer os serviços
            </button>
            <button
              type="button"
              onClick={() => onNavigate('softwares')}
              className="inline-flex items-center justify-center rounded-md border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-amber-500 hover:text-amber-300 cursor-pointer"
            >
              Ver softwares
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
