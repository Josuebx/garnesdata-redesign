// Alt innhold er hentet fra garnesdata.no (nov. 2026). Ingen tall eller sitater er lagt til.

export const site = {
  name: "Garnes Data",
  tagline: "Din proaktive IT-partner",
  url: "https://www.garnesdata.no",
  description:
    "Garnes Data er din proaktive IT-partner. I snart 40 år har vi styrket små og mellomstore virksomheter med solid IT – drift, support, sikkerhet og rådgivning fra Oslo og Trondheim.",
  phone: "+47 21 42 10 10",
  phoneHref: "tel:+4721421010",
  email: "hjelp@garnesdata.no",
  marketingEmail: "marketing@garnesdata.no",
  hours: "Mandag–fredag kl. 08–16",
  hoursShort: "Man–fre 08–16",
  open: { days: [1, 2, 3, 4, 5], from: 8, to: 16 },
  links: {
    helpdesk: "https://garnesdata.ladesk.com/submit_ticket",
    remote: "https://my.splashtop.com/sos/packages/download/R74SRHLJWL3H",
    m365: "https://www.office.com",
    webshop: "https://webshop.garnesdata.no",
    icelandic: "https://garnesdata.is",
  },
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/garnesdata" },
    { label: "Facebook", href: "https://www.facebook.com/GarnesDataNorge" },
    { label: "Instagram", href: "https://www.instagram.com/garnesdata" },
  ],
  offices: [
    {
      city: "Oslo",
      label: "Hovedkontor",
      address: "Drammensveien 167, 0277 Oslo",
      area: "Skøyen",
      phone: "+47 21 42 10 10",
      email: "hjelp@garnesdata.no",
      map: "https://maps.google.com/?q=Drammensveien+167,+0277+Oslo",
    },
    {
      city: "Trondheim",
      label: "Avdeling",
      address: "Sorgenfriveien 9, 7031 Trondheim",
      area: "Tempe",
      phone: "+47 21 42 10 10",
      email: "hjelp@garnesdata.no",
      map: "https://maps.google.com/?q=Sorgenfriveien+9,+7031+Trondheim",
    },
    {
      city: "Reykjavík",
      label: "Island",
      address: "Hlíðasmári 19, 201 Kópavogur",
      area: "Kópavogur",
      phone: "+354 537 2500",
      email: "garnes@garnes.is",
      map: "https://maps.google.com/?q=Hl%C3%AD%C3%B0asm%C3%A1ri+19,+201+K%C3%B3pavogur",
    },
  ],
  sisterCompanies: [
    { label: "Garnes Gruppen AS", href: "https://garnesgruppen.no" },
    { label: "Cyberon Security AS", href: "https://www.cyberonsecurity.no" },
    { label: "Qwips Service Solutions AS", href: "https://www.qwips.no" },
    { label: "Boox AS", href: "https://www.boox.no" },
    { label: "Clinitech AS", href: "https://clinitech.no" },
    { label: "Fotballdata", href: "https://www.fotballdata.no/" },
  ],
} as const;

/** Tall slik de står på garnesdata.no */
export const stats = [
  { value: 40, prefix: "Snart ", suffix: " år", label: "som IT-partner for små og mellomstore bedrifter" },
  { value: 2500, prefix: "", suffix: "+", label: "virksomheter hjulpet med IT" },
  { value: 100, prefix: "", suffix: " %", label: "medarbeidereid. De som hjelper deg eier selskapet." },
  { value: 4, prefix: "Maks ", suffix: " timer", label: "før vi starter på saken når du har fastprisavtale" },
] as const;

export const nav = [
  { label: "Vi leverer", href: "/vi-leverer", mega: true },
  { label: "Tjenesteavtaler", href: "/tjenesteavtaler" },
  { label: "Fagstoff", href: "/fagstoff" },
  { label: "Om oss", href: "/om-oss" },
  { label: "Support", href: "/it-support" },
  { label: "Kontakt", href: "/kontakt-oss" },
] as const;

