// Tjenesteavtaler – tekst fra garnesdata.no/tjenesteavtaler

export type PlanKey = "grunnleggende" | "fleksibel" | "fastpriset";

export const plans: {
  key: PlanKey;
  name: string;
  tagline: string;
  items: string[];
  details: string[];
  color: string;
}[] = [
  {
    key: "grunnleggende",
    name: "Grunnleggende",
    tagline: "For deg som ønsker å bruke oss etter behov, men samtidig ønsker en fast IT-partner.",
    items: ["Backup", "Små supportsaker", "Større implementeringer", "Endepunktbeskyttelse med antivirus til ansatte"],
    details: [
      "Ideell for virksomheter som søker pålitelig brukerstøtte og vedlikehold på forespørsel. Kunden blir dokumentert hos Garnes Data og får høyere prioritet ved henvendelser enn kunder uten avtale, og en rabattert timepris.",
      "Avtalen sikrer Garnes Datas sikkerhetsstandard for nettverk, klienter og backup av e-postløsning, men omfatter ikke overvåking eller proaktive tiltak. Kunden tar selv ansvar for drift og vedlikehold, som backup og oppdateringer.",
    ],
    color: "#4C8DFF",
  },
  {
    key: "fleksibel",
    name: "Fleksibel",
    tagline: "For deg som ønsker en IT-partner som proaktivt administrerer og sikkerhetsovervåker IT-systemet.",
    items: [
      "Backup",
      "Overvåking og vedlikehold av IT-systemer og nettverk",
      "Proaktiv minimering av risiko for ytelsesproblemer og nedetid",
      "2 dedikerte konsulenter til redusert timepris",
      "Årlig IT-statusmøte med gjennomgang av infrastrukturen",
    ],
    details: [
      "Passer for virksomheter som ønsker en IT-partner som tar proaktivt ansvar for IT-infrastrukturen. Vi implementerer overvåking av IT-systemer, inkludert arbeidsstasjoner, og jobber proaktivt for å minimere risiko for ytelsesproblemer, driftsforstyrrelser og sikkerhetsbrudd.",
      "Vedlikehold og brukerstøtte faktureres etter medgått tid. Avtalen inkluderer dedikert personell fra Garnes Data og vår laveste timepris.",
    ],
    color: "#7A5CFF",
  },
  {
    key: "fastpriset",
    name: "Fastpriset",
    tagline: "Fastprisavtale for deg som ønsker full forutsigbarhet på IT-kostnadene.",
    items: [
      "Backup",
      "Samme tjenestenivå som Fleksibel",
      "Brukerstøtte, systemvedlikehold og garantihåndtering inkludert",
      "Dynamisk månedspris etter faktisk administrerte enheter",
    ],
    details: [
      "Samme nivå som Fleksibel, men inkluderer vedlikehold, brukerstøtte og garantihåndtering av IT-systemet slik det er definert i oppstartprosjektet.",
      "IT-systemet oppgraderes i et oppstartprosjekt for å tilfredsstille dagens krav til ytelse og sikkerhet, og driftes deretter med konfigurasjonen dere har definert sammen med oss.",
    ],
    color: "#F68520",
  },
];

/** Prioriteringer brukeren kan sortere etter – rekkefølgen viser best match først. */
export const priorities: { key: string; label: string; order: PlanKey[]; why: Record<PlanKey, string> }[] = [
  {
    key: "behov",
    label: "Bruke IT-hjelp etter behov",
    order: ["grunnleggende", "fleksibel", "fastpriset"],
    why: {
      grunnleggende: "Fast IT-partner og rabattert timepris – du betaler når du bruker oss.",
      fleksibel: "Proaktiv drift, men support faktureres fortsatt etter medgått tid.",
      fastpriset: "Alt inkludert – mest aktuelt når dere vil slippe timer helt.",
    },
  },
  {
    key: "proaktiv",
    label: "Proaktiv overvåking",
    order: ["fleksibel", "fastpriset", "grunnleggende"],
    why: {
      fleksibel: "Overvåking, vedlikehold og 2 dedikerte konsulenter til laveste timepris.",
      fastpriset: "Samme proaktive nivå – med brukerstøtte inkludert.",
      grunnleggende: "Omfatter ikke overvåking eller proaktive tiltak.",
    },
  },
  {
    key: "forutsigbar",
    label: "Forutsigbare kostnader",
    order: ["fastpriset", "fleksibel", "grunnleggende"],
    why: {
      fastpriset: "Fast, dynamisk månedspris med support og vedlikehold inkludert.",
      fleksibel: "Fast grunnbeløp, men support faktureres etter medgått tid.",
      grunnleggende: "Fast grunnbeløp – timer faktureres når dere trenger hjelp.",
    },
  },
];

export const comparison: { label: string; values: Record<PlanKey, string | boolean> }[] = [
  { label: "Fast IT-partner og backup", values: { grunnleggende: true, fleksibel: true, fastpriset: true } },
  { label: "Overvåking og proaktive tiltak", values: { grunnleggende: false, fleksibel: true, fastpriset: true } },
  { label: "Dedikerte konsulenter", values: { grunnleggende: false, fleksibel: "2 dedikerte", fastpriset: "Som Fleksibel" } },
  { label: "Årlig IT-statusmøte", values: { grunnleggende: false, fleksibel: true, fastpriset: "Som Fleksibel" } },
  { label: "Brukerstøtte og vedlikehold", values: { grunnleggende: "Rabattert timepris", fleksibel: "Laveste timepris", fastpriset: "Inkludert" } },
  { label: "Garantihåndtering", values: { grunnleggende: false, fleksibel: false, fastpriset: true } },
  { label: "Oppstartprosjekt", values: { grunnleggende: false, fleksibel: false, fastpriset: true } },
  { label: "Maks 4 timer før vi starter på saken", values: { grunnleggende: false, fleksibel: false, fastpriset: true } },
  { label: "Prismodell", values: { grunnleggende: "Grunnbeløp + per enhet", fleksibel: "Grunnbeløp + per enhet", fastpriset: "Dynamisk månedspris" } },
  { label: "Avtaleperiode", values: { grunnleggende: "1 år · 3 mnd oppsigelse", fleksibel: "1 år · 3 mnd oppsigelse", fastpriset: "1 år · 3 mnd oppsigelse" } },
];
