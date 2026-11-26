import Image from "next/image";
import Link from "next/link";
import { BlurHeading } from "@/components/ui/BlurHeading";
import { Button } from "@/components/ui/Button";
import { Cell } from "@/components/ui/Cell";
import { Counter, SlideIn } from "@/components/ui/SlideIn";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Marquee } from "@/components/ui/Marquee";
import { OpenStatus } from "@/components/ui/OpenStatus";
import { NewsletterForm } from "@/components/ui/NewsletterForm";
import { Kube } from "@/components/kube/Kube";
import { Phone, Mail, ArrowRight } from "@/components/ui/icons";
import { categories, categoryEntry, childrenOf, servicePath, type CategoryKey } from "@/content/services";
import { site, partners, clients, testimonials, people, architectTools } from "@/content/site";
import { posts, formatDate } from "@/content/resources";

export default function Home() {
  const cat = (k: CategoryKey) => categories.find((c) => c.key === k)!;
  const latest = posts.slice(0, 3);
  const team = people.filter((p) => ["kai-stensby", "tobias-ostlie", "randula-pilanawithana", "frank-leiss", "karin-iannetta"].includes(p.slug));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Garnes Data AS",
    url: site.url,
    logo: `${site.url}/brand/garnes-data-logo.svg`,
    slogan: site.tagline,
    email: site.email,
    telephone: site.phone,
    address: site.offices.slice(0, 2).map((o) => ({ "@type": "PostalAddress", streetAddress: o.address.split(",")[0], addressLocality: o.city, addressCountry: "NO" })),
    sameAs: site.social.map((s) => s.href),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="mx-auto max-w-[1320px] px-3 pt-5 pb-20 sm:px-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-6 lg:grid-cols-12">
          {/* ── Hero ── */}
          <Cell tilt={false} as="section" aria-label="Introduksjon" className="relative p-7 sm:p-10 md:col-span-6 lg:col-span-8 lg:row-span-2 lg:p-12">
            <div className="flex h-full flex-col">
              <Eyebrow>{site.tagline}</Eyebrow>
              <BlurHeading
                text="Din proaktive IT-konsulent for en trygg og effektiv arbeidsdag."
                className="mt-6 max-w-[15ch] text-[2.6rem] leading-[1.02] sm:text-[3.6rem] lg:text-[4.4rem]"
                highlight={["proaktive"]}
              />
              <p className="mt-6 max-w-[46ch] text-[1.08rem] leading-relaxed text-ink-soft">
                I snart 40 år har vi styrket 2500 små og mellomstore virksomheter med solid IT. Hos oss får du et solid digitalt forsvar, sikre systemer, fleksibilitet for teamet og nyttig IT-support.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/tjenesteavtaler" size="lg">Se våre avtaler</Button>
                <Button href="/kontakt-oss" variant="outline" size="lg">Book en demo</Button>
              </div>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-10">
                {categories.map((c, i) => (
                  <SlideIn key={c.key} delay={0.35 + i * 0.05}>
                    <Link href={servicePath(categoryEntry(c.key))} className="group/kube inline-flex items-center gap-2 rounded-full bg-canvas py-1 pr-4 pl-1 text-sm font-medium transition-colors hover:bg-white hover:shadow-[var(--shadow-cell)]">
                      <Kube name={c.icon} color={c.color} size="sm" />
                      {c.title}
                    </Link>
                  </SlideIn>
                ))}
              </div>
            </div>
          </Cell>

          {/* ── Trenger du hjelp nå? ── */}
          <Cell as="section" aria-label="Trenger du hjelp nå?" className="flex flex-col p-7 md:col-span-3 lg:col-span-4" style={{ background: "color-mix(in srgb, var(--color-brand) 16%, white)" }}>
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-[1.6rem] leading-tight">Trenger du hjelp nå?</h2>
              <Kube name="clock" color="#F68520" size="md" />
            </div>
            <div className="mt-4"><OpenStatus /></div>
            <p className="mt-4 text-[0.95rem] text-ink-soft">
              Support <strong className="font-semibold text-ink">{site.hours.toLowerCase()}</strong>. Henvendelser utenom åpningstid besvares så raskt vi kan.
            </p>
            <div className="mt-5 grid gap-2">
              <a href={site.phoneHref} className="flex h-12 items-center gap-3 rounded-2xl bg-white px-4 font-medium transition-transform hover:translate-x-0.5">
                <Phone size={18} /> {site.phone}
              </a>
              <a href={`mailto:${site.email}`} className="flex h-12 items-center gap-3 rounded-2xl bg-white px-4 font-medium transition-transform hover:translate-x-0.5">
                <Mail size={18} /> {site.email}
              </a>
            </div>
            <div className="mt-auto flex flex-wrap gap-2 pt-5">
              <Button href={site.links.remote} variant="dark" className="!h-11">Start fjernhjelp</Button>
              <Button href="/it-support" variant="light" className="!h-11">Support</Button>
            </div>
          </Cell>

          {/* ── Eid av de ansatte ── */}
          <Cell href="/om-oss" accent="var(--color-brand)" className="flex flex-col p-7 md:col-span-3 lg:col-span-4" aria-label="Eid av de ansatte – om oss">
            <p className="text-sm font-semibold text-ink-mute">Eid av de ansatte</p>
            <p className="mt-3 font-display text-[4.2rem] leading-none font-semibold tracking-tight">
              <Counter value={100} suffix=" %" />
            </p>
            <p className="mt-3 max-w-[28ch] text-[0.98rem] text-ink-soft">Medarbeidereid. De som hjelper deg, eier selskapet.</p>
            <div className="mt-auto flex items-center pt-6">
              {team.map((p, i) => (
                <SlideIn key={p.slug} delay={0.1 + i * 0.06} className="-ml-3 first:ml-0">
                  <Image src={`/team/${p.slug}.jpg`} alt={p.name} width={52} height={52} className="h-[52px] w-[52px] rounded-full object-cover ring-4 ring-white" />
                </SlideIn>
              ))}
              <span className="ml-3 text-sm font-medium text-ink-soft">Møt teamet</span>
            </div>
          </Cell>

          {/* ── Kategorier ── */}
          <CategoryCell k="it-sikkerhet" className="md:col-span-6 lg:col-span-5 lg:row-span-2" big />
          <CategoryCell k="skytjenester" className="md:col-span-6 lg:col-span-7" />
          <CategoryCell k="it-tjenester" className="md:col-span-3 lg:col-span-4" />
          <CategoryCell k="it-radgivning" className="md:col-span-3 lg:col-span-3" />
          <CategoryCell k="kunstig-intelligens" className="md:col-span-3 lg:col-span-4" />
          <CategoryCell k="andre-tjenester" className="md:col-span-3 lg:col-span-4" />

          {/* ── Tall ── */}
          <Cell as="section" aria-label="Garnes Data i tall" className="grid grid-cols-2 gap-x-4 gap-y-6 p-7 md:col-span-6 lg:col-span-4">
            <Stat value={40} suffix=" år" label="snart – som IT-partner for små og mellomstore bedrifter" />
            <Stat value={2500} suffix="+" label="virksomheter hjulpet med IT" />
            <Stat value={4} suffix=" timer" label="maks før vi starter på saken med fastprisavtale" />
            <div>
              <p className="font-display text-[1.35rem] leading-tight font-semibold">Oslo · Trondheim · Island</p>
              <p className="mt-2 text-[0.85rem] leading-snug text-ink-mute">Én del av Garnes Gruppen</p>
            </div>
          </Cell>

          {/* ── Kunder og partnere ── */}
          <Cell as="section" tilt={false} aria-label="Kunder og partnere" className="py-8 md:col-span-6 lg:col-span-12">
            <div className="flex flex-wrap items-end justify-between gap-4 px-7 sm:px-9">
              <div>
                <p className="text-sm font-semibold text-ink-mute">Kunder og partnere</p>
                <h2 className="mt-1 text-[1.7rem] leading-tight sm:text-[2rem]">Arkitekter, skoler, klinikker og kulturhus stoler på oss.</h2>
              </div>
              <Link href="/partnere" className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-ink">
                Våre partnere <ArrowRight size={15} />
              </Link>
            </div>
            <Marquee duration={70} className="mt-8">
              {partners.map((p) => (
                <div key={p.name} className="mx-7 flex h-14 w-[150px] items-center justify-center sm:mx-9">
                  <Image src={p.logo} alt={p.name} width={p.w} height={p.h} className="max-h-12 w-auto object-contain opacity-80 grayscale transition duration-300 hover:opacity-100 hover:grayscale-0" />
                </div>
              ))}
            </Marquee>
            <Marquee duration={90} reverse className="mt-5">
              {clients.map((c) => (
                <span key={c.name} className="mx-2 inline-flex h-12 items-center rounded-full bg-canvas px-5 font-display text-[1.05rem] font-semibold whitespace-nowrap text-ink/80">
                  {c.name}
                </span>
              ))}
            </Marquee>
          </Cell>

          {/* ── Kundesitat ── */}
          <Cell href={testimonials[1].href} className="flex flex-col p-7 sm:p-9 md:col-span-6 lg:col-span-7" accent="var(--color-cat-adv)" aria-label={`Kundehistorie: ${testimonials[1].org}`}>
            <p className="text-sm font-semibold text-ink-mute">Hva kundene sier</p>
            <blockquote className="mt-5 max-w-[30ch] font-display text-[1.7rem] leading-[1.2] font-semibold sm:text-[2.1rem]">
              “{testimonials[1].quote}”
            </blockquote>
            <p className="mt-auto pt-8 text-[0.95rem]">
              <span className="font-semibold">{testimonials[1].name}</span>
              <span className="text-ink-mute"> · {testimonials[1].org}</span>
            </p>
          </Cell>

          {/* ── IT for arkitekter ── */}
          <Cell href="/vi-leverer/it-radgivning/arkitektenes-it-partner" accent={cat("it-radgivning").color} className="flex flex-col p-7 md:col-span-6 lg:col-span-5" style={{ background: "color-mix(in srgb, var(--color-cat-adv) 9%, white)" }} aria-label="IT for arkitekter">
            <Kube name="architect" color={cat("it-radgivning").color} size="md" />
            <h2 className="mt-5 text-[1.6rem] leading-tight">Vi kjenner arkitektbransjen</h2>
            <p className="mt-2 max-w-[42ch] text-[0.98rem] text-ink-soft">
              Tunge BIM-modeller, parallelle prosjekter og harde frister. Vi har en sivilarkitekt på laget og er samarbeidspartner med Oslo Arkitektforening.
            </p>
            <div className="mt-auto flex flex-wrap gap-1.5 pt-6">
              {architectTools.map((t, i) => (
                <SlideIn key={t} delay={i * 0.04}>
                  <span className="rounded-full bg-white px-3 py-1.5 text-sm font-medium">{t}</span>
                </SlideIn>
              ))}
            </div>
          </Cell>

          {/* ── Siste fra bloggen ── */}
          <Cell as="section" tilt={false} aria-label="Siste fra IT-bloggen" className="p-7 sm:p-9 md:col-span-6 lg:col-span-8">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-ink-mute">IT-bloggen</p>
                <h2 className="mt-1 text-[1.7rem] leading-tight">Nyttige tips og nyheter</h2>
              </div>
              <Link href="/blogg-artikler" className="hidden items-center gap-1.5 text-sm font-medium text-ink-soft hover:text-ink sm:inline-flex">
                Gå til IT-bloggen <ArrowRight size={15} />
              </Link>
            </div>
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {latest.map((p) => (
                <li key={p.slug}>
                  <Link href={`/blogg-artikler/${p.slug}`} className="group/post block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-canvas">
                      <Image src={p.image} alt="" fill sizes="(min-width: 1024px) 260px, (min-width: 640px) 30vw, 90vw" className="object-cover transition-transform duration-700 [transition-timing-function:var(--ease-out-soft)] group-hover/post:scale-[1.04]" />
                    </div>
                    <p className="mt-3 text-xs font-semibold tracking-wide text-ink-mute uppercase">
                      {p.categories[0]} · {formatDate(p.date)}
                    </p>
                    <h3 className="mt-1 text-[1.02rem] leading-snug font-semibold group-hover/post:underline group-hover/post:decoration-brand group-hover/post:decoration-2 group-hover/post:underline-offset-4">
                      {p.title}
                    </h3>
                  </Link>
                </li>
              ))}
            </ul>
          </Cell>

          {/* ── Nyhetsbrev ── */}
          <Cell as="section" aria-label="Nyhetsbrev" className="flex flex-col bg-ink p-7 text-white md:col-span-6 lg:col-span-4" style={{ background: "#15171A" }}>
            <Kube name="newsletter" color="#F68520" size="md" />
            <h2 className="mt-5 text-[1.6rem] leading-tight text-white">Nyhetsbrev fra folk som brenner for IT</h2>
            <ul className="mt-4 space-y-2 text-[0.95rem] text-white/70">
              <li>· Nyheter om teknologi, KI, IT og datasikkerhet</li>
              <li>· Tips som gjør arbeidsdagen smartere</li>
              <li>· Invitasjoner til seminarer og webinarer</li>
            </ul>
            <NewsletterForm tone="dark" className="mt-auto pt-6" />
          </Cell>

          {/* ── Sjekkliste ── */}
          <Cell href="/sjekkliste-datasikkerhet" accent={cat("it-sikkerhet").color} className="flex flex-col p-7 md:col-span-6 lg:col-span-5" style={{ background: "color-mix(in srgb, var(--color-cat-sec) 10%, white)" }} aria-label="Sjekkliste for IT-sikkerhet">
            <Kube name="checklist" color={cat("it-sikkerhet").color} size="md" />
            <p className="mt-5 text-sm font-semibold text-ink-mute">Gratis sjekkliste</p>
            <h2 className="mt-1 text-[1.6rem] leading-tight">Er bedriftens data trygge mot dagens trusselbilde?</h2>
            <p className="mt-2 text-[0.98rem] text-ink-soft">Kryss av og se hva dere har på plass – fremgangen lagres i nettleseren din.</p>
          </Cell>

          {/* ── Kontorer ── */}
          <Cell as="section" aria-label="Kontorer" className="grid gap-4 p-7 sm:grid-cols-2 md:col-span-6 lg:col-span-7">
            {site.offices.slice(0, 2).map((o) => (
              <div key={o.city} className="rounded-[20px] bg-canvas p-5">
                <div className="flex items-center gap-3">
                  <Kube name="pin" color={o.city === "Oslo" ? "#F68520" : "#4C8DFF"} size="sm" standalone />
                  <p className="text-xs font-semibold tracking-wide text-ink-mute uppercase">{o.label}</p>
                </div>
                <p className="mt-4 font-display text-xl font-semibold">IT-support og rådgivning i {o.city}</p>
                <p className="mt-1 text-[0.95rem] text-ink-soft">{o.address}</p>
                <a href={o.map} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium underline decoration-brand decoration-2 underline-offset-4">
                  Finn veien <ArrowRight size={14} />
                </a>
              </div>
            ))}
          </Cell>
        </div>
      </div>
    </>
  );
}

