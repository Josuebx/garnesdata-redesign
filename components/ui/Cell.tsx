"use client";
import Link from "next/link";
import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import { ArrowUpRight } from "./icons";

type Props = {
  children: ReactNode;
  href?: string;
  className?: string;
  style?: CSSProperties;
  /** Farge på hjørnepilen ved hover */
  accent?: string;
  /** Skjul hjørnepilen selv om cellen er en lenke */
  noArrow?: boolean;
  tilt?: boolean;
  as?: "div" | "section" | "article" | "li" | "aside";
  "aria-label"?: string;
  id?: string;
};

const MAX = 6;

/** Bento-celle: 3D-tilt (maks 6°) som følger musen, mykt lys og roterende hjørnepil på lenker. */
export function Cell({ children, href, className = "", style, accent, noArrow, tilt = true, as = "div", id, ...rest }: Props) {
  const ref = useRef<HTMLElement | null>(null);

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (!tilt || e.pointerType !== "mouse") return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${((px - 0.5) * 2 * MAX).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-(py - 0.5) * 2 * MAX).toFixed(2)}deg`);
    el.style.setProperty("--gx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--gy", `${(py * 100).toFixed(1)}%`);
    el.dataset.tilting = "true";
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.dataset.tilting = "false";
  };

  const cls = `cell group/cell block overflow-hidden ${className}`;
  const content = (
    <>
      {children}
      {href && !noArrow && (
        <span
          className="cell-arrow absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-canvas text-ink group-hover/cell:text-ink"
          style={accent ? ({ "--accent": accent } as CSSProperties) : undefined}
          aria-hidden="true"
        >
          <ArrowUpRight size={18} />
        </span>
      )}
      <span className="cell-glare" aria-hidden="true" />
    </>
  );

  if (href) {
    const external = /^https?:/.test(href);
    const common = {
      ref: (n: HTMLAnchorElement | null) => {
        ref.current = n;
      },
      className: cls,
      style,
      onPointerMove: onMove,
      onPointerLeave: onLeave,
      id,
      "aria-label": rest["aria-label"],
    };
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" {...common}>
        {content}
      </a>
    ) : (
      <Link href={href} {...common}>
        {content}
      </Link>
    );
  }
  const Tag = as;
  return (
    <Tag
      ref={(n: HTMLElement | null) => {
        ref.current = n;
      }}
      className={cls}
      style={style}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      id={id}
      aria-label={rest["aria-label"]}
    >
      {content}
    </Tag>
  );
}
