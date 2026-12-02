import { cn } from "@/lib/utils";

/** Đường hoa văn trang trí với trái tim ở giữa. Màu theo currentColor. */
export function Flourish({ className }: { className?: string }) {
  const half = (
    <>
      <path d="M4 12H86" strokeWidth="0.9" />
      <path d="M86 12c8 0 10-7 17-7 5 0 6 5 2.5 6.4-3 1.1-4.6-2.2-2-3.4" strokeWidth="1" />
      <path d="M92 12c5 0 7 4 11 4" strokeWidth="0.8" />
      <circle cx="2" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </>
  );
  return (
    <svg viewBox="0 0 240 24" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden className={cn("h-6 w-60", className)}>
      {half}
      <g transform="matrix(-1 0 0 1 240 0)">{half}</g>
      <path
        d="M120 18c-6-3.8-9-7-9-10 0-2.3 1.8-4 3.9-4 2.2 0 3.8 1.3 5.1 3.1C121.3 5.3 122.9 4 125.1 4c2.1 0 3.9 1.7 3.9 4 0 3-3 6.2-9 10z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}
