import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { HubHero } from "@/components/fagstoff/HubHero";
import { Cell } from "@/components/ui/Cell";
import { Kube } from "@/components/kube/Kube";
import { SlideIn } from "@/components/ui/SlideIn";
import { fagstoff } from "@/content/site";
import { posts, webinars, ebooks, formatDate } from "@/content/resources";

export const metadata: Metadata = {
  title: "Fagstoff – blogg, webinarer, ebøker og sjekklister",
  description: "Nyhetsbrev, sjekkliste for IT-sikkerhet, IT-bloggen, webinaropptak, e-bøker og sponsorater fra Garnes Data – samlet på ett sted.",
  alternates: { canonical: "/fagstoff" },
};

const colors: Record<string, string> = {
  nyhetsbrev: "#F68520",
  sjekkliste: "#FF6B4A",
  blogg: "#7A5CFF",
  webinarer: "#4C8DFF",
  eboker: "#1FAE7A",
  sponsor: "#FFB020",
};
const order = ["blogg", "nyhetsbrev", "sjekkliste", "webinarer", "eboker", "sponsor"];
const spans: Record<string, string> = {
  blogg: "lg:col-span-8 lg:row-span-2",
  sjekkliste: "lg:col-span-4",
  nyhetsbrev: "lg:col-span-4",
  webinarer: "lg:col-span-4",
  eboker: "lg:col-span-4",
  sponsor: "lg:col-span-4",
};

export default function Fagstoff() {
  const counts: Record<string, string> = {
    blogg: `${posts.length} artikler`,
    webinarer: `${webinars.length} opptak`,
    eboker: `${ebooks.length} e-bøker`,
    sjekkliste: "9 områder",
  };
  return (
    <div className="mx-auto max-w-[1320px] px-3 pt-5 pb-20 sm:px-5">
      <HubHero
        crumbs={[{ label: "Fagstoff", href: "/fagstoff" }]}
        eyebrow="Fagstoff"
        title="Kunnskap fra folk som brenner for IT"
        lead="Alt vi deler – fra nyhetsbrev og sjekklister til fagartikler, webinaropptak og e-bøker – samlet på ett sted."
        icon="ebook"
        color="#F68520"
      />
      <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
        {order.map((slug) => fagstoff.find((x) => x.slug === slug)!).filter(Boolean).map((f) => (
          <Cell key={f.slug} href={f.href} accent={colors[f.slug]} className={`flex flex-col p-7 ${spans[f.slug]} ${f.slug === "blogg" ? "md:col-span-2" : ""}`} aria-label={f.title}>
            <Kube name={f.icon} color={colors[f.slug]} size={f.slug === "blogg" ? "lg" : "md"} />
            <h2 className={`mt-5 leading-tight ${f.slug === "blogg" ? "text-[2rem]" : "text-[1.4rem]"}`}>{f.title}</h2>
            <p className="mt-2 max-w-[44ch] text-[0.96rem] text-ink-soft">{f.text}</p>
            {counts[f.slug] && (
              <p className="mt-4 text-sm font-semibold">
                <SlideIn>
                  <span className="rounded-full px-3 py-1" style={{ background: `color-mix(in srgb, ${colors[f.slug]} 14%, white)` }}>{counts[f.slug]}</span>
                </SlideIn>
              </p>
            )}
            {f.slug === "blogg" && (
              <ul className="mt-auto grid gap-3 pt-8 sm:grid-cols-3">
                {posts.slice(0, 3).map((p) => (
                  <li key={p.slug} className="overflow-hidden rounded-[18px] bg-canvas">
                    <div className="relative aspect-[4/3]">
                      <Image src={p.image} alt="" fill sizes="(min-width:1024px) 260px, 90vw" className="object-cover" />
                    </div>
                    <p className="p-3 text-[0.88rem] leading-snug font-semibold">
                      <span className="block text-xs font-medium text-ink-mute">{formatDate(p.date)}</span>
                      {p.title}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </Cell>
        ))}
        <Cell className="flex flex-col justify-between gap-6 p-7 sm:flex-row sm:items-center md:col-span-2 lg:col-span-12" style={{ background: "#15171A" }}>
          <p className="max-w-[48ch] font-display text-[1.5rem] leading-tight font-semibold text-white">Leter du etter noe spesifikt? Rådgiverne våre svarer gjerne.</p>
          <Button href="/kontakt-oss">Kontakt oss</Button>
        </Cell>
      </div>
    </div>
  );
}
