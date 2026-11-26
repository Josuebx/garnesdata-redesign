import type { CSSProperties, ReactNode } from "react";

/** Langsom, uendelig karusell (CSS). Pauser ved hover og står stille ved redusert bevegelse. */
export function Marquee({ children, duration = 60, className = "", reverse }: { children: ReactNode[]; duration?: number; className?: string; reverse?: boolean }) {
  return (
    <div
      className={`marquee relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] ${className}`}
      style={{ "--dur": `${duration}s` } as CSSProperties}
    >
      <div className="marquee-track flex w-max items-center motion-reduce:flex-wrap" style={reverse ? { animationDirection: "reverse" } : undefined}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center motion-reduce:hidden" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
