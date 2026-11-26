import { glyphs, type GlyphName } from "./glyphs";

const sizes = { sm: 36, md: 48, lg: 64, xl: 84 } as const;

type Props = {
  name: GlyphName;
  color: string;
  size?: keyof typeof sizes;
  className?: string;
  /** Hover-effekt på eget element (når ikonet ikke ligger i en Cell) */
  standalone?: boolean;
};

/** Kube-ikon: glyph i en squircle med 14 % tint og solid aksentpunkt. */
export function Kube({ name, color, size = "md", className = "", standalone }: Props) {
  const g = glyphs[name];
  const px = sizes[size];
  const [cx, cy, r = 1.6] = g.dot;
  return (
    <span
      aria-hidden="true"
      className={`${standalone ? "group/kube " : ""}inline-grid shrink-0 place-items-center ${className}`}
      style={{ width: px, height: px }}
    >
      <span
        className="kube col-start-1 row-start-1 h-full w-full"
        style={{ background: `color-mix(in srgb, ${color} 14%, white)` }}
      />
      <svg
        viewBox="0 0 24 24"
        width={px * 0.54}
        height={px * 0.54}
        fill="none"
        stroke="#15171A"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="kube-glyph col-start-1 row-start-1"
      >
        {g.body}
        <circle cx={cx} cy={cy} r={r} fill={color} stroke="none" />
      </svg>
    </span>
  );
}
