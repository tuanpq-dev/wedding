import Link from "next/link";
import { FloralCorner } from "@/components/decor/floral-corner";
import { Sparkles } from "@/components/decor/sparkles";
import type { TemplateDefinition } from "@/features/templates/types";

/** Thumbnail mẫu thiệp thuần CSS/SVG (không ảnh) → nhẹ, sắc nét mọi màn hình. */
export function TemplateCard({ template }: { template: TemplateDefinition }) {
  const { theme } = template;
  const traditional = template.id === "classic-red";
  return (
    <Link href={`/mau-thiep/${template.id}`} className="group block focus-visible:outline-none">
      <div
        className="relative aspect-[3/4] rounded-[1.75rem] p-2.5 shadow-[0_20px_50px_-24px_rgba(136,19,55,0.35)] ring-1 ring-gold-300/50 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_30px_60px_-24px_rgba(136,19,55,0.45)] group-focus-visible:ring-2 group-focus-visible:ring-rose-600"
        style={{ background: traditional ? theme.primary : theme.background }}
      >
        <div
          className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-[1.35rem] border text-center"
          style={{
            borderColor: theme.accent,
            color: traditional ? "#fbe7c6" : theme.primary,
          }}
        >
          <Sparkles className="opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          <FloralCorner className="absolute -top-3 -left-3 size-24" />
          <FloralCorner className="absolute -right-3 -bottom-3 size-24 rotate-180" />
          {traditional ? (
            <span className="text-5xl" style={{ color: theme.accent }}>
              囍
            </span>
          ) : (
            <span className="text-[10px] tracking-[0.45em] uppercase opacity-75">Save the date</span>
          )}
          <span className="mt-4 font-script text-4xl leading-tight whitespace-nowrap sm:text-5xl">Minh Tuấn</span>
          <span className="font-script text-3xl" style={{ color: theme.accent }}>
            &amp;
          </span>
          <span className="font-script text-4xl leading-tight whitespace-nowrap sm:text-5xl">Thu Hà</span>
          <span className="mt-5 font-display text-sm tracking-[0.3em]">10 · 01 · 2027</span>
        </div>
      </div>
      <div className="mt-5 flex items-start justify-between gap-3 px-1">
        <div>
          <h3 className="font-display text-xl text-stone-900 transition-colors group-hover:text-rose-700">{template.name}</h3>
          <p className="mt-0.5 text-sm text-stone-500">{template.tags.join(" · ")}</p>
        </div>
        {template.tier === "free" ? (
          <span className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-200">
            Miễn phí
          </span>
        ) : (
          <span className="shrink-0 rounded-full bg-gradient-to-r from-gold-300 to-gold-500 px-3 py-1 text-xs font-semibold text-white shadow-sm">
            Premium ✦
          </span>
        )}
      </div>
    </Link>
  );
}
