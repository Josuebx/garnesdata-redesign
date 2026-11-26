import type { ReactNode } from "react";
import { SlideIn } from "./SlideIn";

/** Liten etikett over overskrifter – glir inn med spring. */
export function Eyebrow({ children, color = "var(--color-brand)", className = "" }: { children: ReactNode; color?: string; className?: string }) {
  return (
    <SlideIn className={className}>
      <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[0.78rem] font-semibold tracking-[0.04em] text-ink uppercase shadow-[0_1px_2px_rgb(21_23_26/0.06)]">
        <span className="h-2 w-2 rounded-full" style={{ background: color }} />
        {children}
      </span>
    </SlideIn>
  );
}
