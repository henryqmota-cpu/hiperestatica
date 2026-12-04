import React, { useMemo, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  Sliders,
  Layers,
  Crosshair,
  RotateCcw,
} from 'lucide-react';
import {
  solveBeam,
  evaluateBeamAt,
  type BeamInput,
  type StructuralSystem,
} from './beamMath';

export interface BeamLabSectionProps {
  onRequestConsult?: (contextSummary: string) => void;
}

interface SystemMeta {
  id: StructuralSystem;
  shortLabel: string;
  label: string;
  badge: string;
  degreeText: string;
  description: string;
}

const SYSTEMS: SystemMeta[] = [
  {
    id: 'simply-supported',
    shortLabel: 'Biapoiada',
    label: 'Viga Biapoiada',
    badge: 'Isostática • g = 0',
    degreeText: 'Isostática (grau 0)',
    description:
      'Apoio fixo (pino) em A e móvel (rolete) em B. Reações determinadas diretamente pelas equações de equilíbrio da Estática.',
  },
  {
    id: 'propped-cantilever',
    shortLabel: 'Engastada-Apoiada',
    label: 'Viga Engastada e Apoiada',
    badge: 'Hiperestática • 1º Grau',
    degreeText: 'Hiperestática de 1º grau',
    description:
      'Engaste perfeito em A (θA = 0) e apoio móvel em B. Exige 1 equação de compatibilidade elástica para obter o momento MA.',
  },
  {
    id: 'fixed-fixed',
    shortLabel: 'Biengastada',
    label: 'Viga Biengastada',
    badge: 'Hiperestática • 2º Grau',
    degreeText: 'Hiperestática de 2º grau',
    description:
      'Engastes perfeitos em A e B (θA = θB = 0). Redistribui esforços para os apoios, reduzindo o momento positivo e a flecha.',
  },
];

interface BeamPreset {
  id: string;
  name: string;
  tag: string;
  input: BeamInput;
}

const PRESETS: BeamPreset[] = [
  {
    id: 'residencial',
    name: 'Viga Residencial Típica',
    tag: 'Biapoiada • 6,0 m',
    input: {
      system: 'simply-supported',
      span: 6,
      q: 18,
      P: 20,
      a: 3,
      widthCm: 20,
      heightCm: 50,
      fckMPa: 30,
    },
  },
  {
    id: 'galpao',
    name: 'Viga Contínua de Galpão',
    tag: 'Engastada-Apoiada • 8,0 m',
    input: {
      system: 'propped-cantilever',
      span: 8,
      q: 22,
      P: 45,
      a: 4.8,
      widthCm: 25,
      heightCm: 65,
      fckMPa: 35,
    },
  },
  {
    id: 'pesada',
    name: 'Viga Biengastada Pesada',
    tag: 'Biengastada • 9,0 m',
    input: {
      system: 'fixed-fixed',
      span: 9,
      q: 32,
      P: 70,
      a: 3.6,
      widthCm: 30,
      heightCm: 75,
      fckMPa: 40,
    },
  },
];

const FCK_OPTIONS = [25, 30, 35, 40] as const;

