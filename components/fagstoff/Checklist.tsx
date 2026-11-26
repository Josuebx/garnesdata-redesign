"use client";
import Link from "next/link";
import { AnimatePresence, LayoutGroup, m } from "framer-motion";
import { useMemo, useState, useSyncExternalStore } from "react";
import { checklist } from "@/content/checklist";
import { Kube } from "@/components/kube/Kube";
import { Button } from "@/components/ui/Button";
import { ArrowUpRight, Check } from "@/components/ui/icons";

const KEY = "gd-sjekkliste-v1";
const spring = { type: "spring", stiffness: 420, damping: 32 } as const;
const total = checklist.reduce((n, g) => n + g.items.length, 0);

/* Lite lager over localStorage (med try/catch og minne-fallback) – lest via useSyncExternalStore. */
let memory = "{}";
const listeners = new Set<() => void>();
function read(): string {
  try {
    return window.localStorage.getItem(KEY) ?? memory;
  } catch {
    return memory;
  }
}
function write(v: Record<string, boolean>) {
  memory = JSON.stringify(v);
  try {
    window.localStorage.setItem(KEY, memory);
  } catch {
    /* lagring utilgjengelig (privat modus e.l.) – fortsetter i minnet */
  }
  listeners.forEach((l) => l());
}
function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => e.key === KEY && cb();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}
function parse(raw: string): Record<string, boolean> {
  try {
    const v = JSON.parse(raw);
    return v && typeof v === "object" ? v : {};
  } catch {
    return {};
  }
}

