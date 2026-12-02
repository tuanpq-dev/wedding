import Link from "next/link";
import { Sparkles } from "@/components/decor/sparkles";
import { InvitationRenderer } from "@/features/invitation/invitation-renderer";
import { buildDemoInvitation } from "@/features/templates/demo";
import type { TemplateDefinition } from "@/features/templates/types";

/**
 * Thẻ mẫu thiệp: thumbnail chính là bìa thật của template (render ở chế độ "thumbnail",
 * co giãn bằng container query) → luôn khớp 100% với thiệp, không phải vẽ tay riêng.
 */
export function TemplateCard({
  template,
  headingLevel = "h3",
}: {
  template: TemplateDefinition;
  /** Cấp tiêu đề tên mẫu — chọn theo ngữ cảnh trang để không nhảy cấp (h1 → h2 → h3) */
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <Link href={`/mau-thiep/${template.id}`} className="group block focus-visible:outline-none">
      <div className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem] shadow-[0_20px_50px_-24px_rgba(136,19,55,0.35)] ring-1 ring-gold-300/50 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_30px_60px_-24px_rgba(136,19,55,0.45)] group-focus-visible:ring-2 group-focus-visible:ring-rose-600">
        <div aria-hidden className="pointer-events-none absolute inset-0 select-none">
          <InvitationRenderer invitation={buildDemoInvitation(template.id)} mode="thumbnail" />
        </div>
        <Sparkles className="opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      </div>
      <div className="mt-5 flex items-start justify-between gap-3 px-1">
        <div className="min-w-0">
          <Heading className="font-display text-xl text-stone-900 transition-colors group-hover:text-rose-700">{template.name}</Heading>
          <p className="mt-0.5 text-sm text-stone-500">{template.tags.join(" · ")}</p>
        </div>
        {template.tier === "free" ? (
          <span className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-medium text-emerald-700 ring-1 ring-emerald-200">
            Miễn phí
          </span>
        ) : (
          <span className="shrink-0 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-3 py-1 text-xs font-semibold text-white shadow-sm">
            Premium ✦
          </span>
        )}
      </div>
    </Link>
  );
}