const fmt = (value: number, decimals = 2): string =>
  value.toLocaleString('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

const fmtSigned = (value: number, decimals = 2): string => {
  if (Math.abs(value) < 1e-4) return fmt(0, decimals);
  const sign = value > 0 ? '+' : '−';
  return `${sign}${fmt(Math.abs(value), decimals)}`;
};

// Dimensões internas do SVG sincronizado
const SVG_W = 840;
const SVG_H = 756;
const X_LEFT = 88;
const X_RIGHT = 752;
const PLOT_W = X_RIGHT - X_LEFT;

// Bandas verticais (com folga vertical de 20px+ sob os títulos)
const BEAM_Y = 112;
const DEC_TOP = 196;
const DEC_ZERO = 276;
const DEC_AMP = 52;

const DMF_TOP = 370;
const DMF_ZERO = 460;
const DMF_AMP = 52;

const DEFL_TOP = 562;
const DEFL_ZERO = 608;
const DEFL_AMP = 104;

export function BeamLabSection({ onRequestConsult }: BeamLabSectionProps) {
  const [system, setSystem] = useState<StructuralSystem>('propped-cantilever');
  const [span, setSpan] = useState<number>(8);
  const [q, setQ] = useState<number>(22);
  const [P, setP] = useState<number>(45);
  const [aRatio, setARatio] = useState<number>(0.6);
  const [widthCm, setWidthCm] = useState<number>(25);
  const [heightCm, setHeightCm] = useState<number>(65);
  const [fckMPa, setFckMPa] = useState<number>(35);
  const [activePreset, setActivePreset] = useState<string>('galpao');
  const [hoverX, setHoverX] = useState<number | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);

  const a = Number((span * aRatio).toFixed(3));
  const b = Number((span - a).toFixed(3));

  const beamInput: BeamInput = useMemo(
    () => ({
      system,
      span,
      q,
      P,
      a,
      widthCm,
      heightCm,
      fckMPa,
    }),
    [system, span, q, P, a, widthCm, heightCm, fckMPa],
  );

  const result = useMemo(() => solveBeam(beamInput), [beamInput]);
  const systemMeta = useMemo(
    () => SYSTEMS.find((s) => s.id === system) ?? SYSTEMS[0],
    [system],
  );

  const applyPreset = (preset: BeamPreset) => {
    setActivePreset(preset.id);
    setSystem(preset.input.system);
    setSpan(preset.input.span);
    setQ(preset.input.q);
    setP(preset.input.P);
    setARatio(preset.input.a / preset.input.span);
    setWidthCm(preset.input.widthCm);
    setHeightCm(preset.input.heightCm);
    setFckMPa(preset.input.fckMPa);
  };

  const resetToDefault = () => applyPreset(PRESETS[1]);

  // Conversões de coordenadas para o SVG
  const xToSvg = (xVal: number) => X_LEFT + (xVal / span) * PLOT_W;

  const maxAbsV = Math.max(result.maxShear.absValue, 1);
  const vToSvg = (vVal: number) => DEC_ZERO - (vVal / maxAbsV) * DEC_AMP;

  const maxAbsM = Math.max(
    Math.abs(result.maxPosMoment.value),
    Math.abs(result.maxNegMoment.value),
    1,
  );
  // CONVENÇÃO BRASILEIRA DE ENGENHARIA ESTRUTURAL:
  // Momento positivo (tração inferior) plotado PARA BAIXO (+y no SVG)
  // Momento negativo (tração superior) plotado PARA CIMA (-y no SVG)
  const mToSvg = (mVal: number) => DMF_ZERO + (mVal / maxAbsM) * DMF_AMP;

  const maxAbsDefl = Math.max(Math.abs(result.maxDeflectionMm.value), 0.01);
  const dToSvg = (dVal: number) => DEFL_ZERO + (dVal / maxAbsDefl) * DEFL_AMP;

  // Polígonos e caminhos SVG
  const { decLine, decArea, dmfLine, dmfArea, deflLine, deflArea } = useMemo(() => {
    const pts = result.samples;
    if (pts.length === 0) {
      return {
        decLine: '',
        decArea: '',
        dmfLine: '',
        dmfArea: '',
        deflLine: '',
        deflArea: '',
      };
    }

    const decCoords = pts.map((p) => `${xToSvg(p.x).toFixed(2)},${vToSvg(p.shear).toFixed(2)}`);
    const dmfCoords = pts.map((p) => `${xToSvg(p.x).toFixed(2)},${mToSvg(p.moment).toFixed(2)}`);
    const deflCoords = pts.map(
      (p) => `${xToSvg(p.x).toFixed(2)},${dToSvg(p.deflectionMm).toFixed(2)}`,
    );

    const startX = xToSvg(0).toFixed(2);
    const endX = xToSvg(span).toFixed(2);

    return {
      decLine: `M ${decCoords.join(' L ')}`,
      decArea: `M ${startX},${DEC_ZERO} L ${decCoords.join(' L ')} L ${endX},${DEC_ZERO} Z`,
      dmfLine: `M ${dmfCoords.join(' L ')}`,
      dmfArea: `M ${startX},${DMF_ZERO} L ${dmfCoords.join(' L ')} L ${endX},${DMF_ZERO} Z`,
      deflLine: `M ${deflCoords.join(' L ')}`,
      deflArea: `M ${startX},${DEFL_ZERO} L ${deflCoords.join(' L ')} L ${endX},${DEFL_ZERO} Z`,
    };
  }, [result.samples, span, maxAbsV, maxAbsM, maxAbsDefl]);

  // Pontos de leitura ao vivo (hover ou abscissa de momento máximo positivo)
  const probeX = hoverX !== null ? hoverX : result.maxPosMoment.x;
  const probeLeft = useMemo(
    () => evaluateBeamAt(beamInput, probeX, 'left'),
    [beamInput, probeX],
  );
  const probeRight = useMemo(
    () => evaluateBeamAt(beamInput, probeX, 'right'),
    [beamInput, probeX],
  );
  const isNearLoadJump = P > 0 && Math.abs(probeX - a) < span * 0.012;

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const rect = svgEl.getBoundingClientRect();
    if (rect.width <= 0) return;
    const svgX = ((e.clientX - rect.left) / rect.width) * SVG_W;
    const ratio = (svgX - X_LEFT) / PLOT_W;
    if (ratio < -0.02 || ratio > 1.02) {
      setHoverX(null);
      return;
    }
    const clampedX = Math.min(Math.max(ratio, 0), 1) * span;
    setHoverX(clampedX);
  };

  const handleConsultClick = () => {
    if (!onRequestConsult) return;
    const lines = [
      `Cenário simulado no Laboratório Hiperestático (${systemMeta.label} — ${systemMeta.degreeText}):`,
      `• Vão L = ${fmt(span, 2)} m | Carga distribuída q = ${fmt(q, 1)} kN/m | Carga pontual P = ${fmt(P, 1)} kN em a = ${fmt(a, 2)} m (${Math.round(aRatio * 100)}% do vão)`,
      `• Seção retangular ${widthCm} × ${heightCm} cm | Concreto fck = ${fckMPa} MPa (Ecs = ${fmt(result.section.ecsMPa, 0)} MPa | EI = ${fmt(result.section.eiKNm2, 0)} kN·m²)`,
      `• Reações: RA = ${fmt(result.reactions.RA, 2)} kN, RB = ${fmt(result.reactions.RB, 2)} kN${
        system !== 'simply-supported'
          ? `, MA = ${fmtSigned(result.reactions.MA, 2)} kN·m`
          : ''
      }${system === 'fixed-fixed' ? `, MB = ${fmtSigned(result.reactions.MB, 2)} kN·m` : ''}`,
      `• Esforços extremos: |V|máx = ${fmt(result.maxShear.absValue, 2)} kN | Mmáx(+) = ${fmtSigned(result.maxPosMoment.value, 2)} kN·m (x = ${fmt(result.maxPosMoment.x, 2)} m) | Mmáx(−) = ${fmtSigned(result.maxNegMoment.value, 2)} kN·m`,
      `• Flecha elástica (Estádio I): δmáx = ${fmt(result.maxDeflectionMm.value, 2)} mm (L/${
        Number.isFinite(result.deflectionRatio) ? Math.round(result.deflectionRatio) : '∞'
      }) frente ao limite NBR 6118 L/250 = ${fmt(result.deflectionLimitMm, 2)} mm (${
        result.passesServiceability ? 'Atende' : 'Excede L/250'
      }).`,
    ];
    onRequestConsult(lines.join('\n'));
  };

  // Setas da carga distribuída q
  const qArrowCount = 13;
  const qArrows = useMemo(() => {
    const arr: number[] = [];
    for (let i = 0; i < qArrowCount; i++) {
      arr.push(X_LEFT + (PLOT_W * i) / (qArrowCount - 1));
    }
    return arr;
  }, []);

  // Posição da linha limite L/250 no gráfico da flecha (exibida se estiver dentro da faixa visível)
  const limitY = dToSvg(result.deflectionLimitMm);
  const showLimitLine =
    Math.abs(result.maxDeflectionMm.value) > 0.01 &&
    limitY >= DEFL_ZERO + 8 &&
    limitY <= DEFL_ZERO + DEFL_AMP + 26;

  const deflectionPctOfLimit =
    result.deflectionLimitMm > 0
      ? (Math.abs(result.maxDeflectionMm.value) / result.deflectionLimitMm) * 100
      : 0;

  return (
    <section
      id="laboratorio"
      className="relative overflow-hidden bg-slate-950 py-20 sm:py-24 lg:py-28 text-slate-100 border-y border-slate-800/80"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(56, 189, 248, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.045) 1px, transparent 1px), linear-gradient(to right, rgba(37, 99, 235, 0.085) 1px, transparent 1px), linear-gradient(to bottom, rgba(37, 99, 235, 0.085) 1px, transparent 1px)',
        backgroundSize: '24px 24px, 24px 24px, 120px 120px, 120px 120px',
      }}
    >
      {/* Brilho técnico sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-10 h-80 w-80 rounded-full bg-amber-500/5 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho Editorial */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-amber-400">
              03 // LABORATÓRIO HIPERESTÁTICO INTERATIVO
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              Análise Analítica de Vigas em Tempo Real
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              Simule sistemas isostáticos e hiperestáticos por superposição elástica linear e
              integração exata da linha elástica (
              <span className="font-mono text-sky-300">EI·δ″ = −M</span>), seguindo rigorosamente
              a convenção brasileira de esforços e o módulo secante{' '}
              <span className="font-mono text-emerald-300">Ecs</span> da ABNT NBR 6118.
            </p>
          </div>

          {/* Presets práticos */}
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
              Cenários de Referência
            </span>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((preset) => {
                const isSelected = activePreset === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => applyPreset(preset)}
                    className={`rounded-lg border px-3 py-2 text-left transition ${
                      isSelected
                        ? 'border-blue-500 bg-blue-600/20 text-white shadow-sm shadow-blue-950/50'
                        : 'border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    <span className="block text-xs font-semibold">{preset.name}</span>
                    <span className="block font-mono text-[10px] text-slate-400">{preset.tag}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Seletor do Sistema Estrutural */}
        <div className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-3">
          {SYSTEMS.map((sys) => {
            const active = sys.id === system;
            return (
              <button
                key={sys.id}
                type="button"
                onClick={() => {
                  setSystem(sys.id);
                  setActivePreset('');
                }}
                aria-pressed={active}
                className={`group relative rounded-xl border p-4 text-left transition ${
                  active
                    ? 'border-amber-400/80 bg-slate-900/95 shadow-lg shadow-amber-950/20'
                    : 'border-slate-800 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-900/80'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-sm font-bold text-white sm:text-base">
                    {sys.label}
                  </span>
                  <span
                    className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${
                      active
                        ? 'bg-amber-400/15 text-amber-300 border border-amber-400/40'
                        : 'bg-slate-800 text-slate-400 border border-slate-700/80'
                    }`}
                  >
                    {sys.badge}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{sys.description}</p>
              </button>
            );
          })}
        </div>

        {/* Grade Principal: Controles à esquerda + Diagramas SVG à direita */}
        <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-12">
          {/* Painel de Controles */}
          <div className="xl:col-span-4 flex flex-col gap-5">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/85 p-5 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3.5">
                <div className="flex items-center gap-2">
                  <Sliders className="h-4 w-4 text-sky-400" />
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-200">
                    Parâmetros da Viga
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={resetToDefault}
                  className="inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[11px] text-slate-400 transition hover:bg-slate-800 hover:text-slate-200"
                  title="Restaurar cenário padrão"
                >
                  <RotateCcw className="h-3 w-3" />
                  Resetar
                </button>
              </div>

              <div className="mt-4 space-y-4">
                {/* Vão L */}
                <div>
                  <div className="flex items-baseline justify-between">
                    <label htmlFor="beam-span" className="text-xs font-medium text-slate-300">
                      Vão livre <span className="font-mono text-slate-400">(L)</span>
                    </label>
                    <span className="font-mono text-sm font-semibold text-white">
                      {fmt(span, 1)} m
                    </span>
                  </div>
                  <input
                    id="beam-span"
                    type="range"
                    min={2}
                    max={12}
                    step={0.5}
                    value={span}
                    onChange={(e) => {
                      setSpan(Number(e.target.value));
                      setActivePreset('');
                    }}
                    className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-blue-500"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-500">
                    <span>2,0 m</span>
                    <span>12,0 m</span>
                  </div>
                </div>

                {/* Carga Distribuída q */}
                <div>
                  <div className="flex items-baseline justify-between">
                    <label htmlFor="beam-q" className="text-xs font-medium text-slate-300">
                      Carga distribuída <span className="font-mono text-sky-400">(q)</span>
                    </label>
                    <span className="font-mono text-sm font-semibold text-sky-300">
                      {fmt(q, 1)} kN/m
                    </span>
                  </div>
                  <input
                    id="beam-q"
                    type="range"
                    min={0}
                    max={50}
                    step={1}
                    value={q}
                    onChange={(e) => {
                      setQ(Number(e.target.value));
                      setActivePreset('');
                    }}
                    className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-sky-400"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-500">
                    <span>0 kN/m</span>
                    <span>50 kN/m</span>
                  </div>
                </div>

                {/* Carga Pontual P */}
                <div>
                  <div className="flex items-baseline justify-between">
                    <label htmlFor="beam-p" className="text-xs font-medium text-slate-300">
                      Carga concentrada <span className="font-mono text-amber-400">(P)</span>
                    </label>
                    <span className="font-mono text-sm font-semibold text-amber-300">
                      {fmt(P, 1)} kN
                    </span>
                  </div>
                  <input
                    id="beam-p"
                    type="range"
                    min={0}
                    max={100}
                    step={5}
                    value={P}
                    onChange={(e) => {
                      setP(Number(e.target.value));
                      setActivePreset('');
                    }}
                    className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-amber-400"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-500">
                    <span>0 kN</span>
                    <span>100 kN</span>
                  </div>
                </div>

                {/* Posição a/L */}
                <div className={P === 0 ? 'opacity-50' : ''}>
                  <div className="flex items-baseline justify-between">
                    <label htmlFor="beam-a" className="text-xs font-medium text-slate-300">
                      Posição da carga <span className="font-mono text-amber-400">(a/L)</span>
                    </label>
                    <span className="font-mono text-xs font-semibold text-amber-200">
                      {Math.round(aRatio * 100)}% • a = {fmt(a, 2)} m
                    </span>
                  </div>
                  <input
                    id="beam-a"
                    type="range"
                    min={0.1}
                    max={0.9}
                    step={0.05}
                    disabled={P === 0}
                    value={aRatio}
                    onChange={(e) => {
                      setARatio(Number(e.target.value));
                      setActivePreset('');
                    }}
                    className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-amber-400 disabled:cursor-not-allowed"
                  />
                  <div className="mt-1 flex justify-between font-mono text-[10px] text-slate-500">
                    <span>10% (apoio A)</span>
                    <span>b = {fmt(b, 2)} m</span>
                    <span>90% (apoio B)</span>
                  </div>
                </div>
              </div>

              {/* Seção e Concreto (NBR 6118) */}
              <div className="mt-6 border-t border-slate-800 pt-4">
                <div className="flex items-center gap-2">
                  <Layers className="h-4 w-4 text-emerald-400" />
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-200">
                    Seção & Concreto (NBR 6118)
                  </h4>
                </div>

                <div className="mt-3.5 grid grid-cols-2 gap-3">
                  <div>
                    <div className="flex items-baseline justify-between">
                      <label htmlFor="beam-b" className="text-xs text-slate-300">
                        Largura <span className="font-mono text-slate-400">b</span>
                      </label>
                      <span className="font-mono text-xs font-semibold text-white">
                        {widthCm} cm
                      </span>
                    </div>
                    <input
                      id="beam-b"
                      type="range"
                      min={15}
                      max={50}
                      step={5}
                      value={widthCm}
                      onChange={(e) => {
                        setWidthCm(Number(e.target.value));
                        setActivePreset('');
                      }}
                      className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-emerald-400"
                    />
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between">
                      <label htmlFor="beam-h" className="text-xs text-slate-300">
                        Altura <span className="font-mono text-slate-400">h</span>
                      </label>
                      <span className="font-mono text-xs font-semibold text-white">
                        {heightCm} cm
                      </span>
                    </div>
                    <input
                      id="beam-h"
                      type="range"
                      min={30}
                      max={100}
                      step={5}
                      value={heightCm}
                      onChange={(e) => {
                        setHeightCm(Number(e.target.value));
                        setActivePreset('');
                      }}
                      className="mt-1.5 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-800 accent-emerald-400"
                    />
                  </div>
                </div>

                {/* Classe fck */}
                <div className="mt-4">
                  <span className="block text-xs text-slate-300">
                    Resistência do concreto <span className="font-mono text-slate-400">(fck)</span>
                  </span>
                  <div className="mt-2 grid grid-cols-4 gap-2">
                    {FCK_OPTIONS.map((val) => {
                      const active = fckMPa === val;
                      return (
                        <button
                          key={val}
                          type="button"
                          onClick={() => {
                            setFckMPa(val);
                            setActivePreset('');
                          }}
                          className={`rounded-lg border py-1.5 font-mono text-xs font-semibold transition ${
                            active
                              ? 'border-emerald-400/70 bg-emerald-500/15 text-emerald-300'
                              : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                          }`}
                        >
                          C{val}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Propriedades Elásticas Calculadas */}
                <div className="mt-4 rounded-xl border border-slate-800 bg-slate-950/80 p-3 font-mono text-[11px]">
                  <div className="flex items-center justify-between py-0.5 text-slate-400">
                    <span>Ecs (0,85·5600·√fck)</span>
                    <span className="text-slate-200">{fmt(result.section.ecsMPa, 0)} MPa</span>
                  </div>
                  <div className="flex items-center justify-between py-0.5 text-slate-400">
                    <span>Inércia bruta (b·h³/12)</span>
                    <span className="text-slate-200">
                      {fmt(result.section.inertiaCm4, 0)} cm⁴
                    </span>
                  </div>
                  <div className="flex items-center justify-between border-t border-slate-800/80 pt-1.5 mt-1 text-slate-300">
                    <span>Rigidez à flexão EI</span>
                    <span className="font-semibold text-emerald-300">
                      {fmt(result.section.eiKNm2, 0)} kN·m²
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between border-t border-slate-800/80 pt-1.5 text-[10px] text-slate-400">
                    <span className="inline-flex items-center gap-1 text-emerald-400">
                      <CheckCircle2 className="h-3 w-3" />
                      Equilíbrio estático fechado
                    </span>
                    <span>
                      |ΔFy|={Math.abs(result.equilibrium.verticalResidualKN).toExponential(0)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bloco CTA de conversão para Consultoria / Mentoria */}
            <div className="rounded-2xl border border-blue-500/30 bg-gradient-to-br from-blue-950/50 via-slate-900/90 to-slate-900 p-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-300">
                Do Modelo Analítico à Obra Real
              </p>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Precisa dimensionar esta viga em concreto armado (armadura longitudinal, estribos,
                fissuração e fluência) ou revisar um caso real da sua obra ou estudo?
              </p>
              <button
                type="button"
                onClick={handleConsultClick}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-950/30 transition hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-offset-2 focus:ring-offset-slate-950"
              >
                Levar este cenário para Consultoria / Mentoria
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Painel Visualizador SVG + Leitura Sincronizada */}
          <div className="xl:col-span-8 flex flex-col gap-4">
            {/* Barra de Inspeção Sincronizada */}
            <div className="rounded-2xl border border-slate-800 bg-slate-900/90 px-4 py-3 backdrop-blur-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <Crosshair className="h-4 w-4 text-amber-400" />
                  <span className="font-mono text-xs font-semibold text-white">
                    x = {fmt(probeX, 2)} m
                  </span>
                  <span className="hidden text-xs text-slate-400 sm:inline">
                    {hoverX !== null
                      ? '• Inspeção ativa no eixo da viga'
                      : '• Passe o cursor ou toque nos diagramas para inspecionar'}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                  <span className="rounded-md border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 text-sky-300">
                    V:{' '}
                    {isNearLoadJump
                      ? `${fmtSigned(probeLeft.shear, 1)} / ${fmtSigned(probeRight.shear, 1)} kN`
                      : `${fmtSigned(probeRight.shear, 2)} kN`}
                  </span>
                  <span className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-1 text-amber-300">
                    M: {fmtSigned(probeRight.moment, 2)} kN·m
                  </span>
                  <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-emerald-300">
                    δ: {fmt(probeRight.deflectionMm, 2)} mm
                  </span>
                </div>
              </div>
            </div>

            {/* Canvas SVG Técnico Integrado */}
            <div className="relative rounded-2xl border border-slate-800 bg-slate-950/90 p-2 sm:p-4 shadow-2xl shadow-black/40">
              <svg
                ref={svgRef}
                viewBox={`0 0 ${SVG_W} ${SVG_H}`}
                role="img"
                aria-label={`Diagramas estruturais da ${systemMeta.label}: esquema estático, esforço cortante, momento fletor e linha elástica`}
                onPointerMove={handlePointerMove}
                onPointerDown={handlePointerMove}
                onPointerLeave={() => setHoverX(null)}
                className="h-auto w-full select-none touch-none cursor-crosshair"
              >
                <defs>
                  {/* Hachura técnica para engastes e apoios */}
                  <pattern
                    id="supportHatch"
                    width="6"
                    height="6"
                    patternUnits="userSpaceOnUse"
                    patternTransform="rotate(45)"
                  >
                    <line x1="0" y1="0" x2="0" y2="6" stroke="#64748B" strokeWidth="1.5" />
                  </pattern>
                  <linearGradient id="decFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.08" />
                  </linearGradient>
                  <linearGradient id="dmfFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.30" />
                  </linearGradient>
                  <linearGradient id="deflFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#34D399" stopOpacity="0.06" />
                    <stop offset="100%" stopColor="#34D399" stopOpacity="0.26" />
                  </linearGradient>
                </defs>

                {/* Guias verticais dos apoios A e B percorrendo todo o diagrama */}
                <line
                  x1={X_LEFT}
                  y1={24}
                  x2={X_LEFT}
                  y2={SVG_H - 18}
                  stroke="#1E293B"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <line
                  x1={X_RIGHT}
                  y1={24}
                  x2={X_RIGHT}
                  y2={SVG_H - 18}
                  stroke="#1E293B"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                {P > 0 && (
                  <line
                    x1={xToSvg(a)}
                    y1={42}
                    x2={xToSvg(a)}
                    y2={SVG_H - 18}
                    stroke="#F59E0B"
                    strokeOpacity="0.2"
                    strokeWidth="1"
                    strokeDasharray="3 5"
                  />
                )}

                {/* ========================================================= */}
                {/* BANDA 1: ESQUEMA ESTRUTURAL & REAÇÕES                     */}
                {/* ========================================================= */}
                <text
                  x={16}
                  y={22}
                  fill="#94A3B8"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                >
                  01 // ESQUEMA ESTRUTURAL &amp; REAÇÕES DE APOIO
                </text>
                <text
                  x={SVG_W - 16}
                  y={22}
                  textAnchor="end"
                  fill="#64748B"
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {systemMeta.badge.toUpperCase()}
                </text>

                {/* Carga distribuída q */}
                {q > 0 && (
                  <g>
                    <line
                      x1={X_LEFT}
                      y1={66}
                      x2={X_RIGHT}
                      y2={66}
                      stroke="#38BDF8"
                      strokeWidth="1.5"
                    />
                    {qArrows.map((ax, idx) => (
                      <g key={idx}>
                        <line
                          x1={ax}
                          y1={66}
                          x2={ax}
                          y2={BEAM_Y - 8}
                          stroke="#38BDF8"
                          strokeWidth="1.15"
                          strokeOpacity="0.85"
                        />
                        <polygon
                          points={`${ax - 3},${BEAM_Y - 13} ${ax + 3},${BEAM_Y - 13} ${ax},${BEAM_Y - 6}`}
                          fill="#38BDF8"
                        />
                      </g>
                    ))}
                    <text
                      x={X_LEFT + PLOT_W * 0.16}
                      y={57}
                      textAnchor="middle"
                      fill="#7DD3FC"
                      fontSize="11"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="600"
                    >
                      q = {fmt(q, 1)} kN/m
                    </text>
                  </g>
                )}

                {/* Carga concentrada P em x = a */}
                {P > 0 && (
                  <g>
                    <line
                      x1={xToSvg(a)}
                      y1={38}
                      x2={xToSvg(a)}
                      y2={BEAM_Y - 9}
                      stroke="#F59E0B"
                      strokeWidth="2.8"
                    />
                    <polygon
                      points={`${xToSvg(a) - 6},${BEAM_Y - 17} ${xToSvg(a) + 6},${BEAM_Y - 17} ${xToSvg(a)},${BEAM_Y - 6}`}
                      fill="#F59E0B"
                    />
                    <rect
                      x={xToSvg(a) - 48}
                      y={24}
                      width={96}
                      height={18}
                      rx={4}
                      fill="#0F172A"
                      stroke="#F59E0B"
                      strokeOpacity="0.6"
                    />
                    <text
                      x={xToSvg(a)}
                      y={36.5}
                      textAnchor="middle"
                      fill="#FCD34D"
                      fontSize="10.5"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="700"
                    >
                      P = {fmt(P, 0)} kN
                    </text>
                  </g>
                )}

                {/* Barra principal da viga */}
                <line
                  x1={X_LEFT}
                  y1={BEAM_Y}
                  x2={X_RIGHT}
                  y2={BEAM_Y}
                  stroke="#E2E8F0"
                  strokeWidth="5.5"
                  strokeLinecap="butt"
                />

                {/* Apoio A (x = 0) */}
                {system === 'simply-supported' ? (
                  <g>
                    {/* Pino (2º gênero) */}
                    <polygon
                      points={`${X_LEFT},${BEAM_Y + 3} ${X_LEFT - 11},${BEAM_Y + 21} ${X_LEFT + 11},${BEAM_Y + 21}`}
                      fill="#0F172A"
                      stroke="#94A3B8"
                      strokeWidth="1.8"
                    />
                    <rect
                      x={X_LEFT - 15}
                      y={BEAM_Y + 21}
                      width={30}
                      height={7}
                      fill="url(#supportHatch)"
                    />
                    <line
                      x1={X_LEFT - 16}
                      y1={BEAM_Y + 21}
                      x2={X_LEFT + 16}
                      y2={BEAM_Y + 21}
                      stroke="#94A3B8"
                      strokeWidth="1.6"
                    />
                  </g>
                ) : (
                  <g>
                    {/* Engaste perfeito em A */}
                    <rect
                      x={X_LEFT - 14}
                      y={BEAM_Y - 26}
                      width={14}
                      height={52}
                      fill="url(#supportHatch)"
                    />
                    <line
                      x1={X_LEFT}
                      y1={BEAM_Y - 28}
                      x2={X_LEFT}
                      y2={BEAM_Y + 28}
                      stroke="#CBD5E1"
                      strokeWidth="2.6"
                    />
                    {/* Arco de momento reativo MA */}
                    {Math.abs(result.reactions.MA) > 0.01 && (
                      <g>
                        <path
                          d={`M ${X_LEFT - 24} ${BEAM_Y - 14} A 20 20 0 0 0 ${X_LEFT - 24} ${BEAM_Y + 14}`}
                          fill="none"
                          stroke="#F59E0B"
                          strokeWidth="1.8"
                        />
                        <polygon
                          points={`${X_LEFT - 29},${BEAM_Y - 12} ${X_LEFT - 20},${BEAM_Y - 18} ${X_LEFT - 21},${BEAM_Y - 9}`}
                          fill="#F59E0B"
                        />
                        <text
                          x={X_LEFT - 8}
                          y={BEAM_Y - 34}
                          textAnchor="end"
                          fill="#FCD34D"
                          fontSize="9.5"
                          fontFamily="JetBrains Mono, monospace"
                          fontWeight="600"
                        >
                          MA={fmtSigned(result.reactions.MA, 1)}
                        </text>
                      </g>
                    )}
                  </g>
                )}

                {/* Apoio B (x = L) */}
                {system === 'fixed-fixed' ? (
                  <g>
                    {/* Engaste perfeito em B */}
                    <rect
                      x={X_RIGHT}
                      y={BEAM_Y - 26}
                      width={14}
                      height={52}
                      fill="url(#supportHatch)"
                    />
                    <line
                      x1={X_RIGHT}
                      y1={BEAM_Y - 28}
                      x2={X_RIGHT}
                      y2={BEAM_Y + 28}
                      stroke="#CBD5E1"
                      strokeWidth="2.6"
                    />
                    {Math.abs(result.reactions.MB) > 0.01 && (
                      <g>
                        <path
                          d={`M ${X_RIGHT + 24} ${BEAM_Y - 14} A 20 20 0 0 1 ${X_RIGHT + 24} ${BEAM_Y + 14}`}
                          fill="none"
                          stroke="#F59E0B"
                          strokeWidth="1.8"
                        />
                        <polygon
                          points={`${X_RIGHT + 29},${BEAM_Y - 12} ${X_RIGHT + 20},${BEAM_Y - 18} ${X_RIGHT + 21},${BEAM_Y - 9}`}
                          fill="#F59E0B"
                        />
                        <text
                          x={X_RIGHT + 8}
                          y={BEAM_Y - 34}
                          textAnchor="start"
                          fill="#FCD34D"
                          fontSize="9.5"
                          fontFamily="JetBrains Mono, monospace"
                          fontWeight="600"
                        >
                          MB={fmtSigned(result.reactions.MB, 1)}
                        </text>
                      </g>
                    )}
                  </g>
                ) : (
                  <g>
                    {/* Rolete (1º gênero) */}
                    <polygon
                      points={`${X_RIGHT},${BEAM_Y + 3} ${X_RIGHT - 11},${BEAM_Y + 18} ${X_RIGHT + 11},${BEAM_Y + 18}`}
                      fill="#0F172A"
                      stroke="#94A3B8"
                      strokeWidth="1.8"
                    />
                    <circle
                      cx={X_RIGHT - 6}
                      cy={BEAM_Y + 21.5}
                      r={2.8}
                      fill="#0F172A"
                      stroke="#94A3B8"
                      strokeWidth="1.4"
                    />
                    <circle
                      cx={X_RIGHT + 6}
                      cy={BEAM_Y + 21.5}
                      r={2.8}
                      fill="#0F172A"
                      stroke="#94A3B8"
                      strokeWidth="1.4"
                    />
                    <line
                      x1={X_RIGHT - 16}
                      y1={BEAM_Y + 25}
                      x2={X_RIGHT + 16}
                      y2={BEAM_Y + 25}
                      stroke="#94A3B8"
                      strokeWidth="1.6"
                    />
                  </g>
                )}

                {/* Reações verticais RA e RB */}
                <g>
                  <line
                    x1={X_LEFT}
                    y1={BEAM_Y + 50}
                    x2={X_LEFT}
                    y2={BEAM_Y + 31}
                    stroke="#34D399"
                    strokeWidth="2"
                  />
                  <polygon
                    points={`${X_LEFT - 4},${BEAM_Y + 36} ${X_LEFT + 4},${BEAM_Y + 36} ${X_LEFT},${BEAM_Y + 28}`}
                    fill="#34D399"
                  />
                  <text
                    x={X_LEFT}
                    y={BEAM_Y + 63}
                    textAnchor="middle"
                    fill="#6EE7B7"
                    fontSize="10.5"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    RA = {fmt(result.reactions.RA, 1)} kN
                  </text>

                  <line
                    x1={X_RIGHT}
                    y1={BEAM_Y + 50}
                    x2={X_RIGHT}
                    y2={BEAM_Y + 31}
                    stroke="#34D399"
                    strokeWidth="2"
                  />
                  <polygon
                    points={`${X_RIGHT - 4},${BEAM_Y + 36} ${X_RIGHT + 4},${BEAM_Y + 36} ${X_RIGHT},${BEAM_Y + 28}`}
                    fill="#34D399"
                  />
                  <text
                    x={X_RIGHT}
                    y={BEAM_Y + 63}
                    textAnchor="middle"
                    fill="#6EE7B7"
                    fontSize="10.5"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    RB = {fmt(result.reactions.RB, 1)} kN
                  </text>
                </g>

                {/* Cotas do vão L e de a / b */}
                <g>
                  <line
                    x1={X_LEFT + 46}
                    y1={BEAM_Y + 52}
                    x2={X_RIGHT - 46}
                    y2={BEAM_Y + 52}
                    stroke="#475569"
                    strokeWidth="1"
                  />
                  <text
                    x={X_LEFT + PLOT_W / 2}
                    y={BEAM_Y + 47}
                    textAnchor="middle"
                    fill="#94A3B8"
                    fontSize="10.5"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    L = {fmt(span, 2)} m{P > 0 ? `  (a = ${fmt(a, 2)} m | b = ${fmt(b, 2)} m)` : ''}
                  </text>
                </g>

                {/* Separador 1 -> 2 */}
                <line x1={16} y1={DEC_TOP - 8} x2={SVG_W - 16} y2={DEC_TOP - 8} stroke="#1E293B" />

                {/* ========================================================= */}
                {/* BANDA 2: DEC — ESFORÇO CORTANTE V(x)                      */}
                {/* ========================================================= */}
                <text
                  x={16}
                  y={DEC_TOP + 10}
                  fill="#38BDF8"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="700"
                >
                  02 // DEC — ESFORÇO CORTANTE V(x) [kN]
                </text>
                <text
                  x={SVG_W - 16}
                  y={DEC_TOP + 10}
                  textAnchor="end"
                  fill="#64748B"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  |V|máx = {fmt(result.maxShear.absValue, 2)} kN
                </text>

                {/* Eixo zero DEC */}
                <line
                  x1={X_LEFT}
                  y1={DEC_ZERO}
                  x2={X_RIGHT}
                  y2={DEC_ZERO}
                  stroke="#334155"
                  strokeWidth="1.2"
                  strokeDasharray="5 4"
                />
                <text
                  x={X_LEFT - 10}
                  y={DEC_ZERO + 4}
                  textAnchor="end"
                  fill="#64748B"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  0
                </text>

                {/* Área e curva DEC */}
                <path d={decArea} fill="url(#decFill)" />
                <path d={decLine} fill="none" stroke="#38BDF8" strokeWidth="2.3" />

                {/* Etiquetas nos extremos do DEC */}
                <text
                  x={X_LEFT - 8}
                  y={vToSvg(result.reactions.RA) + 4}
                  textAnchor="end"
                  fill="#7DD3FC"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                >
                  {fmtSigned(result.reactions.RA, 1)}
                </text>
                <text
                  x={X_RIGHT + 8}
                  y={vToSvg(-result.reactions.RB) + 4}
                  textAnchor="start"
                  fill="#7DD3FC"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                >
                  {fmtSigned(-result.reactions.RB, 1)}
                </text>

                {/* Separador 2 -> 3 */}
                <line x1={16} y1={DMF_TOP - 8} x2={SVG_W - 16} y2={DMF_TOP - 8} stroke="#1E293B" />

                {/* ========================================================= */}
                {/* BANDA 3: DMF — MOMENTO FLETOR M(x) (POSITIVO PARA BAIXO!) */}
                {/* ========================================================= */}
                <text
                  x={16}
                  y={DMF_TOP + 10}
                  fill="#F59E0B"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="700"
                >
                  03 // DMF — MOMENTO FLETOR M(x) [kN·m]
                </text>
                <rect
                  x={SVG_W - 284}
                  y={DMF_TOP - 2}
                  width={268}
                  height={18}
                  rx={4}
                  fill="#451A03"
                  fillOpacity="0.6"
                  stroke="#F59E0B"
                  strokeOpacity="0.45"
                />
                <text
                  x={SVG_W - 150}
                  y={DMF_TOP + 10.5}
                  textAnchor="middle"
                  fill="#FDE68A"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="600"
                >
                  M(+) PARA BAIXO • LADO TRACIONADO (BR)
                </text>

                {/* Indicadores (−) acima e (+) abaixo do eixo DMF */}
                <text
                  x={16}
                  y={DMF_ZERO - 24}
                  textAnchor="start"
                  fill="#64748B"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  (−)
                </text>
                <text
                  x={16}
                  y={DMF_ZERO + 32}
                  textAnchor="start"
                  fill="#64748B"
                  fontSize="9.5"
                  fontFamily="JetBrains Mono, monospace"
                >
                  (+)
                </text>

                {/* Eixo zero DMF */}
                <line
                  x1={X_LEFT}
                  y1={DMF_ZERO}
                  x2={X_RIGHT}
                  y2={DMF_ZERO}
                  stroke="#334155"
                  strokeWidth="1.2"
                  strokeDasharray="5 4"
                />
                <text
                  x={X_LEFT - 10}
                  y={DMF_ZERO + 4}
                  textAnchor="end"
                  fill="#64748B"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  0
                </text>

                {/* Área e curva DMF */}
                <path d={dmfArea} fill="url(#dmfFill)" />
                <path d={dmfLine} fill="none" stroke="#F59E0B" strokeWidth="2.4" />

                {/* Rótulos dos picos do DMF */}
                {result.reactions.MA < -0.01 && (
                  <g>
                    <circle
                      cx={X_LEFT}
                      cy={mToSvg(result.reactions.MA)}
                      r={3.5}
                      fill="#F59E0B"
                    />
                    <text
                      x={X_LEFT - 8}
                      y={mToSvg(result.reactions.MA) + 4}
                      textAnchor="end"
                      fill="#FCD34D"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="600"
                    >
                      {fmtSigned(result.reactions.MA, 1)}
                    </text>
                  </g>
                )}
                {result.reactions.MB < -0.01 && (
                  <g>
                    <circle
                      cx={X_RIGHT}
                      cy={mToSvg(result.reactions.MB)}
                      r={3.5}
                      fill="#F59E0B"
                    />
                    <text
                      x={X_RIGHT + 8}
                      y={mToSvg(result.reactions.MB) + 4}
                      textAnchor="start"
                      fill="#FCD34D"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="600"
                    >
                      {fmtSigned(result.reactions.MB, 1)}
                    </text>
                  </g>
                )}
                {result.maxPosMoment.value > 0.01 && (
                  <g>
                    <circle
                      cx={xToSvg(result.maxPosMoment.x)}
                      cy={mToSvg(result.maxPosMoment.value)}
                      r={4}
                      fill="#F59E0B"
                      stroke="#0F172A"
                      strokeWidth="1.5"
                    />
                    <text
                      x={xToSvg(result.maxPosMoment.x)}
                      y={mToSvg(result.maxPosMoment.value) + 16}
                      textAnchor="middle"
                      fill="#FDE68A"
                      fontSize="10.5"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="700"
                    >
                      M+ = {fmtSigned(result.maxPosMoment.value, 2)} kN·m (x=
                      {fmt(result.maxPosMoment.x, 2)} m)
                    </text>
                  </g>
                )}

                {/* Separador 3 -> 4 */}
                <line
                  x1={16}
                  y1={DEFL_TOP - 8}
                  x2={SVG_W - 16}
                  y2={DEFL_TOP - 8}
                  stroke="#1E293B"
                />

                {/* ========================================================= */}
                {/* BANDA 4: LINHA ELÁSTICA — FLECHA δ(x) [mm]                */}
                {/* ========================================================= */}
                <text
                  x={16}
                  y={DEFL_TOP + 10}
                  fill="#34D399"
                  fontSize="11"
                  fontFamily="JetBrains Mono, monospace"
                  fontWeight="700"
                >
                  04 // LINHA ELÁSTICA — FLECHA δ(x) [mm]
                </text>

                {/* Status ELS NBR 6118 */}
                <g>
                  <rect
                    x={SVG_W - 294}
                    y={DEFL_TOP - 2}
                    width={278}
                    height={19}
                    rx={4}
                    fill={result.passesServiceability ? '#064E3B' : '#4C0519'}
                    fillOpacity="0.65"
                    stroke={result.passesServiceability ? '#34D399' : '#FB7185'}
                    strokeOpacity="0.5"
                  />
                  <text
                    x={SVG_W - 155}
                    y={DEFL_TOP + 11}
                    textAnchor="middle"
                    fill={result.passesServiceability ? '#A7F3D0' : '#FECDD3'}
                    fontSize="9.5"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="600"
                  >
                    ELS L/250 = {fmt(result.deflectionLimitMm, 1)} mm •{' '}
                    {result.passesServiceability
                      ? `ATENDE (${Math.round(deflectionPctOfLimit)}%)`
                      : `EXCEDE (${Math.round(deflectionPctOfLimit)}%)`}
                  </text>
                </g>

                {/* Eixo não deformado */}
                <line
                  x1={X_LEFT}
                  y1={DEFL_ZERO}
                  x2={X_RIGHT}
                  y2={DEFL_ZERO}
                  stroke="#334155"
                  strokeWidth="1.2"
                  strokeDasharray="5 4"
                />
                <text
                  x={X_LEFT - 10}
                  y={DEFL_ZERO + 4}
                  textAnchor="end"
                  fill="#64748B"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  0
                </text>

                {/* Linha limite L/250 se couber na escala */}
                {showLimitLine && (
                  <g>
                    <line
                      x1={X_LEFT}
                      y1={limitY}
                      x2={X_RIGHT}
                      y2={limitY}
                      stroke={result.passesServiceability ? '#6EE7B7' : '#FB7185'}
                      strokeOpacity="0.6"
                      strokeWidth="1.2"
                      strokeDasharray="6 4"
                    />
                    <text
                      x={X_RIGHT + 6}
                      y={limitY + 3}
                      textAnchor="start"
                      fill={result.passesServiceability ? '#6EE7B7' : '#FDA4AF'}
                      fontSize="9.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      L/250
                    </text>
                  </g>
                )}

                {/* Área e curva da linha elástica */}
                <path d={deflArea} fill="url(#deflFill)" />
                <path d={deflLine} fill="none" stroke="#34D399" strokeWidth="2.5" />

                {/* Rótulo da flecha máxima */}
                {Math.abs(result.maxDeflectionMm.value) > 0.001 && (
                  <g>
                    <circle
                      cx={xToSvg(result.maxDeflectionMm.x)}
                      cy={dToSvg(result.maxDeflectionMm.value)}
                      r={4}
                      fill="#34D399"
                      stroke="#0F172A"
                      strokeWidth="1.5"
                    />
                    <text
                      x={xToSvg(result.maxDeflectionMm.x)}
                      y={dToSvg(result.maxDeflectionMm.value) + 17}
                      textAnchor="middle"
                      fill="#A7F3D0"
                      fontSize="10.5"
                      fontFamily="JetBrains Mono, monospace"
                      fontWeight="700"
                    >
                      δmáx = {fmt(result.maxDeflectionMm.value, 2)} mm (L/
                      {Number.isFinite(result.deflectionRatio)
                        ? Math.round(result.deflectionRatio)
                        : '∞'}
                      ) em x={fmt(result.maxDeflectionMm.x, 2)} m
                    </text>
                  </g>
                )}

                {/* ========================================================= */}
                {/* CURSOR SINCRONIZADO INTERATIVO                            */}
                {/* ========================================================= */}
                {hoverX !== null && (
                  <g pointerEvents="none">
                    <line
                      x1={xToSvg(hoverX)}
                      y1={42}
                      x2={xToSvg(hoverX)}
                      y2={SVG_H - 16}
                      stroke="#F8FAFC"
                      strokeOpacity="0.55"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />
                    {/* Marcador DEC */}
                    <circle
                      cx={xToSvg(hoverX)}
                      cy={vToSvg(probeRight.shear)}
                      r={5}
                      fill="#38BDF8"
                      stroke="#020617"
                      strokeWidth="2"
                    />
                    {/* Marcador DMF */}
                    <circle
                      cx={xToSvg(hoverX)}
                      cy={mToSvg(probeRight.moment)}
                      r={5}
                      fill="#F59E0B"
                      stroke="#020617"
                      strokeWidth="2"
                    />
                    {/* Marcador Flecha */}
                    <circle
                      cx={xToSvg(hoverX)}
                      cy={dToSvg(probeRight.deflectionMm)}
                      r={5}
                      fill="#34D399"
                      stroke="#020617"
                      strokeWidth="2"
                    />
                  </g>
                )}
              </svg>
            </div>

            {/* Cards de Leitura Rápida dos Valores Extremos */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {/* Reações */}
              <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Reações nos Apoios
                </span>
                <div className="mt-2 space-y-1 font-mono text-xs">
                  <div className="flex justify-between">
                    <span className="text-slate-400">RA:</span>
                    <span className="font-semibold text-white">
                      {fmt(result.reactions.RA, 2)} kN
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">RB:</span>
                    <span className="font-semibold text-white">
                      {fmt(result.reactions.RB, 2)} kN
                    </span>
                  </div>
                  {system !== 'simply-supported' && (
                    <div className="flex justify-between border-t border-slate-800 pt-1">
                      <span className="text-slate-400">MA:</span>
                      <span className="font-semibold text-amber-300">
                        {fmtSigned(result.reactions.MA, 2)} kN·m
                      </span>
                    </div>
                  )}
                  {system === 'fixed-fixed' && (
                    <div className="flex justify-between">
                      <span className="text-slate-400">MB:</span>
                      <span className="font-semibold text-amber-300">
                        {fmtSigned(result.reactions.MB, 2)} kN·m
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Cortante Máximo */}
              <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-sky-400">
                  Cortante Máximo |V|
                </span>
                <p className="mt-2 font-mono text-xl font-bold text-white">
                  {fmt(result.maxShear.absValue, 2)}{' '}
                  <span className="text-xs font-normal text-slate-400">kN</span>
                </p>
                <p className="mt-1 font-mono text-[11px] text-slate-400">
                  Sinal: {fmtSigned(result.maxShear.value, 2)} kN em x ={' '}
                  {fmt(result.maxShear.x, 2)} m
                </p>
              </div>

              {/* Momentos Extremos */}
              <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
                <span className="font-mono text-[10px] uppercase tracking-wider text-amber-400">
                  Momentos Extremos
                </span>
                <div className="mt-2 space-y-1.5 font-mono text-xs">
                  <div>
                    <span className="text-slate-400">M+ (vão): </span>
                    <span className="font-bold text-amber-300">
                      {fmtSigned(result.maxPosMoment.value, 2)} kN·m
                    </span>
                    <span className="block text-[10px] text-slate-500">
                      em x = {fmt(result.maxPosMoment.x, 2)} m
                    </span>
                  </div>
                  <div className="border-t border-slate-800 pt-1">
                    <span className="text-slate-400">M− (apoio): </span>
                    <span className="font-semibold text-white">
                      {fmtSigned(result.maxNegMoment.value, 2)} kN·m
                    </span>
                  </div>
                </div>
              </div>

              {/* Flecha e ELS */}
              <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                    Flecha Máxima (ELS)
                  </span>
                  {result.passesServiceability ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-rose-400" />
                  )}
                </div>
                <p className="mt-2 font-mono text-xl font-bold text-white">
                  {fmt(result.maxDeflectionMm.value, 2)}{' '}
                  <span className="text-xs font-normal text-slate-400">mm</span>
                </p>
                <p className="mt-1 font-mono text-[11px] text-slate-400">
                  L/
                  {Number.isFinite(result.deflectionRatio)
                    ? Math.round(result.deflectionRatio)
                    : '∞'}{' '}
                  vs. limite L/250 ({fmt(result.deflectionLimitMm, 1)} mm)
                </p>
              </div>
            </div>

            {/* Nota Técnica Profissional */}
            <div className="flex items-start gap-3 rounded-xl border border-slate-800/80 bg-slate-900/50 px-4 py-3 text-xs leading-relaxed text-slate-400">
              <Activity className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
              <p>
                <strong className="text-slate-200">Nota Técnica:</strong> Este simulador utiliza
                análise elástico-linear exata de vigas prismáticas com seção bruta (Estádio I) e
                módulo secante <span className="font-mono text-slate-300">Ecs</span> da ABNT NBR
                6118 para fins demonstrativos e didáticos. Para projetos executivos, reforços e
                laudos estruturais, é indispensável considerar combinações ELU/ELS, fissuração
                (Estádio II — Branson), fluência e detalhamento normativo sob responsabilidade
                técnica (ART).
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
