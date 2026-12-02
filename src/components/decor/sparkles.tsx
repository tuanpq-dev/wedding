import { cn } from "@/lib/utils";

type Spark = { top: string; left: string; size: number; delay: number; dur: number };

/** Bộ vị trí mặc định rải đều vùng chứa */
const DEFAULT: Spark[] = [
  { top: "8%", left: "12%", size: 21, delay: 0, dur: 2.6 },
  { top: "18%", left: "46%", size: 14, delay: 1.2, dur: 2.2 },
  { top: "12%", left: "82%", size: 24, delay: 0.6, dur: 3 },
  { top: "36%", left: "6%", size: 15, delay: 2, dur: 2.4 },
  { top: "42%", left: "92%", size: 18, delay: 1.6, dur: 2.8 },
  { top: "58%", left: "24%", size: 12, delay: 0.3, dur: 2 },
  { top: "64%", left: "70%", size: 23, delay: 2.4, dur: 3.2 },
  { top: "78%", left: "8%", size: 18, delay: 1, dur: 2.6 },
  { top: "86%", left: "52%", size: 15, delay: 1.8, dur: 2.3 },
  { top: "90%", left: "88%", size: 20, delay: 0.9, dur: 2.9 },
];

const TONES = {
  gold: "text-gold-500 drop-shadow-[0_0_8px_rgba(216,184,120,0.95)]",
  white: "text-white drop-shadow-[0_0_6px_rgba(255,255,255,0.9)]",
  rose: "text-rose-400 drop-shadow-[0_0_6px_rgba(251,113,133,0.7)]",
} as const;

/** Ngôi sao 4 cánh lấp lánh (CSS twinkle). Tĩnh khi prefers-reduced-motion. */
export function Sparkles({
  items = DEFAULT,
  tone = "gold",
  className,
}: {
  items?: Spark[];
  tone?: keyof typeof TONES;
  className?: string;
}) {
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0", TONES[tone], className)}>
      {items.map((s, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="sparkle"
          style={
            {
              top: s.top,
              left: s.left,
              width: s.size,
              height: s.size,
              "--delay": `${s.delay}s`,
              "--dur": `${s.dur}s`,
            } as React.CSSProperties
          }
        >
          <path
            d="M12 0c.6 6.6 5.4 11.4 12 12-6.6.6-11.4 5.4-12 12-.6-6.6-5.4-11.4-12-12C6.6 11.4 11.4 6.6 12 0z"
            fill="currentColor"
          />
        </svg>
      ))}
    </div>
  );
}

/** Chùm lấp lánh nhỏ quanh một phần tử (vd. chữ nổi bật) */
export const SPARKLE_CLUSTER: Spark[] = [
  { top: "-18%", left: "-6%", size: 21, delay: 0, dur: 2.4 },
  { top: "8%", left: "96%", size: 27, delay: 0.8, dur: 2.8 },
  { top: "70%", left: "-10%", size: 14, delay: 1.5, dur: 2.2 },
  { top: "88%", left: "78%", size: 17, delay: 0.4, dur: 2.6 },
  { top: "-22%", left: "58%", size: 12, delay: 1.9, dur: 2 },
];
