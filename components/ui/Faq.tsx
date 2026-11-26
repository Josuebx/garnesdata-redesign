"use client";
import { AnimatePresence, m } from "framer-motion";
import { useId, useState } from "react";
import { RichText } from "./RichText";
import { Plus } from "./icons";

/** Spørsmål og svar med høyde-animasjon (spring). */
export function Faq({ items, compact }: { items: { q: string; a: string }[]; compact?: boolean }) {
  const [open, setOpen] = useState<number | null>(compact ? null : 0);
  const id = useId();
  return (
    <div className={`not-prose divide-y divide-line ${compact ? "my-6 rounded-[22px] bg-canvas px-5" : ""}`}>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <h3 className="m-0">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left font-display text-[1.08rem] font-semibold leading-snug text-ink"
              >
                {it.q}
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-[background,transform] duration-500 [transition-timing-function:var(--ease-spring)] ${isOpen ? "rotate-45 bg-brand" : "bg-canvas"} ${compact ? "bg-white" : ""}`}
                >
                  <Plus size={16} />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  id={`${id}-${i}`}
                  role="region"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 300, damping: 32 }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[62ch] pb-6 text-[0.98rem] leading-relaxed text-ink-soft [&_a]:underline [&_a]:decoration-brand [&_a]:decoration-2 [&_a]:underline-offset-2">
                    <RichText text={it.a} />
                  </p>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
