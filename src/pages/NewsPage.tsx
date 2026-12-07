import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Clock, Search, Tag, X } from 'lucide-react';
import type { PageProps } from '../navigation';
import { POSTS, POST_CATEGORIES, formatPostDate, type Post, type PostCategory } from '../data/posts';

type Filter = 'Todos' | PostCategory;

const CATEGORY_STYLES: Record<PostCategory, string> = {
  Notícias: 'bg-blue-50 text-blue-700 border-blue-200',
  Novidades: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'Boas práticas': 'bg-amber-50 text-amber-800 border-amber-200',
  Normas: 'bg-slate-100 text-slate-700 border-slate-300',
};

function CategoryBadge({ category }: { category: PostCategory }) {
  return (
    <span
      className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${CATEGORY_STYLES[category]}`}
    >
      {category}
    </span>
  );
}

function PostMeta({ post }: { post: Post }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-slate-500">
      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
      <span aria-hidden="true">•</span>
      <span className="inline-flex items-center gap-1">
        <Clock className="h-3 w-3" aria-hidden="true" />
        {post.readingMinutes} min de leitura
      </span>
    </div>
  );
}

function PostReader({ post, onClose, onNavigate }: { post: Post; onClose: () => void } & PageProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/70 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <article
        role="dialog"
        aria-modal="true"
        aria-labelledby="post-reader-title"
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-xl bg-white shadow-2xl sm:rounded-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1 w-full bg-amber-500" />
        <header className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5">
          <div className="space-y-2">
            <CategoryBadge category={post.category} />
            <h2 id="post-reader-title" className="text-xl font-bold leading-snug text-slate-900 sm:text-2xl">
              {post.title}
            </h2>
            <PostMeta post={post} />
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar leitura"
            className="shrink-0 rounded-md p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </header>

        <div className="overflow-y-auto px-6 py-6">
          <p className="text-base font-medium leading-relaxed text-slate-700">{post.summary}</p>
          <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate-700">
            {post.content.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 rounded bg-slate-100 px-2 py-1 font-mono text-[11px] text-slate-600"
              >
                <Tag className="h-3 w-3" aria-hidden="true" />
                {tag}
              </span>
            ))}
          </div>
        </div>

        <footer className="flex flex-col gap-3 border-t border-slate-200 bg-slate-50 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-600">Precisa de apoio técnico sobre este tema?</p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onNavigate('servicos');
            }}
            className="inline-flex items-center justify-center gap-1.5 rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
          >
            Ver serviços
            <ArrowRight className="h-4 w-4 text-amber-400" aria-hidden="true" />
          </button>
        </footer>
      </article>
    </div>
  );
}

export function NewsPage({ onNavigate }: PageProps) {
  const [filter, setFilter] = useState<Filter>('Todos');
  const [query, setQuery] = useState('');
  const [openPostId, setOpenPostId] = useState<string | null>(null);

  const featured = POSTS.find((p) => p.featured) ?? POSTS[0];
  const openPost = POSTS.find((p) => p.id === openPostId) ?? null;

  const isDefaultView = filter === 'Todos' && query.trim() === '';

  const filtered = useMemo(() => {
    const q = query
      .trim()
      .toLocaleLowerCase('pt-BR')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
    return POSTS.filter((post) => {
      if (filter !== 'Todos' && post.category !== filter) return false;
      if (!q) return true;
      const haystack = [post.title, post.summary, post.category, ...post.tags, ...post.content]
        .join(' ')
        .toLocaleLowerCase('pt-BR')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
      return haystack.includes(q);
    });
  }, [filter, query]);

  // Na visão padrão o destaque aparece separado, então não o repetimos na grade.
  const gridPosts = isDefaultView && featured ? filtered.filter((p) => p.id !== featured.id) : filtered;

  const countFor = (cat: Filter) => (cat === 'Todos' ? POSTS.length : POSTS.filter((p) => p.category === cat).length);

  return (
    <div className="bg-slate-50">
      <h1 className="sr-only">Notícias &amp; Boas Práticas</h1>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Filtros e busca */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por categoria">
            {(['Todos', ...POST_CATEGORIES] as Filter[]).map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(cat)}
                  className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  {cat}
                  <span className={`ml-1.5 font-mono text-[11px] ${active ? 'text-amber-400' : 'text-slate-400'}`}>
                    {countFor(cat)}
                  </span>
                </button>
              );
            })}
          </div>

          <label className="relative block w-full lg:w-80">
            <span className="sr-only">Buscar posts</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por tema, norma, tag…"
              className="w-full rounded-md border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none focus:ring-2 focus:ring-amber-500/30"
            />
          </label>
        </div>

        {/* Destaque */}
        {isDefaultView && featured && (
          <button
            type="button"
            onClick={() => setOpenPostId(featured.id)}
            className="group mt-8 grid w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-900 text-left shadow-sm transition hover:border-amber-500/60 cursor-pointer md:grid-cols-5"
          >
            <div className="relative hidden bg-slate-950 bg-blueprint-grid md:col-span-2 md:flex md:items-center md:justify-center">
              <span className="font-mono text-6xl font-bold text-amber-500/80">{featured.category.slice(0, 1)}</span>
              <span className="absolute left-4 top-4 rounded bg-amber-500 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-950">
                Destaque
              </span>
            </div>
            <div className="space-y-3 p-6 sm:p-8 md:col-span-3">
              <span className="inline-block rounded bg-amber-500 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-950 md:hidden">
                Destaque
              </span>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-amber-400">{featured.category}</p>
              <h2 className="text-xl font-bold leading-snug text-white sm:text-2xl">{featured.title}</h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">{featured.summary}</p>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <span className="font-mono text-[11px] text-slate-400">
                  {formatPostDate(featured.date)} • {featured.readingMinutes} min de leitura
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-amber-400 group-hover:gap-2 transition-all">
                  Ler artigo <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>
            </div>
          </button>
        )}

        {/* Grade de posts */}
        <div className="mt-8">
          {!isDefaultView && (
            <p className="mb-4 font-mono text-xs text-slate-500" aria-live="polite">
              {filtered.length} {filtered.length === 1 ? 'resultado' : 'resultados'}
            </p>
          )}

          {gridPosts.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {gridPosts.map((post) => (
                <button
                  key={post.id}
                  type="button"
                  onClick={() => setOpenPostId(post.id)}
                  className="group flex flex-col rounded-lg border border-slate-200 bg-white p-5 text-left shadow-2xs transition hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-md cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <CategoryBadge category={post.category} />
                  </div>
                  <h3 className="mt-3 text-base font-bold leading-snug text-slate-900 group-hover:text-slate-950">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">{post.summary}</p>
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                    <PostMeta post={post} />
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-amber-500"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="text-sm text-slate-600">Nenhum post encontrado para esse filtro.</p>
              <button
                type="button"
                onClick={() => {
                  setFilter('Todos');
                  setQuery('');
                }}
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-amber-700 hover:text-amber-800 cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Limpar filtros
              </button>
            </div>
          )}
        </div>
      </div>

      {openPost && <PostReader post={openPost} onClose={() => setOpenPostId(null)} onNavigate={onNavigate} />}
    </div>
  );
}

export default NewsPage;