export function Checklist() {
  const raw = useSyncExternalStore(subscribe, read, () => "{}");
  const done = useMemo(() => parse(raw), [raw]);
  const [filter, setFilter] = useState<"alle" | "mangler">("alle");

  const count = useMemo(() => Object.values(done).filter(Boolean).length, [done]);
  const pct = Math.round((count / total) * 100);
  const toggle = (id: string) => write({ ...done, [id]: !done[id] });
  const level = pct >= 85 ? "Godt sikret" : pct >= 50 ? "På god vei" : pct > 0 ? "Sårbar" : "Ikke startet";

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      {/* Fremdrift */}
      <aside className="lg:col-span-4">
        <div className="sticky top-28 rounded-[28px] bg-white p-7 shadow-[var(--shadow-cell)]">
          <p className="text-sm font-semibold text-ink-mute">Din status</p>
          <div className="mt-5 flex items-center gap-5">
            <svg viewBox="0 0 120 120" className="h-28 w-28 -rotate-90" aria-hidden="true">
              <circle cx="60" cy="60" r="50" fill="none" stroke="var(--color-canvas)" strokeWidth="14" />
              <m.circle
                cx="60" cy="60" r="50" fill="none" stroke="var(--color-cat-sec)" strokeWidth="14" strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: Math.max(count / total, 0.0001) }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
              />
            </svg>
            <div>
              <p className="font-display text-[2.6rem] leading-none font-semibold tabular-nums" aria-live="polite">{pct} %</p>
              <AnimatePresence mode="wait">
                <m.p key={level} initial={{ y: 10, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -10, opacity: 0 }} transition={spring} className="mt-1 font-medium text-ink-soft">
                  {level}
                </m.p>
              </AnimatePresence>
              <p className="mt-1 text-sm text-ink-mute">{count} av {total} punkter</p>
            </div>
          </div>
          <ul className="mt-6 space-y-2">
            {checklist.map((g) => {
              const n = g.items.filter((i) => done[i.id]).length;
              return (
                <li key={g.id}>
                  <a href={`#${g.id}`} className="flex items-center gap-3 rounded-xl px-2 py-1.5 text-sm hover:bg-canvas">
                    <span className="flex-1 font-medium">{g.title}</span>
                    <span className="h-1.5 w-16 overflow-hidden rounded-full bg-canvas">
                      <m.span className="block h-full rounded-full bg-cat-sec" initial={false} animate={{ width: `${(n / g.items.length) * 100}%` }} transition={spring} />
                    </span>
                    <span className="w-8 text-right text-ink-mute tabular-nums">{n}/{g.items.length}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            <Button href="/kontakt-oss" variant="brand" className="!h-11">Få en sikkerhetsgjennomgang</Button>
            <button type="button" onClick={() => write({})} className="h-11 rounded-full px-4 text-sm font-medium text-ink-soft ring-1 ring-inset ring-ink/15 hover:text-ink">
              Nullstill
            </button>
          </div>
          <p className="mt-4 text-xs text-ink-mute">Svarene lagres bare i nettleseren din.</p>
        </div>
      </aside>

      {/* Punkter */}
      <div className="lg:col-span-8">
        <LayoutGroup>
          <div role="tablist" aria-label="Filter" className="mb-4 inline-flex rounded-full bg-white p-1 shadow-[var(--shadow-cell)]">
            {(["alle", "mangler"] as const).map((f) => (
              <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)} className="relative h-10 rounded-full px-5 text-sm font-semibold">
                {filter === f && <m.span layoutId="cl-pill" className="absolute inset-0 rounded-full bg-ink" transition={spring} />}
                <span className={`relative ${filter === f ? "text-white" : "text-ink-soft"}`}>{f === "alle" ? "Alle punkter" : "Vis det som mangler"}</span>
              </button>
            ))}
          </div>
          <m.div layout className="grid gap-4">
            <AnimatePresence initial={false}>
              {checklist.map((g) => {
                const items = filter === "mangler" ? g.items.filter((i) => !done[i.id]) : g.items;
                if (!items.length) return null;
                return (
                  <m.section key={g.id} id={g.id} layout initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.98 }} transition={spring} className="scroll-mt-28 rounded-[28px] bg-white p-6 shadow-[var(--shadow-cell)] sm:p-7">
                    <m.div layout="position" className="flex items-center gap-4">
                      <Kube name={g.icon} color="#FF6B4A" size="md" standalone />
                      <h2 className="text-[1.35rem] leading-tight">{g.title}</h2>
                    </m.div>
                    <ul className="mt-5 grid gap-2">
                      <AnimatePresence initial={false}>
                        {items.map((it) => {
                          const on = !!done[it.id];
                          return (
                            <m.li key={it.id} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={spring}>
                              <label className={`flex cursor-pointer items-start gap-4 rounded-2xl p-4 transition-colors ${on ? "bg-[color-mix(in_srgb,var(--color-cat-drift)_10%,white)]" : "bg-canvas hover:bg-[#f1efea]"}`}>
                                <input type="checkbox" checked={on} onChange={() => toggle(it.id)} className="peer sr-only" />
                                <m.span
                                  className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-[9px] ring-2 peer-focus-visible:ring-brand-deep ${on ? "bg-cat-drift text-white ring-cat-drift" : "bg-white ring-ink/15"}`}
                                  animate={{ scale: on ? [1, 0.82, 1.08, 1] : 1 }}
                                  transition={{ duration: 0.45 }}
                                  aria-hidden="true"
                                >
                                  {on && <Check size={15} />}
                                </m.span>
                                <span className="flex-1">
                                  <span className={`block font-medium ${on ? "text-ink-soft line-through decoration-ink/30" : ""}`}>{it.text}</span>
                                  <span className="mt-1 block text-sm text-ink-mute">
                                    {it.tip}
                                    {it.href && (
                                      <>
                                        {" "}
                                        <Link href={it.href} className="inline-flex items-center gap-0.5 font-medium text-ink underline decoration-brand decoration-2 underline-offset-2" onClick={(e) => e.stopPropagation()}>
                                          Les mer <ArrowUpRight size={12} />
                                        </Link>
                                      </>
                                    )}
                                  </span>
                                </span>
                              </label>
                            </m.li>
                          );
                        })}
                      </AnimatePresence>
                    </ul>
                  </m.section>
                );
              })}
            </AnimatePresence>
            {filter === "mangler" && count === total && (
              <m.p layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-[28px] bg-white p-8 text-center font-display text-xl font-semibold shadow-[var(--shadow-cell)]">
                Alt er krysset av – sterkt jobbet!
              </m.p>
            )}
          </m.div>
        </LayoutGroup>
      </div>
    </div>
  );
}
