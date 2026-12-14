#!/usr/bin/env node
/**
 * Gera o blog estático da Hiperestática a partir de content/blog/*.md.
 *
 * Uso:
 *   node scripts/build-blog.mjs           valida e gera dist/blog, sitemap e RSS
 *   node scripts/build-blog.mjs --check   apenas valida o conteúdo
 *
 * Sem dependências externas: roda em qualquer Node >= 18, inclusive no build
 * da Vercel. O frontmatter aceito é um subconjunto simples de YAML
 * (chave: valor, listas inline [a, b] ou listas com "- item").
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const CONTENT_DIR = join(ROOT, 'content', 'blog');
const DIST_DIR = join(ROOT, 'dist');
const SITE_URL = (process.env.SITE_URL || 'https://hiperestatica.com.br').replace(/\/$/, '');
const CHECK_ONLY = process.argv.includes('--check');

const CATEGORIES = [
  'Laudos e inspeção',
  'Patologias',
  'Projeto estrutural',
  'Normas',
  'Obras públicas',
  'Didática',
];

const AUTHOR = {
  name: 'Eng. Henrique Mota',
  role: 'Engenheiro civil — estruturas (UFAM) • Analista da SEMED Manaus • Mestrado em Estruturas (UFAM)',
};

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------

const errors = [];
const fail = (file, message) => errors.push(`${file}: ${message}`);

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function escapeXml(text) {
  return escapeHtml(text).replaceAll("'", '&apos;');
}

function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}

function isValidDate(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || '')) return false;
  const [y, m, d] = iso.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
}

// ---------------------------------------------------------------------------
// Frontmatter (subconjunto de YAML)
// ---------------------------------------------------------------------------

function parseValue(raw) {
  const value = raw.trim();
  if (value === 'true') return true;
  if (value === 'false') return false;
  if (value.startsWith('[') && value.endsWith(']')) {
    const inner = value.slice(1, -1).trim();
    if (!inner) return [];
    return inner.split(',').map((item) => parseValue(item));
  }
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  return value;
}

function parsePost(file, raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    fail(file, 'frontmatter ausente ou malformado (esperado bloco --- no topo).');
    return null;
  }
  const [, frontmatter, body] = match;
  const data = {};
  let currentListKey = null;
  for (const line of frontmatter.split(/\r?\n/)) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const listItem = line.match(/^\s+-\s+(.*)$/);
    if (listItem && currentListKey) {
      data[currentListKey].push(parseValue(listItem[1]));
      continue;
    }
    const pair = line.match(/^([A-Za-z][\w-]*):\s*(.*)$/);
    if (!pair) {
      fail(file, `linha de frontmatter não reconhecida: "${line.trim()}"`);
      continue;
    }
    const [, key, value] = pair;
    if (value.trim() === '') {
      data[key] = [];
      currentListKey = key;
    } else {
      data[key] = parseValue(value);
      currentListKey = null;
    }
  }
  return { file, data, body: body.trim() };
}

// ---------------------------------------------------------------------------
// Validação editorial
// ---------------------------------------------------------------------------

function validatePost(post, publishedSlugs) {
  const { file, data, body } = post;
  const draft = data.draft === true;
  const required = ['title', 'slug', 'description', 'category', 'date', 'author', 'sources'];

  for (const field of required) {
    const value = data[field];
    if (value === undefined || value === '' || (Array.isArray(value) && value.length === 0)) {
      if (!draft) fail(file, `campo obrigatório ausente ou vazio: "${field}".`);
    }
  }
  if (draft) return;

  if (data.slug && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(data.slug)) {
    fail(file, `slug inválido "${data.slug}" (use minúsculas, números e hífens).`);
  }
  if (data.slug && file !== `${data.slug}.md`) {
    fail(file, `o nome do arquivo deve ser igual ao slug: "${data.slug}.md".`);
  }
  if (data.title && data.title.length > 110) {
    fail(file, `título com ${data.title.length} caracteres (máximo 110).`);
  }
  if (data.description && (data.description.length < 50 || data.description.length > 180)) {
    fail(file, `description com ${data.description.length} caracteres (esperado entre 50 e 180).`);
  }
  if (data.category && !CATEGORIES.includes(data.category)) {
    fail(file, `categoria "${data.category}" fora da lista permitida: ${CATEGORIES.join(' | ')}.`);
  }
  if (data.date && !isValidDate(data.date)) {
    fail(file, `date inválida "${data.date}" (formato AAAA-MM-DD).`);
  } else if (data.date) {
    const today = new Date().toISOString().slice(0, 10);
    if (data.date > today) fail(file, `date no futuro (${data.date}); use draft: true até publicar.`);
  }
  if (data.updated) {
    if (!isValidDate(data.updated)) fail(file, `updated inválida "${data.updated}".`);
    else if (data.date && data.updated < data.date) fail(file, 'updated anterior à date.');
  }
  if (data.cover && !data.coverAlt) {
    fail(file, 'cover exige coverAlt (texto alternativo da imagem).');
  }
  if (Array.isArray(data.sources)) {
    for (const source of data.sources) {
      const [, url] = String(source).split('|').map((part) => part.trim());
      if (url && !/^https?:\/\//.test(url)) {
        fail(file, `fonte com URL inválida: "${source}" (formato: "Rótulo | https://...").`);
      }
    }
  }
  const words = body.split(/\s+/).filter(Boolean).length;
  if (words < 300) {
    fail(file, `corpo com ${words} palavras (mínimo 300 para artigo publicado).`);
  }
  if (/^#\s/m.test(body)) {
    fail(file, 'não use "# " no corpo; o título da página já é o H1. Comece os subtítulos com "## ".');
  }
  for (const link of body.matchAll(/\]\((\/blog\/([a-z0-9-]+)\/?)\)/g)) {
    if (!publishedSlugs.has(link[2])) {
      fail(file, `link interno para artigo inexistente ou rascunho: ${link[1]}`);
    }
  }
  post.words = words;
  post.readingMinutes = Math.max(1, Math.round(words / 200));
}

// ---------------------------------------------------------------------------
// Markdown -> HTML (subconjunto seguro, sem HTML cru)
// ---------------------------------------------------------------------------

function renderInline(text) {
  let html = escapeHtml(text);
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
  html = html.replace(
    /!\[([^\]]*)\]\((https?:\/\/[^\s)]+|\/[^\s)]+)\)/g,
    '<img src="$2" alt="$1" loading="lazy" />',
  );
  html = html.replace(
    /\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]+|#[^\s)]+)\)/g,
    (match, label, href) =>
      href.startsWith('http')
        ? `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`
        : `<a href="${href}">${label}</a>`,
  );
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  return html;
}

function renderMarkdown(body) {
  const lines = body.split(/\r?\n/);
  const blocks = [];
  let paragraph = [];
  let list = null;
  let quote = [];
  let code = null;

  const flushParagraph = () => {
    if (paragraph.length) blocks.push(`<p>${renderInline(paragraph.join(' '))}</p>`);
    paragraph = [];
  };
  const flushList = () => {
    if (list) {
      const items = list.items.map((item) => `<li>${renderInline(item)}</li>`).join('');
      blocks.push(`<${list.type}>${items}</${list.type}>`);
    }
    list = null;
  };
  const flushQuote = () => {
    if (quote.length) blocks.push(`<blockquote><p>${renderInline(quote.join(' '))}</p></blockquote>`);
    quote = [];
  };
  const flushAll = () => {
    flushParagraph();
    flushList();
    flushQuote();
  };

  for (const line of lines) {
    if (code !== null) {
      if (line.startsWith('```')) {
        blocks.push(`<pre><code>${escapeHtml(code.join('\n'))}</code></pre>`);
        code = null;
      } else code.push(line);
      continue;
    }
    if (line.startsWith('```')) {
      flushAll();
      code = [];
      continue;
    }
    const heading = line.match(/^(#{2,4})\s+(.*)$/);
    if (heading) {
      flushAll();
      const level = heading[1].length;
      blocks.push(`<h${level}>${renderInline(heading[2].trim())}</h${level}>`);
      continue;
    }
    if (/^\s*(-{3,}|\*{3,})\s*$/.test(line)) {
      flushAll();
      blocks.push('<hr />');
      continue;
    }
    const unordered = line.match(/^\s*[-*]\s+(.*)$/);
    const ordered = line.match(/^\s*\d+[.)]\s+(.*)$/);
    if (unordered || ordered) {
      flushParagraph();
      flushQuote();
      const type = unordered ? 'ul' : 'ol';
      if (!list || list.type !== type) {
        flushList();
        list = { type, items: [] };
      }
      list.items.push((unordered || ordered)[1]);
      continue;
    }
    const quoted = line.match(/^>\s?(.*)$/);
    if (quoted) {
      flushParagraph();
      flushList();
      quote.push(quoted[1]);
      continue;
    }
    if (!line.trim()) {
      flushAll();
      continue;
    }
    flushList();
    flushQuote();
    paragraph.push(line.trim());
  }
  if (code !== null) blocks.push(`<pre><code>${escapeHtml(code.join('\n'))}</code></pre>`);
  flushAll();
  return blocks.join('\n');
}

// ---------------------------------------------------------------------------
// Templates
// ---------------------------------------------------------------------------

const CSS = `
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body { margin: 0; background: #090e1a; color: #e2e8f0; font-family: Inter, system-ui, sans-serif; line-height: 1.7; }
  a { color: #fbbf24; text-decoration: none; }
  a:hover { text-decoration: underline; }
  header.site { border-bottom: 1px solid #1e293b; background: rgba(9,14,26,.92); position: sticky; top: 0; backdrop-filter: blur(8px); }
  .bar { max-width: 72rem; margin: 0 auto; padding: 0 1rem; height: 4rem; display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
  .brand { color: #fff; font-weight: 700; font-size: 1.05rem; }
  .brand small { display: block; color: #64748b; font-family: ui-monospace, monospace; font-size: .65rem; font-weight: 400; }
  nav.site a { color: #cbd5e1; margin-left: 1.1rem; font-size: .9rem; }
  nav.site a[aria-current] { color: #fcd34d; }
  main { max-width: 48rem; margin: 0 auto; padding: 2.5rem 1rem 4rem; }
  main.wide { max-width: 72rem; }
  .kicker { font-family: ui-monospace, monospace; font-size: .7rem; letter-spacing: .12em; text-transform: uppercase; color: #f59e0b; }
  h1 { font-size: clamp(1.8rem, 4.5vw, 2.6rem); line-height: 1.2; color: #fff; margin: .6rem 0 1rem; }
  .lead { font-size: 1.12rem; color: #cbd5e1; }
  .meta { color: #94a3b8; font-size: .85rem; font-family: ui-monospace, monospace; display: flex; flex-wrap: wrap; gap: .5rem 1rem; margin: 1rem 0 2rem; }
  .badge { border: 1px solid #334155; border-radius: 999px; padding: .05rem .6rem; color: #fcd34d; }
  article h2 { color: #fff; font-size: 1.45rem; margin: 2.2rem 0 .7rem; }
  article h3 { color: #f1f5f9; font-size: 1.15rem; margin: 1.7rem 0 .5rem; }
  article p, article li { color: #cbd5e1; }
  article img { max-width: 100%; border-radius: .75rem; }
  article code { background: #1e293b; border-radius: .3rem; padding: .1rem .35rem; font-size: .9em; }
  article pre { background: #0f172a; border: 1px solid #1e293b; border-radius: .75rem; padding: 1rem; overflow-x: auto; }
  article blockquote { border-left: 3px solid #f59e0b; margin: 1.5rem 0; padding: .2rem 0 .2rem 1rem; color: #e2e8f0; }
  article hr { border: 0; border-top: 1px solid #1e293b; margin: 2.5rem 0; }
  .cover { width: 100%; border-radius: .9rem; margin-bottom: 2rem; }
  .sources, .author, .cta { border: 1px solid #1e293b; background: #0f172a; border-radius: .9rem; padding: 1.2rem 1.4rem; margin-top: 2.5rem; }
  .sources h2, .author h2 { margin-top: 0; font-size: 1.05rem; }
  .cta { border-color: rgba(245,158,11,.45); }
  .cta a.button { display: inline-block; background: #f59e0b; color: #090e1a; font-weight: 700; border-radius: .6rem; padding: .65rem 1.2rem; margin-top: .6rem; }
  .cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(19rem, 1fr)); gap: 1.2rem; margin-top: 2rem; }
  .card { border: 1px solid #1e293b; background: #0f172a; border-radius: .9rem; padding: 1.3rem; }
  .card h2 { font-size: 1.15rem; margin: .5rem 0; line-height: 1.35; }
  .card h2 a { color: #fff; }
  .card p { color: #94a3b8; font-size: .94rem; }
  .empty { border: 1px dashed #334155; border-radius: .9rem; padding: 2rem; text-align: center; color: #94a3b8; margin-top: 2rem; }
  footer.site { border-top: 1px solid #1e293b; color: #64748b; font-size: .8rem; }
  footer.site .bar { height: auto; padding-top: 1.5rem; padding-bottom: 1.5rem; display: block; }
  @media (max-width: 640px) { nav.site a { margin-left: .7rem; font-size: .82rem; } nav.site a.hide-mobile { display: none; } }
`;

function pageShell({ title, description, canonical, ogType = 'website', extraHead = '', wide = false, content }) {
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}" />
<meta name="author" content="${escapeHtml(AUTHOR.name)}" />
<meta name="theme-color" content="#090E1A" />
<link rel="canonical" href="${canonical}" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<link rel="alternate" type="application/rss+xml" title="Blog Hiperestática" href="${SITE_URL}/rss.xml" />
<meta property="og:type" content="${ogType}" />
<meta property="og:locale" content="pt_BR" />
<meta property="og:site_name" content="Hiperestática" />
<meta property="og:url" content="${canonical}" />
<meta property="og:title" content="${escapeHtml(title)}" />
<meta property="og:description" content="${escapeHtml(description)}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${escapeHtml(title)}" />
<meta name="twitter:description" content="${escapeHtml(description)}" />
${extraHead}
<style>${CSS}</style>
</head>
<body>
<header class="site">
  <div class="bar">
    <a class="brand" href="/#inicio">Hiperestática<small>hiperestatica.com.br</small></a>
    <nav class="site" aria-label="Navegação principal">
      <a href="/#noticias" class="hide-mobile">Notícias</a>
      <a href="/blog/" aria-current="page">Blog</a>
      <a href="/#servicos">Serviços</a>
      <a href="/#sobre" class="hide-mobile">Sobre</a>
    </nav>
  </div>
</header>
<main${wide ? ' class="wide"' : ''}>
${content}
</main>
<footer class="site">
  <div class="bar">
    <p>© ${new Date().getFullYear()} Hiperestática • hiperestatica.com.br • Manaus, AM — atendimento presencial no Amazonas e remoto para todo o Brasil.</p>
    <p>Conteúdo com finalidade informativa e didática. Não substitui inspeção, laudo ou projeto de profissional habilitado, com ART quando aplicável.</p>
  </div>
</footer>
</body>
</html>
`;
}

function renderIndex(posts) {
  const cards = posts
    .map(
      (post) => `<article class="card">
  <span class="kicker">${escapeHtml(post.data.category)}</span>
  <h2><a href="/blog/${post.data.slug}/">${escapeHtml(post.data.title)}</a></h2>
  <p>${escapeHtml(post.data.description)}</p>
  <p class="meta"><time datetime="${post.data.date}">${formatDate(post.data.date)}</time><span>${post.readingMinutes} min de leitura</span></p>
</article>`,
    )
    .join('\n');
  const content = `<span class="kicker">Blog estrutural</span>
<h1>Engenharia estrutural sem achismo</h1>
<p class="lead">Artigos técnicos sobre laudos, inspeção predial, patologias, projeto estrutural e normas — escritos para síndicos, construtoras, arquitetos, donos de obra e engenheiros, com fontes citadas em cada texto.</p>
${posts.length ? `<div class="cards">\n${cards}\n</div>` : '<div class="empty"><p>Os primeiros artigos estão em preparação e passam por revisão técnica antes da publicação.</p></div>'}`;
  return pageShell({
    title: 'Blog Estrutural | Hiperestática',
    description:
      'Artigos técnicos de engenharia estrutural: laudos, inspeção predial, patologias, projeto e normas, com fontes citadas e revisão de engenheiro estrutural em Manaus.',
    canonical: `${SITE_URL}/blog/`,
    wide: true,
    content,
  });
}

function renderArticle(post, related) {
  const { data } = post;
  const canonical = `${SITE_URL}/blog/${data.slug}/`;
  const coverUrl = data.cover
    ? data.cover.startsWith('http')
      ? data.cover
      : `${SITE_URL}${data.cover.startsWith('/') ? '' : '/'}${data.cover}`
    : null;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: data.title,
    description: data.description,
    datePublished: data.date,
    dateModified: data.updated || data.date,
    inLanguage: 'pt-BR',
    mainEntityOfPage: canonical,
    author: { '@type': 'Person', name: AUTHOR.name, jobTitle: 'Engenheiro civil — estruturas' },
    publisher: { '@type': 'Organization', name: 'Hiperestática', url: SITE_URL },
    ...(coverUrl ? { image: coverUrl } : {}),
  };
  const sources = (data.sources || [])
    .map((source) => {
      const [label, url] = String(source).split('|').map((part) => part.trim());
      return url
        ? `<li><a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a></li>`
        : `<li>${escapeHtml(label)}</li>`;
    })
    .join('\n');
  const relatedHtml = related.length
    ? `<section class="sources"><h2>Leia também</h2><ul>${related
        .map((item) => `<li><a href="/blog/${item.data.slug}/">${escapeHtml(item.data.title)}</a></li>`)
        .join('')}</ul></section>`
    : '';
  const tags = Array.isArray(data.tags) && data.tags.length
    ? `<span>${data.tags.map((tag) => `#${escapeHtml(tag)}`).join(' ')}</span>`
    : '';

  const content = `<p class="kicker"><a href="/blog/">Blog</a> • ${escapeHtml(data.category)}</p>
<article>
<h1>${escapeHtml(data.title)}</h1>
<p class="lead">${escapeHtml(data.description)}</p>
<p class="meta">
  <span>Por ${escapeHtml(data.author)}</span>
  <time datetime="${data.date}">${formatDate(data.date)}</time>
  ${data.updated ? `<span>Atualizado em <time datetime="${data.updated}">${formatDate(data.updated)}</time></span>` : ''}
  <span>${post.readingMinutes} min de leitura</span>
  ${tags}
</p>
${data.cover ? `<img class="cover" src="${escapeHtml(data.cover)}" alt="${escapeHtml(data.coverAlt || '')}" />` : ''}
${renderMarkdown(post.body)}
</article>
<section class="sources">
  <h2>Fontes e referências</h2>
  <ul>
${sources}
  </ul>
</section>
<section class="author">
  <h2>${escapeHtml(AUTHOR.name)}</h2>
  <p>${escapeHtml(AUTHOR.role)}. Atendimento presencial em Manaus/AM e remoto para todo o Brasil.</p>
</section>
<section class="cta">
  <h2>Precisa de uma avaliação técnica?</h2>
  <p>Se o seu caso envolve fissuras, sinais de problema estrutural, laudo ou revisão de projeto, comece pelo diagnóstico guiado e receba a orientação do próximo passo.</p>
  <a class="button" href="/#servicos">Ver serviços e diagnóstico</a>
</section>
${relatedHtml}`;

  return pageShell({
    title: `${data.title} | Hiperestática`,
    description: data.description,
    canonical,
    ogType: 'article',
    extraHead: `${coverUrl ? `<meta property="og:image" content="${escapeHtml(coverUrl)}" />\n` : ''}<meta property="article:published_time" content="${data.date}" />
<meta property="article:modified_time" content="${data.updated || data.date}" />
<meta property="article:section" content="${escapeHtml(data.category)}" />
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`,
    content,
  });
}

function renderSitemap(posts) {
  const urls = [
    { loc: `${SITE_URL}/`, lastmod: posts[0]?.data.updated || posts[0]?.data.date },
    { loc: `${SITE_URL}/blog/`, lastmod: posts[0]?.data.updated || posts[0]?.data.date },
    ...posts.map((post) => ({
      loc: `${SITE_URL}/blog/${post.data.slug}/`,
      lastmod: post.data.updated || post.data.date,
    })),
  ];
  const items = urls
    .map(
      ({ loc, lastmod }) =>
        `  <url><loc>${escapeXml(loc)}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${items}\n</urlset>\n`;
}

function renderRss(posts) {
  const items = posts
    .map((post) => {
      const link = `${SITE_URL}/blog/${post.data.slug}/`;
      const pubDate = new Date(`${post.data.date}T12:00:00-04:00`).toUTCString();
      return `    <item>
      <title>${escapeXml(post.data.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <description>${escapeXml(post.data.description)}</description>
      <category>${escapeXml(post.data.category)}</category>
      <pubDate>${pubDate}</pubDate>
    </item>`;
    })
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Blog Hiperestática — Engenharia Estrutural</title>
    <link>${SITE_URL}/blog/</link>
    <description>Artigos técnicos sobre laudos, inspeção predial, patologias, projeto estrutural e normas.</description>
    <language>pt-BR</language>
${items}
  </channel>
</rss>
`;
}

// ---------------------------------------------------------------------------
// Execução
// ---------------------------------------------------------------------------

function loadPosts() {
  if (!existsSync(CONTENT_DIR)) return [];
  return readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith('.md') && file !== 'README.md' && !file.startsWith('_'))
    .sort()
    .map((file) => parsePost(file, readFileSync(join(CONTENT_DIR, file), 'utf8')))
    .filter(Boolean);
}

const posts = loadPosts();
const published = posts.filter((post) => post.data.draft !== true);
const publishedSlugs = new Set(published.map((post) => post.data.slug).filter(Boolean));

const seenSlugs = new Map();
const seenTitles = new Map();
for (const post of posts) {
  validatePost(post, publishedSlugs);
  if (post.data.draft === true) continue;
  if (post.data.slug) {
    if (seenSlugs.has(post.data.slug)) fail(post.file, `slug duplicado com ${seenSlugs.get(post.data.slug)}.`);
    seenSlugs.set(post.data.slug, post.file);
  }
  if (post.data.title) {
    const key = post.data.title.trim().toLowerCase();
    if (seenTitles.has(key)) fail(post.file, `título duplicado com ${seenTitles.get(key)}.`);
    seenTitles.set(key, post.file);
  }
}

if (errors.length) {
  console.error(`\nBlog: ${errors.length} problema(s) de validação:\n`);
  for (const error of errors) console.error(`  - ${error}`);
  console.error('\nCorrija o conteúdo em content/blog/ e rode novamente.\n');
  process.exit(1);
}

published.sort((a, b) => b.data.date.localeCompare(a.data.date));
const drafts = posts.length - published.length;
console.log(
  `Blog: ${published.length} artigo(s) publicado(s)${drafts ? `, ${drafts} rascunho(s) ignorado(s)` : ''} — validação OK.`,
);

if (!CHECK_ONLY) {
  if (!existsSync(DIST_DIR)) {
    console.error('Blog: pasta dist/ não encontrada. Rode o build do Vite antes (npm run build já faz isso).');
    process.exit(1);
  }
  const blogDir = join(DIST_DIR, 'blog');
  // Remove apenas as páginas geradas em builds anteriores, preservando os
  // assets dos artigos (imagens em public/blog/<slug>/, copiados pelo Vite).
  const cleanGeneratedPages = (dir) => {
    if (!existsSync(dir)) return;
    for (const entry of readdirSync(dir)) {
      const path = join(dir, entry);
      if (statSync(path).isDirectory()) cleanGeneratedPages(path);
      else if (entry === 'index.html') rmSync(path);
    }
  };
  cleanGeneratedPages(blogDir);
  mkdirSync(blogDir, { recursive: true });
  writeFileSync(join(blogDir, 'index.html'), renderIndex(published));
  for (const post of published) {
    const related = published
      .filter((item) => item !== post)
      .sort((a, b) => {
        const score = (item) =>
          (item.data.category === post.data.category ? 2 : 0) +
          (Array.isArray(item.data.tags) && Array.isArray(post.data.tags)
            ? item.data.tags.filter((tag) => post.data.tags.includes(tag)).length
            : 0);
        return score(b) - score(a) || b.data.date.localeCompare(a.data.date);
      })
      .slice(0, 3);
    const dir = join(blogDir, post.data.slug);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), renderArticle(post, related));
  }
  writeFileSync(join(DIST_DIR, 'sitemap.xml'), renderSitemap(published));
  writeFileSync(join(DIST_DIR, 'rss.xml'), renderRss(published));
  console.log('Blog: páginas, sitemap.xml e rss.xml gerados em dist/.');
}
