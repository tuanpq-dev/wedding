import { cn } from "@/lib/utils";
import { Rose } from "./rose";

type Faller = {
  kind: "petal" | "rose";
  left: string;
  size: number;
  dur: number;
  delay: number;
  drift: number;
  /** Ẩn trên mobile để giảm số phần tử chuyển động */
  desktopOnly?: boolean;
};

const ITEMS: Faller[] = [
  { kind: "rose", left: "4%", size: 40, dur: 16, delay: 2, drift: 70 },
  { kind: "petal", left: "10%", size: 14, dur: 13, delay: 0, drift: 80 },
  { kind: "petal", left: "19%", size: 10, dur: 11, delay: 5, drift: -40, desktopOnly: true },
  { kind: "rose", left: "27%", size: 31, dur: 19, delay: 9, drift: -50, desktopOnly: true },
  { kind: "petal", left: "35%", size: 16, dur: 15, delay: 7, drift: 60 },
  { kind: "petal", left: "46%", size: 11, dur: 12, delay: 3, drift: 90, desktopOnly: true },
  { kind: "rose", left: "55%", size: 37, dur: 17, delay: 12, drift: 40 },
  { kind: "petal", left: "63%", size: 13, dur: 14, delay: 6, drift: -60 },
  { kind: "rose", left: "72%", size: 28, dur: 20, delay: 4, drift: -70, desktopOnly: true },
  { kind: "petal", left: "79%", size: 9, dur: 10, delay: 1, drift: 50 },
  { kind: "petal", left: "88%", size: 15, dur: 16, delay: 10, drift: -80, desktopOnly: true },
  { kind: "rose", left: "94%", size: 34, dur: 18, delay: 7, drift: -30 },
];

/** Bản sao lệch vị trí/thời gian của một phần tử (dùng khi density = 2) */
const shifted = (p: Faller): Faller => ({
  ...p,
  kind: "petal",
  left: `${(parseFloat(p.left) + 7) % 100}%`,
  delay: p.delay + p.dur / 2,
  drift: -p.drift,
  size: Math.max(9, p.size - 3),
});

/** Bảng màu cánh hoa (gradient 2 màu) */
export const PETAL_PALETTES = {
  rose: ["#f9a8b8", "#fde2e4"],
  gold: ["#c9a45c", "#f1dcae"],
  blossom: ["#f2a0b5", "#fde4ea"],
  lotus: ["#ec92ac", "#f9d3dd"],
} as const;
export type PetalPalette = keyof typeof PETAL_PALETTES;

/**
 * Hoa hồng & cánh hoa rơi — thuần CSS (transform/opacity, chạy trên GPU).
 * Mỗi phần tử: lớp ngoài rơi (.faller), lớp trong đung đưa (.sway). Tự tắt khi prefers-reduced-motion.
 * @param distance quãng rơi, nên ≈ chiều cao vùng chứa (mặc định 110vh)
 */
export function Petals({
  distance = "110vh",
  roses = true,
  palette = "rose",
  scale = 1,
  density = 1,
}: {
  distance?: string;
  roses?: boolean;
  palette?: PetalPalette;
  /** Phóng to cánh hoa/bông hồng (vd. 1.5 trên thiệp) */
  scale?: number;
  /** 1 hoặc 2: lớp thứ 2 lệch vị trí & thời gian để hoa dày hơn */
  density?: 1 | 2;
}) {
  const [a, b] = PETAL_PALETTES[palette];
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{ "--petal-a": a, "--petal-b": b } as React.CSSProperties}
    >
      {(density === 2 ? [...ITEMS, ...ITEMS.map(shifted)] : ITEMS)
        .filter((p) => roses || p.kind === "petal")
        .map((p, i) => (
        <span
          key={i}
          className={cn("faller", p.desktopOnly && "hidden sm:block")}
          style={
            {
              left: p.left,
              "--dur": `${p.dur}s`,
              "--delay": `-${p.delay}s`,
              "--drift": `${p.drift}px`,
              "--fall": distance,
            } as React.CSSProperties
          }
        >
          <span className="sway" style={{ "--sway": `${3 + (i % 3)}s` } as React.CSSProperties}>
            {p.kind === "rose" ? (
              <span className="block" style={{ width: p.size * scale, height: p.size * scale }}>
                <Rose className="block size-full drop-shadow-[0_4px_6px_rgba(136,19,55,0.25)]" />
              </span>
            ) : (
              <span className="petal" style={{ "--size": `${Math.round(p.size * scale)}px` } as React.CSSProperties} />
            )}
          </span>
        </span>
      ))}
    </div>
  );
}
