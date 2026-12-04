export type StructuralSystem =
  | 'simply-supported'
  | 'propped-cantilever'
  | 'fixed-fixed';

export interface BeamInput {
  /** Sistema estrutural da viga prismática com rigidez EI constante */
  system: StructuralSystem;
  /** Vão livre L (m) */
  span: number;
  /** Carga uniformemente distribuída q para baixo (kN/m) */
  q: number;
  /** Carga concentrada P para baixo (kN) */
  P: number;
  /** Posição da carga concentrada a partir do apoio esquerdo A (m), 0 < a < L */
  a: number;
  /** Largura b da seção retangular de concreto armado (cm) */
  widthCm: number;
  /** Altura h da seção retangular de concreto armado (cm) */
  heightCm: number;
  /** Resistência característica à compressão do concreto fck (MPa) */
  fckMPa: number;
}

export interface BeamSamplePoint {
  /** Coordenada longitudinal x a partir do apoio A (m) */
  x: number;
  /** Esforço cortante V(x) (kN) — positivo à esquerda subindo */
  shear: number;
  /** Momento fletor M(x) (kN·m) — positivo tracionando fibras inferiores */
  moment: number;
  /** Flecha vertical δ(x) (mm) — positiva para baixo */
  deflectionMm: number;
  /** Rotação da linha elástica θ(x) (mrad) — positiva no sentido horário */
  rotationMrad: number;
}

export interface ExtremeValue {
  value: number;
  x: number;
}

export interface MaxShearExtreme extends ExtremeValue {
  absValue: number;
}

export interface BeamReactions {
  /** Reação vertical no apoio A (x = 0), positiva para cima (kN) */
  RA: number;
  /** Reação vertical no apoio B (x = L), positiva para cima (kN) */
  RB: number;
  /** Momento fletor no apoio A (x = 0), convenção interna: negativo traciona fibras superiores (kN·m) */
  MA: number;
  /** Momento fletor no apoio B (x = L), convenção interna: negativo traciona fibras superiores (kN·m) */
  MB: number;
}

export interface SectionProperties {
  /** Módulo de elasticidade secante Ecs segundo NBR 6118 (MPa) */
  ecsMPa: number;
  /** Momento de inércia da seção bruta I = b·h³/12 (cm⁴) */
  inertiaCm4: number;
  /** Momento de inércia da seção bruta I (m⁴) */
  inertiaM4: number;
  /** Rigidez à flexão EI (kN·m²) */
  eiKNm2: number;
}

export interface EquilibriumCheck {
  /** Resíduo do equilíbrio vertical ΣFy = RA + RB - (q·L + P) (kN) */
  verticalResidualKN: number;
  /** Resíduo do equilíbrio de momentos em relação ao apoio B (kN·m) */
  momentResidualKNm: number;
  /** Indica se ambos os resíduos são inferiores a 1e-6 */
  isBalanced: boolean;
}

export interface BeamResult {
  input: BeamInput;
  /** Grau de hiperestaticidade (0 = isostática, 1 = 1º grau, 2 = 2º grau) */
  hyperstaticDegree: 0 | 1 | 2;
  section: SectionProperties;
  reactions: BeamReactions;
  equilibrium: EquilibriumCheck;
  /** Maior momento fletor positivo (tração inferior), ou 0 se inexistente */
  maxPosMoment: ExtremeValue;
  /** Momento fletor mais negativo (tração superior), ou 0 se inexistente */
  maxNegMoment: ExtremeValue;
  /** Esforço cortante de maior módulo |V| */
  maxShear: MaxShearExtreme;
  /** Flecha máxima vertical para baixo (mm) */
  maxDeflectionMm: ExtremeValue;
  /** Limite de deslocamento para aceitabilidade sensorial L/250 — NBR 6118 Tabela 13.3 (mm) */
  deflectionLimitMm: number;
  /** Razão efetiva L / δ_max (ex.: 420 significa L/420) */
  deflectionRatio: number;
  /** Verificação de estado limite de serviço (δ_max <= L/250) */
  passesServiceability: boolean;
  /** ~121+ pontos ao longo do vão [0, L], incluindo salto exato em x = a */
  samples: BeamSamplePoint[];
}

