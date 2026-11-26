import Image from "next/image";
import { Cell } from "@/components/ui/Cell";
import { Download, Play } from "@/components/ui/icons";
import type { Article } from "@/content/resources";

/** Rutenett for webinarer og ebøker. */
export function ResourceGrid({ items, base, kind, color }: { items: Article[]; base: string; kind: "webinar" | "ebok"; color: string }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((it, i) => (
        <li key={it.slug} className={i === 0 ? "sm:col-span-2 lg:col-span-2" : ""}>
          <Cell href={`${base}/${it.slug}`} accent={color} className="flex h-full flex-col" aria-label={it.title}>
            <div className={`relative overflow-hidden bg-canvas ${i === 0 ? "aspect-[16/8]" : "aspect-[16/10]"}`}>
              <Image src={it.image} alt="" fill sizes="(min-width:1024px) 600px, 100vw" className="object-cover transition-transform duration-700 group-hover/cell:scale-[1.04]" priority={i < 2} />
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold backdrop-blur">
                {kind === "webinar" ? <Play size={13} /> : <Download size={13} />}
                {kind === "webinar" ? "Webinaropptak" : "Gratis e-bok"}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-6 pr-16">
              <h2 className={`leading-snug ${i === 0 ? "text-[1.6rem]" : "text-[1.15rem]"}`}>{it.title.replace(/^(WEBINAROPPTAK|E-BOK|EBOK):\s*/i, "")}</h2>
              <p className="mt-2 line-clamp-3 text-[0.94rem] text-ink-soft">{it.description}</p>
            </div>
          </Cell>
        </li>
      ))}
    </ul>
  );
}
