# Guia de Publicação — `hiperestatica.com.br`

Este projeto é uma aplicação estática em **React + TypeScript + Vite + Tailwind CSS v4**. Após o build, todos os arquivos prontos para publicação ficam na pasta `dist/`.

---

## 1. Personalização Rápida Antes do Deploy

Edite `src/data/profile.ts` caso queira ajustar dados de contato ou registro profissional:

- `social.whatsappPhone`: deixe vazio (`""`) para usar o fluxo com cópia automática do briefing + direcionamento para o nickname `@engenheiroestrutural`, ou preencha no formato internacional somente dígitos (ex.: `"5592999999999"`) para abrir diretamente via `wa.me`.
- `creaPlaceholder`: substitua pelo número definitivo do seu registro CREA-AM quando desejar exibi-lo publicamente.

---

## 2. Build Local de Produção

No diretório do projeto (`c:\Users\Mota\hiperestatica`):

```bash
npm install
npx tsc --noEmit
npm run build
```

Para pré-visualizar o build final localmente antes de publicar:

```bash
npm run preview
```

Os artefatos estáticos serão gerados em `dist/`.

---

## 3. Opções de Hospedagem Gratuita com HTTPS Automático

### Opção A: Cloudflare Pages (Recomendada para DNS + CDN no Brasil)

1. Suba o repositório para o GitHub (ou faça upload direto da pasta `dist/`).
2. No painel **Cloudflare Pages**, clique em **Create a project → Connect to Git**.
3. Configure o build:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. Após o deploy, acesse **Custom domains → Set up a custom domain** e adicione:
   - `hiperestatica.com.br`
   - `www.hiperestatica.com.br`
5. **DNS (Registro.br → Cloudflare)**:
   - Se os nameservers do domínio apontarem para a Cloudflare, os registros CNAME/ALIAS e o certificado SSL são configurados automaticamente.
   - Recomenda-se criar uma **Redirect Rule** redirecionando `www.hiperestatica.com.br/*` → `https://hiperestatica.com.br/$1` (HTTP 301).

---

### Opção B: Vercel

1. Conecte o repositório na [Vercel](https://vercel.com/) ou execute `npx vercel --prod`.
2. Configurações detectadas automaticamente:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Em **Project Settings → Domains**, adicione `hiperestatica.com.br` e `www.hiperestatica.com.br`.
4. **DNS no Registro.br** (ou provedor DNS atual):
   - Registro `A` para `@` (`hiperestatica.com.br`) apontando para `76.76.21.21`
   - Registro `CNAME` para `www` apontando para `cname.vercel-dns.com`

---

### Opção C: Netlify

1. Conecte o repositório na [Netlify](https://www.netlify.com/) (ou arraste a pasta `dist/` em **Netlify Drop**).
2. Configurações de build:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
3. Em **Domain management → Add custom domain**, cadastre `hiperestatica.com.br`.
4. **DNS no Registro.br**:
   - Registro `A` para `@` apontando para o IP do load balancer da Netlify (`75.2.60.5`)
   - Registro `CNAME` para `www` apontando para `<seu-site>.netlify.app`
5. Ative **HTTPS (Let's Encrypt)** na aba de SSL/TLS da Netlify.

---

## 4. Checklist Pós-Publicação

- [ ] Confirmar HTTPS ativo em `https://hiperestatica.com.br`
- [ ] Confirmar redirecionamento de `www.hiperestatica.com.br` para `https://hiperestatica.com.br`
- [ ] Testar o Laboratório Hiperestático e o Diagnóstico Guiado em desktop e celular
- [ ] Validar os links oficiais (`@engenheiroestrutural` no Instagram/WhatsApp e `@engenheirodeestruturas` no YouTube)
