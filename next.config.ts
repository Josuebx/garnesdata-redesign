import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "images.squarespace-cdn.com" },
      { protocol: "https", hostname: "static1.squarespace.com" },
    ],
  },
  async redirects() {
    return [
      { source: "/hjem", destination: "/", permanent: true },
      { source: "/serviceavtale", destination: "/tjenesteavtaler", permanent: true },
      { source: "/tjenesteavtaler/fastpris-it-tjenester", destination: "/tjenesteavtaler", permanent: true },
      { source: "/vi-leverer/it-sikkerhet/passordsikkerhet", destination: "/vi-leverer/it-sikkerhet/passordbehandler", permanent: true },
      { source: "/vi-leverer/it-sikkerhet/trygge-ansatte", destination: "/vi-leverer/it-sikkerhet", permanent: true },
      { source: "/lucidlink", destination: "/vi-leverer/skytjenester/lucidlink", permanent: true },
      { source: "/edr", destination: "/vi-leverer/it-sikkerhet/edr", permanent: true },
      { source: "/epost-sikkerhet", destination: "/vi-leverer/it-sikkerhet/epost-sikkerhet", permanent: true },
      { source: "/garnes-data-oslo", destination: "/kontakt-oss", permanent: false },
      { source: "/garnes-data-trondheim", destination: "/kontakt-oss", permanent: false },
      { source: "/fem-drivkrefter-i-garnes-gruppen", destination: "/om-oss", permanent: false },
      { source: "/languages", destination: "/english", permanent: false },
      // Eldre sider på garnesdata.no som ikke får egen side i redesignet
      { source: "/zerotrust", destination: "/vi-leverer/it-sikkerhet", permanent: true },
      { source: "/adobe-education", destination: "/vi-leverer/skytjenester/adobe", permanent: true },
      { source: "/lucidlink-faq", destination: "/vi-leverer/skytjenester/lucidlink", permanent: true },
      { source: "/lucidlink-statusoppdateringer", destination: "/vi-leverer/skytjenester/lucidlink", permanent: false },
      { source: "/personvern-og-ai", destination: "/blogg-artikler", permanent: false },
      { source: "/anbefaling-kredittsperr-deg", destination: "/blogg-artikler", permanent: false },
      { source: "/ai-info-for-llm", destination: "/english", permanent: false },
      { source: "/thank-you-page", destination: "/kontakt-oss", permanent: false },
      { source: "/aktuelt", destination: "/fagstoff", permanent: true },
      { source: "/blogg-artikler/category/:cat", destination: "/blogg-artikler", permanent: false },
      { source: "/blogg-artikler/tag/:tag", destination: "/blogg-artikler", permanent: false },
    ];
  },
};

export default nextConfig;
