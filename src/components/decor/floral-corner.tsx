import { cn } from "@/lib/utils";

function Blossom({ cx, cy, r = 5 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      {[0, 1, 2, 3, 4].map((k) => {
        const a = ((k * 72 - 90) * Math.PI) / 180;
        return (
          <circle
            key={k}
            cx={+(cx + Math.cos(a) * r).toFixed(2)}
            cy={+(cy + Math.sin(a) * r).toFixed(2)}
            r={r * 0.85}
            fill="#f6b5c1"
            fillOpacity="0.9"
          />
        );
      })}
      <circle cx={cx} cy={cy} r={r * 0.55} fill="#d8b878" />
    </g>
  );
}

/**
 * Cành hoa trang trí góc (vẽ cho góc trên-trái). Xoay bằng className:
 * trên-phải: "-scale-x-100", dưới-trái: "-scale-y-100", dưới-phải: "rotate-180".
 */
export function FloralCorner({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" fill="none" aria-hidden className={cn("pointer-events-none size-40", className)}>
      <g stroke="currentColor" strokeWidth="1.1" strokeLinecap="round">
        <path d="M4 156C8 104 38 56 94 28c18-9 38-15 62-20" />
        <path d="M34 92c-9-13-8-29 2-41" />
        <path d="M64 50c4-13 15-22 29-24" />
        <path d="M17 124c-10-4-14-13-12-23" />
        <path d="M118 16c3 6 2 12-2 17" />
      </g>
      <g fill="currentColor" fillOpacity="0.45">
        <path d="M46 74c-12-2-20-10-22-22 12 0 21 9 22 22z" />
        <path d="M72 44c2-12 10-20 22-22 0 12-9 21-22 22z" />
        <path d="M24 110c-10 3-19-1-24-11 10-4 20 0 24 11z" />
        <path d="M110 20c6-10 16-14 27-11-5 10-16 15-27 11z" />
        <path d="M54 70c10 6 13 16 10 27-10-6-14-16-10-27z" />
        <path d="M86 34c11-3 21 1 26 10-11 3-21-1-26-10z" />
      </g>
      <Blossom cx={36} cy={50} r={6} />
      <Blossom cx={96} cy={25} r={5} />
      <Blossom cx={14} cy={100} r={4.5} />
      <Blossom cx={140} cy={8} r={3.5} />
    </svg>
  );
}
