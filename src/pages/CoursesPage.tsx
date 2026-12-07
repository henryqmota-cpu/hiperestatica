import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  Instagram,
  Layers,
  Youtube,
} from 'lucide-react';
import type { PageProps } from '../navigation';
import { COURSES, type Course, type CourseLevel, type CourseStatus } from '../data/courses';
import { PROFILE } from '../data/profile';

type LevelFilter = 'Todos' | CourseLevel;

const STATUS_STYLES: Record<CourseStatus, string> = {
  'Inscrições abertas': 'border-emerald-200 bg-emerald-50 text-emerald-700',
  'Lista de espera': 'border-amber-200 bg-amber-50 text-amber-800',
  'Em breve': 'border-slate-200 bg-slate-100 text-slate-600',
};

const LEVEL_STYLES: Record<CourseLevel, string> = {
  Básico: 'border-slate-200 bg-slate-50 text-slate-700',
  Intermediário: 'border-blue-200 bg-blue-50 text-blue-700',
  Avançado: 'border-amber-200 bg-amber-50 text-amber-800',
};

function CourseCard({ course, onInterest }: { course: Course; onInterest: () => void }) {
  const isAvailable = course.status === 'Inscrições abertas';
  const ctaLabel =
    course.status === 'Inscrições abertas'
      ? 'Tenho interesse'
      : course.status === 'Lista de espera'
        ? 'Entrar na lista de espera'
        : 'Quero ser avisado';

  return (
    <article
      className={`flex flex-col overflow-hidden rounded-xl border bg-white shadow-2xs transition hover:shadow-md ${
        course.highlight ? 'border-amber-400 ring-1 ring-amber-400/30' : 'border-slate-200'
      }`}
    >
      <div className={`h-1.5 w-full ${course.highlight ? 'bg-amber-500' : 'bg-slate-900'}`} />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${STATUS_STYLES[course.status]}`}
          >
            {course.status}
          </span>
          <span
            className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${LEVEL_STYLES[course.level]}`}
          >
            {course.level}
          </span>
        </div>

        <h2 className="mt-4 text-xl font-bold tracking-tight text-slate-900">{course.title}</h2>
        <p className="mt-1 font-mono text-xs text-slate-500">{course.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">{course.description}</p>

        {/* Metadados */}
        <div className="mt-5 flex flex-wrap items-center gap-4 border-y border-slate-100 py-3 font-mono text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
            {course.workloadHours}h de conteúdo
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
            {course.modules.length} módulos
          </span>
        </div>

        {/* Ementa resumida */}
        <div className="mt-4 flex-1">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
            Principais módulos
          </p>
          <ul className="mt-2.5 space-y-2">
            {course.modules.map((mod) => (
              <li key={mod} className="flex items-start gap-2 text-sm text-slate-700">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" aria-hidden="true" />
                <span>{mod}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Preço + CTA */}
        <div className="mt-6 flex items-end justify-between gap-4 border-t border-slate-100 pt-5">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Investimento</p>
            <p className="text-xl font-bold text-slate-900">{course.price}</p>
          </div>

          {course.link ? (
            <a
              href={course.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md bg-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400"
            >
              <span>{ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <button
              type="button"
              onClick={onInterest}
              className={`inline-flex items-center gap-1.5 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                isAvailable
                  ? 'bg-slate-900 text-white hover:bg-slate-800'
                  : 'border border-slate-300 bg-white text-slate-800 hover:border-amber-500 hover:bg-amber-50/50'
              }`}
            >
              <span>{ctaLabel}</span>
              <ArrowRight
                className={`h-4 w-4 ${isAvailable ? 'text-amber-400' : 'text-amber-600'}`}
                aria-hidden="true"
              />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export function CoursesPage({ onNavigate }: PageProps) {
  const [levelFilter, setLevelFilter] = useState<LevelFilter>('Todos');

  const levels: LevelFilter[] = ['Todos', 'Básico', 'Intermediário', 'Avançado'];
  const filteredCourses =
    levelFilter === 'Todos' ? COURSES : COURSES.filter((course) => course.level === levelFilter);

  return (
    <div className="bg-slate-50">
      {/* Cabeçalho da aba */}
      <header className="border-b border-slate-800 bg-slate-950 bg-blueprint-grid">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            Formação em Estruturas
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Cursos de Engenharia Estrutural
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Trilha estruturada do básico ao avançado — teoria bem fundamentada, resolução passo a passo e
            aplicação direta para graduação, concursos e prática profissional.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Filtro por nível */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar cursos por nível">
            {levels.map((level) => {
              const active = levelFilter === level;
              return (
                <button
                  key={level}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setLevelFilter(level)}
                  className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  {level}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs text-slate-500">
            Catálogo demonstrativo • {filteredCourses.length}{' '}
            {filteredCourses.length === 1 ? 'curso' : 'cursos'}
          </p>
        </div>

        {/* Grade de cursos */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} onInterest={() => onNavigate('servicos')} />
          ))}
        </div>

        {/* Bloco de aulas gratuitas e mentoria */}
        <section
          aria-labelledby="canais-estudo-heading"
          className="mt-12 rounded-xl border border-slate-800 bg-slate-900 p-6 text-white sm:p-8"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-widest text-amber-400">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Aulas abertas &amp; Mentoria
              </p>
              <h2 id="canais-estudo-heading" className="mt-2 text-2xl font-bold tracking-tight">
                Quer conhecer a didática antes de se inscrever?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                Acompanhe aulas gratuitas de análise estrutural no YouTube e conteúdos rápidos no Instagram,
                ou solicite uma mentoria individual para concursos e pós-graduação.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <a
                href={PROFILE.social.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-amber-500/60 hover:bg-slate-800/80"
              >
                <Youtube className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>YouTube</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-amber-500/60 hover:bg-slate-800/80"
              >
                <Instagram className="h-4 w-4 text-amber-400" aria-hidden="true" />
                <span>Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => onNavigate('servicos')}
                className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 cursor-pointer"
              >
                <span>Solicitar mentoria</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default CoursesPage;
