/** Bộ icon nét mảnh (stroke = currentColor), dùng cho phần tính năng. */
type IconProps = { className?: string };
const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const SparkIcon = (p: IconProps) => (
  <svg {...base} className={p.className}>
    <path d="M12 3l1.8 4.9 4.9 1.8-4.9 1.8L12 16.4l-1.8-4.9L5.3 9.7l4.9-1.8z" />
    <path d="M18.5 15.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z" />
  </svg>
);
export const LinkIcon = (p: IconProps) => (
  <svg {...base} className={p.className}>
    <path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1.5 1.5" />
    <path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1.5-1.5" />
  </svg>
);
export const HeartCheckIcon = (p: IconProps) => (
  <svg {...base} className={p.className}>
    <path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z" />
    <path d="M9.2 12.2l2 2 3.6-3.8" />
  </svg>
);
export const MapPinIcon = (p: IconProps) => (
  <svg {...base} className={p.className}>
    <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);
export const GiftIcon = (p: IconProps) => (
  <svg {...base} className={p.className}>
    <path d="M4.5 11h15v9h-15z" />
    <path d="M3.5 7.5h17V11h-17z" />
    <path d="M12 7.5V20" />
    <path d="M12 7.5c-1.4-3-5-3.6-5-1.3 0 1.3 2 1.3 5 1.3zm0 0c1.4-3 5-3.6 5-1.3 0 1.3-2 1.3-5 1.3z" />
  </svg>
);
export const BoltIcon = (p: IconProps) => (
  <svg {...base} className={p.className}>
    <path d="M13 2.5 4.5 13.5h6.5l-1 8 8.5-11h-6.5z" />
  </svg>
);
export const CheckIcon = (p: IconProps) => (
  <svg {...base} strokeWidth={1.8} className={p.className}>
    <path d="M5 12.5l4.2 4L19 7" />
  </svg>
);
