/** Små UI-ikoner (piler, lukk osv.) i samme strekstil som Kube. */
type P = { className?: string; size?: number };
const base = (size = 18) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});
export const ArrowRight = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const ArrowUpRight = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M7 17 17 7M8 7h9v9" /></svg>
);
export const ArrowDown = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M12 5v14M6 13l6 6 6-6" /></svg>
);
export const Plus = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M12 5v14M5 12h14" /></svg>
);
export const Close = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const Menu = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M4 8h16M4 16h16" /></svg>
);
export const Check = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
);
export const Chevron = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="m6 9 6 6 6-6" /></svg>
);
export const Phone = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M6.6 4h2.6l1.4 3.6-1.8 1.2a9.5 9.5 0 0 0 6.4 6.4l1.2-1.8 3.6 1.4v2.6A2 2 0 0 1 17.8 19 14 14 0 0 1 5 6.2 2 2 0 0 1 6.6 4Z" /></svg>
);
export const Mail = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><rect x="3.5" y="5.5" width="17" height="13" rx="2.5" /><path d="m4 7 8 6 8-6" /></svg>
);
export const Download = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M12 4v11M7 10.5l5 5 5-5M5 19.5h14" /></svg>
);
export const Play = ({ className, size }: P) => (
  <svg {...base(size)} className={className}><path d="M8 5.5v13l10.5-6.5z" /></svg>
);