interface InternalSolverState {
  L: number;
  q: number;
  P: number;
  a: number;
  b: number;
  RA: number;
  RB: number;
  MA: number;
  MB: number;
  C1: number;
  eiKNm2: number;
  section: SectionProperties;
  hyperstaticDegree: 0 | 1 | 2;
}

const EPS = 1e-9;

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Calcula propriedades elásticas da seção retangular de concreto armado
 * seguindo NBR 6118: Ecs = 0,85 · 5600 · √fck (MPa) e I = b·h³/12.
 */
export function computeSectionProperties(
  widthCm: number,
  heightCm: number,
  fckMPa: number,
): SectionProperties {
  const safeW = Math.max(widthCm, 5);
  const safeH = Math.max(heightCm, 10);
  const safeFck = Math.max(fckMPa, 15);

  const ecsMPa = 0.85 * 5600 * Math.sqrt(safeFck);
  const ecsKNm2 = ecsMPa * 1000; // 1 MPa = 1000 kN/m²
  const inertiaCm4 = (safeW * Math.pow(safeH, 3)) / 12;
  const inertiaM4 = inertiaCm4 * 1e-8; // 1 m⁴ = 10⁸ cm⁴
  const eiKNm2 = ecsKNm2 * inertiaM4;

  return {
    ecsMPa,
    inertiaCm4,
    inertiaM4,
    eiKNm2,
  };
}

function buildSolverState(rawInput: BeamInput): InternalSolverState {
  const L = Math.max(rawInput.span, 0.1);
  const q = Math.max(rawInput.q, 0);
  const P = Math.max(rawInput.P, 0);
  const a = clamp(rawInput.a, EPS, L - EPS);
  const b = L - a;

  const section = computeSectionProperties(
    rawInput.widthCm,
    rawInput.heightCm,
    rawInput.fckMPa,
  );

  let RA = 0;
  let RB = 0;
  let MA = 0;
  let MB = 0;
  let C1 = 0; // Constante de integração EI·δ'(0)
  let hyperstaticDegree: 0 | 1 | 2 = 0;

  if (rawInput.system === 'simply-supported') {
    hyperstaticDegree = 0;
    // Superposição: carga distribuída q + carga concentrada P em x = a
    const RA_q = (q * L) / 2;
    const RB_q = (q * L) / 2;
    const RA_P = (P * b) / L;
    const RB_P = (P * a) / L;

    RA = RA_q + RA_P;
    RB = RB_q + RB_P;
    MA = 0;
    MB = 0;

    // Da condição de contorno δ(L) = 0 com δ(0) = 0 e MA = 0:
    // 0 = C1·L - (RA/6)·L³ + (q/24)·L⁴ + (P/6)·b³
    C1 = (RA * L * L) / 6 - (q * Math.pow(L, 3)) / 24 - (P * Math.pow(b, 3)) / (6 * L);
  } else if (rawInput.system === 'propped-cantilever') {
    hyperstaticDegree = 1;
    // Engaste em x = 0 (δ(0) = 0, δ'(0) = 0 -> C1 = 0), apoio móvel em x = L (MB = 0, δ(L) = 0)
    const RA_q = (5 * q * L) / 8;
    const RB_q = (3 * q * L) / 8;
    const MA_q = -(q * L * L) / 8;

    const RB_P = ((P * a * a) / (2 * Math.pow(L, 3))) * (3 * L - a);
    const RA_P = P - RB_P;
    const MA_P = -((P * a * b) / (2 * L * L)) * (L + b);

    RA = RA_q + RA_P;
    RB = RB_q + RB_P;
    MA = MA_q + MA_P;
    MB = 0;
    C1 = 0;
  } else {
    hyperstaticDegree = 2;
    // Engastes em x = 0 e x = L (δ(0)=0, δ'(0)=0 -> C1=0, δ(L)=0, δ'(L)=0)
    const RA_q = (q * L) / 2;
    const RB_q = (q * L) / 2;
    const MA_q = -(q * L * L) / 12;
    const MB_q = -(q * L * L) / 12;

    const MA_P = -(P * a * b * b) / (L * L);
    const MB_P = -(P * a * a * b) / (L * L);
    const RA_P = (P * b * b * (3 * a + b)) / Math.pow(L, 3);
    const RB_P = (P * a * a * (a + 3 * b)) / Math.pow(L, 3);

    RA = RA_q + RA_P;
    RB = RB_q + RB_P;
    MA = MA_q + MA_P;
    MB = MB_q + MB_P;
    C1 = 0;
  }

  return {
    L,
    q,
    P,
    a,
    b,
    RA,
    RB,
    MA,
    MB,
    C1,
    eiKNm2: section.eiKNm2,
    section,
    hyperstaticDegree,
  };
}

