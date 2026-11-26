/**
 * Én kilde for alle tjenestesider under /vi-leverer.
 * Kategorisider og undersider rendres av samme mal (components/service/ServiceTemplate).
 * Tekstene er ryddet og strukturert fra garnesdata.no – ingen nye tall eller sitater.
 */

export type CategoryKey =
  | "it-tjenester"
  | "it-radgivning"
  | "skytjenester"
  | "it-sikkerhet"
  | "kunstig-intelligens"
  | "andre-tjenester";

export type IconName =
  | "drift"
  | "compass"
  | "cloud"
  | "shield"
  | "sparkle"
  | "grid"
  | "architect"
  | "m365"
  | "workspace"
  | "lucidlink"
  | "pen"
  | "box"
  | "backup"
  | "key"
  | "endpoint"
  | "mail"
  | "identity"
  | "copilot"
  | "device"
  | "phone"
  | "wifi";

export type Feature = { title: string; text: string };
export type Plan = { name: string; price?: string; unit?: string; note?: string; items: string[] };
export type Faq = { q: string; a: string };

export type ServiceEntry = {
  slug: string;
  category: CategoryKey;
  kind: "category" | "service";
  title: string;
  menuTitle: string;
  icon: IconName;
  eyebrow: string;
  summary: string;
  lead: string;
  intro?: string[];
  highlights: { value?: string; label: string }[];
  features?: { heading: string; text?: string; items: Feature[] };
  steps?: { heading: string; items: Feature[] };
  plans?: { heading: string; note?: string; items: Plan[] };
  quote?: { quote: string; name: string; org: string; href?: string };
  faq?: Faq[];
  related?: { label: string; href: string }[];
  cta: { title: string; text: string; label: string; href: string };
  seo: { title: string; description: string };
};

export type Category = {
  key: CategoryKey;
  title: string;
  menuTitle: string;
  color: string;
  colorVar: string;
  icon: IconName;
  blurb: string;
  /** ekstra lenker i megamenyen som peker til andre kategorier */
  crossLinks?: { label: string; href: string }[];
};

export const categories: Category[] = [
  {
    key: "it-tjenester",
    title: "IT-tjenester",
    menuTitle: "IT-tjenester",
    color: "#1FAE7A",
    colorVar: "var(--color-cat-drift)",
    icon: "drift",
    blurb: "Drift, support og sikkerhet fra én totalleverandør.",
    crossLinks: [
      { label: "IT-support", href: "/it-support" },
      { label: "Tjenesteavtaler", href: "/tjenesteavtaler" },
    ],
  },
  {
    key: "it-radgivning",
    title: "IT-rådgivning",
    menuTitle: "IT-rådgivning",
    color: "#7A5CFF",
    colorVar: "var(--color-cat-adv)",
    icon: "compass",
    blurb: "Strategi, budsjett og de riktige valgene – før de koster.",
  },
  {
    key: "skytjenester",
    title: "Skytjenester",
    menuTitle: "Skytjenester",
    color: "#4C8DFF",
    colorVar: "var(--color-cat-sky)",
    icon: "cloud",
    blurb: "Jobb trygt fra kontoret, hjemme og på farten.",
  },
  {
    key: "it-sikkerhet",
    title: "IT-sikkerhet",
    menuTitle: "IT-sikkerhet",
    color: "#FF6B4A",
    colorVar: "var(--color-cat-sec)",
    icon: "shield",
    blurb: "Lagdelt beskyttelse mot løsepengevirus, phishing og datatap.",
  },
  {
    key: "kunstig-intelligens",
    title: "Kunstig intelligens",
    menuTitle: "Kunstig intelligens",
    color: "#B8E62E",
    colorVar: "var(--color-cat-ai)",
    icon: "sparkle",
    blurb: "Copilot og KI – trygt konfigurert fra dag én.",
    crossLinks: [{ label: "Adobe Firefly", href: "/vi-leverer/skytjenester/adobe#adobe-firefly" }],
  },
  {
    key: "andre-tjenester",
    title: "Andre tjenester",
    menuTitle: "Andre tjenester",
    color: "#FFB020",
    colorVar: "var(--color-cat-other)",
    icon: "grid",
    blurb: "Apple, bedriftstelefoni og nettverk – samlet hos én partner.",
  },
];

const contact = (title: string, text: string, label = "Kontakt oss"): ServiceEntry["cta"] => ({
  title,
  text,
  label,
  href: "/kontakt-oss",
});