export const fagstoff = [
  {
    slug: "nyhetsbrev",
    href: "/nyhetsbrev",
    title: "Nyhetsbrev",
    text: "Nyheter om teknologi, KI, IT og datasikkerhet – rett i innboksen.",
    icon: "newsletter",
  },
  {
    slug: "sjekkliste",
    href: "/sjekkliste-datasikkerhet",
    title: "Sjekkliste IT-sikkerhet",
    text: "Kryss av og se hva virksomheten har på plass – og hva som mangler.",
    icon: "checklist",
  },
  {
    slug: "blogg",
    href: "/blogg-artikler",
    title: "IT-bloggen",
    text: "Fagartikler, kundehistorier og tips fra rådgiverne våre.",
    icon: "blog",
  },
  {
    slug: "webinarer",
    href: "/webinarer-og-opptak",
    title: "Webinarer og opptak",
    text: "Se opptak om sikkerhet, passord og KI når det passer deg.",
    icon: "webinar",
  },
  {
    slug: "eboker",
    href: "/eboker-og-guider",
    title: "Ebøker og guider",
    text: "Gratis guider til Copilot, Teams, Word, Google Workspace og mer.",
    icon: "ebook",
  },
  {
    slug: "sponsor",
    href: "/aktuelt/sponsor-og-samarbeid",
    title: "Sponsor og samarbeid",
    text: "Idrett, kultur og gode formål vi er stolte av å støtte.",
    icon: "sponsor",
  },
] as const;

export const partners = [
  { name: "Microsoft Gold Partner", logo: "/partners/microsoft.png", w: 420, h: 107 },
  { name: "WithSecure Gold Partner", logo: "/partners/withsecure.png", w: 420, h: 70 },
  { name: "Adobe Gold Reseller", logo: "/partners/adobe.png", w: 420, h: 90 },
  { name: "Apple", logo: "/partners/apple.png", w: 168, h: 200 },
  { name: "Google", logo: "/partners/google.png", w: 196, h: 200 },
  { name: "LucidLink", logo: "/partners/lucidlink.png", w: 420, h: 85 },
  { name: "Telia", logo: "/partners/telia.png", w: 420, h: 164 },
  { name: "Keepit", logo: "/partners/keepit.png", w: 420, h: 141 },
  { name: "Wasabi", logo: "/partners/wasabi.png", w: 420, h: 108 },
  { name: "Lenovo Workstation Expert", logo: "/partners/lenovo.png", w: 261, h: 200 },
  { name: "HP", logo: "/partners/hp.png", w: 200, h: 200 },
  { name: "Brother", logo: "/partners/brother.png", w: 420, h: 159 },
] as const;

/** Kunder nevnt på garnesdata.no (Om oss, Tjenesteavtaler, English, Kundereferanser) */
export const clients = [
  { name: "Snøhetta", note: "Verdensledende arkitekt- og designfirma. Global IT og komplett tjenestespekter." },
  { name: "Norsk filminstitutt", note: "Rådgivning, skytjenester, lisenser og drift/overvåking." },
  { name: "BRA Arkitekter", note: "Oslobasert arkitektkontor." },
  { name: "Dyrø og Moen Arkitekter", note: "Komplett IT og skyserver." },
  { name: "Hille Melbye Arkitekter", note: "Stabil IT-drift." },
  { name: "Sentralen", note: "IT-drift for Norges største arrangementshus." },
  { name: "Matspecialen", note: "Ledende cateringbedrift i Oslo. Komplett tjenestespekter." },
  { name: "Sisters in Business", note: "Sosial virksomhet med lokal tekstilproduksjon." },
  { name: "Nordbø & Seglem", note: "Rådgivende ingeniørfirma i Haugesund." },
  { name: "Strykejernet kunstskole", note: "Privat kunstskole ved Akerselva i Oslo." },
  { name: "Ryenberget skole", note: "Privat utdanningsinstitusjon på Ryen i Oslo." },
  { name: "Heimdal Tannlegesenter", note: "Tannklinikk i Heimdal sentrum, Trondheim." },
  { name: "Trikanten Tannmakeri", note: "Tannklinikk i Verdal." },
  { name: "Mariaordenen", note: "" },
  { name: "Vålerenga Ishockey", note: "Samarbeidspartner og sponsor i over et tiår." },
] as const;

export type Testimonial = {
  quote: string;
  name: string;
  org: string;
  href?: string;
};

