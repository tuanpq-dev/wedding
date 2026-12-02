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

/**
 * Hoa hồng & cánh hoa rơi — thuần CSS (transform/opacity, chạy trên GPU).
 * Mỗi phần tử: lớp ngoài rơi (.faller), lớp trong đung đưa (.sway). Tự tắt khi prefers-reduced-motion.
 * @param distance quãng rơi, nên ≈ chiều cao vùng chứa (mặc định 110vh)
 */
export function Petals({ distance = "110vh", roses = true }: { distance?: string; roses?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {ITEMS.filter((p) => roses || p.kind === "petal").map((p, i) => (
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
              <span className="block" style={{ width: p.size, height: p.size }}>
                <Rose className="block size-full drop-shadow-[0_4px_6px_rgba(136,19,55,0.25)]" />
              </span>
            ) : (
              <span className="petal" style={{ "--size": `${p.size}px` } as React.CSSProperties} />
            )}
          </span>
        </span>
      ))}
    </div>
  );
}
