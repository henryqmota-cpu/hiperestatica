# Blog Hiperestática — como publicar

Cada artigo é um arquivo Markdown nesta pasta (`content/blog/`). No build
(`npm run build`), `scripts/build-blog.mjs` valida o conteúdo e gera as
páginas estáticas em `/blog/` e `/blog/<slug>/`, além de `sitemap.xml` e
`rss.xml`. Não é preciso editar código para publicar um artigo novo.

## Fluxo de publicação (humano ou agente de IA)

1. Crie uma branch a partir da `main` (nunca commite direto na `main`:
   o deploy é automático e o commit publica em produção).
2. Copie `_modelo-artigo.md` para `<slug>.md` e escreva o artigo.
3. Rode `npm run blog:check` e corrija o que a validação apontar.
4. Abra um Pull Request. O preview da Vercel mostra o artigo como ele
   ficará no ar.
5. Após a revisão técnica e o merge na `main`, o deploy publica sozinho.

## Regras editoriais

- **Fontes obrigatórias.** Todo artigo publicado cita as referências no
  campo `sources` (normas ABNT com edição, legislação, literatura técnica,
  órgãos oficiais). Nunca invente item, número ou texto de norma.
- **Sem diagnóstico à distância.** O artigo orienta e explica sinais e
  critérios; a conclusão sobre um caso concreto exige inspeção presencial
  e profissional habilitado, com ART quando aplicável.
- **Rascunho não publica.** `draft: true` mantém o artigo fora do site,
  do sitemap e do RSS, mas ele continua versionado no repositório.
- **Categorias fechadas:** `Laudos e inspeção`, `Patologias`,
  `Projeto estrutural`, `Normas`, `Obras públicas`, `Didática`.
- **Título** até 110 caracteres; **description** entre 50 e 180
  caracteres (é o texto que aparece no Google e ao compartilhar).
- **Corpo** com pelo menos 300 palavras, subtítulos começando em `##`
  (o título da página já é o H1), listas e links internos para outros
  artigos em `/blog/<slug>/` e para os serviços em `/#servicos`.
- **Data** no formato `AAAA-MM-DD`, nunca no futuro para artigo
  publicado. Ao revisar um artigo antigo, preencha `updated`.
- **Capa** é opcional; se usar, `coverAlt` é obrigatório.
- **Imagens do corpo** ficam em `public/blog/<slug>/` (SVG ou foto) e são
  referenciadas no Markdown como `![texto alternativo](/blog/<slug>/arquivo.svg)`,
  seguidas de uma legenda em itálico (`*Figura 1 — ...*`). Prefira
  ilustrações próprias ou imagens com licença livre; não copie figuras de
  livros e artigos sem autorização. Identifique ilustrações esquemáticas
  como tal na legenda.

## Frontmatter

Veja `_modelo-artigo.md`. Campos obrigatórios para publicar: `title`,
`slug` (igual ao nome do arquivo, sem `.md`), `description`, `category`,
`date`, `author` e `sources`. Opcionais: `updated`, `tags`, `cover`,
`coverAlt`, `draft`.

Formato de cada fonte: `"Rótulo da referência | https://url"` — a URL é
opcional para referências sem link público (ex.: norma ABNT impressa),
mas o rótulo deve identificar a edição.
