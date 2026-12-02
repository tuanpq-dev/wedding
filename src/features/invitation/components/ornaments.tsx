import { Flourish } from "@/components/decor/flourish";

/** Cành lá nhỏ (dùng cho tiêu đề section kiểu botanical) */
export function Sprig({ className }: { className?: string }) {
  const leaves = [0, 1, 2, 3, 4, 5];
  return (
    <svg viewBox="0 0 120 40" fill="none" aria-hidden className={className}>
      <path d="M4 20c30-2 72 2 112 0" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      {leaves.map((i) => {
        const x = 16 + i * 16;
        const up = i % 2 === 0;
        return (
          <ellipse
            key={i}
            cx={x}
            cy={up ? 13 : 27}
            rx="6.5"
            ry="4.2"
            fill="currentColor"
            fillOpacity={0.35 + (i % 3) * 0.15}
            transform={`rotate(${up ? -28 : 28} ${x} ${up ? 13 : 27})`}
          />
        );
      })}
    </svg>
  );
}

/**
 * Hoa văn dưới tiêu đề section — render cả 3 kiểu, CSS chọn theo data-ornament của thiệp
 * (không cần JS / context, an toàn cho Server Component).
 */
export function TitleOrnament() {
  return (
    <div aria-hidden className="mx-auto mt-4 flex justify-center text-inv-accent">
      <span className="block h-px w-16 bg-current opacity-60 group-data-[ornament=flourish]/inv:hidden group-data-[ornament=sprig]/inv:hidden" />
      <Flourish className="hidden h-5 w-48 group-data-[ornament=flourish]/inv:block" />
      <Sprig className="hidden h-6 w-24 group-data-[ornament=sprig]/inv:block" />
    </div>
  );
}
