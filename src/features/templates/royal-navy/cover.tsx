import { Sparkles } from "@/components/decor/sparkles";
import { COVER_HEIGHT, CoverGreeting, CoverHeading, initialOf } from "@/features/invitation/components/cover-parts";
import type { SectionProps } from "@/features/invitation/types";
import { getMainEvent } from "@/features/invitation/utils";
import { formatDateDots } from "@/lib/format";
import { cn } from "@/lib/utils";

/** Góc quạt Art Deco (vẽ cho góc trên-trái) */
function DecoCorner({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden className={cn("absolute size-[14cqi] max-w-16 max-h-16", className)}>
      <path d="M0 14A14 14 0 0 0 14 0M0 24A24 24 0 0 0 24 0M0 34A34 34 0 0 0 34 0" />
      <path d="M0 0l22 22M0 0l30 12M0 0l12 30" opacity="0.6" />
      <circle cx="22" cy="22" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** Bìa navy: khung Art Deco viền vàng + monogram. */
export function RoyalNavyCover({ invitation, mode }: SectionProps) {
  const { groom, bride } = invitation.content;
  const main = getMainEvent(invitation);

  return (
    <header
      className={`relative isolate flex ${COVER_HEIGHT} items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_50%_30%,#2c3e66_0%,#1f2d4d_55%,#16213a_100%)] px-[max(1.5rem,9cqi)] py-[max(3rem,14cqi)] text-center text-[#f3ead8]`}
    >
      <Sparkles tone="gold" />
      <div aria-hidden className="absolute inset-[max(0.75rem,3cqi)] border border-inv-accent/70" />
      <div aria-hidden className="absolute inset-[max(1.1rem,4.5cqi)] border border-inv-accent/35" />
      <div aria-hidden className="text-inv-accent">
        <DecoCorner className="top-[max(0.75rem,3cqi)] left-[max(0.75rem,3cqi)]" />
        <DecoCorner className="top-[max(0.75rem,3cqi)] right-[max(0.75rem,3cqi)] -scale-x-100" />
        <DecoCorner className="bottom-[max(0.75rem,3cqi)] left-[max(0.75rem,3cqi)] -scale-y-100" />
        <DecoCorner className="right-[max(0.75rem,3cqi)] bottom-[max(0.75rem,3cqi)] rotate-180" />
      </div>

      <div className="relative flex flex-col items-center">
        <div
          aria-hidden
          className="grid size-[min(30cqi,9rem)] place-items-center rounded-full border border-inv-accent p-[1.2cqi] shadow-[0_0_40px_-10px_rgba(184,146,74,0.6)]"
        >
          <div className="grid size-full place-items-center rounded-full border border-inv-accent/50 font-inv-heading text-[clamp(1.4rem,8cqi,2.75rem)] text-inv-accent">
            <span>
              {initialOf(groom.shortName)}
              <span className="mx-[0.15em] text-[0.55em] align-middle">&amp;</span>
              {initialOf(bride.shortName)}
            </span>
          </div>
        </div>
        <p className="mt-[max(1rem,5cqi)] text-[clamp(0.55rem,2.6cqi,0.75rem)] tracking-[0.4em] whitespace-nowrap text-inv-accent uppercase">
          Lễ thành hôn
        </p>
        <CoverHeading mode={mode} className="mt-[max(0.75rem,3cqi)] text-[clamp(2.1rem,12.5cqi,4.25rem)]">
          <span className="block">{groom.shortName}</span>
          <span className="block text-[clamp(1.2rem,6cqi,2rem)] text-inv-accent">&amp;</span>
          <span className="block">{bride.shortName}</span>
        </CoverHeading>
        {main && (
          <div className="mt-[max(1rem,5cqi)] flex items-center gap-3 font-inv-heading text-[clamp(0.9rem,4.5cqi,1.35rem)] tracking-[0.25em]">
            <span aria-hidden className="h-px w-[8cqi] bg-inv-accent" />
            {formatDateDots(main.startsAt)}
            <span aria-hidden className="h-px w-[8cqi] bg-inv-accent" />
          </div>
        )}
        <CoverGreeting mode={mode} className="mt-8" />
      </div>
    </header>
  );
}
