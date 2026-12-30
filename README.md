# Site do Atacadão das Baterias

Next.js, Tailwind, GSAP e Liquid Glass.

```
npm install
npm run dev
```

Textos em `src/content/site.ts`. Cores, tipografia e grid em `src/app/globals.css`.

## Publicação

Variáveis (ver `.env.example`):

- `NEXT_PUBLIC_SITE_URL`: endereço final, com https e sem barra no fim.
- `NEXT_PUBLIC_GTM_ID`: opcional. Sem ele, o site não usa cookies opcionais e não mostra o aviso.