function evaluateStateAt(
  state: InternalSolverState,
  rawX: number,
  side: 'left' | 'right' = 'right',
): BeamSamplePoint {
  const x = clamp(rawX, 0, state.L);
  const { q, P, a, RA, MA, C1, eiKNm2 } = state;

  const afterLoad =
    side === 'left' ? x > a + EPS : x >= a - EPS && P > 0 && x >= a;
  // Para x estritamente maior que a, sempre após a carga; exatamente em x == a, respeita `side`
  const isPastP =
    Math.abs(x - a) <= EPS ? side === 'right' : x > a || afterLoad;

  const macaulay = x > a ? x - a : 0;

  // V(x) = RA - q·x - P·H(x - a)
  const shear = RA - q * x - (isPastP ? P : 0);

  // M(x) = MA + RA·x - (q/2)·x² - P·<x - a>¹
  const moment = MA + RA * x - 0.5 * q * x * x - P * macaulay;

  // Integração exata da linha elástica: EI·δ''(x) = -M(x)
  // EI·δ'(x) = C1 - MA·x - (RA/2)·x² + (q/6)·x³ + (P/2)·<x - a>²
  const eiTheta =
    C1 -
    MA * x -
    0.5 * RA * x * x +
    (q / 6) * Math.pow(x, 3) +
    0.5 * P * macaulay * macaulay;

  // EI·δ(x) = C1·x - (MA/2)·x² - (RA/6)·x³ + (q/24)·x⁴ + (P/6)·<x - a>³
  const eiDelta =
    C1 * x -
    0.5 * MA * x * x -
    (RA / 6) * Math.pow(x, 3) +
    (q / 24) * Math.pow(x, 4) +
    (P / 6) * Math.pow(macaulay, 3);

  // Limpa ruído numérico residual nos apoios (ex.: -1e-17 -> 0)
  const rawDeflectionMm = (eiDelta / eiKNm2) * 1000;
  const deflectionMm = Math.abs(rawDeflectionMm) < 1e-11 ? 0 : rawDeflectionMm;
  const rawRotationMrad = (eiTheta / eiKNm2) * 1000;
  const rotationMrad = Math.abs(rawRotationMrad) < 1e-11 ? 0 : rawRotationMrad;

  return {
    x,
    shear: Math.abs(shear) < 1e-11 ? 0 : shear,
    moment: Math.abs(moment) < 1e-11 ? 0 : moment,
    deflectionMm,
    rotationMrad,
  };
}

/**
 * Avalia esforço cortante, momento fletor, flecha e rotação em qualquer abscissa x ∈ [0, L].
 */
export function evaluateBeamAt(
  input: BeamInput,
  x: number,
  side: 'left' | 'right' = 'right',
): BeamSamplePoint {
  const state = buildSolverState(input);
  return evaluateStateAt(state, x, side);
}

