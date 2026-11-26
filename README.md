# garnesdata-redesign

Redesign av garnesdata.no – «Din proaktive IT-partner». Modern UI Bento: lyst, ryddig og vennlig.

**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion (layout-animasjoner og springs).

## Kom i gang

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # statisk generering av alle sider
```

## Struktur

| Mappe | Innhold |
| --- | --- |
| `content/services.ts` | Én kilde for alle tjenester under `/vi-leverer` – kategorier og undersider rendres av samme mal |
| `content/agreements.ts` | Tjenesteavtaler (plan-sammenligner) |
| `content/checklist.ts` | Sjekkliste for IT-sikkerhet (fremdrift lagres i localStorage) |
| `content/site.ts` | Kontaktinfo, team, kunder, partnere, Fagstoff-hub |
| `content/data/*.json` | Blogg, e-bøker, webinarer og juridiske sider hentet fra garnesdata.no |
| `components/kube` | «Kube»-ikonsettet: 2px strek, squircle med 14 % kategoritint og aksentpunkt |
| `components/ui` | Knapper (spotlight + ikonbytte), bento-celler (3D-tilt), overskrifter med blur-in |

## Innhold

All tekst, kunder, partnere, sitater og tall er hentet fra garnesdata.no – ingenting er funnet på.
Gamle URL-er beholdes; sider som ikke får egen side videresendes i `next.config.ts`.

## Fargekoder per kategori

Skytjenester `#4C8DFF` · IT-sikkerhet `#FF6B4A` · Rådgivning `#7A5CFF` · Kunstig intelligens `#B8E62E` · Andre tjenester `#FFB020` · Merkefarge (CTA) `#F68520`
