import type { Metadata } from "next";
import { HubHero } from "@/components/fagstoff/HubHero";
import { Cell } from "@/components/ui/Cell";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: "Sponsorat og samarbeid",
  description: "Garnes Data støtter idrett, kultur og gode formål gjennom sponsorater og samarbeid – Stabæk Fotball, Oslo Arkitektforening og Vålerenga Ishockey.",
  alternates: { canonical: "/aktuelt/sponsor-og-samarbeid" },
};

const partners = [
  {
    name: "Stabæk Fotball",
    color: "#4C8DFF",
    href: "https://www.stabak.no/",
    text: "En tradisjonsrik klubb med sterkt engasjement for både topp og bredde, og et miljø som samler mennesker på tvers av alder og bakgrunn. I tillegg har vi en telefoniavtale med klubben, som gir et nært og praktisk samarbeid i hverdagen.",
    quote: "Ny telefoniløsning har vært en sømløs overgang for vår del, og synes det er fint å få samlet alt hos én leverandør. Dere var superbehjelpelig i overgangen med god støtte av Kai. I løpet av en halv dag var alle over i den nye løsningen.",
    who: "Lars Steen Neerbye",
    role: "Salgs- og partneransvarlig i Stabæk Fotball",
  },
  {
    name: "Oslo Arkitektforening",
    color: "#7A5CFF",
    href: "https://www.arkitektforbundet.no/oaf/",
    text: "Siden 2017 har vi vært stolte samarbeidspartnere med OAF – lokalforeningen av Norske Arkitekters Landsforbund og en sentral faglig ressurs for arkitekter gjennom møter, arrangementer og digitale flater.",
    quote: "Det kjennes trygt å ha noen med på laget som faktisk er eksperter på IT og sikkerhet for arkitekter.",
    who: "Karsten Lunde",
    role: "Styreleder i Oslo Arkitektforening",
  },
  {
    name: "Vålerenga Ishockey",
    color: "#FF6B4A",
    href: "https://www.vif-hockey.no/",
    text: "Samarbeidspartner og sponsor i over et tiår. VIF Hockey står for verdier vi kjenner oss igjen i, særlig engasjementet for inkludering gjennom prosjektet Klubben for alle, sammen med Mobbeombudet, Ung Norge og Oslo Pride.",
    quote: "Vi er veldig fornøyd med å ha Garnes Data på laget i så mange år. De har vært en trofast samarbeidspartner som vi setter utrolig stor pris på, som sørger for at kontoret vårt går rundt og er sikret.",
    who: "Glenn Jensen og Daniel Østbye",
    role: "Markedssjef og kommersiell leder i Vålerenga Ishockey",
  },
];

export default function Sponsor() {
  return (
    <div className="mx-auto max-w-[1320px] px-3 pt-5 pb-20 sm:px-5">
      <HubHero
        crumbs={[{ label: "Fagstoff", href: "/fagstoff" }, { label: "Sponsor og samarbeid", href: "/aktuelt/sponsor-og-samarbeid" }]}
        eyebrow="Sponsorat og samarbeid"
        title="Vi gir tilbake der mennesker møtes og skaper noe sammen"
        lead="I mange år har vi engasjert oss som sponsor og samarbeidspartner innen idrett og kultur. For oss handler samarbeid om mer enn logoer og synlighet – det handler om trygghet, muligheter og gode opplevelser for mennesker."
        icon="sponsor"
        color="#FFB020"
      />
      <div className="mt-4 grid gap-4 lg:grid-cols-12">
        {partners.map((p, i) => (
          <Cell key={p.name} as="article" className={`flex flex-col p-7 sm:p-9 ${i === 0 ? "lg:col-span-7" : i === 1 ? "lg:col-span-5" : "lg:col-span-12"}`}>
            <div className="flex items-center justify-between gap-4">
              <h2 className="flex items-center gap-3 text-[1.6rem] leading-tight">
                <span className="h-3 w-3 rounded-full" style={{ background: p.color }} />
                {p.name}
              </h2>
              <a href={p.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-medium text-ink-soft hover:text-ink">
                Besøk <ArrowUpRight size={14} />
              </a>
            </div>
            <p className="mt-3 max-w-[70ch] text-[0.98rem] leading-relaxed text-ink-soft">{p.text}</p>
            <blockquote className="mt-6 rounded-[20px] p-5 font-display text-[1.15rem] leading-snug font-semibold" style={{ background: `color-mix(in srgb, ${p.color} 9%, white)` }}>
              “{p.quote}”
              <footer className="mt-3 font-sans text-sm font-normal text-ink-mute">
                <span className="font-semibold text-ink">{p.who}</span> · {p.role}
              </footer>
            </blockquote>
          </Cell>
        ))}
        <Cell className="flex flex-col p-7 sm:p-9 lg:col-span-7" style={{ background: "color-mix(in srgb, var(--color-cat-other) 14%, white)" }}>
          <h2 className="text-[1.6rem] leading-tight">Julegave fra Garnes Data</h2>
          <p className="mt-3 max-w-[64ch] text-[0.98rem] leading-relaxed text-ink-soft">
            De årene vi kan, gir vi en julegave til et veldedig formål som de ansatte stemmer frem. Tidligere har gaven gått til Sykehusklovnene, Årets varmeste julebord arrangert av Kirkens Bymisjon og Alternativ jul på Sentralen.
          </p>
        </Cell>
        <Cell className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-5" style={{ background: "#15171A" }}>
          <p className="font-display text-[1.4rem] leading-tight font-semibold text-white">Ønsker du å snakke med oss om sponsorat, samarbeid eller julegave?</p>
          <div className="pt-6">
            <Button href="mailto:marketing@garnesdata.no" icon="mail">Kontakt markedssjef Karin</Button>
          </div>
        </Cell>
      </div>
    </div>
  );
}
