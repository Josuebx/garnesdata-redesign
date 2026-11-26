import type { ReactNode } from "react";

/**
 * Kube – Garnes Datas egne ikoner.
 * 24×24, 2px strek, runde ender. Hver glyph har ett solid aksentpunkt (dot) som
 * fylles med kategorifargen. Alle former er tegnet for dette prosjektet.
 */
export type Glyph = { body: ReactNode; dot: [number, number, number?] };

export const glyphs = {
  /* ── Kategorier ── */
  drift: {
    body: (
      <>
        <rect x="3.5" y="4" width="17" height="6.5" rx="2.2" />
        <rect x="3.5" y="13.5" width="17" height="6.5" rx="2.2" />
        <path d="M7 7.25h3.5M7 16.75h3.5" />
      </>
    ),
    dot: [16.75, 7.25, 1.6],
  },
  compass: {
    body: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="m15.2 8.8-1.9 4.5-4.5 1.9 1.9-4.5z" />
      </>
    ),
    dot: [12, 3.5, 1.7],
  },
  cloud: {
    body: <path d="M7.2 18.5h10a3.8 3.8 0 0 0 .6-7.55A5.6 5.6 0 0 0 7 10.1a4.2 4.2 0 0 0 .2 8.4Z" />,
    dot: [17.8, 6.2, 1.7],
  },
  shield: {
    body: (
      <>
        <path d="M12 3.2 5 5.9v5.4c0 4.4 2.9 7.9 7 9.5 4.1-1.6 7-5.1 7-9.5V5.9z" />
        <path d="m9 12 2.1 2.1L15.2 10" />
      </>
    ),
    dot: [19, 5.9, 1.6],
  },
  sparkle: {
    body: (
      <>
        <path d="M11 4.5c.6 3.6 2.4 5.4 6 6-3.6.6-5.4 2.4-6 6-.6-3.6-2.4-5.4-6-6 3.6-.6 5.4-2.4 6-6Z" />
        <path d="M18 15.5v4M16 17.5h4" />
      </>
    ),
    dot: [18.5, 5.5, 1.6],
  },
  grid: {
    body: (
      <>
        <rect x="4" y="4" width="6.5" height="6.5" rx="2" />
        <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2" />
        <rect x="4" y="13.5" width="6.5" height="6.5" rx="2" />
      </>
    ),
    dot: [16.75, 7.25, 2.4],
  },

  /* ── Tjenester ── */
  architect: {
    body: (
      <>
        <path d="M4 20 12 4l8 16z" />
        <path d="M8.5 20 12 13l3.5 7" />
      </>
    ),
    dot: [12, 4, 1.6],
  },
  m365: {
    body: (
      <>
        <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
        <path d="M3.5 9h17M8 13h3M8 15.5h6" />
      </>
    ),
    dot: [7, 7, 1.1],
  },
  workspace: {
    body: (
      <>
        <path d="M14 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V8z" />
        <path d="M14 3.5V8h4.5M9 12.5h6M9 15.5h4" />
      </>
    ),
    dot: [18.5, 18.5, 1.7],
  },
  lucidlink: {
    body: (
      <>
        <path d="M10 14a3.5 3.5 0 0 0 5 0l3-3a3.5 3.5 0 0 0-5-5l-1 1" />
        <path d="M14 10a3.5 3.5 0 0 0-5 0l-3 3a3.5 3.5 0 0 0 5 5l1-1" />
      </>
    ),
    dot: [19, 18.5, 1.6],
  },
  pen: {
    body: (
      <>
        <path d="M12 3.5 6.5 12l2 7.5h7l2-7.5z" />
        <path d="M12 3.5v7M8.5 19.5h7" />
      </>
    ),
    dot: [12, 12.2, 1.6],
  },
  box: {
    body: (
      <>
        <path d="m12 3.5 8 4.5v8L12 20.5 4 16V8z" />
        <path d="m4 8 8 4.5L20 8M12 12.5v8" />
      </>
    ),
    dot: [19.5, 4, 1.4],
  },
  backup: {
    body: (
      <>
        <path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9" />
        <path d="M4.5 4.5V9H9" />
        <path d="M12 8.5v3.8l2.6 1.6" />
      </>
    ),
    dot: [12, 12.3, 1.3],
  },
  key: {
    body: (
      <>
        <circle cx="8" cy="15.5" r="4" />
        <path d="m10.9 12.6 8.6-8.6M16.5 7l2.5 2.5M14 9.5l1.8 1.8" />
      </>
    ),
    dot: [8, 15.5, 1.5],
  },
  endpoint: {
    body: (
      <>
        <rect x="4" y="4.5" width="16" height="11" rx="2" />
        <path d="M2.5 19.5h19M7 10h2.2l1.4-2.5 2.2 5 1.4-2.5H17" />
      </>
    ),
    dot: [20.5, 4, 1.4],
  },
  mail: {
    body: (
      <>
        <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    dot: [20, 5.5, 2],
  },
  identity: {
    body: (
      <>
        <rect x="3.5" y="5" width="17" height="14" rx="2.5" />
        <circle cx="9.5" cy="11" r="2" />
        <path d="M6.5 16c.6-1.4 1.7-2 3-2s2.4.6 3 2M14.5 10h3M14.5 13h2" />
      </>
    ),
    dot: [17.5, 16, 1.2],
  },
  copilot: {
    body: (
      <>
        <path d="M5.5 5h13a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6l-4 3.5V17H5.5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z" />
        <path d="M12 8c.3 1.6 1.1 2.4 2.7 2.7-1.6.3-2.4 1.1-2.7 2.7-.3-1.6-1.1-2.4-2.7-2.7C10.9 10.4 11.7 9.6 12 8Z" />
      </>
    ),
    dot: [18, 8, 1.2],
  },
  device: {
    body: (
      <>
        <path d="M3.5 17V7a2 2 0 0 1 2-2h9" />
        <path d="M2 17h11" />
        <rect x="15" y="8" width="7" height="12" rx="1.8" />
      </>
    ),
    dot: [18.5, 17.2, 1],
  },
  phone: {
    body: (
      <path d="M6.6 4h2.6l1.4 3.6-1.8 1.2a9.5 9.5 0 0 0 6.4 6.4l1.2-1.8 3.6 1.4v2.6A2 2 0 0 1 17.8 19 14 14 0 0 1 5 6.2 2 2 0 0 1 6.6 4Z" />
    ),
    dot: [18, 6, 1.6],
  },
  wifi: {
    body: (
      <>
        <path d="M3 9.5a13 13 0 0 1 18 0" />
        <path d="M6 12.8a8.5 8.5 0 0 1 12 0" />
        <path d="M9 16a4 4 0 0 1 6 0" />
      </>
    ),
    dot: [12, 19, 1.6],
  },

  /* ── Fagstoff ── */
  newsletter: {
    body: (
      <>
        <path d="M4 8.5 12 4l8 4.5V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
        <path d="m4.5 9 7.5 5 7.5-5" />
      </>
    ),
    dot: [12, 4, 1.4],
  },
  checklist: {
    body: (
      <>
        <rect x="4.5" y="3.5" width="15" height="17" rx="2.5" />
        <path d="m8 9 1.5 1.5L12 8M8 15l1.5 1.5L12 14M14.5 9.5H16M14.5 15.5H16" />
      </>
    ),
    dot: [19.5, 3.5, 1.4],
  },
  blog: {
    body: (
      <>
        <path d="M5 4.5h10l4 4V19a1.5 1.5 0 0 1-1.5 1.5h-12A1.5 1.5 0 0 1 4 19V6" />
        <path d="M8 11h8M8 14h8M8 17h5" />
      </>
    ),
    dot: [8, 7.5, 1.4],
  },
  webinar: {
    body: (
      <>
        <rect x="3.5" y="5" width="17" height="12" rx="2.5" />
        <path d="m10.5 8.8 4 2.2-4 2.2zM8 20.5h8" />
      </>
    ),
    dot: [18, 7.5, 1.2],
  },
  ebook: {
    body: (
      <>
        <path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5Z" />
        <path d="M12 6.5v13" />
      </>
    ),
    dot: [16.5, 9.5, 1.3],
  },
  sponsor: {
    body: (
      <>
        <path d="M12 19.5s-7.5-4.4-7.5-9.6A4.1 4.1 0 0 1 12 7.6a4.1 4.1 0 0 1 7.5 2.3c0 5.2-7.5 9.6-7.5 9.6Z" />
      </>
    ),
    dot: [12, 12.5, 1.5],
  },

  /* ── Støtte ── */
  clock: {
    body: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5V12l3 2" />
      </>
    ),
    dot: [12, 12, 1.2],
  },
  remote: {
    body: (
      <>
        <rect x="3.5" y="4.5" width="17" height="12" rx="2.5" />
        <path d="M9 20h6M12 16.5V20M10.5 8l3 2.5-3 2.5" />
      </>
    ),
    dot: [17, 8, 1.2],
  },
  ticket: {
    body: (
      <>
        <path d="M4 7.5A1.5 1.5 0 0 1 5.5 6h13A1.5 1.5 0 0 1 20 7.5V10a2 2 0 0 0 0 4v2.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 16.5V14a2 2 0 0 0 0-4z" />
        <path d="M14 6v12" strokeDasharray="2 2.5" />
      </>
    ),
    dot: [9, 12, 1.5],
  },
  cart: {
    body: (
      <>
        <path d="M3.5 4.5h2.3l2 10.5h10l1.7-7.5H7" />
        <circle cx="9" cy="19" r="1.2" />
        <circle cx="16.5" cy="19" r="1.2" />
      </>
    ),
    dot: [19.5, 4.5, 1.4],
  },
  people: {
    body: (
      <>
        <circle cx="9" cy="8.5" r="3" />
        <path d="M3.5 19c.8-3 2.9-4.5 5.5-4.5s4.7 1.5 5.5 4.5" />
        <path d="M15.5 6a3 3 0 0 1 0 5.6M17.5 14.8c1.4.7 2.4 2 2.9 4.2" />
      </>
    ),
    dot: [9, 8.5, 1.1],
  },
  pin: {
    body: (
      <>
        <path d="M12 20.5s-6.5-5.6-6.5-10.8a6.5 6.5 0 0 1 13 0c0 5.2-6.5 10.8-6.5 10.8Z" />
      </>
    ),
    dot: [12, 9.7, 2],
  },
} satisfies Record<string, Glyph>;

export type GlyphName = keyof typeof glyphs;
