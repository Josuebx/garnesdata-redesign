"use client";
import { AnimatePresence, LayoutGroup, m } from "framer-motion";
import { useState } from "react";
import { plans, priorities, comparison, type PlanKey } from "@/content/agreements";
import { Button } from "@/components/ui/Button";
import { Check, Close, Plus } from "@/components/ui/icons";

const spring = { type: "spring", stiffness: 380, damping: 34 } as const;

/** Sammenligning av tjenesteavtaler: sorter etter prioritet (layout-animasjon) eller se tabell. */
export function PlanComparator() {
  const [view, setView] = useState<"kort" | "tabell">("kort");
  const [prio, setPrio] = useState(priorities[2].key);
  const [open, setOpen] = useState<PlanKey | null>(null);
  const p = priorities.find((x) => x.key === prio)!;
  const ordered = p.order.map((k) => plans.find((x) => x.key === k)!);

  return (
    <LayoutGroup>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Visning" className="inline-flex w-fit rounded-full bg-white p-1 shadow-[var(--shadow-cell)]">
          {(["kort", "tabell"] as const).map((v) => (
            <button key={v} role="tab" aria-selected={view === v} onClick={() => setView(v)} className="relative h-10 rounded-full px-5 text-sm font-semibold">
              {view === v && <m.span layoutId="view-pill" className="absolute inset-0 rounded-full bg-ink" transition={spring} />}
              <span className={`relative ${view === v ? "text-white" : "text-ink-soft"}`}>{v === "kort" ? "Avtalene" : "Sammenlign alt"}</span>
            </button>
          ))}
        </div>
        <AnimatePresence initial={false}>
          {view === "kort" && (
            <m.div layout initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-sm font-medium text-ink-mute">Hva er viktigst for dere?</span>
              {priorities.map((x) => (
                <button
                  key={x.key}
                  onClick={() => setPrio(x.key)}
                  aria-pressed={prio === x.key}
                  className="relative h-10 rounded-full px-4 text-sm font-medium"
                >
                  {prio === x.key ? (
                    <m.span layoutId="prio-pill" className="absolute inset-0 rounded-full bg-brand" transition={spring} />
                  ) : (
                    <span className="absolute inset-0 rounded-full bg-white" />
                  )}
                  <span className="relative">{x.label}</span>
                </button>
              ))}
            </m.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence mode="popLayout" initial={false}>
        {view === "kort" ? (
          <m.div key="kort" layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-6 grid gap-4 lg:grid-cols-3">
            {ordered.map((pl, i) => (
              <m.article
                key={pl.key}
                layout
                transition={spring}
                className={`relative flex flex-col rounded-[28px] bg-white p-7 shadow-[var(--shadow-cell)] ${i === 0 ? "ring-2 ring-brand" : ""}`}
              >
                <div className="flex items-center justify-between">
                  <m.span layout="position" className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase" style={{ background: `color-mix(in srgb, ${pl.color} 15%, white)` }}>
                    <span className="h-2 w-2 rounded-full" style={{ background: pl.color }} />
                    IT-tjenesteavtale
                  </m.span>
                  <AnimatePresence>
                    {i === 0 && (
                      <m.span initial={{ opacity: 0, y: "100%" }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: "-100%" }} transition={spring} className="rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white">
                        Best match
                      </m.span>
                    )}
                  </AnimatePresence>
                </div>
                <m.h3 layout="position" className="mt-5 text-[2rem] leading-none">{pl.name}</m.h3>
                <m.p layout="position" className="mt-3 text-[0.98rem] text-ink-soft">{pl.tagline}</m.p>
                <AnimatePresence mode="wait" initial={false}>
                  <m.p key={prio} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={spring} className="mt-4 rounded-2xl bg-canvas px-4 py-3 text-[0.9rem] font-medium">
                    {p.why[pl.key]}
                  </m.p>
                </AnimatePresence>
                <m.ul layout="position" className="mt-5 space-y-2.5">
                  {pl.items.map((it) => (
                    <li key={it} className="flex gap-2.5 text-[0.95rem]">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full" style={{ background: `color-mix(in srgb, ${pl.color} 22%, white)` }}>
                        <Check size={12} />
                      </span>
                      {it}
                    </li>
                  ))}
                </m.ul>
                <m.div layout="position" className="mt-auto pt-6">
                  <button
                    type="button"
                    onClick={() => setOpen(open === pl.key ? null : pl.key)}
                    aria-expanded={open === pl.key}
                    className="flex w-full items-center justify-between rounded-2xl bg-canvas px-4 py-3 text-left text-sm font-semibold"
                  >
                    Les mer om {pl.name}
                    <Plus size={16} className={`transition-transform duration-500 [transition-timing-function:var(--ease-spring)] ${open === pl.key ? "rotate-45" : ""}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {open === pl.key && (
                      <m.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={spring} className="overflow-hidden">
                        <div className="space-y-3 px-1 pt-4 text-[0.92rem] leading-relaxed text-ink-soft">
                          {pl.details.map((d) => <p key={d}>{d}</p>)}
                          <p>Prisen består av et fast grunnbeløp og et beløp per enhet som justeres månedlig. Avtalen gjelder i ett år, med tre måneders oppsigelse fra månedsslutt.</p>
                        </div>
                      </m.div>
                    )}
                  </AnimatePresence>
                  <div className="mt-4">
                    <Button href={`/kontakt-oss?avtale=${pl.key}`} variant={i === 0 ? "brand" : "outline"} className="w-full justify-between">
                      Velg {pl.name}
                    </Button>
                  </div>
                </m.div>
              </m.article>
            ))}
          </m.div>
        ) : (
          <m.div key="tabell" layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-6 overflow-x-auto rounded-[28px] bg-white p-2 shadow-[var(--shadow-cell)] sm:p-4">
            <table className="w-full min-w-[640px] border-collapse text-left text-[0.95rem]">
              <caption className="sr-only">Sammenligning av IT-tjenesteavtaler</caption>
              <thead>
                <tr>
                  <th className="p-4 text-sm font-semibold text-ink-mute">Hva er med</th>
                  {plans.map((pl) => (
                    <th key={pl.key} className="p-4 font-display text-lg font-semibold">
                      <span className="mr-2 inline-block h-2.5 w-2.5 rounded-full" style={{ background: pl.color }} />
                      {pl.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, r) => (
                  <m.tr key={row.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: r * 0.03 }} className="border-t border-line">
                    <th scope="row" className="p-4 font-medium">{row.label}</th>
                    {plans.map((pl) => {
                      const v = row.values[pl.key];
                      return (
                        <td key={pl.key} className="p-4 text-ink-soft">
                          {v === true ? (
                            <span className="inline-grid h-7 w-7 place-items-center rounded-full bg-cat-drift/15 text-ink" aria-label="Inkludert"><Check size={14} /></span>
                          ) : v === false ? (
                            <span className="inline-grid h-7 w-7 place-items-center rounded-full bg-canvas text-ink-mute" aria-label="Ikke inkludert"><Close size={13} /></span>
                          ) : (
                            v
                          )}
                        </td>
                      );
                    })}
                  </m.tr>
                ))}
              </tbody>
            </table>
          </m.div>
        )}
      </AnimatePresence>
    </LayoutGroup>
  );
}
