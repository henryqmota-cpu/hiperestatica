import { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Camera,
  Check,
  Copy,
  FileCheck2,
  Instagram,
  MessageSquare,
  PlayCircle,
  Video,
  Youtube,
} from 'lucide-react';
import { PROFILE } from '../data/profile';

interface YoutubeLesson {
  id: string;
  code: string;
  tag: string;
  duration: string;
  title: string;
  description: string;
  keyPoints: string[];
}

interface InstagramHighlight {
  code: string;
  format: string;
  title: string;
  description: string;
}

const YOUTUBE_LESSONS: YoutubeLesson[] = [
  {
    id: 'metodo-forcas',
    code: 'YT-01',
    tag: 'Análise Estrutural',
    duration: 'Aula Técnica',
    title: 'Vigas Hiperestáticas pelo Método das Forças',
    description:
      'Como escolher o sistema principal, montar a equação de compatibilidade de deslocamentos e traçar DEC e DMF com controle total de sinais.',
    keyPoints: [
      'Grau de hiperestaticidade e vinculações reais',
      'Equações de compatibilidade e verificação de equilíbrio',
      'Leitura física do diagrama de momento fletor',
    ],
  },
  {
    id: 'leitura-fissuras',
    code: 'YT-02',
    tag: 'Patologia & Laudos',
    duration: 'Estudo de Caso',
    title: 'Leitura Crítica de Fissuras em Concreto Armado',
    description:
      'Critérios de engenharia diagnóstica para distinguir fissuras de flexão, cisalhamento, retração e recalque diferencial à luz da NBR 6118.',
    keyPoints: [
      'Geometria e abertura característica das fissuras',
      'Sinais de alerta estrutural vs. anomalias não estruturais',
      'Encaminhamento técnico para laudo e monitoramento',
    ],
  },
  {
    id: 'concursos-primeiro-lugar',
    code: 'YT-03',
    tag: 'Concursos & Mestrado',
    duration: 'Estratégia',
    title: 'Como Estudar para 1º Lugar em Concursos de Engenharia',
    description:
      'Organização de estudo ativo, revisão direcionada por normas ABNT e resolução de questões clássicas de estruturas em bancas exigentes.',
    keyPoints: [
      'Priorização dos tópicos de maior peso técnico',
      'Domínio de normas essenciais sem leitura passiva',
      'Rotina de mensuração aplicada a concursos e mestrado',
    ],
  },
];

const INSTAGRAM_HIGHLIGHTS: InstagramHighlight[] = [
  {
    code: 'IG-01',
    format: 'Bastidores de Obra',
    title: 'Inspeções em Campo & Conferência Estrutural',
    description:
      'Registros comentados de vistorias, detalhamento de armaduras, ancoragens e verificação executiva no canteiro.',
  },
  {
    code: 'IG-02',
    format: 'Análises Estruturais',
    title: 'Modelagem Crítica e Erros Recorrentes',
    description:
      'Discussões diretas sobre apoios mal idealizados, flechas excessivas, torção e interpretação correta de softwares.',
  },
  {
    code: 'IG-03',
    format: 'Tiradas Técnicas',
    title: 'Normas ABNT Traduzidas para a Prática',
    description:
      'Sínteses visuais de critérios da NBR 6118, NBR 6120 e NBR 16747 para consulta rápida de engenheiros e estudantes.',
  },
];