export const services: ServiceEntry[] = [
  /* ───────────────────────── IT-TJENESTER ───────────────────────── */
  {
    slug: "it-tjenester",
    category: "it-tjenester",
    kind: "category",
    title: "IT-tjenester for bedrifter i Norge",
    menuTitle: "IT-tjenester",
    icon: "drift",
    eyebrow: "IT-tjenester",
    summary: "Drift, support, sikkerhet og rådgivning fra én totalleverandør.",
    lead: "Garnes Data leverer IT-tjenester for små og mellomstore bedrifter i Norge og på Island. Med snart 40 års erfaring hjelper senior IT-rådgiverne våre deg med å ta de riktige teknologiske valgene.",
    intro: [
      "Enten du ønsker en fast IT-tjenesteavtale, skal bygge opp en helt ny IT-infrastruktur, modernisere eksisterende systemer eller sikre at virksomheten utnytter Microsoft 365 fullt ut – vi tar ansvar for hele IT-miljøet, skalert til din bedriftsstørrelse og til en fornuftig pris.",
      "For arkitektkontorer og kreative fagmiljøer tilbyr vi spesialisert rådgivning som tar hensyn til tunge arbeidsflyter, store datamengder og behovet for stabilitet i krevende prosjekter.",
    ],
    highlights: [
      { label: "IT-drift og tjenesteavtaler" },
      { label: "IT-support og fjernhjelp" },
      { label: "Cybersikkerhet" },
      { label: "Skyløsninger og infrastruktur" },
    ],
    features: {
      heading: "Hvorfor velge oss som totalleverandør?",
      items: [
        { title: "Rask og personlig IT-support", text: "Korte responstider og et supportteam som kjenner kundene sine. Du møter de samme stemmene når du ringer – ikke et anonymt callsenter." },
        { title: "Senior IT-kompetanse", text: "Konsulentene våre har tung faglig bakgrunn. Det betyr bedre løsninger, færre feil og en IT-hverdag som fungerer stabilt – også når behovene blir mer komplekse." },
        { title: "Helhetlig drift som bare fungerer", text: "Drift, sikkerhet, support, rådgivning og modernisering. Du slipper å koordinere flere leverandører og får én partner som tar ansvar." },
        { title: "Proaktiv IT-sikkerhet", text: "Vi jobber forebyggende, ikke bare når noe går galt. Vi overvåker systemer, tetter sårbarheter og beskytter mot digitale trusler." },
        { title: "Tett oppfølging og ekte partnerskap", text: "Vi tar en aktiv rolle i IT-hverdagen din og vil være en langsiktig partner som forstår virksomheten, utfordringene og målene dine." },
      ],
    },
    steps: {
      heading: "IT-tjenester i Oslo, Trondheim og på Island",
      items: [
        { title: "Oslo", text: "Avdelingen holder til i Drammensveien 167 på Skøyen. Førstelinjesupporten bemannes av Trygve, Henrik og William, med teamleder Kai og senior IT-konsulenter i ryggen." },
        { title: "Trondheim", text: "Avdelingen ligger på Tempe. Teamleder Kewin er tett på kundene og fungerer både som IT-rådgiver og sparringspartner – med solid erfaring fra arkitekt- og kreative miljøer." },
        { title: "Island", text: "Teamleder Bjørn og CTO Elias leverer rådgivning, drift og tekniske løsninger for virksomheter som trenger en stabil og profesjonell IT-partner." },
      ],
    },
    quote: {
      quote: "Det aller viktigste for en arkitekt er å få være fagnerd. Vi ønsker å bruke så lite tid og kapasitet som mulig til å tenke på IT i hverdagen.",
      name: "Marius Bjørge",
      org: "Dyrø og Moen Arkitekter",
      href: "/blogg-artikler/dyromoen",
    },
    faq: [
      { q: "Hvor kontakter jeg support?", a: "Du når oss raskest på epost: [hjelp@garnesdata.no](mailto:hjelp@garnesdata.no) eller telefon: [+47 21 42 10 10](tel:+4721421010). Du kan også [se våre IT-supportsider.](/it-support)" },
      { q: "Hva er åpningstidene til Garnes Data?", a: "Mandag-fredag fra 08.00 - 16.00." },
      { q: "Har dere en vaktordning i helgene?", a: "Vi har dessverre ikke vaktordning i helgene. Send oss gjerne en mail likevel, så besvarer vi så snart vi kan i åpningstiden." },
      { q: "Hva koster en time med IT-konsulent?", a: "Timesprisen på våre IT-konsulenter er 1653 NOK eks mva. Er du avtalekunde får du redusert pris.[Les mer om våre IT-tjenesteavtaler](/tjenesteavtaler)" },
      { q: "Hva koster IT-rådgivning med IT-konsulent?", a: "Våre IT-konsulenter tar vanlig timespris for IT-rådgivning. For nye kunder byr vi på 30 minutter med IT-rådgivning uten kostnad. Kontakt [hjelp@garnesdata.no](mailto:hjelp@garnesdata.no?subject=IT-r%C3%A5dgivning)" },
    ],
    related: [
      { label: "Tjenesteavtaler", href: "/tjenesteavtaler" },
      { label: "IT-support", href: "/it-support" },
      { label: "IT-utstyr i webshop", href: "https://webshop.garnesdata.no/" },
    ],
    cta: contact("La oss ta ansvar for IT-en", "Så kan du fokusere på bedriften. Usikker på hva dere trenger? Vi hjelper deg å kartlegge behovene.", "Få et skreddersydd tilbud"),
    seo: {
      title: "IT-tjenester for bedrifter",
      description: "Profesjonelle IT-tjenester for bedrifter. Drift, support og sikkerhet fra én totalleverandør. Få hjelp i Oslo, Trondheim og på Island.",
    },
  },

  /* ───────────────────────── IT-RÅDGIVNING ───────────────────────── */
  {
    slug: "it-radgivning",
    category: "it-radgivning",
    kind: "category",
    title: "Strategisk IT-rådgivning til din bedrift",
    menuTitle: "IT-rådgivning",
    icon: "compass",
    eyebrow: "IT-rådgivning",
    summary: "Din eksterne IT-sjef – strategi, budsjett og de riktige valgene.",
    lead: "IT-rådgivning er fundamentet for en effektiv hverdag. Riktig strategi forbedrer arbeidsflyten, styrker økonomien og skaper trygghet for både ledelse og ansatte.",
    intro: [
      "Vi fungerer som din eksterne IT-sjef og en proaktiv støttespiller i hverdagen, med lokal tilstedeværelse i Oslo og Trondheim. Rådgiverne våre er teknikere på seniornivå som ser helheten i virksomheten din.",
      "Du får den samme ærlige IT-hjelpen som vi ville gitt vår egen bedrift. Ved å investere i riktig rådgivning tidlig unngår du kostbare feilinvesteringer og minimerer risikoen for nedetid.",
    ],
    highlights: [
      { label: "Ekstern IT-sjef" },
      { label: "IT-strategi og budsjett" },
      { label: "Lisensrådgivning" },
      { label: "Senior teknikere" },
    ],
    features: {
      heading: "Vi finner de beste løsningene sammen",
      text: "Vi går i dybden på dagens oppsett for å se om ressursene kan utnyttes bedre.",
      items: [
        { title: "Skyreise", text: "Bør dere ha lokal server, eller er en ren skyløsning det beste?" },
        { title: "Samhandling", text: "Passer Microsoft 365 eller Google Workspace best for deres arbeidsform?" },
        { title: "Vekst og flyt", text: "Hvordan kan arbeidsflyten effektiviseres, slik at de ansatte bruker tiden på kjerneoppgavene?" },
        { title: "Integrasjoner", text: "Skal nettbutikken snakke med lager, produksjon eller ordrefakturering?" },
      ],
    },
    faq: [
      { q: "Hva gjør en IT-rådgiver?", a: "En IT-rådgiver analyserer bedriftens behov, anbefaler riktige systemer, planlegger digitaliseringstiltak og sikrer at IT-infrastrukturen er skalerbar, sikker og kostnadseffektiv." },
      { q: "Hvorfor trenger bedrifter IT-rådgivning?", a: "Bedrifter trenger IT-rådgivning for å navigere i et komplekst teknologilandskap, unngå dyre feilinvesteringer, sikre data mot cyberangrep og implementere moderne løsninger som AI og skyreiser." },
      { q: "Hva er forskjellen på IT-støtte og IT-rådgivning?", a: "IT-støtte (support) løser akutte, tekniske problemer her og nå, mens IT-rådgivning fokuserer på langsiktig strategi, planlegging og forretningsutvikling gjennom teknologi." },
      { q: "Hvordan velge riktig IT-rådgiver?", a: "Velg en IT-rådgiver med dokumentert erfaring fra din bransje, dyp kompetanse på relevante teknologier og en forståelse for både tekniske og kommersielle behov." },
    ],
    related: [
      { label: "IT for arkitekter", href: "/vi-leverer/it-radgivning/arkitektenes-it-partner" },
      { label: "Tjenesteavtaler", href: "/tjenesteavtaler" },
    ],
    cta: contact("Trenger du IT-hjelp i dag?", "Vi tilbyr rask og profesjonell IT-hjelp i Oslo og Trondheim – både akutt og langsiktig.", "Snakk med en rådgiver"),
    seo: {
      title: "IT-rådgivning for bedrifter",
      description: "Strategisk og sikkerhetsfokusert IT-rådgivning for små og mellomstore bedrifter i Oslo og Trondheim.",
    },
  },
  {
    slug: "arkitektenes-it-partner",
    category: "it-radgivning",
    kind: "service",
    title: "IT for arkitekter",
    menuTitle: "Arkitektenes IT-partner",
    icon: "architect",
    eyebrow: "Arkitektenes IT-partner",
    summary: "Tunge BIM-filer, Revit og ArchiCAD – med en sivilarkitekt på laget.",
    lead: "Arkitektkontorer har IT-behov ingen andre har: tunge BIM-filer, parallelle prosjekter, krevende programvare og samarbeid på tvers av kontor og hjemmekontor. Vi har en sivilarkitekt på laget og snakker ditt språk.",
    intro: [
      "Med dedikert støtte og ekspertise fra oss kan du fokusere på kjernevirksomheten – og frigjøre tid til det du elsker: å tegne.",
      "Garnes Data er stolt samarbeidspartner med Oslo Arkitektforening (OAF), og har jobbet med ledende arkitektmiljøer i flere tiår.",
    ],
    highlights: [
      { label: "Revit" },
      { label: "ArchiCAD" },
      { label: "BIM" },
      { label: "SketchUp" },
      { label: "Rhino" },
      { label: "Adobe" },
    ],
    features: {
      heading: "5 gode grunner til å velge oss",
      items: [
        { title: "Snart 40 års erfaring", text: "Som proaktiv IT-partner for små og mellomstore bedrifter kombinerer vi verdifull erfaring med et blikk mot fremtiden." },
        { title: "Gode relasjoner i bransjen", text: "Vi pleier tette kundeforhold med arkitektkontorer og er samarbeidspartner med OAF – så du får de mest optimale løsningene for bransjen." },
        { title: "Støtte til programmene dine", text: "Revit/AutoCAD, ArchiCAD, BIM-løsninger, SketchUp, Rhinoceros, Beskrivelse og mye mer." },
        { title: "Vi kjenner språket ditt", text: "Avanserte tegneprogram, harde tidsfrister eller komplekse synkroniseringer – vi skjønner hva du lurer på." },
        { title: "Leverandørene du kjenner", text: "Autodesk, Graphisoft, Adobe, Symetri, NTI, Focus Software, Norconsult og flere." },
      ],
    },
    quote: {
      quote: "For oss handler det om at det bare skal funke. Garnes Data har alltid stilt opp, uansett hva vi trengte.",
      name: "Alf Felberg",
      org: "Hille Melbye Arkitekter",
      href: "/blogg-artikler/hillemelbye",
    },
    faq: [
      { q: "Hva gjør Garnes Data annerledes som IT-partner for arkitekter?", a: "Vi har 40 års erfaring som IT-partner for små og mellomstore bedrifter. Vi er samarbeidspartner med Oslo Arkitektforening (OAF), og vi kjenner arkitektfaget – enten det gjelder avanserte tegneprogrammer, harde tidsfrister eller komplekse synkroniseringsprosesser." },
      { q: "Hvordan håndterer dere store prosjektfiler i skyen?", a: "Vi tilbyr LucidLink – en skybasert plattform som fungerer som en filserver og er spesielt utviklet for å håndtere kompleks lagring og synkronisering. Du kan jobbe direkte i skyen fra hvor som helst, uten VPN. Løsningen kombineres med din foretrukne skyplattform og er kompatibel med de avanserte tegneprogrammene arkitekter bruker. BRA Arkitekter beskriver det som \"en no-brainer\", og Dyrø og Moen sier det \"fungerer veldig smidig\". LucidLink inkluderer sky-til-sky backup og ende-til-ende-sikkerhet, og er GDPR-kompatibelt." },
      { q: "Passer dere for små arkitektkontorer?", a: "Ja. Vi har spesialisert oss på små og mellomstore bedrifter i nesten 40 år, og mener ingen kunder er for små. BRA Arkitekter, et lite oslobasert kontor, gikk over til LucidLink gjennom oss og opplevde at løsningen kostet en tiendedel av hva de betalte for fysisk server tidligere. Vår Fastprisavtale er spesielt egnet for kontorer som ønsker full forutsigbarhet i IT-kostnadene og slipper å ansette egne IT-spesialister." },
      { q: "Hvor raskt kan vi forvente hjelp når noe er nede?", a: "Support er tilgjengelig mandag–fredag 08.00–16.00. Du når oss raskest på [**hjelp@garnesdata.no** eller telefon +47](mailto:hjelp@garnesdata.no) 21 42 10 10. Med Fastpriset IT-tjenesteavtale starter vi arbeidet med saken innen fire (4) timer. Vi tilbyr også fjernhjelp der vi kobler oss sikkert til maskinen din og løser problemet direkte. Vi har ikke vaktordning i helgene, men besvarer henvendelser så raskt vi kan i ordinær åpningstid." },
    ],
    related: [
      { label: "LucidLink for arkitekter", href: "/vi-leverer/skytjenester/lucidlink" },
      { label: "Kundehistorie: BRA Arkitekter", href: "/blogg-artikler/bra-arkitekter-lucidlink" },
      { label: "Backup av BIM-prosjekter", href: "/blogg-artikler/sikkerhetskopiering-av-bim" },
    ],
    cta: contact("Klar for en IT-partner som forstår arkitektfaget?", "Book en IT-konsultasjon med Frank Leiss – sivilarkitekt og kvalitets- og prosjektleder hos Garnes Data.", "Book en prat med Frank"),
    seo: {
      title: "IT for arkitekter – arkitektenes IT-partner",
      description: "Garnes Data er IT-konsulent for norske arkitektkontorer. Vi støtter Revit, ArchiCAD, BIM og skyen – med sivilarkitekt på laget.",
    },
  },

  /* ───────────────────────── SKYTJENESTER ───────────────────────── */
  {
    slug: "skytjenester",
    category: "skytjenester",
    kind: "category",
    title: "Skytjenester for bedrifter",
    menuTitle: "Skytjenester",
    icon: "cloud",
    eyebrow: "Skytjenester",
    summary: "Microsoft 365, Google Workspace, LucidLink, Adobe og Dropbox.",
    lead: "Med skytjenester jobber du effektivt, kommuniserer smidig og har tilgang til data og programmer fra kontoret, hjemme og på farten. Vi migrerer, setter opp og drifter skyløsningene dine riktig fra start.",
    intro: [
      "Skytjenester er IT-tjenester som leveres over internett. I stedet for å installere programvare og lagre data på egne, dyre servere, leveres tjenestene fra store datasentre som drives av skyleverandørene.",
      "Som spesialist på små og mellomstore virksomheter vet vi hvilke utfordringer du har i hverdagen. Som Microsoft Gold Partner har vi høy kompetanse på riktig valg, konfigurering og drift av Microsoft 365 – og vi er offisiell partner med LucidLink.",
    ],
    highlights: [
      { label: "Ingen dyre servere" },
      { label: "Skaler opp og ned etter behov" },
      { label: "Høyt sikkerhetsnivå" },
      { label: "Jobb hvor som helst" },
    ],
    features: {
      heading: "Hva bruker bedrifter skytjenester til?",
      items: [
        { title: "Datalagring", text: "Ett sted å lagre alle data digitalt – hent frem, rediger og del filer og dokumenter fra hvor som helst." },
        { title: "Programvare (SaaS)", text: "Programmer som Word, Excel, Teams eller Gmail leveres over internett som abonnement – alltid oppdatert." },
        { title: "Samarbeid", text: "Når teamet jobber i skyen, kan dere jobbe sammen i sanntid uten hindringene lokal infrastruktur gir." },
        { title: "Mobilitet", text: "Jobb trygt fra hjemmekontoret eller på reise – med tilgang til de samme dataene som på kontoret." },
      ],
    },
    faq: [],
    related: [{ label: "Google Workspace eller Microsoft 365?", href: "/blogg-artikler/google-workspace-eller-microsoft-365" }, { label: "Hva er skylagring?", href: "/blogg-artikler/hva-er-skylagring" }],
    cta: contact("Klar for å ta steget mot skytjenester?", "Vi gir deg en uforpliktende gjennomgang og anbefaler skyløsningen som passer virksomheten din.", "Utforsk skyløsninger med oss"),
    seo: {
      title: "Skytjenester for bedrifter",
      description: "Skytjenester og skylagring for bedrifter: Microsoft 365, Google Workspace, LucidLink, Adobe og Dropbox – satt opp og driftet av Garnes Data.",
    },
  },
  {
    slug: "microsoft-365",
    category: "skytjenester",
    kind: "service",
    title: "Microsoft 365 for bedrifter",
    menuTitle: "Microsoft 365",
    icon: "m365",
    eyebrow: "Microsoft 365",
    summary: "Riktige lisenser, trygg migrering og sikker drift.",
    lead: "Få en moderne, sikker og skybasert arbeidsplass. Vi hjelper deg å velge riktige lisenser, migrere trygt fra eldre servere og sikre dataene etter beste praksis.",
    intro: [
      "De fleste virksomheter bruker Microsoft 365, men svært mange betaler for lisenser de ikke bruker, eller mangler grunnleggende sikkerhetsinnstillinger som totrinnsbekreftelse og enhetsstyring.",
      "Å rulle ut Microsoft 365 handler ikke bare om å tildele lisenser – det handler om å etablere en helhetlig digital arbeidsplass. Vi er rådgiver, prosjektleder og daglig supportteam.",
    ],
    highlights: [
      { label: "Sertifisert Microsoft-partner" },
      { label: "Microsoft Partner Pledge" },
      { label: "Support fra Oslo" },
    ],
    features: {
      heading: "Slik hjelper vi deg med Microsoft 365",
      items: [
        { title: "Riktig lisensiering", text: "Vi kartlegger bruksmønstrene og setter sammen en optimal lisensmiks, slik at dere ikke betaler for funksjoner dere ikke bruker." },
        { title: "Trygg migrering", text: "Strukturert overgang fra lokale filservere og e-postsystemer til SharePoint og OneDrive – uten tap av kritiske data." },
        { title: "Struktur i Teams og SharePoint", text: "Ryddige tillatelser og kanalstrukturer som gjør det enkelt å finne det du trenger og samarbeide i sanntid." },
        { title: "Sikkerhet fra start", text: "Betinget tilgang (Conditional Access), totrinnsbekreftelse (MFA), enhetskontroll med Intune og Microsoft Defender for Business." },
        { title: "Personlig support", text: "Det sertifiserte supportteamet vårt i Oslo svarer raskt på telefon og e-post – ingen upersonlig supportkø." },
      ],
    },
    steps: {
      heading: "Vår 4-trinns prosess",
      items: [
        { title: "Behovskartlegging", text: "Vi analyserer dagens infrastruktur, filarkiver, sikkerhetsnivå og lisensbehov." },
        { title: "Arkitektur og sikkerhetsdesign", text: "Rettighetsmatriser for SharePoint, regler for betinget tilgang og totrinnsbekreftelse." },
        { title: "Migrering uten nedetid", text: "E-post, kalendere og fildata flyttes på et tidspunkt som ikke forstyrrer driften." },
        { title: "Opplæring og forvaltning", text: "Vi hjelper de ansatte i gang og overvåker løsningen kontinuerlig gjennom driftsavtalene våre." },
      ],
    },
    plans: {
      heading: "Lisensene vi oftest anbefaler",
      note: "Prisene oppgis per bruker per måned ved årlig binding. Kontakt oss for en uforpliktende lisensanalyse.",
      items: [
        { name: "Business Basic", unit: "per bruker · årsabonnement", note: "For ansatte som jobber via mobil eller nettbrett. Skrivebordsversjoner er ikke inkludert.", items: ["Teams", "Exchange Online", "OneDrive", "SharePoint", "Nett- og mobilversjon av Word, Excel og PowerPoint"] },
        { name: "Apps for Business", unit: "per bruker · årsabonnement", note: "For ansatte som kun trenger Office-pakken og skylagring. E-post og Teams er ikke inkludert.", items: ["OneDrive", "Outlook, Word, Excel, PowerPoint", "Publisher og Access (kun PC)"] },
        { name: "Business Standard", unit: "per bruker · årsabonnement", note: "For ansatte som trenger fullstendige verktøy. Installer på fem enheter.", items: ["Teams, Exchange, OneDrive, SharePoint", "Skrivebordsversjoner av Office", "Publisher og Access (kun PC)"] },
        { name: "Business Premium", unit: "per bruker · årsabonnement", note: "Alt i Business Standard, med økt beskyttelse mot datatrusler.", items: ["Alt i Business Standard", "Intune", "Azure Information Protection"] },
      ],
    },
    faq: [
      { q: "Hva er forskjellen på Microsoft 365 og Office 365?", a: "Tidligere var Office 365 i hovedsak en samling kontorprogrammer (Word, Excel, Outlook) levert fra skyen. Microsoft 365 inkluderer alt fra Office 365, men har i tillegg avanserte sikkerhetsmekanismer, enhetsstyring via Intune og Windows-lisensiering. Navneendringen reflekterer at plattformen i dag er et komplett operativt system for bedriften." },
      { q: "Kan vi mikse ulike lisenser internt i samme bedrift?", a: "Ja, det er fullt mulig og ofte økonomisk gunstig. En bedrift kan for eksempel ha 20 lisenser med **Microsoft 365 Business Standard** til saksbehandlere, 10 lisenser med **Business Basic** til produksjonsmedarbeidere, og **Business Premium** til ledelsen og ansatte som håndterer sensitive data. Vi hjelper dere med å sette opp riktig fordeling." },
      { q: "Tar Microsoft backup av dataene våre automatisk?", a: "Nei. Microsoft har et delt ansvarsprinsipp (Shared Responsibility Model). De garanterer for oppetid og infrastruktur, men har ikke ansvaret for utilsiktet sletting, brukerfeil, korrupte filer eller løsepengevirus (ransomware). Vi anbefaler alltid en uavhengig, skybasert sikkerhetskopiløsning for e-post, SharePoint og Teams. Les mer om vår løsning for [sikkerhetskopiering](/vi-leverer/it-sikkerhet/sikkerhetskopiering) her." },
      { q: "Hva koster det å få hjelp til migrering fra lokal server til Microsoft 365?", a: "Kostnaden for et migreringsprosjekt avhenger av datamengde, antall brukere, kompleksiteten i rettighetsstrukturen og dagens e-postløsning. Vi tilbyr en fast forhåndsvurdering og prosjektpris etter en kort innledende gjennomgang." },
    ],
    related: [
      { label: "Microsoft 365 Copilot", href: "/vi-leverer/kunstig-intelligens/microsoft-365-copilot" },
      { label: "E-bok: 10 smarte Teams-tips", href: "/eboker-og-guider/10-tips-teams" },
      { label: "Slik sikrer du Microsoft 365", href: "/blogg-artikler/sikkerhets-innstillinger-microsoft365" },
    ],
    cta: contact("Få fullt utbytte av Microsoft 365", "Ønsker du en gjennomgang av lisensene, hjelp til migrering eller en trygg partner for løpende support? Ring 21 42 10 10 eller send oss en henvendelse.", "Få en lisens- og sikkerhetsgjennomgang"),
    seo: {
      title: "Microsoft 365 for bedrifter",
      description: "Få full kontroll på Microsoft 365. Garnes Data hjelper med riktige lisenser, sikker migrering fra filserver, Teams-oppsett og lokal IT-support.",
    },
  },
  {
    slug: "google-workspace",
    category: "skytjenester",
    kind: "service",
    title: "Google Workspace",
    menuTitle: "Google Workspace",
    icon: "workspace",
    eyebrow: "Google Workspace",
    summary: "Et integrert arbeidsområde som er enkelt å bruke.",
    lead: "Google Workspace er et integrert arbeidsområde som er enkelt å bruke. Bruk mindre tid på å administrere arbeidet og mer tid på å faktisk utføre det – hvor som helst.",
    intro: [
      "Google Workspace er et nett- og skybasert arbeidsområde med apper som Gmail, Kalender, Disk, Dokumenter, Regneark og Meet. Alt er integrert, slik at teammedlemmer, ansatte og ledere får en felles arbeidsplass på nett.",
      "Vi hjelper deg å komme i gang, velge riktig plan og sette opp sikkerheten riktig.",
    ],
    highlights: [
      { label: "Gemini AI i Gmail og Dokumenter" },
      { label: "Totrinnsautentisering" },
      { label: "Fjernsletting av enheter" },
    ],
    features: {
      heading: "Sikkerhet. Sikkerhet. Sikkerhet.",
      text: "Google Workspace gir deg sikkerhetsfunksjonene du trenger for en trygg hverdag på jobb.",
      items: [
        { title: "Endepunktsikkerhet", text: "Har en medarbeider mistet telefonen eller fått laptopen stjålet? Fjernlås eller slett innholdet, så bedriftsdata ikke kommer på avveie." },
        { title: "DMARC", text: "Hindre at domenet ditt brukes til å sende falske e-poster som ser ut til å komme fra deg (krever oppsett av DKIM/SPF)." },
        { title: "Konfidensiell modus", text: "Send sensitiv informasjon som ikke kan videresendes, kopieres, skrives ut eller lastes ned." },
        { title: "Teams i Google Workspace", text: "Skal du i møte med noen som bruker Microsoft? Legg til Teams-møter direkte i Google Workspace." },
      ],
    },
    plans: {
      heading: "Hva koster Google Workspace?",
      note: "Priser per bruker per måned ved årlig abonnement, slik de er oppgitt på garnesdata.no.",
      items: [
        { name: "Business Starter", price: "6,80 €", unit: "per bruker/mnd", items: ["30 GB lagring per person", "Egendefinert bedrifts-e-post", "Gemini AI-assistent i Gmail", "Videomøter med 100 deltakere"] },
        { name: "Business Standard", price: "13,60 €", unit: "per bruker/mnd", items: ["2 TB lagring per person", "Gemini i Gmail, Dokumenter og Meet", "NotebookLM med utvidet tilgang", "Alt fra Starter"] },
        { name: "Business Plus", price: "21,10 €", unit: "per bruker/mnd", items: ["5 TB lagring per person", "E-discovery og arkiv", "Videomøter med 500 deltakere", "Alt fra Standard"] },
        { name: "Enterprise", price: "Kontakt oss", items: ["5 TB eller mer", "S/MIME-kryptering", "Videomøter med 1000 deltakere", "Alt fra Plus"] },
      ],
    },
    faq: [],
    related: [
      { label: "E-bok: 12 tips og triks i Google Workspace", href: "/eboker-og-guider/12-tips-google-workspace" },
      { label: "Google Workspace eller Microsoft 365?", href: "/blogg-artikler/google-workspace-eller-microsoft-365" },
      { label: "Google Gemini i 2026", href: "/blogg-artikler/google-gemini" },
    ],
    cta: contact("Kom i gang med Google Workspace", "Vi hjelper deg å velge plan, flytte e-post og filer og sette opp sikkerheten riktig."),
    seo: {
      title: "Google Workspace for bedrifter",
      description: "Google Workspace er et integrert arbeidsområde for samarbeid og kommunikasjon. Garnes Data hjelper deg med å komme i gang.",
    },
  },
  {
    slug: "lucidlink",
    category: "skytjenester",
    kind: "service",
    title: "LucidLink: skybasert filserver for arkitekter og kreative",
    menuTitle: "LucidLink",
    icon: "lucidlink",
    eyebrow: "LucidLink",
    summary: "Jobb i tunge filer direkte fra skyen – uten VPN.",
    lead: "LucidLink er en skybasert filserver som lar deg åpne og jobbe i store filer direkte fra skyen, uten å laste dem ned først og uten VPN. Garnes Data er norsk leverandør og partner.",
    intro: [
      "For deg som bruker dukker løsningen opp som en helt vanlig mappe på PC-en eller Mac-en. I stedet for å laste ned hele filen, strømmer LucidLink bare de delene du jobber med.",
      "LucidLink kommer med sky-til-sky-backup og ende-til-ende-sikkerhet. Løsningen er skreddersydd for arkitekter, byggebransjen og kreative miljøer som jobber med store og komplekse filer.",
    ],
    highlights: [
      { label: "Hjemmekontor uten VPN" },
      { label: "Ende-til-ende-kryptering" },
      { label: "Ingen fysisk server" },
    ],
    features: {
      heading: "Passer LucidLink for dere?",
      text: "LucidLink er et spesielt godt valg for virksomheter som kjenner seg igjen i dette:",
      items: [
        { title: "Avhengig av en fysisk server", text: "Dere trenger i dag en lokal server for å få jobben gjort." },
        { title: "Ventetid på tunge filer", text: "Dere opplever frustrerende ventetid når tegninger eller prosjektfiler skal åpnes." },
        { title: "Jobb sømløst overalt", text: "Ansatte skal kunne jobbe fra kontoret, hjemmekontoret og ute på prosjekt." },
        { title: "Lavere kostnader over tid", text: "Dere vil redusere drift og vedlikehold av lokal serverinfrastruktur." },
      ],
    },
    steps: {
      heading: "Slik får du et tilbud",
      items: [
        { title: "Fortell oss om dere", text: "Kontakt oss og fortell hvor mange brukere dere er." },
        { title: "Se det i en demo", text: "Vi går gjennom behovet og viser løsningen med deres egne arbeidsfiler." },
        { title: "Få et tilbud", text: "Prisen avhenger av antall brukere og datamengde. Du får et konkret tilbud tilpasset kontoret ditt." },
      ],
    },
    quote: {
      quote: "For et lite kontor som oss var det en no-brainer.",
      name: "Magnus Sandberg Johansen",
      org: "BRA Arkitekter",
      href: "/blogg-artikler/bra-arkitekter-lucidlink",
    },
    faq: [
      { q: "Hva er LucidLink?", a: "LucidLink er en skybasert filserver som lar deg åpne og jobbe i store filer direkte fra skyen, uten å laste dem ned først og uten VPN. Garnes Data er norsk leverandør og setter opp løsningen for arkitekter og kreative virksomheter." },
      { q: "Trenger jeg VPN med LucidLink?", a: "Nei. Du jobber direkte i skyen og trenger ikke ekstern tilkobling til kontoret gjennom VPN. Det gjør hjemmekontor enklere." },
      { q: "Hva er forskjellen på LucidLink og Dropbox?", a: "LucidLink åpner filer direkte fra skyen, mens Dropbox synkroniserer filer til datamaskinen din. LucidLink er laget for store og komplekse filer, mens Dropbox passer godt for enklere fildeling." },
      { q: "Er filene mine trygge i LucidLink?", a: "LucidLink har ende-til-ende-sikkerhet og sky-til-sky backup, og fungerer i samsvar med GDPR." },
    ],
    related: [
      { label: "Kundehistorie: Dyrø og Moen", href: "/blogg-artikler/dyromoen" },
      { label: "IT for arkitekter", href: "/vi-leverer/it-radgivning/arkitektenes-it-partner" },
    ],
    cta: contact("Book en demo av LucidLink", "Frank Leiss, IT-konsulent og sivilarkitekt hos Garnes Data, viser deg løsningen og svarer på spørsmål om oppsett.", "Book en demo"),
    seo: {
      title: "LucidLink – skybasert filserver uten VPN",
      description: "Hva er LucidLink og hva koster det? Skybasert filserver uten VPN for arkitekter og kreative. Book en demo med Garnes Data.",
    },
  },
  {
    slug: "adobe",
    category: "skytjenester",
    kind: "service",
    title: "Adobe Creative Cloud, Firefly og lisenshåndtering",
    menuTitle: "Adobe",
    icon: "pen",
    eyebrow: "Adobe · Gold Reseller",
    summary: "Creative Cloud, Firefly og lisenser – administrert for deg.",
    lead: "Adobe Creative Cloud samler over 20 profesjonelle programmer for design, video, foto og web. Som Adobe Gold Reseller tar vi oss av lisensene, så du kan konsentrere deg om det kreative.",
    intro: [
      "Med et Creative Cloud-abonnement får du tilgang til Photoshop, Illustrator, InDesign, Premiere Pro, After Effects, Lightroom og mer – med jevnlige oppdateringer og integrasjon med skytjenester.",
      "Adobe Firefly er Adobes generative KI, integrert i blant annet Photoshop og Premiere Pro. Modellene er trent på lisensiert innhold fra Adobe Stock og innhold med utløpt opphavsrett, slik at det genererte innholdet er trygt for kommersiell bruk.",
    ],
    highlights: [
      { label: "Adobe Gold Reseller" },
      { label: "Ett nummer å ringe" },
      { label: "Én samlet faktura" },
    ],
    features: {
      heading: "3 fordeler ved å ha Adobe-lisensene hos oss",
      items: [
        { title: "Slipp administrasjonen", text: "Vi fornyer lisensene og passer på at du oppfyller kravene i Adobes lisensregelverk – så de aldri utløper." },
        { title: "Helhetlig IT-rådgivning", text: "Ett nummer å ringe, én samlet faktura for all IT og Advanced Support når du har spørsmål om Adobe." },
        { title: "Enkel flytting", text: "Det eneste du må gjøre er å registrere oss som administrator. Resten tar vi oss av." },
      ],
    },
    steps: {
      heading: "Adobe Firefly – generativ KI for kreative",
      items: [
        { title: "Generer bilder", text: "Lag fotorealistiske bilder basert på tekstbeskrivelser." },
        { title: "Rediger og forbedre", text: "Legg til eller fjern elementer i eksisterende bilder med Generative Fill og Expand." },
        { title: "Innhold for sosiale medier", text: "Lag innlegg, flyers og annet markedsmateriell raskere." },
      ],
    },
    faq: [],
    related: [
      { label: "Webinar: Teknologiglede i Adobe Firefly", href: "/webinarer-og-opptak/adobe-firefly" },
      { label: "Slik drar du nytte av Adobe Firefly", href: "/blogg-artikler/dra-nytte-av-adobe-firefly" },
      { label: "7 tips i Adobe Lightroom", href: "/blogg-artikler/7-tips-adobe-lightroom" },
    ],
    cta: contact("Møt din Adobe Gold Partner", "Ny eller erfaren med Adobe? Vi hjelper deg å komme i gang, flytte lisensene og få mer ut av Creative Cloud og Firefly."),
    seo: {
      title: "Adobe Creative Cloud og Firefly for bedrifter",
      description: "Komplett oversikt over Adobe Creative Cloud, Adobe Firefly og hvorfor du bør ha Adobe-lisensene dine gjennom Garnes Data.",
    },
  },
  {
    slug: "dropbox",
    category: "skytjenester",
    kind: "service",
    title: "Dropbox for bedrifter",
    menuTitle: "Dropbox",
    icon: "box",
    eyebrow: "Dropbox",
    summary: "Trygg skylagring, enkel fildeling og Dropbox Transfer.",
    lead: "Ansatte trenger trygge og enkle verktøy for å dele og samarbeide om dokumenter. Dropbox synkroniserer filer mellom PC, nett og mobil – og vi hjelper med oppsett, sikkerhet og rådgivning.",
    intro: [
      "Dropbox har en sikker, distribuert infrastruktur med administrasjonsverktøy som gir innsikt og kontroll på at virksomhetens data er trygge.",
      "Med Dropbox Transfer sender du store filer til kolleger eller kunder – med egen logo på nedlastingssiden, utløpsdato og passord.",
    ],
    highlights: [
      { label: "Lokal support på norsk" },
      { label: "Samlet fakturering" },
      { label: "Dropbox Transfer" },
    ],
    plans: {
      heading: "Hva koster Dropbox?",
      note: "Dropbox sine offisielle listepriser per bruker per måned.",
      items: [
        { name: "Dropbox Standard", price: "€ 12", unit: "per bruker/mnd", items: ["For 1 person eller flere", "3 TB lagringsplass for teamet", "180 dager til å gjenopprette slettede filer", "Overfør filer opptil 100 GB"] },
        { name: "Dropbox Advanced", price: "€ 18", unit: "per bruker/mnd", items: ["For 3 personer eller flere", "Starter på 15 TB for teamet", "1 år til å gjenopprette slettede filer", "Overfør filer opptil 100 GB"] },
      ],
    },
    features: {
      heading: "Dropbox Transfer",
      items: [
        { title: "Send store filer", text: "Lever alt fra enkle dokumenter til tunge filer på flere gigabyte i én enkelt lenke." },
        { title: "Bygg merkevare", text: "Tilpass nedlastingssiden med bedriftens egen logo, navn og bakgrunnsbilde." },
        { title: "Full kontroll", text: "Sett utløpsdatoer og passord på lenken, og få beskjed når filene blir lastet ned." },
      ],
    },
    faq: [
      { q: "Kan man bruke Dropbox gratis?", a: "Du kan prøve Dropbox gratis i 30 dager. Etter det må du kjøpe et abonnement." },
      { q: "Er Dropbox og OneDrive det samme?", a: "Nei, Dropbox og OneDrive er to forskjellige tjenester fra hver sin leverandør. Dropbox er en frittstående skylagringstjeneste, mens OneDrive er Microsofts skylagring og inngår som en del av Microsoft 365. Begge lar deg lagre og synkronisere filer i skyen, men de skiller seg i pris, integrasjoner og hvilke verktøy de fungerer best sammen med. Les mer om hvordan Dropbox sammenlignes med Microsoft 365 og Google Workspace lenger opp på siden." },
      { q: "Hva bruker man Dropbox til?", a: "Dropbox brukes til å lagre, synkronisere og dele filer trygt mellom PC, mobil og nettbrett. Bedrifter bruker ofte Dropbox til å samarbeide om dokumenter, sende store filer til kunder og kolleger via Dropbox Transfer, og sikre at viktige data er tilgjengelige og beskyttet uansett hvor man jobber fra." },
    ],
    related: [
      { label: "Microsoft 365", href: "/vi-leverer/skytjenester/microsoft-365" },
      { label: "Google Workspace", href: "/vi-leverer/skytjenester/google-workspace" },
    ],
    cta: contact("Klar for Dropbox eller andre skytjenester?", "Vi gir deg en uforpliktende gjennomgang av behovene og anbefaler Dropbox, Microsoft 365 eller Google Workspace."),
    seo: {
      title: "Dropbox for bedrifter",
      description: "Trygg skylagring, enkel fildeling og Dropbox Transfer for bedriften. Garnes Data hjelper deg med oppsett, sikkerhet og rådgivning.",
    },
  },

  /* ───────────────────────── IT-SIKKERHET ───────────────────────── */
  {
    slug: "it-sikkerhet",
    category: "it-sikkerhet",
    kind: "category",
    title: "IT-sikkerhet for bedrifter. Beskytt data og drift.",
    menuTitle: "IT-sikkerhet",
    icon: "shield",
    eyebrow: "IT-sikkerhet",
    summary: "Lagdelt sikkerhet – levert som en tjeneste.",
    lead: "Vi beskytter bedriften mot løsepengevirus, phishing og datatap med lagdelt sikkerhet: endepunktsikring, e-postfiltrering, passordbehandler og automatisk backup – og vi sikrer Microsoft 365 med tofaktor og riktige tilganger.",
    intro: [
      "IT-sikkerhet handler om å beskytte bedriftens data, systemer og digitale arbeidsflater mot angrep, misbruk og tekniske feil. Kort forklart: trygg drift, beskyttede data og mindre risiko.",
      "Små og mellomstore bedrifter er ofte ekstra sårbare – med begrensede ressurser og få dedikerte IT-ansatte. I stedet for å kjøpe enkeltprodukter kan du få IT-sikkerhet som en tjeneste: vi overvåker, oppdaterer, beskytter og håndterer sikkerheten kontinuerlig.",
    ],
    highlights: [
      { label: "Phishing" },
      { label: "Ransomware" },
      { label: "Datatap" },
      { label: "Passordangrep" },
      { label: "Utdatert programvare" },
    ],
    features: {
      heading: "IT-sikkerhet som tjeneste",
      items: [
        { title: "Proaktiv overvåking", text: "Vi oppdager og stopper trusler før de blir problemer." },
        { title: "Sikkerhetsoppdateringer", text: "Vi holder systemene oppdatert og tetter sikkerhetshull." },
        { title: "Eksperter tilgjengelige", text: "Du får rask tilgang til spesialister innen IT-sikkerhet." },
        { title: "Alltid backup", text: "Når uhellet skjer, får vi deg raskt tilbake i drift mens vi håndterer hendelsen." },
        { title: "Høy standard til SMB-priser", text: "En av bransjens høyeste sikkerhetsstandarder, tilpasset de økonomiske mulighetene norske SMB-er har." },
      ],
    },
    quote: {
      quote: "Det er trygt, kostnadseffektivt og utrolig verdifullt å ha Garnes Data her.",
      name: "Alf Magnus Reistad",
      org: "Sentralen",
      href: "/blogg-artikler/sentralen",
    },
    faq: [
      { q: "Hvordan vet jeg om bedriften min er godt nok sikret?", a: "De fleste små og mellomstore bedrifter har ikke full oversikt før en gjennomgang er gjort. En sikkerhetssjekk avdekker svakheter i systemer, rutiner og brukeradferd – og gir et konkret bilde av risikoen." },
      { q: "Er småbedrifter virkelig et mål for hackere?", a: "Ja. Automatiserte angrep skanner nettet kontinuerlig etter sårbare systemer, uavhengig av størrelse. SMB er ofte mer utsatt fordi de har færre sikkerhetstiltak og mindre intern IT‑kompetanse." },
      { q: "Hva er den vanligste årsaken til sikkerhetsbrudd?", a: "Menneskelige feil. Phishing, svake passord og feilklikk står for majoriteten av hendelser. Derfor er både tekniske tiltak og brukeropplæring avgjørende." },
      { q: "Hva innebærer IT‑sikkerhet som tjeneste?", a: "Det betyr at vi overvåker, oppdaterer og beskytter hele IT‑miljøet ditt kontinuerlig. Du får en komplett sikkerhetsplattform levert som en fast tjeneste – uten å måtte administrere noe selv." },
      { q: "Hva skjer hvis vi blir angrepet?", a: "Vi håndterer hendelsen, stopper angrepet, gjenoppretter data og sikrer systemene videre. Med riktig sikkerhetsoppsett blir konsekvensene langt mindre og gjenoppretting går raskere." },
      { q: "Må vi bytte ut alt utstyret vårt for å få bedre sikkerhet?", a: "Ikke nødvendigvis. Vi vurderer hva som kan beholdes, hva som bør oppgraderes og hva som kan sikres med programvare og rutiner. Målet er en helhetlig løsning tilpasset budsjettet deres." },
    ],
    related: [
      { label: "Sjekkliste IT-sikkerhet", href: "/sjekkliste-datasikkerhet" },
      { label: "Hva er phishing?", href: "/blogg-artikler/hva-er-phishing" },
      { label: "Hva er ransomware?", href: "/blogg-artikler/hva-er-ransomware" },
    ],
    cta: contact("Ta kontroll på IT-sikkerheten i dag", "La oss ta ansvar for IT-sikkerheten, så du kan sove godt om natten.", "Få en sikkerhetsgjennomgang"),
    seo: {
      title: "IT-sikkerhet for bedrifter",
      description: "IT-sikkerhet for små og mellomstore bedrifter. Beskytt data, systemer og ansatte med en komplett sikkerhetsløsning fra Garnes Data.",
    },
  },
  {
    slug: "sikkerhetskopiering",
    category: "it-sikkerhet",
    kind: "service",
    title: "Sikkerhetskopiering og backup for bedrifter",
    menuTitle: "Sikkerhetskopiering",
    icon: "backup",
    eyebrow: "Sikkerhetskopiering",
    summary: "Helautomatisk daglig backup etter 4-2-2-regelen.",
    lead: "Vi gjør sikkerhetskopiering enkelt, trygt og forutsigbart. E-post, filer, Teams og fellesområder sikres med helautomatisk daglig backup – lett å bruke, raskt å installere.",
    intro: [
      "En sikkerhetskopi er en ekstra kopi av dataene dine, lagret et trygt sted borte fra originalfilene. Skulle du få dataene kryptert, eller noen sletter noe ved et uhell, er ingenting tapt for godt.",
      "Standard skylagring beskytter mot maskinvarefeil hos leverandøren – men ikke mot menneskelige feil, løsepengevirus eller ondsinnet sletting. Derfor trenger også Microsoft 365 og Google Workspace en egen backup.",
    ],
    highlights: [
      { value: "4", label: "sikkerhetskopier minimum" },
      { value: "2", label: "lagringssteder" },
      { value: "2", label: "utenfor din infrastruktur" },
    ],
    features: {
      heading: "Hva står på spill?",
      items: [
        { title: "Menneskelig feil", text: "Utilsiktet sletting i Google Drive, OneDrive eller SharePoint." },
        { title: "Cyberangrep og ransomware", text: "Løsepengevirus krypterer dokumenter – og synkroniseres over originalene i skyen." },
        { title: "Uten ekstern sikkerhetskopi", text: "Papirkurven tømmes automatisk, og det finnes ingen garanti for historiske data." },
        { title: "Med Garnes Data i ryggen", text: "Skrivesikret lagring isolert fra angrep, lang bevaring og kontinuerlig overvåking av backupen." },
      ],
    },
    quote: {
      quote: "Alle trenger sikkerhetskopiering, selv små virksomheter og enkeltpersonforetak.",
      name: "Darren Mackay",
      org: "CTO i Garnes Data",
    },
    faq: [
      { q: "Backup for Microsoft 365", a: "Microsoft 365 har du kun en 30-dagers gjenopprettingsmulighet, og etter det er slettede dokumenter nettopp det – slettet. **Med Backup fra Garnes Data har du full dekning på alle dine filer i mail** - inkludert delte innbokser, kalender, kontakter, foldere og oppgaver, OneDrive, Teams og SharePoint i opptil 10 år. Du får problemfri beskyttelse gjennom helautomatiske daglige sikkerhetskopier og detaljert rapportering. Enkel og rask gjenoppretting med unike datagjenopprettingsfunksjoner lar deg søke over tid, og finne de manglende filene umiddelbart. Backup fra Garnes Data er 100% i henhold til personvernloven, og sikkerhetskopiene lagres kun innenfor Europa. **Skal du kun ha backup av Microsoft 365?** Da er prisen kun 36,- kr i måneden per bruker. Da kan du være trygg på at du alltid har dine dokumenter i backup. Prisen på backup er den samme om du velger kort eller lang bevaringstid - uavhengig av om datamengdene vokser. Det er ingen bindingstid eller skjulte ekstrakostnader ved backup, og det tar oss under 1 time å installere det på din enhet. For å kunne ta**backup av hele din Microsoft 365-konto** inkludert Microsoft Teams og filer tilkoblet hit, så er den avhengig av å få sin egen Microsoft-lisens*. Prisen for dette avhenger av hvilke lisenser du har fra før og varierer mellom 63,48 kr og 232,72 kr. I tillegg kommer en kostnad for installeringstiden.. * Kravet om ekstra lisens for å kunne ta fullverdig backup av hele din Microsoft 365-konto eller Google Workspace gjelder uavhengig av hvilken backup-løsning du velger. *Trenger du backup av Microsoft Flow/Power Automate så snakk med IT-spesialistene i Garnes Data for hjelp" },
      { q: "Backup for Google Workspace", a: "**Backup for Google Workspace** gir deg full beskyttelse og sikkerhetskopiering av kritiske forretningsdata på tvers av apper som Gmail, Drive inkludert Google Drive*, nettsteder, dokumenter, kalender, oppgaver og mer i opptil 10 år. Finn alt enkelt og gjenopprett raskt med den unike universelle gjenopprettingsvisningen. Slik kan du kan søke over tid og finne de manglende dokumentene eller e-postene umiddelbart med flere gjenopprettingsalternativer. *Brukere som har aktivert personvern gjennom tredjepartsapplikasjoner i Google Drive vil dessverre ikke ha muligheten til å få denne dataen sikkerhetskopiert." },
      { q: "Hvorfor svikter den vanlige “backupen” i skyen?", a: "Det er en vanlig misforståelse at plattformer som Microsoft 365 og Google Workspace automatisk tar en fullstendig sikkerhetskopi av alt innholdet ditt. Leverandørene sikrer infrastrukturen, men ansvaret for selve dataene ligger hos din bedrift. Som standard tilbyr disse plattformene ofte kun en 30-dagers papirkurv. Hvis en ansatt sletter en fil ved et uhell – eller dersom et løsepengevirus krypterer mapper uten at noen oppdager det umiddelbart, vil filene bli permanent slettet fra papirkurven etter 30 dager. Når behovet for gjenoppretting melder seg måneder senere, er det for sent. I tillegg sliter mange med å finne igjen riktig versjon av en fil fordi tradisjonelle søk krever at du husker eksakt filnavn eller plassering." },
      { q: "Hvorfor er sikkerhetskopier så viktig nå?", a: "Dagens trusselbilde har endret seg dramatisk. Løsepengevirus rammer nå norske bedrifter i alle størrelser daglig, og angriperne går målrettet etter å kryptere både driften og de synkroniserte skytjenestene dine. Samtidig flytter mer av bedriftens verdier over i Google Workspace og Microsoft 365, hvor standard oppbevaringstid ofte er overraskende kort. En uavhengig sikkerhetskopi for bedrifter er ikke lenger bare en IT-rutine - det er bedriftens viktigste digitalforsikring for å garantere at du raskt er oppe og går igjen dersom uhellet, cyberangrepet eller den menneskelige svikten inntreffer." },
    ],
    related: [
      { label: "Derfor trenger du Zero Trust Backup", href: "/blogg-artikler/derfor-trenger-du-zero-trust-backup-i-2026" },
      { label: "Backup av BIM-prosjekter", href: "/blogg-artikler/sikkerhetskopiering-av-bim" },
    ],
    cta: contact("Ingen sikkerhetskopi? Ingen plan B.", "Kontakt en IT-konsulent for å få skreddersydd en backupløsning som passer dine behov.", "Sikre bedriften din nå"),
    seo: {
      title: "Sikkerhetskopiering og backup for bedrifter",
      description: "Sikkerhetskopiering for bedrifter i Norge. Beskytt Microsoft 365 og Google Workspace med automatisk backup fra Garnes Data.",
    },
  },
  {
    slug: "passordbehandler",
    category: "it-sikkerhet",
    kind: "service",
    title: "Passordbehandler for bedrifter",
    menuTitle: "Passordbehandler",
    icon: "key",
    eyebrow: "Passordbehandler",
    summary: "Kryptert passordbank med autofyll og passordgenerator.",
    lead: "Med en profesjonell passordbehandler samler dere alle virksomhetens innlogginger i et sikkert, kryptert digitalt hvelv. Slutt på usikre passord og deling i chat.",
    intro: [
      "En passordbehandler er en sentral, kryptert passordbank for bedriften. Når en ansatt logger inn, hentes riktig brukernavn og passord automatisk – og all data krypteres lokalt på enheten.",
      "Å innføre en felles passordbank krever mer enn en lisens. Det handler om forankring og gode rutiner blant de ansatte – og det sørger vi for.",
    ],
    highlights: [
      { label: "Zero-knowledge-kryptering" },
      { label: "Autofyll på alle enheter" },
      { label: "Innebygd passordgenerator" },
    ],
    features: {
      heading: "Dette sørger vi for",
      items: [
        { title: "Komplett oppsett og migrering", text: "Vi hjelper deg i gang og sørger for trygg overføring av passord fra nettlesere og regneark." },
        { title: "Sentralisert administrasjon", text: "Full kontroll på lisenser og rettigheter – og umiddelbar stenging av tilganger når noen slutter." },
        { title: "Krypterte felleshvelv", text: "Trygg og enkel deling av felles pålogginger internt i team og avdelinger." },
        { title: "Sikkerhetsrapportering", text: "Automatisk varsling om svake passord eller lekkede innlogginger på det mørke nettet." },
      ],
    },
    plans: {
      heading: "Pris på passordbehandler",
      note: "Timepris for tekniker under oppsett kommer i tillegg.",
      items: [
        { name: "Per bruker", price: "68,30 kr", unit: "per bruker/mnd", items: ["Kryptert passordbank", "Autofyll og passordgenerator", "Ubegrenset antall enheter per bruker"] },
        { name: "Systemlisens", price: "49,80 kr", unit: "per selskap/mnd", items: ["Sentralisert administrasjonspanel", "Krypterte felleshvelv", "Gjenoppretting av hovedpassord"] },
      ],
    },
    faq: [
      { q: "Hvorfor er ikke Google passord manager nok som passordbank for en bedrift?", a: "Google passord manager mangler essensielle bedriftsfunksjoner som sentralisert tilgangsstyring, rollestyrt deling av felles pålogginger mellom kolleger og mulighet til å stenge tilganger når noen slutter. I tillegg er den i stor grad bundet til Googles eget økosystem og nettleser." },
      { q: "Hva skjer med bedriftens passordbank dersom en ansatt slutter?", a: "Med en administrert løsning fjerner IT-ansvarlig brukerens tilgang med ett tastetrykk. Den ansatte mister da umiddelbart tilgang til alle bedriftens hvelv og delte mapper i passordbanken, mens eventuelle private passord forblir uberørt." },
      { q: "Hva skjer hvis en ansatt glemmer hovedpassordet til sin passordbank?", a: "Dersom en bruker mister hovedpassordet i en ordinær privatløsning, er dataene tapt for alltid på grunn av zero-knowledge-kryptering. Med en bedriftsavtale via Garnes Data har vi administrative gjenopprettingsrutiner som gjør at kontoen kan tilbakestilles trygt uten tap av virksomhetens fellesdata." },
      { q: "Er det trygt å samle alle virksomhetens passord i én passordbank?", a: "Ja, det er langt tryggere enn alternativene. Et kryptert passordhvelv med 256-bit AES-kryptering og totrinnsbekreftelse eliminerer gjenbruk av svake passord, som ifølge sikkerhetsanalyser er hovedårsaken til over 80 % av alle vellykkede datainnbrudd." },
    ],
    related: [
      { label: "Webinar: Klar for ditt siste passord", href: "/webinarer-og-opptak/passordbehandler" },
      { label: "Les om passordsikkerhet", href: "/blogg-artikler/passordsikkerhet" },
      { label: "Hva er MFA?", href: "/blogg-artikler/hva-er-multifaktorautentisering-mfa" },
    ],
    cta: contact("Snakk med oss om passordbehandler", "Vil du bestille passordbehandler eller se en demonstrasjon av hvordan det fungerer?", "Be om en demo"),
    seo: {
      title: "Passordbehandler for bedrifter",
      description: "Få en profesjonell passordbehandler for bedriften med kryptert hvelv, autofyll og passordgenerator – satt opp av Garnes Data.",
    },
  },
  {
    slug: "edr",
    category: "it-sikkerhet",
    kind: "service",
    title: "Endepunktsikkerhet for bedrifter (EDR)",
    menuTitle: "Endepunktsikkerhet (EDR)",
    icon: "endpoint",
    eyebrow: "EDR · WithSecure",
    summary: "Oppdager og stopper angrep på PC-er og enheter.",
    lead: "Små og mellomstore virksomheter er blant de mest utsatte for digitale angrep. Endepunktsikkerhet (EDR) oppdager og stopper angrep på PC-er og enheter før de sprer seg.",
    intro: [
      "Et endepunkt er alle fysiske enheter som kobler seg til virksomhetens nettverk – PC-er, mobiler, nettbrett, printere og servere. Angripes én enhet, finner angriperne en vei til de andre.",
      "EDR bruker maskinlæring og atferdsanalyse til å bli kjent med normal bruk, og varsler umiddelbart ved avvik. Vi bruker WithSecure Elements EDR, og et dedikert responsteam følger med på varslene – du slipper å foreta deg noe.",
    ],
    highlights: [
      { label: "Kontinuerlig overvåking" },
      { label: "Atferdsanalyse med maskinlæring" },
      { label: "Isolering av kompromitterte enheter" },
    ],
    features: {
      heading: "Fordeler med endepunktsikkerhet",
      items: [
        { title: "Automatisk trusseldeteksjon", text: "Overvåker aktivitet på enhetene og oppdager mistenkelig atferd uten manuell overvåking." },
        { title: "KI som jobber for deg", text: "Identifiserer både kjente og ukjente trusler raskere enn tradisjonelle verktøy." },
        { title: "Raskere respons", text: "Detaljerte varsler gjør det enklere å forstå hendelsen og sette inn riktige tiltak." },
        { title: "Beskytter mot moderne angrep", text: "Oppdager filfrie angrep og kompromitterte kontoer som vanlig antivirus ofte overser." },
        { title: "Eksperthjelp når du trenger det", text: "Støtte fra både oss og WithSecures sikkerhetseksperter ved alvorlige hendelser." },
        { title: "Isolering av enheter", text: "Berørte enheter kan isoleres fra nettverket for å begrense skade og spredning." },
      ],
    },
    faq: [
      { q: "Hva er forskjellen mellom EDR og vanlig antivirus?", a: "Tradisjonelt antivirus sjekker filer opp mot en liste over kjente virus. Finner det ikke en match, slipper trusselen gjennom. EDR jobber annerledes. Løsningen bruker atferdsanalyse, maskinlæring og kunstig intelligens for å oppdage mistenkelig aktivitet, også når trusselen er helt ny eller ukjent. Dermed kan EDR oppdage og stoppe angrep som tradisjonell antivirus ofte overser." },
      { q: "Hvilke enheter regnes som endepunkter?", a: "Et endepunkt er enhver enhet som kobler seg til virksomhetens nettverk. Dette inkluderer blant annet: Stasjonære PC-er; Bærbare datamaskiner; Servere; Mobiltelefoner; Nettbrett; Virtuelle maskiner. Alle disse enhetene kan være inngangsporter for angripere og bør derfor beskyttes." },
      { q: "Trenger små og mellomstore bedrifter EDR?", a: "Ja, og kanskje til og med mer enn store bedrifter. SMB-er er ofte attraktive mål fordi de gjerne har færre sikkerhetsressurser og mindre kapasitet til å oppdage avanserte angrep. Med EDR får mindre virksomheter tilgang til teknologi som kontinuerlig overvåker, oppdager og varsler om mistenkelig aktivitet, slik at de kan oppnå et sikkerhetsnivå som tidligere var forbeholdt større organisasjoner." },
      { q: "Kan EDR stoppe ransomware?", a: "Ja. Moderne EDR-løsninger er spesielt utviklet for å oppdage atferden som kjennetegner ransomware og andre avanserte angrep. Dersom en enhet viser tegn til kompromittering, kan løsningen varsle sikkerhetsteamet og i mange tilfeller isolere enheten fra nettverket for å hindre at angrepet sprer seg videre. Dette bidrar til å redusere skadeomfanget og beskytte virksomhetens data." },
    ],
    related: [
      { label: "Webinar: Beskytt bedriftens enheter", href: "/webinarer-og-opptak/endepunktsbeskyttelse" },
      { label: "Hva er et cyberangrep?", href: "/blogg-artikler/hva-er-cyberangrep" },
    ],
    cta: contact("Klar for en tryggere hverdag?", "Vi hjelper deg å sette opp, konfigurere og overvåke en komplett endepunktsikkerhet for bedriften.", "Kom i gang med EDR"),
    seo: {
      title: "Endepunktsikkerhet (EDR) for bedrifter",
      description: "Endepunktsikkerhet (EDR) oppdager og stopper angrep på PC-er og enheter før de sprer seg. Garnes Data beskytter bedriften med WithSecure.",
    },
  },
  {
    slug: "epost-sikkerhet",
    category: "it-sikkerhet",
    kind: "service",
    title: "E-postsikkerhet for bedrifter",
    menuTitle: "E-postsikkerhet",
    icon: "mail",
    eyebrow: "E-postsikkerhet",
    summary: "Filtrering av spam, phishing og skadelig innhold.",
    lead: "Ett trykk på en skadelig lenke eller et falskt vedlegg, og uhellet kan være ute. Vi sørger for at e-posten er en trygg kommunikasjonskanal – ikke en inngangsport for hackere.",
    intro: [
      "Business Email Compromise (BEC) er phishing der angriperne utgir seg for å være en kollega, leder, leverandør eller advokat – eller bruker ditt e-postdomene for å lure kundene dine.",
      "Vår sikkerhetsstandard beskytter e-postsystemer i både Microsoft 365 og Google Workspace mot spam, phishing, skadevare og uautorisert tilgang.",
    ],
    highlights: [
      { label: "Microsoft Defender" },
      { label: "Google Workspace" },
      { label: "BEC-beskyttelse" },
    ],
    features: {
      heading: "5 typer BEC-angrep",
      items: [
        { title: "CEO fraud", text: "Angriperne utgir seg for å være i lederteamet og bruker tidspress og konfidensialitet for å få en ansatt til å åpne dokumenter og trykke på lenker." },
        { title: "Account compromise", text: "En hacket e-postkonto brukes til å sende forespørsler, bestillinger og overføre ressurser til angripernes kontoer." },
        { title: "False invoice scheme", text: "Falske fakturaer eller kontrakter fra en tilsynelatende autoritet, som en revisor eller regnskapsfører." },
        { title: "Attorney impersonation", text: "Angriperne utgir seg for å være advokat, jurist eller HR-ansvarlig og ber om konfidensiell informasjon eller godkjenninger." },
        { title: "Data theft", text: "Angrep mot HR for å skaffe sensitiv informasjon om ledere – som så brukes til CEO fraud." },
      ],
    },
    steps: {
      heading: "Slik beskytter du e-postkontoen",
      items: [
        { title: "Aktiver MFA", text: "Slå på multifaktorautentisering på alle enheter og brukerkontoer." },
        { title: "Oppdater sikkerheten", text: "Hold sikkerhetssystemene oppdatert, og sørg for god endepunktsikkerhet." },
        { title: "Bruk passordbehandler", text: "Lag unike, sterke passord og lagre dem trygt." },
      ],
    },
    faq: [],
    related: [
      { label: "Hacket e-postkonto? Slik unngår du det", href: "/blogg-artikler/hva-er-hacking" },
      { label: "E-bok: 7 røde flagg for phishing", href: "/eboker-og-guider/phishingangrep" },
    ],
    cta: contact("Sikre e-posten din", "Vi går gjennom e-postoppsettet og sikrer alle ledd – fra filtrering til domenesikkerhet."),
    seo: {
      title: "E-postsikkerhet for bedrifter",
      description: "En sikker e-post er avgjørende for datasikkerheten. Bekjemp phishing og BEC-angrep med e-postsikkerhet fra Garnes Data.",
    },
  },
  {
    slug: "identitetssikkerhet",
    category: "it-sikkerhet",
    kind: "service",
    title: "Identitetssikkerhet for bedrifter",
    menuTitle: "Identitetssikkerhet",
    icon: "identity",
    eyebrow: "Identitetssikkerhet · ITDR",
    summary: "Oppdager kompromitterte kontoer i Microsoft 365.",
    lead: "Svindlere går etter digitale identiteter. Med WithSecure Elements Identity Security oppdager vi kompromitterte kontoer i Microsoft 365 og reagerer raskt.",
    intro: [
      "Identitetssikkerhet er prosedyrene, rutinene og standardene vi har for å beskytte vår digitale identitet. På nett identifiserer vi oss med elektronisk legitimasjon – og den kan stjeles.",
      "Identity Security overvåker brukerkontoene i Microsoft Entra ID og varsler når noe ser ut som en kompromittert identitet. Ved et varsel kan dere stenge tilgangen direkte. I kombinasjon med MFA, EDR og generell IT-sikkerhet beskytter dere bedriften fra flere kanter.",
    ],
    highlights: [
      { value: "≈30", label: "minutter oppsett" },
      { label: "Dekker Microsoft 365" },
      { label: "Synlighet utover enhetene" },
    ],
    features: {
      heading: "Hva løsningen gjør",
      items: [
        { title: "Mistenkelige innlogginger", text: "Oppdager uvanlig innloggings- og identitetsaktivitet." },
        { title: "Kompromittert legitimasjon", text: "Oppdager bruk av stjålne brukernavn og passord." },
        { title: "Hendelser i kontekst", text: "Samler hendelser i en større sammenheng, slik at angrepet blir synlig." },
        { title: "Rask respons", text: "Avslutt aktive sesjoner, tilbakestill passord eller blokker brukertilgang." },
        { title: "Endringer i tilganger", text: "Oppdager mistenkelige endringer i tilganger og privilegier." },
      ],
    },
    plans: {
      heading: "Hva koster tilgangen?",
      note: "Krever Microsoft-tenant, Entra ID Plan 1 og Azure Event Hub (kostnad fra Microsoft kommer i tillegg). Teknikers oppfølging av varsler kommer som tillegg. Prisen kan variere med valutakurs.",
      items: [
        { name: "Per bruker", price: "14 kr", unit: "per bruker/mnd", items: ["Overvåking av identiteter", "Varsler ved kompromittering"] },
        { name: "Per firma", price: "200 kr", unit: "per firma/mnd", items: ["WithSecure Elements Identity Security", "Oppsett av spesialist"] },
      ],
    },
    faq: [
      { q: "Hva er ITDR?", a: "ITDR står for Identity Threat Detection and Response. Det er løsninger som oppdager trusler mot digitale identiteter og gjør det mulig å reagere raskt. WithSecure Elements Identity Security er en ITDR-løsning som overvåker kontoer i Microsoft Entra ID." },
      { q: "Er Identity Security et alternativ til MFA?", a: "Nei, Identity Security erstatter ikke MFA, EDR eller annen IT-sikkerhet. Den gir synlighet og respons mot identitetsbaserte angrep som endepunktsikkerhet alene ikke nødvendigvis ser. MFA er fortsatt viktig, og angripere kan i noen tilfeller omgå det. [Les mer i artikkelen om multifaktorautentisering.](/blogg-artikler/hva-er-multifaktorautentisering-mfa)" },
      { q: "Hva er Microsoft Entra ID?", a: "Entra ID er Microsofts løsning for å styre brukeres tilganger til Microsoft 365 og andre skytjenester. Identity Security kobles til Entra ID for å overvåke kontoer og kunne utføre responshandlinger." },
      { q: "Hva trenger jeg for å ta det i bruk?", a: "Du trenger en Microsoft-tenant og Azure Event Hub, som sender data til WithSecure. Kostnaden for Azure Event Hub kommer fra Microsoft og kommer i tillegg. En av våre spesialister gjør oppsettet på omtrent 30 minutter. Pris: 200 kr* per firma per måned + 14 kr per bruker per måned, pluss teknikers oppfølging av varsler. (*Kan variere avhengig av valuta)." },
    ],
    related: [
      { label: "Webinar: Stopp cyberangrep med identitetsbeskyttelse", href: "/webinarer-og-opptak/identitetsbeskyttelse" },
      { label: "Hva er MFA?", href: "/blogg-artikler/hva-er-multifaktorautentisering-mfa" },
    ],
    cta: contact("Skal vi se på identitetssikkerheten?", "Få veiledning av en IT-ekspert om hvordan dere beskytter ansatte mot identitetstyveri."),
    seo: {
      title: "Identitetssikkerhet (ITDR) for bedrifter",
      description: "Identitetssikkerhet for bedrifter med ITDR. Vi oppdager kompromitterte kontoer i Microsoft 365 og reagerer raskt.",
    },
  },

  /* ───────────────────────── KUNSTIG INTELLIGENS ───────────────────────── */
  {
    slug: "kunstig-intelligens",
    category: "kunstig-intelligens",
    kind: "category",
    title: "Kunstig intelligens – trygt i drift",
    menuTitle: "Kunstig intelligens",
    icon: "sparkle",
    eyebrow: "Kunstig intelligens",
    summary: "Copilot og generativ KI, konfigurert etter sikkerhetsprinsipper.",
    lead: "Vi implementerer Microsoft 365 Copilot trygt, rydder i lisenser og gir deg og de ansatte våre beste retningslinjer for KI – slik at teamet får gevinster fra dag én.",
    intro: [
      "For oss er det viktig å ivareta sikkerheten din. Derfor setter vi ikke bare opp lisenser: vi konfigurerer Copilot etter sikkerhetsprinsipper og gir deg anbefalte KI-retningslinjer for internt bruk.",
      "Jobber dere kreativt? Adobe Firefly er Adobes generative KI, trent på lisensiert innhold – trygt for kommersiell bruk.",
    ],
    highlights: [
      { label: "Copilot-implementering" },
      { label: "KI-retningslinjer" },
      { label: "Adobe Firefly" },
    ],
    features: {
      heading: "KI i arbeidshverdagen",
      items: [
        { title: "Skriving og innhold", text: "E-postutkast, rapporter, språkvask og raske PowerPoint-presentasjoner." },
        { title: "Møter og samarbeid", text: "Oppsummer e-poster, møtenotater og dokumenter på sekunder." },
        { title: "Data og analyse", text: "Hjelp til formler, pivottabeller, diagrammer og prognoser i Excel." },
        { title: "Søk og informasjon", text: "Søk på tvers av alle Microsoft 365-filer og e-poster." },
      ],
    },
    faq: [],
    related: [
      { label: "AI-sikkerhet i 2026", href: "/blogg-artikler/ai-sikkerhet-i-2026" },
      { label: "E-bok: Kom enkelt i gang med KI", href: "/eboker-og-guider/ki-nybegynner-guide" },
      { label: "Adobe Firefly", href: "/vi-leverer/skytjenester/adobe#adobe-firefly" },
    ],
    cta: contact("Mer avanserte KI-behov?", "La oss ta en prat om hvilke KI-tjenester som kan hjelpe virksomheten din best."),
    seo: {
      title: "Kunstig intelligens for bedrifter",
      description: "Trygg innføring av KI og Microsoft 365 Copilot for små og mellomstore bedrifter – med lisensråd, sikker konfigurasjon og KI-retningslinjer.",
    },
  },
  {
    slug: "microsoft-365-copilot",
    category: "kunstig-intelligens",
    kind: "service",
    title: "Microsoft 365 Copilot",
    menuTitle: "Microsoft 365 Copilot",
    icon: "copilot",
    eyebrow: "Din personlige KI-assistent",
    summary: "Lisensråd, sikker konfigurasjon og KI-retningslinjer.",
    lead: "Microsoft 365 Copilot er en KI-assistent innebygd i Word, Excel, PowerPoint, Outlook og Teams. Vi sørger for riktig lisens, sikker konfigurasjon og effektiv opplæring.",
    intro: [
      "Copilot gjør samarbeid enklere ved å hente innsikt fra Teams, Outlook og chat, slik at teamet alltid jobber i samme retning. Den kutter tidstyvene og gir mer tid til å skape.",
    ],
    highlights: [
      { label: "Riktig lisens" },
      { label: "Sikker konfigurasjon" },
      { label: "KI-retningslinjer" },
    ],
    features: {
      heading: "Hva kan du bruke Copilot til?",
      items: [
        { title: "Skriving og innhold", text: "Skriv e-postutkast og rapporter, få språkvask og lag raske PowerPoint-presentasjoner fra et tema eller et Word-dokument." },
        { title: "Møter og samarbeid", text: "Oppsummer e-poster og møtenotater, ta møtereferater og få utkast til svar direkte i Outlook, Teams og Word." },
        { title: "Data og analyse", text: "Få hjelp til formler, forklar data i tabeller og lag diagrammer og prognoser i Excel." },
        { title: "Søk og informasjon", text: "Søk på tvers av Microsoft 365-filer og e-poster, og finn siste versjon av et dokument." },
        { title: "Kreativitet", text: "Idémyldring, førsteutkast og forslag til tone og struktur – med få instruksjoner." },
      ],
    },
    plans: {
      heading: "Hva koster Copilot hos Garnes Data?",
      note: "Vi følger Microsofts offisielle listepris for Copilot Business-lisenser (per bruker/mnd, årlig betaling). Avtalekunder har egne timepriser for IT-rådgiver.",
      items: [
        { name: "Copilot: Oppstart", price: "241,08 kr", unit: "lisens + 1 time rådgiver (1 736 kr)", items: ["Lisens og oppsett", "Sikrere konfigurasjon", "Anbefalte KI-retningslinjer for internt bruk"] },
        { name: "Copilot: Personlig tilpasning", price: "241,08 kr", unit: "lisens + 1,5 time rådgiver (2 604 kr)", items: ["Alt i Oppstart", "Personlige innstillinger for hvordan Copilot svarer", "Sparer tid på e-post og samarbeid"] },
      ],
    },
    faq: [
      { q: "Hva koster Copilot?", a: "Vi følger Microsofts offisielle listepris (per bruker/mnd) med forbehold om årlig betaling. Implementering prises som pakke etter omfang, men vi beregner 1,5 time for IT-tekniker. Se gjerne Microsofts prisoversikt for Business‑varianten." },
      { q: "Kan alle bruke Copilot Business?", a: "Dersom tenant har E‑lisenser eller mer enn 300 brukere, må det brukes den opprinnelige (høyere prisede) varianten – ikke Business." },
      { q: "Må alle ansatte bestille Copilot-lisenser?", a: "Nei, vi starter med det dere opplever som behov og hjelper dere skalere ved ønske." },
      { q: "Hvordan ivaretar dere sikkerhet?", a: "Vi konfigurerer tilgang, følger beste praksis for Conditional Access, og rigger policy/kompetanse for trygg bruk. Vi oppdaterer også etter nye trusselbilder og kjente misbruksformer." },
    ],
    related: [
      { label: "E-bok: 5 nyttige tips i Copilot", href: "/eboker-og-guider/copilot5tips" },
      { label: "E-bok: Copilot bølge 2", href: "/eboker-og-guider/copilot-2" },
      { label: "Microsoft 365 Copilot i 2026", href: "/blogg-artikler/microsoft-copilot" },
    ],
    cta: contact("Få Copilot trygt i drift", "Våre IT-rådgivere kan Microsoft 365 i dybden. Snakk med Randula – sertifisert Microsoft 365- og Copilot-spesialist – eller en av kollegene hans."),
    seo: {
      title: "Microsoft 365 Copilot for bedrifter",
      description: "Få Copilot trygt i drift: Garnes Data hjelper deg med lisensråd, sikker konfigurasjon, KI-retningslinjer og opplæring.",
    },
  },

  /* ───────────────────────── ANDRE TJENESTER ───────────────────────── */
  {
    slug: "andre-tjenester",
    category: "andre-tjenester",
    kind: "category",
    title: "Andre tjenester – alt på ett sted",
    menuTitle: "Andre tjenester",
    icon: "grid",
    eyebrow: "Andre tjenester",
    summary: "Apple, bedriftstelefoni og nettverk.",
    lead: "Proaktiv overvåking, oppdateringer og brukerstøtte for PC, Mac og hybride arbeidsplasser – i tillegg til nettverk og bedriftstelefoni. Samle det hos én partner, med ett nummer og én faktura.",
    highlights: [
      { label: "Apple og Mac for bedrifter" },
      { label: "Nettverk og Wi-Fi" },
      { label: "Bedriftstelefoni" },
    ],
    faq: [],
    related: [{ label: "IT-utstyr i webshop", href: "https://webshop.garnesdata.no/" }],
    cta: contact("Samle IT-en hos én partner", "Fortell oss hva dere trenger, så finner vi løsningen som passer."),
    seo: {
      title: "Andre IT-tjenester – Apple, telefoni og nettverk",
      description: "Apple for bedrifter, bedriftstelefoni og nettverksrådgivning fra Garnes Data – samlet hos én IT-partner.",
    },
  },
  {
    slug: "apple",
    category: "andre-tjenester",
    kind: "service",
    title: "Apple for bedrifter",
    menuTitle: "Apple",
    icon: "device",
    eyebrow: "Mac, iPhone og iPad",
    summary: "Innkjøp, oppsett, MDM og support for Apple-enheter.",
    lead: "Mac, iPhone og iPad er sterke arbeidsverktøy for bedrifter som trenger ytelse, mobilitet og brukervennlighet. Vi hjelper deg å velge riktige produkter og sørger for trygg administrasjon og support.",
    intro: [
      "Når du kjøper Apple-produkter gjennom Garnes Data, får du mer enn en MacBook, iPhone eller iPad. Du får en IT-partner som hjelper deg å velge riktig modell, sette opp enhetene trygt og sørge for at de fungerer godt i arbeidshverdagen.",
    ],
    highlights: [
      { label: "Apple Business Manager" },
      { label: "MDM" },
      { label: "AppleCare" },
    ],
    features: {
      heading: "Vi hjelper med hele livsløpet",
      items: [
        { title: "Behov og riktig modell", text: "Vi kartlegger behovet og hjelper deg å velge riktig Mac, iPhone eller iPad til hver rolle." },
        { title: "Oppsett og klargjøring", text: "Nye enheter klargjøres for ansatte med sikkerhetsinnstillinger, tilgangsstyring og app-distribusjon." },
        { title: "Apple Business Manager og MDM", text: "Kontroll på brukere, enheter og apper – med ryddige rutiner for onboarding og offboarding." },
        { title: "Support og utskifting", text: "Support ved spørsmål eller problemer, utskifting ved behov og råd om gjenbruk, innbytte eller avhending." },
      ],
    },
    faq: [
      { q: "Kan vi kjøpe Mac, iPhone og iPad gjennom Garnes Data?", a: "1 Ja. Garnes Data hjelper bedrifter med kjøp, oppsett og administrasjon av Mac, iPhone og iPad. Vi kan også hjelpe med Apple Business Manager, MDM, sikkerhet, onboarding, brukeroppsett og support. Vi tilpasser Apple-løsninger til ulike roller og behov, enten dere skal kjøpe MacBook til ansatte, sette opp iPhone i bedrift eller administrere mange Apple-enheter samlet." },
      { q: "Kan Garnes Data hjelpe med administrasjon av Apple-enheter?", a: "3 Ja. Garnes Data hjelper bedrifter med administrasjon av Mac, iPhone og iPad gjennom Apple Business Manager og MDM-løsninger. Vi bistår med rutiner for oppsett, sikkerhet, onboarding, offboarding, appstyring, oppdateringer og rullering av Apple-enheter slik at IT-hverdagen blir enklere og mer oversiktlig." },
      { q: "Hva er Apple Business Manager?", a: "4 Apple Business Manager er en løsning fra Apple som gjør det enklere for bedrifter å administrere Mac, iPhone og iPad. Med Apple Business Manager kan bedriften automatisk registrere nye enheter, administrere brukere, distribuere apper og koble Apple-enheter til en MDM-løsning. Dette gir bedre kontroll, sikkerhet og enklere administrasjon av Apple-produkter i bedriften." },
      { q: "Hva er MDM for Apple-enheter?", a: "5 MDM står for Mobile Device Management og brukes til å administrere Apple-enheter i bedrifter. En MDM-løsning gjør det mulig å sette opp sikkerhetsregler, installere apper, administrere brukere og konfigurere Mac, iPhone og iPad sentralt. MDM brukes ofte sammen med Apple Business Manager for å gjøre administrasjon av Apple-enheter mer effektiv og sikker." },
      { q: "Kan Apple-produkter brukes sammen med Microsoft 365?", a: "7 Ja. Mac, iPhone og iPad fungerer godt sammen med Microsoft 365, Teams, Outlook, OneDrive, SharePoint og andre vanlige jobbverktøy. Mange bedrifter kombinerer Apple-enheter med Microsoft-miljøer for å få en fleksibel og moderne arbeidsplass. Garnes Data kan hjelpe med oppsett og integrasjon mellom Apple og Microsoft 365. [Les mer om Microsoft 365 her.](/vi-leverer/skytjenester/microsoft-365)" },
      { q: "Kan Mac brukes i bedrifter som ellers bruker Windows?", a: "11 Ja. Mange bedrifter bruker Mac sammen med Windows-PC-er og Microsoft 365. Mac fungerer godt med Teams, Outlook, OneDrive, Adobe, nettbaserte systemer og mange vanlige bedriftsapplikasjoner. Garnes Data kan hjelpe med integrasjon mellom Mac og eksisterende IT-miljø." },
    ],
    related: [
      { label: "Apple-nyheter 2026", href: "/blogg-artikler/apple-lansering" },
      { label: "iOS 26 og sikkerhet", href: "/blogg-artikler/ios26" },
    ],
    cta: contact("Kom i gang med Apple", "Fortell oss hvor mange ansatte og hvilke roller dere har, så foreslår vi riktig utstyr og oppsett."),
    seo: {
      title: "Apple for bedrifter – Mac, iPhone og iPad",
      description: "Kjøp og administrer Apple-produkter for bedriften gjennom Garnes Data. Vi hjelper med Mac, iPhone, iPad, rådgivning, oppsett og MDM.",
    },
  },
  {
    slug: "bedriftstelefoni",
    category: "andre-tjenester",
    kind: "service",
    title: "Bedriftstelefoni",
    menuTitle: "Bedriftstelefoni",
    icon: "phone",
    eyebrow: "Garnes bedriftstelefoni",
    summary: "5G, automatisk sentralbord og mobilsikkerhet.",
    lead: "Bedriftsnett er et automatisk sentralbord du styrer fra PC eller mobil. Med Garnes bedriftstelefoni får du dekning, stabilitet og enklere kundekontakt – tilpasset deres behov.",
    intro: [
      "Arbeidshverdagen er blitt mer digital. Vi setter opp løsningen etter virksomhetens behov, slik at de ansatte raskt læres opp og tar den i bruk.",
      "Prisene tilpasses behovene og størrelsen på virksomheten – du betaler kun for det du faktisk trenger.",
    ],
    highlights: [
      { label: "5G" },
      { label: "Sentralbord fra PC og mobil" },
      { label: "SMS-plattform" },
    ],
    features: {
      heading: "Hvorfor Garnes bedriftstelefoni?",
      items: [
        { title: "Samle all IT på ett sted", text: "Telefoni og IT hos samme partner gjør driften enklere og mer oversiktlig." },
        { title: "SMB-spesialisering", text: "Vi har jobbet med SMB-er i over 30 år og vet at fleksibilitet, pålitelighet og enkelhet er avgjørende." },
        { title: "Mobiltelefon og data", text: "Kjøp mobiltelefoner til de ansatte og velg faste datapakker – betal kun for dataen du trenger." },
        { title: "Vi vokser med dere", text: "Legg til brukere, oppgrader funksjonalitet eller integrer nye tjenester når behovet endrer seg." },
        { title: "Mobilvakt", text: "Varsler om skadelige apper og beskytter mot ransomware, phishing og bots på mobilen." },
        { title: "Trygg surf", text: "Blokkerer skadelige nettsider med avansert DNS-filter – uten installasjon." },
      ],
    },
    faq: [
      { q: "Sentralbord", a: "Min Profil - Telefoninnstillinger Min Profil - Telefoninnstillinger Min Profil - Tilgjengelighet Min Profil - Tilgjengelighet Min Profil Min Profil Kom i gang med Sentralbord Kom i gang med Sentralbord" },
      { q: "Administrator", a: "Kom i gang med administrasjon Kom i gang med administrasjon Talemeldinger og lydfiler Talemeldinger og lydfiler Visuell Admin Visuell Admin SLA-monitorering SLA-monitorering VIP-lister VIP-lister Redigere brukere Redigere brukere Roller Roller Køer Køer Åpningstider Åpningstider Avansert tastevalg Avansert tastevalg Integrasjoner Integrasjoner" },
      { q: "Statistikk", a: "Agentrapport Agentrapport Dashboard Dashboard Kørapport Kørapport Samtalelogg Samtalelogg Utgående samtalelogg Utgående samtalelogg Samtaletags Samtaletags Statistikkmåling Statistikkmåling Faste Rapportutsendelser og eksport av data Faste Rapportutsendelser og eksport av data Wallboards Wallboards" },
      { q: "Mobilapp", a: "Admin-funksjoner i mobilapp Admin-funksjoner i mobilapp Nummeroppslag Nummeroppslag Viderekobling fra mobilappen Viderekobling fra mobilappen Sett over samtaler Sett over samtaler Tilgjengelighet Tilgjengelighet One Number One Number Kom i gang med Bedriftsnett mobilapp Kom i gang med Bedriftsnett mobilapp" },
    ],
    quote: {
      quote: "Ny telefoniløsning har vært en sømløs overgang for vår del, og synes det er fint å få samlet alt hos én leverandør.",
      name: "Lars Steen Neerbye",
      org: "Stabæk Fotball",
    },
    related: [{ label: "Sponsor og samarbeid", href: "/aktuelt/sponsor-og-samarbeid" }],
    cta: contact("Kontakt oss om bedriftstelefoni", "Ta kontakt for en uforpliktende prat. Sammen finner vi den beste teleløsningen for virksomheten din."),
    seo: {
      title: "Bedriftstelefoni for SMB",
      description: "Smarte løsninger for bedriftstelefoni: 5G, automatisk sentralbord, SMS-plattform og mobilsikkerhet fra Garnes Data.",
    },
  },
  {
    slug: "kontakt-nettverksradgivning",
    category: "andre-tjenester",
    kind: "service",
    title: "Nettverk og Wi-Fi",
    menuTitle: "Kontakt- og nettverksrådgivning",
    icon: "wifi",
    eyebrow: "Nettverksrådgivning",
    summary: "Raskere, sterkere og tryggere wifi.",
    lead: "Slik sparer du penger og får raskere wifi – samtidig. Med et oppgradert nettverk tar du et av de viktigste stegene for virksomheten: rask, solid og sikker wifi av høy kvalitet.",
    intro: [
      "Glem å skru ruteren av og på hver dag. Få rådgivningen du trenger for å få raskere, sterkere og tryggere wifi.",
      "Ryenberget skole slet med treg wifi og dårlig dekning. Da det var tid for en oppgradering, var vi raskt på saken.",
    ],
    highlights: [
      { value: "30", label: "min gratis rådgivning for nye kunder" },
      { label: "650 kr for 30 min for eksisterende kunder" },
    ],
    features: {
      heading: "3 fordeler med oppgradert nettverk",
      items: [
        { title: "Hurtigere wifi", text: "Vi vil alle ha den raskeste og stødigste wifien vi kan få. Går wifien unna, går arbeidet ditt også fortere unna." },
        { title: "Lavere kostnader", text: "Utstyret oppdaterer og vedlikeholder seg selv, og du oppgraderes til en løsning uten lisensavgift. Mindre støtte betyr mindre utgifter." },
        { title: "Styrket IT-sikkerhet", text: "Når du oppgraderer, får du inkludert zero trust-nettverkstilgang for brukere." },
      ],
    },
    faq: [],
    quote: {
      quote: "Vi opplever at vi er i trygge hender med dyktige folk.",
      name: "Ole Johannes Meling Skartveit",
      org: "Ryenberget skole",
      href: "/blogg-artikler/ryenberget-skole",
    },
    related: [
      { label: "Fiber eller nettverkskabel?", href: "/blogg-artikler/forskjell-fiber-nettverkskabel" },
      { label: "Kundehistorie: Ryenberget skole", href: "/blogg-artikler/ryenberget-skole" },
    ],
    cta: contact("Få 30 min rådgivning om nettverket", "Snakk med en IT-spesialist om hvordan dere får raskere og tryggere wifi.", "Book nettverksrådgivning"),
    seo: {
      title: "Nettverk og wifi for bedrifter",
      description: "Få 30 minutters gratis rådgivning med en IT-spesialist om nettverket ditt. Raskere, sterkere og tryggere wifi for bedriften.",
    },
  },
];

/* ───────────────────────── helpers ───────────────────────── */

export const categoryOf = (key: CategoryKey) => categories.find((c) => c.key === key)!;

export const categoryEntry = (key: CategoryKey) =>
  services.find((s) => s.kind === "category" && s.category === key)!;

export const childrenOf = (key: CategoryKey) =>
  services.filter((s) => s.kind === "service" && s.category === key);

export const servicePath = (s: Pick<ServiceEntry, "kind" | "category" | "slug">) =>
  s.kind === "category" ? `/vi-leverer/${s.category}` : `/vi-leverer/${s.category}/${s.slug}`;

export const findCategoryEntry = (slug: string) =>
  services.find((s) => s.kind === "category" && s.slug === slug);

export const findService = (category: string, slug: string) =>
  services.find((s) => s.kind === "service" && s.category === category && s.slug === slug);
