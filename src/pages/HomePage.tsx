import type { ReactNode } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Clock,
  Cpu,
  GraduationCap,
  Newspaper,
} from 'lucide-react';
import { COURSES } from '../data/courses';
import { POSTS, formatPostDate } from '../data/posts';
import { PROFILE } from '../data/profile';
import { SOFTWARE, SOFTWARE_STATUS_LABEL } from '../data/software';
import type { PageProps, TabId } from '../navigation';

interface HighlightBlockProps {
  icon: typeof Newspaper;
  code: string;
  title: string;
  linkLabel: string;
  tab: TabId;
  onNavigate: (tab: TabId) => void;
  children: ReactNode;
}

function HighlightBlock({ icon: Icon, code, title, linkLabel, tab, onNavigate, children }: HighlightBlockProps) {
  return (
    <section className="flex flex-col rounded-xl border border-slate-800 bg-slate-900/60 p-5">
      <header className="mb-4 flex items-center justify-between gap-3">
        <h2 className="flex items-center gap-2.5 text-lg font-semibold text-white">
          <Icon className="h-5 w-5 text-amber-400" aria-hidden="true" />
          {title}
        </h2>
        <span className="font-mono text-[10px] tracking-widest text-slate-500">{code}</span>
      </header>
      <ul className="flex-1 divide-y divide-slate-800">{children}</ul>
      <button
        type="button"
        onClick={() => onNavigate(tab)}
        className="group mt-4 inline-flex items-center gap-1.5 self-start text-sm font-medium text-amber-300 transition-colors hover:text-amber-200"
      >
        {linkLabel}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </button>
    </section>
  );
}

function ItemButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        className="block w-full rounded-md px-2 py-3 text-left transition-colors hover:bg-slate-800/60 focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:outline-none"
      >
        {children}
      </button>
    </li>
  );
}

export function HomePage({ onNavigate }: PageProps) {
  const latestPosts = POSTS.slice(0, 3);
  const featuredCourses = [...COURSES]
    .sort((a, b) => Number(Boolean(b.highlight)) - Number(Boolean(a.highlight)))
    .slice(0, 3);
  const featuredSoftware = SOFTWARE.slice(0, 3);

  return (
    <>
      {/* Hero compacto */}
      <section className="relative overflow-hidden border-b border-slate-800/80 bg-slate-950">
        <div aria-hidden="true" className="bg-blueprint-grid pointer-events-none absolute inset-0 opacity-60" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 70% at 80% 20%, rgba(37, 99, 235, 0.14), transparent 70%), linear-gradient(180deg, transparent 40%, #090E1A 100%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-sm border border-amber-400/35 bg-amber-500/10 px-3 py-1.5 font-mono text-[11px] font-semibold tracking-widest text-amber-300 uppercase">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              {PROFILE.engineerName} • Manaus/AM
            </p>
            <h1 className="text-3xl leading-tight font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Engenharia estrutural com <span className="text-amber-400">rigor analítico</span> e
              didática aplicada.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Notícias e boas práticas do setor, cursos, ferramentas de cálculo e serviços técnicos —
              laudos, consultoria e mentorias — em um só lugar.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('servicos')}
                className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-amber-400 focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 focus-visible:outline-none"
              >
                Solicitar atendimento
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('sobre')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-100 transition-colors hover:border-slate-500 hover:bg-slate-900"
              >
                Conheça o engenheiro
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Destaques que levam às abas */}
      <div className="mx-auto grid max-w-7xl gap-5 px-4 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
        <HighlightBlock
          icon={Newspaper}
          code="01 // NOTÍCIAS"
          title="Últimas notícias"
          linkLabel="Ver todas as notícias"
          tab="noticias"
          onNavigate={onNavigate}
        >
          {latestPosts.map((post) => (
            <ItemButton key={post.id} onClick={() => onNavigate('noticias')}>
              <span className="font-mono text-[10px] tracking-wider text-amber-400/90 uppercase">
                {post.category} • {formatPostDate(post.date)}
              </span>
              <span className="mt-1 block text-sm leading-snug font-medium text-slate-100">{post.title}</span>
            </ItemButton>
          ))}
        </HighlightBlock>

        <HighlightBlock
          icon={GraduationCap}
          code="02 // CURSOS"
          title="Cursos em destaque"
          linkLabel="Ver cursos"
          tab="cursos"
          onNavigate={onNavigate}
        >
          {featuredCourses.map((course) => (
            <ItemButton key={course.id} onClick={() => onNavigate('cursos')}>
              <span className="block text-sm font-medium text-slate-100">{course.title}</span>
              <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <BookOpen className="h-3 w-3" aria-hidden="true" />
                  {course.level}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  {course.workloadHours} h
                </span>
                <span className="text-amber-300/90">{course.status}</span>
              </span>
            </ItemButton>
          ))}
        </HighlightBlock>

        <HighlightBlock
          icon={Cpu}
          code="03 // SOFTWARES"
          title="Softwares e ferramentas"
          linkLabel="Explorar softwares"
          tab="softwares"
          onNavigate={onNavigate}
        >
          {featuredSoftware.map((app) => (
            <ItemButton key={app.id} onClick={() => onNavigate('softwares')}>
              <span className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-slate-100">{app.name}</span>
                <span className="shrink-0 rounded-sm border border-slate-700 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                  {SOFTWARE_STATUS_LABEL[app.status]}
                </span>
              </span>
              <span className="mt-1 block text-xs leading-snug text-slate-400">{app.tagline}</span>
            </ItemButton>
          ))}
        </HighlightBlock>
      </div>
    </>
  );
}