/**
 * Refina uma raiz de θ(x) = 0 no intervalo [xLo, xHi] por bisseção para localizar
 * a flecha máxima exata da linha elástica.
 */
function bisectZeroRotation(
  state: InternalSolverState,
  xLo: number,
  xHi: number,
): number {
  let lo = xLo;
  let hi = xHi;
  let fLo = evaluateStateAt(state, lo, 'right').rotationMrad;

  for (let iter = 0; iter < 50; iter++) {
    const mid = 0.5 * (lo + hi);
    const fMid = evaluateStateAt(state, mid, 'right').rotationMrad;
    if (Math.abs(fMid) < 1e-12 || hi - lo < 1e-11) {
      return mid;
    }
    if ((fLo > 0 && fMid > 0) || (fLo < 0 && fMid < 0)) {
      lo = mid;
      fLo = fMid;
    } else {
      hi = mid;
    }
  }
  return 0.5 * (lo + hi);
}

/**
 * Resolve analiticamente a viga prismática para o sistema estrutural e carregamento fornecidos.
 */
export function solveBeam(rawInput: BeamInput): BeamResult {
  const state = buildSolverState(rawInput);
  const { L, q, P, a, b, RA, RB, MA, MB, section, hyperstaticDegree } = state;

  const normalizedInput: BeamInput = {
    ...rawInput,
    span: L,
    q,
    P,
    a,
  };

  // Verificação rigorosa do equilíbrio estático global
  const verticalResidualKN = RA + RB - (q * L + P);
  // Equilíbrio de momentos em x = L: MA + RA·L - q·L²/2 - P·b - MB = 0
  const momentResidualKNm = MA + RA * L - 0.5 * q * L * L - P * b - MB;
  const equilibrium: EquilibriumCheck = {
    verticalResidualKN,
    momentResidualKNm,
    isBalanced:
      Math.abs(verticalResidualKN) < 1e-6 && Math.abs(momentResidualKNm) < 1e-6,
  };

  // Pontos candidatos analíticos para extremos de momento fletor
  const momentCandidateXs: number[] = [0, L];
  const hasPointLoad = P > EPS && a > EPS && a < L - EPS;

  if (hasPointLoad) {
    momentCandidateXs.push(a);
    if (q > EPS) {
      const xZeroLeft = RA / q;
      if (xZeroLeft > EPS && xZeroLeft < a - EPS) {
        momentCandidateXs.push(xZeroLeft);
      }
      const xZeroRight = (RA - P) / q;
      if (xZeroRight > a + EPS && xZeroRight < L - EPS) {
        momentCandidateXs.push(xZeroRight);
      }
    }
  } else if (q > EPS) {
    // Sem carga concentrada: V(x) = RA - q·x é contínuo em todo [0, L]
    const xZero = RA / q;
    if (xZero > EPS && xZero < L - EPS) {
      momentCandidateXs.push(xZero);
    }
  }

  let maxPosMoment: ExtremeValue = { value: 0, x: 0 };
  let maxNegMoment: ExtremeValue = { value: 0, x: 0 };

  for (const cx of momentCandidateXs) {
    const pt = evaluateStateAt(state, cx, 'right');
    if (pt.moment > maxPosMoment.value) {
      maxPosMoment = { value: pt.moment, x: pt.x };
    }
    if (pt.moment < maxNegMoment.value) {
      maxNegMoment = { value: pt.moment, x: pt.x };
    }
  }

  // Candidatos analíticos para esforço cortante extremo
  const shearCandidates: Array<{ x: number; side: 'left' | 'right' }> = [
    { x: 0, side: 'right' },
    { x: L, side: 'left' },
  ];
  if (P > 0 && a > EPS && a < L - EPS) {
    shearCandidates.push({ x: a, side: 'left' }, { x: a, side: 'right' });
  }

  let maxShear: MaxShearExtreme = { value: 0, absValue: 0, x: 0 };
  for (const cand of shearCandidates) {
    const pt = evaluateStateAt(state, cand.x, cand.side);
    const absV = Math.abs(pt.shear);
    if (absV > maxShear.absValue) {
      maxShear = { value: pt.shear, absValue: absV, x: pt.x };
    }
  }

  // Geração da malha de amostragem (~121 pontos) incluindo o salto exato em x = a
  // e eventuais pontos exatos de momento máximo positivo
  const NUM_INTERVALS = 120;
  const baseXs: number[] = [];
  for (let i = 0; i <= NUM_INTERVALS; i++) {
    baseXs.push((L * i) / NUM_INTERVALS);
  }

  // Inserir abscissas especiais de cortante nulo (pico exato do DMF)
  for (const cx of momentCandidateXs) {
    if (cx > EPS && cx < L - EPS && Math.abs(cx - a) > 1e-6) {
      const alreadyPresent = baseXs.some((bx) => Math.abs(bx - cx) < 1e-6);
      if (!alreadyPresent) {
        baseXs.push(cx);
      }
    }
  }

  // Remover ponto da grade que coincida exatamente com a (para inserirmos o par a- / a+)
  const filteredXs =
    P > 0 && a > EPS && a < L - EPS
      ? baseXs.filter((bx) => Math.abs(bx - a) > 1e-6)
      : baseXs;

  filteredXs.sort((u, v) => u - v);

  const samples: BeamSamplePoint[] = [];
  let insertedLoadJump = !(P > 0 && a > EPS && a < L - EPS);

  for (const x of filteredXs) {
    if (!insertedLoadJump && x > a) {
      samples.push(evaluateStateAt(state, a, 'left'));
      samples.push(evaluateStateAt(state, a, 'right'));
      insertedLoadJump = true;
    }
    const side: 'left' | 'right' = x === 0 ? 'right' : x === L ? 'left' : 'right';
    samples.push(evaluateStateAt(state, x, side));
  }
  if (!insertedLoadJump) {
    samples.push(evaluateStateAt(state, a, 'left'));
    samples.push(evaluateStateAt(state, a, 'right'));
  }

  // Localização exata da flecha máxima (refinando por bisseção onde θ(x) muda de sinal)
  let maxDeflectionMm: ExtremeValue = { value: 0, x: 0 };
  for (let i = 0; i < samples.length; i++) {
    const pt = samples[i];
    if (Math.abs(pt.deflectionMm) > Math.abs(maxDeflectionMm.value)) {
      maxDeflectionMm = { value: pt.deflectionMm, x: pt.x };
    }
    if (i > 0) {
      const prev = samples[i - 1];
      if (
        prev.x < pt.x - EPS &&
        ((prev.rotationMrad > 0 && pt.rotationMrad < 0) ||
          (prev.rotationMrad < 0 && pt.rotationMrad > 0))
      ) {
        const xRoot = bisectZeroRotation(state, prev.x, pt.x);
        const rootPt = evaluateStateAt(state, xRoot, 'right');
        if (Math.abs(rootPt.deflectionMm) > Math.abs(maxDeflectionMm.value)) {
          maxDeflectionMm = { value: rootPt.deflectionMm, x: rootPt.x };
        }
      }
    }
  }

  const deflectionLimitMm = (L * 1000) / 250;
  const absMaxDefl = Math.abs(maxDeflectionMm.value);
  const deflectionRatio = absMaxDefl > 1e-9 ? (L * 1000) / absMaxDefl : Infinity;
  const passesServiceability = absMaxDefl <= deflectionLimitMm + 1e-9;

  return {
    input: normalizedInput,
    hyperstaticDegree,
    section,
    reactions: { RA, RB, MA, MB },
    equilibrium,
    maxPosMoment,
    maxNegMoment,
    maxShear,
    maxDeflectionMm,
    deflectionLimitMm,
    deflectionRatio,
    passesServiceability,
    samples,
  };
}
