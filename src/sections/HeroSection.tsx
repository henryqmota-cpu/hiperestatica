import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Award,
  Building2,
  GraduationCap,
  Instagram,
  Landmark,
  MapPin,
  MessageSquare,
  Youtube,
} from 'lucide-react';
import { PROFILE, type ServiceId } from '../data/profile';

export interface HeroSectionProps {
  onNavigateToService?: (serviceId: ServiceId) => void;
}

interface MeritItem {
  code: string;
  badge: string;
  title: string;
  institution: string;
  meta: string;
  icon: typeof GraduationCap;
}

const MERIT_ITEMS: MeritItem[] = [
  {
    code: 'M-01',
    badge: '1º LUGAR',
    title: 'Vestibular de Engenharia Civil',
    institution: 'Universidade Federal do Amazonas (UFAM)',
    meta: 'Acesso à graduação',
    icon: GraduationCap,
  },
  {
    code: 'M-02',
    badge: '1º LUGAR',
    title: 'Concurso de Analista — SEMED Manaus',
    institution: 'Secretaria Municipal de Educação',
    meta: 'Cargo atual • Serviço público',
    icon: Landmark,
  },
  {
    code: 'M-03',
    badge: '1º LUGAR',
    title: 'Mestrado em Engenharia Civil',
    institution: 'UFAM • Eixo de Estruturas',
    meta: 'Pós-graduação stricto sensu',
    icon: Building2,
  },
];