export function ContentHubSection() {
  const [selectedLessonId, setSelectedLessonId] = useState<string>(YOUTUBE_LESSONS[0].id);
  const [copiedHandle, setCopiedHandle] = useState(false);

  const activeLesson =
    YOUTUBE_LESSONS.find((lesson) => lesson.id === selectedLessonId) ?? YOUTUBE_LESSONS[0];

  const handleCopyWhatsapp = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.social.whatsappHandle);
      setCopiedHandle(true);
      window.setTimeout(() => setCopiedHandle(false), 2200);
    } catch {
      setCopiedHandle(true);
      window.setTimeout(() => setCopiedHandle(false), 2200);
    }
  };

  return (
    <section
      id="conteudo"
      aria-labelledby="conteudo-heading"
      className="bg-slate-50 py-20 sm:py-24 lg:py-28 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-600">
              04 // CONTEÚDO &amp; CANAIS OFICIAIS
            </p>
            <h2
              id="conteudo-heading"
              className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight"
            >
              Autoridade técnica aberta ao escrutínio em cada canal oficial.
            </h2>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600">
              Acompanhe aulas aprofundadas de análise estrutural, bastidores de vistorias e
              conteúdos práticos nos perfis oficiais de {PROFILE.brandName}.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 font-mono text-xs">
            <span className="rounded border border-slate-200 bg-white px-3 py-1.5 text-slate-600">
              YouTube: <strong className="text-slate-900">{PROFILE.social.youtubeHandle}</strong>
            </span>
            <span className="rounded border border-slate-200 bg-white px-3 py-1.5 text-slate-600">
              IG / WhatsApp:{' '}
              <strong className="text-slate-900">{PROFILE.social.instagramHandle}</strong>
            </span>
          </div>
        </div>

        {/* Main Hub Layout */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Channel 1: YouTube Featured Interactive Curated Lessons */}
          <div className="lg:col-span-7 flex flex-col rounded-lg border border-slate-200 bg-white overflow-hidden shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-900 px-6 py-4 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-md bg-blue-600/20 border border-blue-500/40 text-blue-400">
                  <Youtube className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                    CANAL TÉCNICO NO YOUTUBE
                  </p>
                  <p className="font-mono text-sm font-semibold text-white">
                    {PROFILE.social.youtubeHandle}
                  </p>
                </div>
              </div>

              <a
                href={PROFILE.social.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Acessar canal no YouTube ${PROFILE.social.youtubeHandle}`}
                className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-500 transition-colors"
              >
                <span>Abrir YouTube</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-between gap-6">
              {/* Interactive Lesson Selector */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                    Aulas Técnicas em Destaque
                  </span>
                  <span className="font-mono text-[11px] text-slate-400">
                    Selecione um tema
                  </span>
                </div>

                <div className="space-y-2.5">
                  {YOUTUBE_LESSONS.map((lesson) => {
                    const isSelected = lesson.id === activeLesson.id;
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setSelectedLessonId(lesson.id)}
                        className={`w-full text-left rounded-md border p-4 transition-all cursor-pointer ${
                          isSelected
                            ? 'border-blue-500 bg-blue-50/50 shadow-2xs'
                            : 'border-slate-200 bg-slate-50/50 hover:border-slate-300 hover:bg-white'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-start gap-3">
                            <PlayCircle
                              className={`h-5 w-5 shrink-0 mt-0.5 ${
                                isSelected ? 'text-blue-600' : 'text-slate-400'
                              }`}
                              aria-hidden="true"
                            />
                            <div>
                              <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-wider">
                                <span className="text-blue-700 font-semibold">{lesson.tag}</span>
                                <span className="text-slate-400">•</span>
                                <span className="text-slate-500">{lesson.duration}</span>
                              </div>
                              <h3 className="mt-1 text-sm sm:text-base font-bold text-slate-900">
                                {lesson.title}
                              </h3>
                            </div>
                          </div>
                          <span className="font-mono text-[10px] text-slate-400 shrink-0">
                            {lesson.code}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Lesson Technical Syllabus Card */}
              <div className="rounded-md border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700">
                    <Video className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
                    Ementa da Aula Selecionada
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">
                    {activeLesson.code}
                  </span>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {activeLesson.description}
                </p>

                <ul className="mt-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {activeLesson.keyPoints.map((point) => (
                    <li
                      key={point}
                      className="rounded border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 leading-snug"
                    >
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 pt-3.5 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-xs text-slate-500">
                    Disponível no canal oficial {PROFILE.social.youtubeHandle}
                  </span>
                  <a
                    href={PROFILE.social.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-600"
                  >
                    <span>Assistir no canal</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Stack: Instagram + WhatsApp Official Channels */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Channel 2: Instagram */}
            <article className="rounded-lg border border-slate-200 bg-white p-6 shadow-2xs">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-200">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md border border-blue-200 bg-blue-50 text-blue-700">
                    <Instagram className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                      INSTAGRAM OFICIAL
                    </p>
                    <h3 className="font-mono text-sm font-bold text-slate-900">
                      {PROFILE.social.instagramHandle}
                    </h3>
                  </div>
                </div>

                <a
                  href={PROFILE.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Seguir Instagram ${PROFILE.social.instagramHandle}`}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 hover:border-blue-500 hover:text-blue-700 transition-colors"
                >
                  <span>Seguir perfil</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-4 space-y-3">
                {INSTAGRAM_HIGHLIGHTS.map((post) => (
                  <div
                    key={post.code}
                    className="rounded-md border border-slate-200/80 bg-slate-50/70 p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      <span className="inline-flex items-center gap-1.5 text-blue-700 font-semibold">
                        <Camera className="h-3 w-3" aria-hidden="true" />
                        {post.format}
                      </span>
                      <span>{post.code}</span>
                    </div>
                    <h4 className="mt-1 text-sm font-bold text-slate-900">{post.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {post.description}
                    </p>
                  </div>
                ))}
              </div>
            </article>

            {/* Channel 3: WhatsApp Direct Technical Contact */}
            <article className="rounded-lg border border-slate-800 bg-[#090E1A] p-6 text-slate-100 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-md border border-blue-500/40 bg-blue-600/15 text-blue-400">
                    <MessageSquare className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
                      ATENDIMENTO DIRETO • WHATSAPP
                    </p>
                    <h3 className="font-mono text-sm font-bold text-white">
                      {PROFILE.social.whatsappHandle}
                    </h3>
                  </div>
                </div>
                <span className="rounded border border-slate-700 bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                  BRIEFING TÉCNICO
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                Para agilizar seu atendimento em laudos, consultoria estrutural, mentorias ou
                cursos, utilize o <strong className="text-white">Diagnóstico Guiado</strong> logo
                abaixo para montar o resumo técnico e enviar diretamente ao WhatsApp{' '}
                <span className="font-mono text-blue-300">{PROFILE.social.whatsappHandle}</span>.
              </p>

              <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                <FileCheck2 className="h-4 w-4 text-blue-400 shrink-0" aria-hidden="true" />
                <span>Sua mensagem já chega estruturada com escopo, normas e contexto.</span>
              </div>

              <div className="mt-5 flex flex-col sm:flex-row gap-2.5">
                <a
                  href="#diagnostico"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-md bg-blue-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-blue-500 transition-colors"
                >
                  <span>Ir para Diagnóstico Guiado</span>
                  <ArrowDownRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyWhatsapp}
                  aria-label={`Copiar identificador ${PROFILE.social.whatsappHandle}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-3.5 py-2.5 font-mono text-xs font-medium text-slate-200 hover:border-blue-500/60 hover:text-white transition-colors cursor-pointer"
                >
                  {copiedHandle ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copiado!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                      <span>Copiar {PROFILE.social.whatsappHandle}</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
