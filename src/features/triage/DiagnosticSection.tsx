import { useEffect, useMemo, useState } from 'react';
import {
  ClipboardCheck,
  Copy,
  Check,
  MessageCircle,
  FileSearch,
  Compass,
  GraduationCap,
  BookOpen,
  Sparkles,
  ExternalLink,
  X,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { PROFILE, type ServiceId } from '../../data/profile';

export interface DiagnosticSectionProps {
  selectedService?: ServiceId;
  prefilledContext?: string;
}

interface ServiceDefinition {
  id: ServiceId;
  label: string;
  shortLabel: string;
  tagline: string;
  recommendedModality: string;
  norms: string[];
  nextSteps: string[];
}

const SERVICE_DEFS: Record<ServiceId, ServiceDefinition> = {
  laudos: {
    id: 'laudos',
    label: 'Laudos & Patologia Estrutural',
    shortLabel: 'Laudos Técnicos',
    tagline: 'Inspeção, diagnóstico de manifestações patológicas e emissão de laudo com ART.',
    recommendedModality: 'Vistoria Técnica Estrutural + Laudo Conclusivo com ART',
    norms: ['ABNT NBR 13752', 'ABNT NBR 16747', 'ABNT NBR 6118', 'ABNT NBR 15575'],
    nextSteps: [
      'Triagem inicial por fotos, plantas disponíveis e histórico da manifestação.',
      'Definição do escopo de vistoria (presencial em Manaus/AM ou parecer remoto) e proposta formal.',
      'Emissão do laudo técnico fundamentado com recomendações de intervenção e ART.',
    ],
  },
  consultoria: {
    id: 'consultoria',
    label: 'Consultoria & Revisão Estrutural',
    shortLabel: 'Consultoria',
    tagline: 'Concepção estrutural, verificação independente (peer review) e reforços.',
    recommendedModality: 'Consultoria Técnica & Verificação Estrutural Independente',
    norms: ['ABNT NBR 6118', 'ABNT NBR 6120', 'ABNT NBR 6123', 'ABNT NBR 8681'],
    nextSteps: [
      'Recebimento de pranchas, modelos estruturais ou memorial descritivo para avaliação preliminar.',
      'Reunião técnica de alinhamento para definição de premissas, prazos e entregáveis.',
      'Entrega de parecer estrutural com otimizações, verificações normativas e soluções executivas.',
    ],
  },
  mentorias: {
    id: 'mentorias',
    label: 'Mentorias Individuais & Carreira',
    shortLabel: 'Mentorias',
    tagline: 'Direcionamento estratégico para concursos públicos, mestrado ou prática em estruturas.',
    recommendedModality: 'Mentoria Técnica Individual 1:1 com Plano Personalizado',
    norms: ['Edital / Bancas de Engenharia', 'Teoria das Estruturas', 'NBR 6118 Aplicada'],
    nextSteps: [
      'Diagnóstico do seu nível atual, metas de prazo e lacunas técnicas prioritárias.',
      'Estruturação do cronograma de estudos, exercícios comentados ou revisão de casos práticos.',
      'Acompanhamento contínuo com sessões ao vivo e correção direcionada.',
    ],
  },
  cursos: {
    id: 'cursos',
    label: 'Cursos & Treinamentos Técnicos',
    shortLabel: 'Cursos',
    tagline: 'Formação estruturada com base analítica sólida e aplicação direta em projetos.',
    recommendedModality: 'Trilha de Formação em Engenharia Estrutural',
    norms: ['Mecânica das Estruturas', 'Hiperestática Analítica', 'Concreto Armado (NBR 6118)'],
    nextSteps: [
      'Indicação do módulo ou turma mais aderente ao seu momento profissional ou acadêmico.',
      'Envio da ementa detalhada, carga horária e condições de acesso.',
      'Acesso à comunidade técnica e materiais de apoio para estudo aplicado.',
    ],
  },
};

const SERVICE_ORDER: ServiceId[] = ['laudos', 'consultoria', 'mentorias', 'cursos'];

const LAUDO_PATHOLOGIES = [
  'Trincas e fissuras em vigas, pilares ou lajes',
  'Corrosão de armaduras / desplacamento de concreto',
  'Recalques diferenciais / movimentação de fundação',
  'Flechas excessivas ou vibrações anormais',
  'Vistoria preventiva / recebimento de imóvel',
  'Parecer técnico para reforma ou remoção de parede',
] as const;

const LAUDO_BUILDINGS = [
  'Residência unifamiliar',
  'Edifício / Condomínio',
  'Galpão comercial ou industrial',
  'Edificação pública / institucional',
] as const;

const LAUDO_URGENCIES = [
  'Avaliação programada',
  'Prioritária (evolução recente)',
  'Emergencial (indício de risco)',
] as const;

const LOCATIONS = [
  'Manaus/AM (Presencial)',
  'Interior do Amazonas',
  'Outro estado do Brasil (Remoto / Sob consulta)',
] as const;

const CONSULT_PHASES = [
  'Concepção estrutural / Estudo preliminar',
  'Verificação independente de projeto (Peer Review)',
  'Obra em execução / Compatibilização',
  'Reforço estrutural ou mudança de uso',
] as const;

const CONSULT_AREAS = [
  'Até 250 m²',
  '250 m² a 1.000 m²',
  '1.000 m² a 5.000 m²',
  'Acima de 5.000 m²',
] as const;

const CONSULT_SYSTEMS = [
  'Concreto armado moldado in loco',
  'Estrutura metálica ou mista',
  'Alvenaria estrutural',
  'Pré-moldado / Protendido',
] as const;

const MENTOR_GOALS = [
  'Concurso Público (Engenharia Civil / Estruturas)',
  'Mestrado / Pós-graduação em Estruturas',
  'Prática Estrutural & Revisão de Projetos',
  'Carreira & Posicionamento Técnico',
] as const;

const MENTOR_STAGES = [
  'Graduando em Engenharia Civil',
  'Recém-formado',
  'Engenheiro atuante em obra/escritório',
  'Candidato em reta final de concurso',
] as const;

const MENTOR_FORMATS = [
  'Sessão diagnóstica pontual',
  'Acompanhamento mensal contínuo',
  'Revisão técnica de projeto ou dissertação',
] as const;

const COURSE_LEVELS = [
  'Base (Estática e Resistência dos Materiais)',
  'Intermediário (Hiperestática e Concreto Armado)',
  'Avançado (Análise Matricial e Projetos Reais)',
] as const;

const COURSE_TOPICS = [
  'Hiperestática & Teoria das Estruturas',
  'Concreto Armado na Prática (NBR 6118)',
  'Preparação para Concursos de Engenharia',
  'Patologia, Inspeção e Laudos Técnicos',
] as const;

const COURSE_FORMATS = [
  'Curso online / Aulas gravadas',
  'Turma ao vivo com resolução de casos',
  'Treinamento in-company para equipe técnica',
] as const;

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback abaixo
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function DiagnosticSection({
  selectedService,
  prefilledContext,
}: DiagnosticSectionProps) {
  const [service, setService] = useState<ServiceId>(selectedService ?? 'laudos');

  // Campos de identificação opcional
  const [clientName, setClientName] = useState('');

  // Campos específicos: Laudos
  const [pathology, setPathology] = useState<string>(LAUDO_PATHOLOGIES[0]);
  const [buildingType, setBuildingType] = useState<string>(LAUDO_BUILDINGS[1]);
  const [laudoUrgency, setLaudoUrgency] = useState<string>(LAUDO_URGENCIES[0]);
  const [location, setLocation] = useState<string>(LOCATIONS[0]);

  // Campos específicos: Consultoria
  const [consultPhase, setConsultPhase] = useState<string>(CONSULT_PHASES[1]);
  const [consultArea, setConsultArea] = useState<string>(CONSULT_AREAS[1]);
  const [consultSystem, setConsultSystem] = useState<string>(CONSULT_SYSTEMS[0]);

  // Campos específicos: Mentorias
  const [mentorGoal, setMentorGoal] = useState<string>(MENTOR_GOALS[0]);
  const [mentorStage, setMentorStage] = useState<string>(MENTOR_STAGES[2]);
  const [mentorFormat, setMentorFormat] = useState<string>(MENTOR_FORMATS[1]);

  // Campos específicos: Cursos
  const [courseLevel, setCourseLevel] = useState<string>(COURSE_LEVELS[1]);
  const [courseTopic, setCourseTopic] = useState<string>(COURSE_TOPICS[0]);
  const [courseFormat, setCourseFormat] = useState<string>(COURSE_FORMATS[0]);

  // Observações (preenchidas automaticamente se vier contexto do Laboratório)
  const [notes, setNotes] = useState<string>(prefilledContext ?? '');
  const [hasLabContext, setHasLabContext] = useState<boolean>(Boolean(prefilledContext));

  // Feedbacks de interface
  const [copied, setCopied] = useState(false);
  const [showNicknameNotice, setShowNicknameNotice] = useState(false);

  // Sincroniza serviço quando selecionado via Hero/Services/BeamLab
  useEffect(() => {
    if (selectedService) {
      setService(selectedService);
    }
  }, [selectedService]);

  // Sincroniza observações quando um cenário vem do Laboratório Hiperestático
  useEffect(() => {
    if (prefilledContext && prefilledContext.trim().length > 0) {
      setNotes(prefilledContext);
      setHasLabContext(true);
    }
  }, [prefilledContext]);

  const activeDef = SERVICE_DEFS[service];

  const briefingText = useMemo(() => {
    const header = `Olá! Vim pelo site ${PROFILE.domain} (${PROFILE.brandName}) e gostaria de solicitar atendimento técnico.`;
    const lines: string[] = [header, ''];

    if (clientName.trim()) {
      lines.push(`Nome: ${clientName.trim()}`);
    }
    lines.push(`Serviço de Interesse: ${activeDef.label}`);

    if (service === 'laudos') {
      lines.push(`Manifestação / Demanda: ${pathology}`);
      lines.push(`Tipo de Edificação: ${buildingType}`);
      lines.push(`Localidade: ${location}`);
      lines.push(`Prioridade: ${laudoUrgency}`);
    } else if (service === 'consultoria') {
      lines.push(`Fase do Empreendimento: ${consultPhase}`);
      lines.push(`Área Aproximada: ${consultArea}`);
      lines.push(`Sistema Estrutural: ${consultSystem}`);
      lines.push(`Localidade: ${location}`);
    } else if (service === 'mentorias') {
      lines.push(`Objetivo Principal: ${mentorGoal}`);
      lines.push(`Momento Atual: ${mentorStage}`);
      lines.push(`Formato Desejado: ${mentorFormat}`);
    } else {
      lines.push(`Nível Atual: ${courseLevel}`);
      lines.push(`Foco Técnico: ${courseTopic}`);
      lines.push(`Formato Preferido: ${courseFormat}`);
    }

    if (notes.trim()) {
      lines.push('', 'Detalhes / Observações Técnicas:', notes.trim());
    }

    lines.push('', `Modalidade sugerida na triagem: ${activeDef.recommendedModality}`);

    return lines.join('\n');
  }, [
    clientName,
    activeDef.label,
    activeDef.recommendedModality,
    service,
    pathology,
    buildingType,
    location,
    laudoUrgency,
    consultPhase,
    consultArea,
    consultSystem,
    mentorGoal,
    mentorStage,
    mentorFormat,
    courseLevel,
    courseTopic,
    courseFormat,
    notes,
  ]);

  const handleCopyBriefing = async () => {
    const ok = await copyTextToClipboard(briefingText);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  };

  const handleWhatsAppAction = async () => {
    const cleanPhone = PROFILE.social.whatsappPhone.replace(/\D/g, '');
    if (cleanPhone.length >= 10) {
      const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(briefingText)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }

    // Sem número direto configurado em profile.ts: copia automaticamente e instrui o contato oficial via nickname
    const ok = await copyTextToClipboard(briefingText);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    }
    setShowNicknameNotice(true);
  };

  const renderServiceIcon = (id: ServiceId, active: boolean) => {
    const cls = `h-4 w-4 ${active ? 'text-blue-600' : 'text-slate-500'}`;
    switch (id) {
      case 'laudos':
        return <FileSearch className={cls} />;
      case 'consultoria':
        return <Compass className={cls} />;
      case 'mentorias':
        return <GraduationCap className={cls} />;
      case 'cursos':
        return <BookOpen className={cls} />;
    }
  };

  return (
    <section
      id="diagnostico"
      className="relative bg-slate-50 py-20 sm:py-24 lg:py-28 text-slate-900 border-t border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho Editorial */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-blue-600">
            05 // DIAGNÓSTICO &amp; ATENDIMENTO
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
            Triagem Técnica de Solicitação
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            Configure o escopo da sua demanda em menos de um minuto. O assistente organiza um
            briefing técnico padronizado com normas aplicáveis e direciona o contato direto com o{' '}
            <span className="font-semibold text-slate-900">{PROFILE.social.whatsappHandle}</span>.
          </p>
        </div>

        {/* Grade Principal: Formulário Dinâmico + Resumo Técnico Ao Vivo */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Coluna Esquerda: Assistente de Triagem */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm">
              {/* Passo 1: Seleção do Serviço */}
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                    01. Selecione a frente de atendimento
                  </span>
                  <span className="font-mono text-[11px] text-blue-600">
                    {activeDef.shortLabel}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {SERVICE_ORDER.map((id) => {
                    const def = SERVICE_DEFS[id];
                    const active = service === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setService(id)}
                        aria-pressed={active}
                        className={`flex flex-col items-start gap-1.5 rounded-xl border p-3 text-left transition ${
                          active
                            ? 'border-blue-600 bg-blue-50/70 text-slate-950 ring-1 ring-blue-600/20'
                            : 'border-slate-200 bg-slate-50/60 text-slate-600 hover:border-slate-300 hover:bg-white hover:text-slate-900'
                        }`}
                      >
                        {renderServiceIcon(id, active)}
                        <span className="text-xs font-semibold leading-snug">{def.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2.5 text-xs text-slate-500">{activeDef.tagline}</p>
              </div>

              {/* Passo 2: Perguntas Contextuais Dinâmicas */}
              <div className="mt-6 border-t border-slate-100 pt-6">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  02. Parâmetros da demanda
                </span>

                <div className="mt-4 space-y-5">
                  {/* LAUDOS */}
                  {service === 'laudos' && (
                    <>
                      <div>
                        <label
                          htmlFor="diag-pathology"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Tipo de manifestação patológica ou vistoria
                        </label>
                        <select
                          id="diag-pathology"
                          value={pathology}
                          onChange={(e) => setPathology(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                        >
                          {LAUDO_PATHOLOGIES.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="diag-building"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Tipo de edificação
                          </label>
                          <select
                            id="diag-building"
                            value={buildingType}
                            onChange={(e) => setBuildingType(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                          >
                            {LAUDO_BUILDINGS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="diag-location-laudo"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Cidade / Abrangência
                          </label>
                          <select
                            id="diag-location-laudo"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                          >
                            {LOCATIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <span className="block text-xs font-semibold text-slate-700">
                          Nível de prioridade
                        </span>
                        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                          {LAUDO_URGENCIES.map((urg) => {
                            const active = laudoUrgency === urg;
                            return (
                              <button
                                key={urg}
                                type="button"
                                onClick={() => setLaudoUrgency(urg)}
                                className={`rounded-lg border px-3 py-2 text-xs font-medium transition ${
                                  active
                                    ? 'border-blue-600 bg-blue-600 text-white'
                                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                                }`}
                              >
                                {urg}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  )}

                  {/* CONSULTORIA */}
                  {service === 'consultoria' && (
                    <>
                      <div>
                        <label
                          htmlFor="diag-phase"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Fase da obra ou projeto
                        </label>
                        <select
                          id="diag-phase"
                          value={consultPhase}
                          onChange={(e) => setConsultPhase(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                        >
                          {CONSULT_PHASES.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="diag-area"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Área construída aproximada
                          </label>
                          <select
                            id="diag-area"
                            value={consultArea}
                            onChange={(e) => setConsultArea(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                          >
                            {CONSULT_AREAS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="diag-system"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Sistema estrutural principal
                          </label>
                          <select
                            id="diag-system"
                            value={consultSystem}
                            onChange={(e) => setConsultSystem(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                          >
                            {CONSULT_SYSTEMS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="diag-location-consult"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Localização do empreendimento
                        </label>
                        <select
                          id="diag-location-consult"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                        >
                          {LOCATIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>
                    </>
                  )}

                  {/* MENTORIAS */}
                  {service === 'mentorias' && (
                    <>
                      <div>
                        <span className="block text-xs font-semibold text-slate-700">
                          Objetivo principal da mentoria
                        </span>
                        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {MENTOR_GOALS.map((goal) => {
                            const active = mentorGoal === goal;
                            return (
                              <button
                                key={goal}
                                type="button"
                                onClick={() => setMentorGoal(goal)}
                                className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition ${
                                  active
                                    ? 'border-blue-600 bg-blue-600 text-white'
                                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300'
                                }`}
                              >
                                {goal}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="diag-mentor-stage"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Momento atual
                          </label>
                          <select
                            id="diag-mentor-stage"
                            value={mentorStage}
                            onChange={(e) => setMentorStage(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                          >
                            {MENTOR_STAGES.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="diag-mentor-format"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Formato desejado
                          </label>
                          <select
                            id="diag-mentor-format"
                            value={mentorFormat}
                            onChange={(e) => setMentorFormat(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                          >
                            {MENTOR_FORMATS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </>
                  )}

                  {/* CURSOS */}
                  {service === 'cursos' && (
                    <>
                      <div>
                        <label
                          htmlFor="diag-course-level"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Nível atual em Engenharia Estrutural
                        </label>
                        <select
                          id="diag-course-level"
                          value={courseLevel}
                          onChange={(e) => setCourseLevel(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                        >
                          {COURSE_LEVELS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="diag-course-topic"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Foco técnico prioritário
                          </label>
                          <select
                            id="diag-course-topic"
                            value={courseTopic}
                            onChange={(e) => setCourseTopic(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                          >
                            {COURSE_TOPICS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="diag-course-format"
                            className="block text-xs font-semibold text-slate-700"
                          >
                            Formato preferido
                          </label>
                          <select
                            id="diag-course-format"
                            value={courseFormat}
                            onChange={(e) => setCourseFormat(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                          >
                            {COURSE_FORMATS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </>
                  )}

                  {/* Nome opcional + Observações */}
                  <div className="border-t border-slate-100 pt-5 space-y-4">
                    <div>
                      <label
                        htmlFor="diag-name"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Seu nome <span className="font-normal text-slate-400">(opcional)</span>
                      </label>
                      <input
                        id="diag-name"
                        type="text"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        placeholder="Ex.: Eng. João Silva / Condomínio Parque das Laranjeiras"
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                      />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <label
                          htmlFor="diag-notes"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Observações técnicas adicionais
                        </label>
                        {hasLabContext && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-amber-800">
                            <Sparkles className="h-3 w-3" />
                            Dados importados do Laboratório
                          </span>
                        )}
                      </div>
                      <textarea
                        id="diag-notes"
                        rows={4}
                        value={notes}
                        onChange={(e) => {
                          setNotes(e.target.value);
                          if (e.target.value.trim() === '') setHasLabContext(false);
                        }}
                        placeholder="Descreva prazos, dimensões aproximadas, edital-alvo ou dúvidas específicas..."
                        className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Coluna Direita: Painel Ao Vivo — Resumo Técnico de Solicitação */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-2xl border border-slate-900/10 bg-slate-950 p-6 text-slate-100 shadow-xl shadow-slate-900/10">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <ClipboardCheck className="h-4 w-4 text-amber-400" />
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
                    Resumo Técnico de Solicitação
                  </h3>
                </div>
                <span className="rounded-md bg-blue-600/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-blue-300 border border-blue-500/30">
                  AO VIVO
                </span>
              </div>

              {/* Modalidade Recomendada */}
              <div className="mt-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Modalidade Recomendada
                </span>
                <p className="mt-1 font-display text-base font-bold text-white">
                  {activeDef.recommendedModality}
                </p>
              </div>

              {/* Normas / Referências Aplicáveis */}
              <div className="mt-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Referências &amp; Normas Aplicáveis
                </span>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {activeDef.norms.map((norm) => (
                    <span
                      key={norm}
                      className="rounded-md border border-slate-800 bg-slate-900 px-2 py-1 font-mono text-[11px] text-sky-300"
                    >
                      {norm}
                    </span>
                  ))}
                </div>
              </div>

              {/* Próximos Passos */}
              <div className="mt-5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Próximos Passos do Atendimento
                </span>
                <ol className="mt-2 space-y-2">
                  {activeDef.nextSteps.map((step, index) => (
                    <li key={step} className="flex items-start gap-2.5 text-xs text-slate-300">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-800 font-mono text-[10px] font-bold text-amber-400">
                        {index + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Mensagem Estruturada Pronta */}
              <div className="mt-5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Briefing Pronto para Envio
                  </span>
                  <span className="font-mono text-[10px] text-slate-500">
                    {briefingText.length} caracteres
                  </span>
                </div>
                <pre className="mt-2 max-h-48 overflow-y-auto whitespace-pre-wrap rounded-xl border border-slate-800 bg-slate-900/90 p-3.5 font-mono text-[11px] leading-relaxed text-slate-200">
                  {briefingText}
                </pre>
              </div>

              {/* Ações Principais */}
              <div className="mt-5 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleWhatsAppAction}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-950/30 transition hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-slate-950"
                >
                  <MessageCircle className="h-4 w-4" />
                  Enviar no WhatsApp ({PROFILE.social.whatsappHandle})
                  <ArrowRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={handleCopyBriefing}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-slate-600 hover:bg-slate-800"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      <span className="text-emerald-300">Copiado! Briefing na área de transferência</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-slate-400" />
                      Copiar Briefing Técnico
                    </>
                  )}
                </button>
              </div>

              {/* Banner claro quando whatsappPhone ainda não foi preenchido em profile.ts */}
              {showNicknameNotice && (
                <div
                  role="status"
                  className="mt-4 rounded-xl border border-amber-400/40 bg-amber-500/10 p-4 text-xs text-amber-100"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-1.5 font-semibold text-amber-300">
                      <Check className="h-4 w-4 shrink-0" />
                      Briefing copiado automaticamente!
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowNicknameNotice(false)}
                      aria-label="Fechar aviso"
                      className="rounded p-0.5 text-amber-300/80 hover:bg-amber-400/10 hover:text-amber-200"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <p className="mt-1.5 leading-relaxed text-amber-100/90">
                    Para agilizar o atendimento, busque o nickname oficial{' '}
                    <span className="font-mono font-bold text-white">
                      {PROFILE.social.whatsappHandle}
                    </span>{' '}
                    no WhatsApp e cole a mensagem copiada, ou envie diretamente pelo Direct no
                    Instagram:
                  </p>
                  <a
                    href={PROFILE.social.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-slate-950/70 px-3 py-1.5 font-mono text-[11px] font-semibold text-amber-300 transition hover:border-amber-300 hover:text-white"
                  >
                    Abrir Instagram {PROFILE.social.instagramHandle}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              )}

              {/* Rodapé de Confiança */}
              <div className="mt-5 flex items-center gap-2 border-t border-slate-800 pt-4 text-[11px] text-slate-400">
                <ShieldCheck className="h-4 w-4 shrink-0 text-blue-400" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
