// Sjekkliste IT-sikkerhet. Kategoriene er de samme som i Garnes Datas sjekkliste;
// punktene er formulert ut fra rådene på garnesdata.no (sikkerhetskopiering, passord, EDR, e-post m.m.).

export type CheckItem = { id: string; text: string; tip: string; href?: string };
export type CheckGroup = { id: string; title: string; icon: "backup" | "shield" | "sparkle" | "key" | "endpoint" | "mail" | "wifi" | "people" | "identity"; items: CheckItem[] };

export const checklist: CheckGroup[] = [
  {
    id: "backup",
    title: "Backup",
    icon: "backup",
    items: [
      { id: "b1", text: "Vi har automatisk, daglig backup av filer, e-post og Teams.", tip: "Skulle uhellet være ute, er ingenting tapt for godt.", href: "/vi-leverer/it-sikkerhet/sikkerhetskopiering" },
      { id: "b2", text: "Microsoft 365 / Google Workspace har egen backup – ikke bare papirkurven.", tip: "Standard skyverktøy tømmer papirkurven etter 30 dager og beskytter ikke mot løsepengevirus.", href: "/vi-leverer/it-sikkerhet/sikkerhetskopiering" },
      { id: "b3", text: "Backupen ligger flere steder, også utenfor vår egen infrastruktur.", tip: "Vi følger 4-2-2-regelen: minst 4 kopier, 2 lagringssteder, 2 utenfor egen infrastruktur." },
      { id: "b4", text: "Vi vet at vi faktisk kan gjenopprette data – og hvor raskt.", tip: "En backup du ikke kan hente frem, er ingen plan B." },
    ],
  },
  {
    id: "trepunkt",
    title: "3-punktsikkerhet",
    icon: "shield",
    items: [
      { id: "t1", text: "Backup og gjenoppretting er på plass.", tip: "Det første forsvarsverket når noe går galt." },
      { id: "t2", text: "Passord og flerfaktorautentisering er på plass.", tip: "MFA stopper de fleste forsøk med stjålne passord.", href: "/blogg-artikler/hva-er-multifaktorautentisering-mfa" },
      { id: "t3", text: "Endepunktsikring og oppdateringer er på plass.", tip: "EDR oppdager og stopper angrep før de sprer seg.", href: "/vi-leverer/it-sikkerhet/edr" },
    ],
  },
  {
    id: "ki",
    title: "KI-sikkerhet",
    icon: "sparkle",
    items: [
      { id: "k1", text: "Vi har retningslinjer for hvordan ansatte bruker KI-verktøy.", tip: "Vi gir deg anbefalte KI-retningslinjer når vi setter opp Copilot.", href: "/vi-leverer/kunstig-intelligens/microsoft-365-copilot" },
      { id: "k2", text: "Ansatte vet hvilke data som ikke skal limes inn i KI-tjenester.", tip: "Les hvordan du unngår at ansatte lekker bedriftsdata.", href: "/blogg-artikler/ai-sikkerhet-i-2026" },
      { id: "k3", text: "KI-verktøyene våre er konfigurert med riktige tilganger.", tip: "Copilot ser det brukeren har tilgang til – rydd i tilgangene først." },
    ],
  },
  {
    id: "passord",
    title: "Passordsikkerhet",
    icon: "key",
    items: [
      { id: "p1", text: "Vi bruker en felles passordbehandler – ikke nettleseren, regneark eller chat.", tip: "Et kryptert passordhvelv er langt tryggere enn alternativene.", href: "/vi-leverer/it-sikkerhet/passordbehandler" },
      { id: "p2", text: "Alle har unike, lange passord for hver tjeneste.", tip: "En innebygd passordgenerator gjør det enkelt." },
      { id: "p3", text: "Tilganger stenges umiddelbart når noen slutter.", tip: "Med en administrert løsning fjernes tilgangen med ett klikk." },
    ],
  },
  {
    id: "oppdatering",
    title: "Oppdatering av programvare",
    icon: "endpoint",
    items: [
      { id: "o1", text: "Operativsystem og programmer oppdateres automatisk.", tip: "Utdatert programvare har kjente sikkerhetshull." },
      { id: "o2", text: "Vi har oversikt over alle PC-er, mobiler og nettbrett i bruk.", tip: "Alle endepunkter kan være inngangsporter for angripere." },
      { id: "o3", text: "Gamle systemer som ikke lenger får oppdateringer er byttet ut eller isolert.", tip: "Vi vurderer hva som kan beholdes og hva som bør oppgraderes." },
    ],
  },
  {
    id: "epost",
    title: "E-post- og domenesikkerhet",
    icon: "mail",
    items: [
      { id: "e1", text: "E-post filtreres for spam, phishing og skadelig innhold.", tip: "E-posten skal være en trygg kanal – ikke en inngangsport.", href: "/vi-leverer/it-sikkerhet/epost-sikkerhet" },
      { id: "e2", text: "Domenet vårt er beskyttet mot forfalskning (SPF, DKIM og DMARC).", tip: "Hindrer at noen sender falske e-poster i ditt navn." },
      { id: "e3", text: "Vi har rutiner for å verifisere betalings- og kontoendringer.", tip: "Business Email Compromise utnytter tidspress og tillit." },
    ],
  },
  {
    id: "nettverk",
    title: "Nettverksikkerhet",
    icon: "wifi",
    items: [
      { id: "n1", text: "Gjester bruker et eget nett, adskilt fra bedriftens nettverk.", tip: "Begrenser hva en ukjent enhet kan nå." },
      { id: "n2", text: "Nettverksutstyret er oppdatert og administrert.", tip: "Moderne utstyr oppdaterer og vedlikeholder seg selv.", href: "/vi-leverer/andre-tjenester/kontakt-nettverksradgivning" },
      { id: "n3", text: "Hjemmekontor kobler seg trygt til bedriftens data.", tip: "Zero trust-tilgang gir økt sikkerhet for alle brukere." },
    ],
  },
  {
    id: "opplaering",
    title: "Sikkerhetsopplæring for ansatte",
    icon: "people",
    items: [
      { id: "s1", text: "Ansatte vet hvordan de kjenner igjen phishing.", tip: "Lær de 7 røde flaggene i e-boken vår.", href: "/eboker-og-guider/phishingangrep" },
      { id: "s2", text: "Alle vet hvem de skal varsle hvis noe virker galt.", tip: "Rask varsling begrenser skaden." },
      { id: "s3", text: "Vi snakker jevnlig om sikkerhet på arbeidsplassen.", tip: "Mennesket er ikke det svakeste leddet – med riktig kultur.", href: "/blogg-artikler/sikkerhetskultur-pa-arbeidsplassen" },
    ],
  },
  {
    id: "tilgang",
    title: "Tilgangsstyring",
    icon: "identity",
    items: [
      { id: "a1", text: "Kun de som trenger det, har administratortilgang.", tip: "Hvem skal egentlig ha admintilgang? Start der." },
      { id: "a2", text: "Mistenkelige innlogginger varsles og følges opp.", tip: "Identitetssikkerhet oppdager kompromitterte kontoer i Microsoft 365.", href: "/vi-leverer/it-sikkerhet/identitetssikkerhet" },
      { id: "a3", text: "Fildeling og tilganger i Teams og SharePoint er ryddige.", tip: "Uten struktur blir deling raskt usikker." },
    ],
  },
];
