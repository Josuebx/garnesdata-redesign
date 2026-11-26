"use client";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, m } from "framer-motion";
import { useMemo, useState } from "react";
import type { ArticleSummary } from "@/content/resources";
import { ArrowUpRight } from "@/components/ui/icons";

const spring = { type: "spring", stiffness: 380, damping: 34 } as const;
const months = ["jan.", "feb.", "mars", "apr.", "mai", "juni", "juli", "aug.", "sep.", "okt.", "nov.", "des."];
const fmt = (iso: string) => {
  const [y, mo, d] = iso.split("-").map(Number);
  return `${d}. ${months[mo - 1]} ${y}`;
};

const catColor: Record<string, string> = {
  "IT-sikkerhet": "#FF6B4A",
  Kundehistorie: "#7A5CFF",
  Microsoft: "#4C8DFF",
  KI: "#B8E62E",
  Adobe: "#FF6B4A",
  Apple: "#FFB020",
  "Tips & Triks": "#1FAE7A",
  Google: "#4C8DFF",
};

/** Bloggoversikt med filter-faner; kortene omorganiseres med layout-animasjon. */
export function BlogExplorer({ posts, categories, base = "/blogg-artikler" }: { posts: ArticleSummary[]; categories: string[]; base?: string }) {
  const [cat, setCat] = useState("Alle");
  const [q, setQ] = useState("");
  const tabs = ["Alle", ...categories];
  const list = useMemo(() => {
    const s = q.trim().toLowerCase();
    return posts.filter((p) => (cat === "Alle" || p.categories.includes(cat)) && (!s || p.title.toLowerCase().includes(s) || p.description.toLowerCase().includes(s)));
  }, [posts, cat, q]);

  return (
    <LayoutGroup>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Kategorier" className="-mx-3 flex gap-1.5 overflow-x-auto px-3 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0">
          {tabs.map((t) => (
            <button key={t} role="tab" aria-selected={cat === t} onClick={() => setCat(t)} className="relative h-10 shrink-0 rounded-full px-4 text-sm font-medium">
              {cat === t ? <m.span layoutId="blog-pill" className="absolute inset-0 rounded-full bg-ink" transition={spring} /> : <span className="absolute inset-0 rounded-full bg-white" />}
              <span className={`relative ${cat === t ? "text-white" : "text-ink-soft"}`}>{t}</span>
            </button>
          ))}
        </div>
        <label className="relative block lg:w-72">
          <span className="sr-only">Søk i artikler</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Søk i artikler …"
            className="h-11 w-full rounded-full bg-white px-5 text-[0.95rem] shadow-[var(--shadow-cell)] outline-none focus:ring-2 focus:ring-brand"
          />
        </label>
      </div>

      <m.ul layout className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p, i) => {
            const featured = i === 0 && cat === "Alle" && !q;
            const c = p.categories.find((x) => catColor[x]) ?? p.categories[0];
            return (
              <m.li
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={spring}
                className={featured ? "sm:col-span-2" : ""}
              >
                <Link href={`${base}/${p.slug}`} className="group/cell cell flex h-full flex-col overflow-hidden">
                  <div className={`relative overflow-hidden bg-canvas ${featured ? "aspect-[16/8]" : "aspect-[16/10]"}`}>
                    <Image src={p.image} alt="" fill sizes={featured ? "(min-width:1024px) 860px, 100vw" : "(min-width:1024px) 420px, (min-width:640px) 50vw, 100vw"} className="object-cover transition-transform duration-700 [transition-timing-function:var(--ease-out-soft)] group-hover/cell:scale-[1.04]" priority={i < 2} />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-ink-mute uppercase">
                      <span className="h-2 w-2 rounded-full" style={{ background: catColor[c] ?? "#F68520" }} />
                      {c} · {fmt(p.date)}
                    </p>
                    <h2 className={`mt-2 leading-snug ${featured ? "text-[1.6rem]" : "text-[1.15rem]"}`}>{p.title}</h2>
                    {featured && <p className="mt-2 line-clamp-2 text-ink-soft">{p.description}</p>}
                    <span className="cell-arrow mt-auto ml-auto grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-canvas">
                      <ArrowUpRight size={17} />
                    </span>
                  </div>
                </Link>
              </m.li>
            );
          })}
        </AnimatePresence>
      </m.ul>
      {list.length === 0 && <p className="mt-10 text-center text-ink-mute">Ingen artikler matcher søket.</p>}
    </LayoutGroup>
  );
}
