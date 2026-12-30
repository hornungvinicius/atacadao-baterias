import type { NextConfig } from "next";

const dev = process.env.NODE_ENV === "development";
const gtm = Boolean(process.env.NEXT_PUBLIC_GTM_ID);

// Domínios que o Google pede para Tag Manager, Analytics e Ads. Só entram na política quando há GTM configurado.
// https://developers.google.com/tag-platform/security/guides/csp
const google = gtm
  ? "https://www.googletagmanager.com https://www.googleadservices.com https://*.google-analytics.com https://*.google.com https://*.google.com.br https://*.g.doubleclick.net https://ad.doubleclick.net https://pagead2.googlesyndication.com"
  : "";

const csp = [
  "default-src 'self'",
  // 'unsafe-inline': o Next põe scripts inline na página estática, e nonce obrigaria a gerar cada página na hora.
  // 'unsafe-eval': só no desenvolvimento, para o React e o HMR.
  `script-src 'self' 'unsafe-inline' ${dev ? "'unsafe-eval'" : ""} ${gtm ? "https://www.googletagmanager.com https://www.googleadservices.com https://www.google.com https://googleads.g.doubleclick.net" : ""}`,
  // 'unsafe-inline': atributos style do React, do GSAP e do liquid glass.
  "style-src 'self' 'unsafe-inline'",
  // data: e blob: o liquid glass desenha SVG e canvas da própria página como imagem.
  `img-src 'self' data: blob: ${google}`,
  "font-src 'self'",
  // ws: é a conexão do HMR.
  `connect-src 'self' ${dev ? "ws:" : ""} ${google}`,
  // O quadro auxiliar do Tag Manager. O mapa é uma imagem nossa com link.
  `frame-src ${gtm ? "https://www.googletagmanager.com" : "'none'"}`,
  "object-src 'none'",
  "base-uri 'self'",
  // O formulário só abre o WhatsApp por JavaScript. Sem isto, um envio antes de a página carregar poria os dados na URL.
  "form-action 'none'",
  "frame-ancestors 'none'",
]
  .map((regra) => regra.replace(/\s+/g, " ").trim())
  .join("; ");

const seguranca = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  // Sem includeSubDomains e preload: não sabemos o que mais roda no domínio do cliente.
  ...(dev ? [] : [{ key: "Strict-Transport-Security", value: "max-age=63072000" }]),
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: { qualities: [75, 90] },
  async headers() {
    return [
      { source: "/:path*", headers: seguranca },
      {
        // Endereço provisório da Vercel fica fora do Google.
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
