# Site em Astro — espaço de psicoterapia

Site estático em [Astro](https://astro.build): hero escuro com linhas animadas, tons verde-sálvia,
títulos em serifa (Crimson Text) e texto em Inter.

## Rodar

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera a pasta dist/ para publicar
```

## Onde editar

| O quê | Arquivo |
|---|---|
| Nome, contatos, WhatsApp, endereço, frases do topo | `src/data/site.ts` (objeto `site`) |
| Serviços, valores, equipe, FAQ, menu | `src/data/site.ts` |
| Posts do blog (um `.md` por post) | `src/content/blog/` |
| Cores e fontes | `src/styles/global.css` (variáveis em `:root`) |
| Domínio | `astro.config.mjs` (`site`) |

As fotos da equipe são provisórias (iniciais sobre degradê) e ficam em `src/components/Portrait.astro`.
Coloque as fotos em `public/equipe/` e troque pelo `<img>`.

O formulário de agendamento (`/contato`) abre o WhatsApp com a mensagem já preenchida, sem precisar de servidor.

## Publicar

Funciona em qualquer hospedagem de site estático (Netlify, Vercel, Cloudflare Pages, GitHub Pages):
comando de build `npm run build`, pasta de saída `dist`.
