import type { CSSProperties, ElementType } from "react";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** forsinkelse før første ord (ms) */
  delay?: number;
  /** ord som skal fremheves i merkefarge */
  highlight?: string[];
};

/** Overskrift som toner inn ord for ord med blur (8px → 0), 40 ms stagger. Ren CSS – maler før hydrering. */
export function BlurHeading({ text, as: Tag = "h1", className = "", delay = 0, highlight = [] }: Props) {
  const words = text.split(" ");
  return (
    <Tag className={className}>
      {words.map((w, i) => (
        <span key={i}>
          <span
            className={`blur-word ${highlight.includes(w.replace(/[.,:!?]/g, "")) ? "text-brand-deep" : ""}`}
            style={{ "--i": i, "--d": `${delay}ms` } as CSSProperties}
          >
            {w}
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