/** Ordrette sitater fra garnesdata.no */
export const testimonials: Testimonial[] = [
  {
    quote: "Det er trygt, kostnadseffektivt og utrolig verdifullt å ha Garnes Data her.",
    name: "Alf Magnus Reistad",
    org: "Sentralen",
    href: "/blogg-artikler/sentralen",
  },
  {
    quote: "For oss handler det om at det bare skal funke. Garnes Data har alltid stilt opp, uansett hva vi trengte.",
    name: "Alf Felberg",
    org: "Hille Melbye Arkitekter",
    href: "/blogg-artikler/hillemelbye",
  },
  {
    quote: "For et lite kontor som oss var det en no-brainer.",
    name: "Magnus Sandberg Johansen",
    org: "BRA Arkitekter",
    href: "/blogg-artikler/bra-arkitekter-lucidlink",
  },
  {
    quote: "Det fungerer svært smidig, spør du meg.",
    name: "Marius Bjørge",
    org: "Dyrø og Moen Arkitekter",
    href: "/blogg-artikler/dyromoen",
  },
  {
    quote: "Når vi har behov for assistanse, er de raske til å respondere og løser problemene effektivt.",
    name: "Merethe Flakk",
    org: "Strykejernet kunstskole",
  },
  {
    quote: "Vi opplever at vi er i trygge hender med dyktige folk.",
    name: "Ole Johannes Meling Skartveit",
    org: "Ryenberget skole",
    href: "/blogg-artikler/ryenberget-skole",
  },
  {
    quote:
      "Fantastisk service, rask og effektiv. Ressursene hos Garnes Data oppleves som serviceinnstilte og hjelpsomme mennesker som er opptatt av å levere kvalitet. Anbefales.",
    name: "Farzaneh",
    org: "Sisters in Business",
  },
  {
    quote:
      "Det er for dyrt og irriterende å ha et datasystem som ikke funker, derfor er Garnes Data verdt hver krone vi betaler dem.",
    name: "Agnar Løbakk",
    org: "Trikanten tannmakeri AS",
  },
];

export type Person = {
  slug: string;
  name: string;
  role?: string;
  bio?: string;
  leader?: boolean;
};

/** Navn og roller slik de står på Om oss / Hjem / IT-support */
export const people: Person[] = [
  { slug: "tore-foss", name: "Tore Foss", role: "CEO i Garnes Gruppen", bio: "26 års erfaring fra bedriftsledelse innen flere fagfelt og på mange kontinenter. Cand. Scient. UiO Fysikk/Kybernetikk.", leader: true },
  { slug: "frank-leiss", name: "Frank Jürgen Leiss", role: "CQO, kvalitets-, leveranse- og prosjektleder", bio: "Sivilarkitekt med ti år i arkitektfaget og 14 år i IT. Fokus på IT og programvare i arkitekt- og byggebransjen.", leader: true },
  { slug: "karin-iannetta", name: "Karin Iannetta", role: "CMO, markedssjef", bio: "14 års ledererfaring og 10 år innen kommunikasjon og markedsføring. Spesialist på digital markedsføring, kommunikasjonsstrategier, nettsider og KI.", leader: true },
  { slug: "darren-mackay", name: "Darren Mackay", role: "CTO, teknisk leder", bio: "Lang erfaring med programmering, nettverk, IT-sikkerhet og katastrofegjenoppretting. Fokus på nettverk, sikkerhet og forretningskontinuitet.", leader: true },
  { slug: "aron-sidhu", name: "Aron Sidhu", role: "CBDO, forretningsutvikler", leader: true },
  { slug: "lars-randby", name: "Lars Randby", role: "KAM, salgsrådgiver", bio: "Utdannet programutvikler i 1985. Spesialist på løsningssalg og relasjonsbygging.", leader: true },
  { slug: "kai-stensby", name: "Kai Stensby", role: "Team- og supportleder, Oslo", bio: "15 års erfaring med drift og brukerstøtte for SMB." },
  { slug: "tobias-ostlie", name: "Tobias Østlie", role: "Senior IT-rådgiver" },
  { slug: "randula-pilanawithana", name: "Randula Pilanawithana", role: "Sertifisert Microsoft 365- og Copilot-spesialist" },
  { slug: "trygve-langballe", name: "Trygve Langballe", role: "Førstelinjesupport" },
  { slug: "henrik-garnes", name: "Henrik Garnes", role: "Førstelinjesupport" },
  { slug: "william-madsen", name: "William Madsen", role: "Førstelinjesupport" },
  { slug: "kathrine-sidhu", name: "Kathrine Sidhu" },
  { slug: "torkel-langballe", name: "Torkel Langballe" },
  { slug: "hakon-garnes", name: "Håkon Garnes" },
  { slug: "jan-oskar-garnes", name: "Jan Oskar Garnes" },
];

export const architectTools = ["Revit", "AutoCAD", "ArchiCAD", "BIM", "SketchUp", "Rhino", "Adobe"] as const;