export function HeroSection({ onNavigateToService }: HeroSectionProps) {
  const handlePrimaryCta = () => {
    onNavigateToService?.('laudos');
    const target = document.getElementById('diagnostico');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="inicio"
      aria-label="Apresentação principal e autoridade técnica"
      className="relative overflow-hidden bg-[#090E1A] text-slate-100 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 border-b border-slate-800/80"
    >
      {/* Blueprint Engineering Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148, 163, 184, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.06) 1px, transparent 1px), linear-gradient(to right, rgba(37, 99, 235, 0.11) 1px, transparent 1px), linear-gradient(to bottom, rgba(37, 99, 235, 0.11) 1px, transparent 1px)',
          backgroundSize: '32px 32px, 32px 32px, 160px 160px, 160px 160px',
        }}
      />
      {/* Subtle structural blue radial depth — no generic purple */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 60% at 72% 28%, rgba(37, 99, 235, 0.14), transparent 70%), linear-gradient(180deg, rgba(9, 14, 26, 0.15) 0%, rgba(9, 14, 26, 0.85) 100%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top technical index bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-4 text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2.5">
            <span className="inline-block h-2 w-2 rounded-full bg-blue-500" />
            <span className="uppercase tracking-widest text-slate-300">
              {PROFILE.brandName} // {PROFILE.domain}
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <MapPin className="h-3.5 w-3.5 text-blue-400 shrink-0" aria-hidden="true" />
            <span>Manaus, AM • Atuação Presencial &amp; Nacional</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10 items-start">
          {/* Left Column: Authority Copy & Primary Actions */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col">
            {/* Exclusive Amber Merit Badge */}
            <div className="inline-flex w-fit items-center gap-2 rounded-sm border border-amber-400/35 bg-amber-500/10 px-3.5 py-1.5 mb-6">
              <Award className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
              <span className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-amber-300">
                TRÍPLICE 1º LUGAR • UFAM &amp; SEMED MANAUS
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] xl:text-5xl font-bold tracking-tight text-white leading-[1.12]">
              Engenharia Estrutural guiada por{' '}
              <span className="text-blue-400">rigor analítico</span> e autoridade comprovada.
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-300 max-w-2xl">
              Da teoria avançada no{' '}
              <strong className="font-semibold text-white">
                Mestrado em Estruturas da UFAM
              </strong>{' '}
              à responsabilidade técnica diária como{' '}
              <strong className="font-semibold text-white">
                Analista da SEMED Manaus
              </strong>
              . Decisões seguras em{' '}
              <span className="text-slate-100">
                laudos técnicos, consultoria estrutural, mentorias e cursos
              </span>{' '}
              para obras reais e profissionais de alto desempenho.
            </p>

            {/* Technical Spec Strip */}
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3 border-y border-slate-800/90 py-4 font-mono text-xs">
              <div>
                <p className="text-slate-500 uppercase tracking-wider text-[10px]">Formação</p>
                <p className="mt-0.5 text-slate-200 font-medium">Eng. Civil • UFAM</p>
              </div>
              <div>
                <p className="text-slate-500 uppercase tracking-wider text-[10px]">
                  Especialidade
                </p>
                <p className="mt-0.5 text-slate-200 font-medium">Análise &amp; Estruturas</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-slate-500 uppercase tracking-wider text-[10px]">
                  Base Normativa
                </p>
                <p className="mt-0.5 text-slate-200 font-medium">ABNT NBR 6118 / 16747</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
              <button
                type="button"
                onClick={handlePrimaryCta}
                className="inline-flex items-center justify-center gap-2.5 rounded-md bg-blue-600 px-6 py-3.5 text-sm sm:text-base font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 transition-colors cursor-pointer"
              >
                <span>Solicitar Laudo ou Consultoria</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <a
                href="#laboratorio"
                className="inline-flex items-center justify-center gap-2.5 rounded-md border border-slate-700 bg-slate-900/80 px-5 py-3.5 text-sm sm:text-base font-medium text-slate-100 hover:border-blue-500/70 hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 transition-colors"
              >
                <Activity className="h-4 w-4 text-blue-400 shrink-0" aria-hidden="true" />
                <span>Testar Laboratório Hiperestático</span>
              </a>
            </div>

            {/* Discreet Official Channels Quick Bar */}
            <div className="mt-8 pt-6 border-t border-slate-800/80">
              <p className="font-mono text-[11px] uppercase tracking-widest text-slate-500 mb-3">
                Canais Oficiais
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={PROFILE.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Instagram oficial ${PROFILE.social.instagramHandle}`}
                  className="inline-flex items-center gap-2 rounded border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-mono text-slate-300 hover:border-blue-500/50 hover:text-white transition-colors"
                >
                  <Instagram className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                  <span>{PROFILE.social.instagramHandle}</span>
                  <ArrowUpRight className="h-3 w-3 text-slate-500" aria-hidden="true" />
                </a>

                <a
                  href="#diagnostico"
                  aria-label={`Contato técnico via WhatsApp ${PROFILE.social.whatsappHandle}`}
                  className="inline-flex items-center gap-2 rounded border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-mono text-slate-300 hover:border-blue-500/50 hover:text-white transition-colors"
                >
                  <MessageSquare className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                  <span>WhatsApp {PROFILE.social.whatsappHandle}</span>
                </a>

                <a
                  href={PROFILE.social.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`YouTube oficial ${PROFILE.social.youtubeHandle}`}
                  className="inline-flex items-center gap-2 rounded border border-slate-800 bg-slate-900/70 px-3 py-1.5 text-xs font-mono text-slate-300 hover:border-blue-500/50 hover:text-white transition-colors"
                >
                  <Youtube className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
                  <span>{PROFILE.social.youtubeHandle}</span>
                  <ArrowUpRight className="h-3 w-3 text-slate-500" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Precision Structural Blueprint + 3x First Place Cards */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="rounded-lg border border-slate-800 bg-slate-900/80 backdrop-blur-sm overflow-hidden shadow-2xl shadow-black/40">
              {/* Blueprint Header */}
              <div className="flex items-center justify-between border-b border-slate-800 bg-slate-950/70 px-4 py-3 font-mono text-[11px]">
                <div className="flex items-center gap-2 text-slate-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
                  <span className="uppercase tracking-wider">
                    PRANCHA 01 // VIGA CONTÍNUA HIPERESTÁTICA
                  </span>
                </div>
                <span className="text-slate-500">GH = 2 • EI = CTE</span>
              </div>

              {/* Technical Structural SVG Blueprint */}
              <div className="relative px-4 pt-5 pb-4 border-b border-slate-800/90 bg-[#0B1222]">
                <svg
                  viewBox="0 0 560 220"
                  role="img"
                  aria-label="Diagrama técnico estilizado de viga contínua hiperestática engastada-apoiada com carregamento distribuído e diagrama de momento fletor"
                  className="w-full h-auto block"
                >
                  <defs>
                    <pattern
                      id="hero-mini-grid"
                      width="20"
                      height="20"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 20 0 L 0 0 0 20"
                        fill="none"
                        stroke="rgba(148,163,184,0.08)"
                        strokeWidth="0.75"
                      />
                    </pattern>
                    <linearGradient id="dmf-pos" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.06" />
                    </linearGradient>
                    <linearGradient id="dmf-neg" x1="0" y1="1" x2="0" y2="0">
                      <stop offset="0%" stopColor="#F87171" stopOpacity="0.3" />
                      <stop offset="100%" stopColor="#F87171" stopOpacity="0.06" />
                    </linearGradient>
                  </defs>

                  <rect x="0" y="0" width="560" height="220" fill="url(#hero-mini-grid)" />

                  {/* Top load line q(x) */}
                  <line
                    x1="60"
                    y1="30"
                    x2="500"
                    y2="30"
                    stroke="#60A5FA"
                    strokeWidth="1.5"
                  />
                  {/* Distributed load arrows */}
                  {[60, 104, 148, 192, 236, 280, 324, 368, 412, 456, 500].map((x) => (
                    <g key={x}>
                      <line
                        x1={x}
                        y1="30"
                        x2={x}
                        y2="62"
                        stroke="#60A5FA"
                        strokeWidth="1.15"
                        strokeOpacity="0.85"
                      />
                      <polygon
                        points={`${x},66 ${x - 3.2},59 ${x + 3.2},59`}
                        fill="#60A5FA"
                      />
                    </g>
                  ))}
                  <text
                    x="280"
                    y="20"
                    textAnchor="middle"
                    fill="#93C5FD"
                    fontSize="11"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    q (kN/m) — Carregamento Distribuído Uniforme
                  </text>

                  {/* Fixed support at A (left wall hatching) */}
                  <line x1="60" y1="48" x2="60" y2="96" stroke="#CBD5E1" strokeWidth="2.5" />
                  {[52, 60, 68, 76, 84, 92].map((y) => (
                    <line
                      key={y}
                      x1="60"
                      y1={y}
                      x2="48"
                      y2={y + 8}
                      stroke="#64748B"
                      strokeWidth="1.2"
                    />
                  ))}

                  {/* Main Structural Beam Axis */}
                  <line
                    x1="60"
                    y1="72"
                    x2="500"
                    y2="72"
                    stroke="#F8FAFC"
                    strokeWidth="4"
                    strokeLinecap="square"
                  />

                  {/* Internal Support B (Pin) at x = 300 */}
                  <polygon
                    points="300,74 290,90 310,90"
                    fill="none"
                    stroke="#CBD5E1"
                    strokeWidth="1.75"
                  />
                  <line x1="286" y1="90" x2="314" y2="90" stroke="#64748B" strokeWidth="1.4" />

                  {/* Right Support C (Roller) at x = 500 */}
                  <polygon
                    points="500,74 490,88 510,88"
                    fill="none"
                    stroke="#CBD5E1"
                    strokeWidth="1.75"
                  />
                  <circle cx="494" cy="92" r="2.2" fill="#94A3B8" />
                  <circle cx="506" cy="92" r="2.2" fill="#94A3B8" />
                  <line x1="486" y1="96" x2="514" y2="96" stroke="#64748B" strokeWidth="1.4" />

                  {/* Node labels */}
                  <text
                    x="68"
                    y="92"
                    fill="#94A3B8"
                    fontSize="10"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    A (Engaste)
                  </text>
                  <text
                    x="300"
                    y="106"
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="10"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    B
                  </text>
                  <text
                    x="500"
                    y="110"
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="10"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    C
                  </text>

                  {/* Bending Moment Diagram (DMF — Brazilian convention: + down, - up) */}
                  <line
                    x1="60"
                    y1="158"
                    x2="500"
                    y2="158"
                    stroke="#475569"
                    strokeWidth="1"
                    strokeDasharray="4 3"
                  />

                  {/* Negative Moment at A */}
                  <path
                    d="M 60 158 L 60 128 Q 92 152 115 158 Z"
                    fill="url(#dmf-neg)"
                    stroke="#F87171"
                    strokeWidth="1.6"
                  />
                  {/* Positive Moment Span 1 (downward) */}
                  <path
                    d="M 115 158 Q 185 198 252 158 Z"
                    fill="url(#dmf-pos)"
                    stroke="#3B82F6"
                    strokeWidth="1.8"
                  />
                  {/* Negative Moment over internal support B */}
                  <path
                    d="M 252 158 Q 278 140 300 124 Q 322 142 344 158 Z"
                    fill="url(#dmf-neg)"
                    stroke="#F87171"
                    strokeWidth="1.6"
                  />
                  {/* Positive Moment Span 2 (downward) */}
                  <path
                    d="M 344 158 Q 422 204 500 158 Z"
                    fill="url(#dmf-pos)"
                    stroke="#3B82F6"
                    strokeWidth="1.8"
                  />

                  {/* Key markers on DMF */}
                  <circle cx="60" cy="128" r="2.8" fill="#F87171" />
                  <circle cx="300" cy="124" r="2.8" fill="#F87171" />
                  <circle cx="184" cy="178" r="2.8" fill="#60A5FA" />
                  <circle cx="422" cy="181" r="2.8" fill="#60A5FA" />

                  <text
                    x="14"
                    y="161"
                    fill="#94A3B8"
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    DMF
                  </text>
                  <text
                    x="70"
                    y="128"
                    fill="#FCA5A5"
                    fontSize="10"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    MA (-)
                  </text>
                  <text
                    x="308"
                    y="124"
                    fill="#FCA5A5"
                    fontSize="10"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    MB (-)
                  </text>
                  <text
                    x="184"
                    y="196"
                    textAnchor="middle"
                    fill="#93C5FD"
                    fontSize="10"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    M1 (+) tração inf.
                  </text>
                  <text
                    x="422"
                    y="198"
                    textAnchor="middle"
                    fill="#93C5FD"
                    fontSize="10"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    M2 (+) tração inf.
                  </text>

                  {/* Dimension Footer Line */}
                  <line x1="60" y1="212" x2="300" y2="212" stroke="#334155" strokeWidth="1" />
                  <line x1="300" y1="212" x2="500" y2="212" stroke="#334155" strokeWidth="1" />
                  <text
                    x="180"
                    y="210"
                    textAnchor="middle"
                    fill="#64748B"
                    fontSize="9.5"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    VÃO L1
                  </text>
                  <text
                    x="400"
                    y="210"
                    textAnchor="middle"
                    fill="#64748B"
                    fontSize="9.5"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                  >
                    VÃO L2
                  </text>
                </svg>
              </div>

              {/* 3 First Place Cards — Precision Merit Ledger */}
              <div className="p-4 sm:p-5 bg-slate-900/90">
                <div className="flex items-center justify-between mb-3.5">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-slate-400">
                    REGISTRO DE MÉRITO // TRÍPLICE 1º LUGAR
                  </span>
                  <span className="font-mono text-[10px] text-amber-400/90">
                    VERIFICÁVEL
                  </span>
                </div>

                <div className="space-y-2.5">
                  {MERIT_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.code}
                        className="group flex items-start gap-3.5 rounded-md border border-slate-800 bg-slate-950/75 p-3.5 hover:border-amber-500/40 transition-colors"
                      >
                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded border border-slate-800 bg-slate-900 text-slate-300 group-hover:border-amber-500/35 group-hover:text-amber-300 transition-colors">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center rounded-sm border border-amber-400/40 bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-amber-300">
                              {item.badge}
                            </span>
                            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                              {item.code} • {item.meta}
                            </span>
                          </div>
                          <h2 className="mt-1 text-sm font-semibold text-white leading-snug">
                            {item.title}
                          </h2>
                          <p className="text-xs text-slate-400 mt-0.5">{item.institution}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
