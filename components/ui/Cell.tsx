import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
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

/**
 * Bento-celle: 3D-tilt (maks 6°) som følger musen, mykt lys og roterende hjørnepil på lenker.
 * Server-komponent – selve tilt-effekten styres av én delt lytter i <TiltLayer />, så cellene ikke trenger hydrering.
 */
export function Cell({ children, href, className = "", style, accent, noArrow, tilt = true, as = "div", id, ...rest }: Props) {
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
      className: cls,
      style,
      "data-tilt": tilt ? "" : undefined,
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
      className={cls}
      style={style}
      data-tilt={tilt ? "" : undefined}
      id={id}
      aria-label={rest["aria-label"]}
    >
      {content}
    </Tag>
  );
}