function Stat({ value, prefix = "", suffix = "", label }: { value: number; prefix?: string; suffix?: string; label: string }) {
  return (
    <div>
      <p className="font-display text-[2.3rem] leading-none font-semibold tracking-tight">
        <Counter value={value} prefix={prefix} suffix={suffix} />
      </p>
      <p className="mt-2 text-[0.85rem] leading-snug text-ink-mute">
        <SlideIn delay={0.15}>{label}</SlideIn>
      </p>
    </div>
  );
}

function CategoryCell({ k, className = "", big }: { k: CategoryKey; className?: string; big?: boolean }) {
  const c = categories.find((x) => x.key === k)!;
  const entry = categoryEntry(k);
  const kids = childrenOf(k);
  return (
    <Cell href={servicePath(entry)} accent={c.color} className={`flex flex-col p-7 ${className}`} aria-label={c.title}>
      <Kube name={c.icon} color={c.color} size={big ? "lg" : "md"} />
      <h2 className={`mt-5 leading-tight ${big ? "text-[2rem]" : "text-[1.45rem]"}`}>{c.title}</h2>
      <p className="mt-2 max-w-[44ch] text-[0.96rem] text-ink-soft">{big ? entry.lead : c.blurb}</p>
      {kids.length > 0 && (
        <ul className={`mt-auto flex flex-wrap gap-1.5 pt-6 ${big ? "flex-col items-start" : ""}`}>
          {kids.map((s, i) => (
            <li key={s.slug}>
              <SlideIn delay={i * 0.05} from={big ? "left" : "bottom"}>
                <span className={`inline-flex items-center gap-2 rounded-full font-medium ${big ? "h-10 pr-4 pl-1.5 text-[0.95rem]" : "h-8 px-3 text-sm"}`} style={{ background: `color-mix(in srgb, ${c.color} 12%, white)` }}>
                  {big ? <Kube name={s.icon} color={c.color} size="sm" className="scale-[0.8]" /> : <span className="h-1.5 w-1.5 rounded-full" style={{ background: c.color }} />}
                  {s.menuTitle}
                </span>
              </SlideIn>
            </li>
          ))}
        </ul>
      )}
    </Cell>
  );
}
