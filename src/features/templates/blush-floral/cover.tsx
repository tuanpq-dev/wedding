import { FloralCorner } from "@/components/decor/floral-corner";
import { Sparkles } from "@/components/decor/sparkles";
import { COVER_HEIGHT, CoverGreeting, CoverHeading } from "@/features/invitation/components/cover-parts";
import type { SectionProps } from "@/features/invitation/types";
import { getMainEvent } from "@/features/invitation/utils";
import { formatDateDots } from "@/lib/format";

/** Bìa vòng hoa tròn + hoa bốn góc + cánh hoa rơi. */
export function BlushFloralCover({ invitation, mode }: SectionProps) {
  const { groom, bride } = invitation.content;
  const main = getMainEvent(invitation);
  const corner = "absolute size-[42cqi] max-w-64 max-h-64 text-inv-accent";

  return (
    <header
      className={`relative isolate flex ${COVER_HEIGHT} flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#ffffff_0%,#fde4e4_55%,#f8d3d6_100%)] px-6 py-[max(2.5rem,10cqi)] text-center text-inv-fg`}
    >
      <Sparkles tone="rose" />
      <FloralCorner className={`${corner} -top-2 -left-2`} />
      <FloralCorner className={`${corner} -top-2 -right-2 -scale-x-100`} />
      <FloralCorner className={`${corner} -bottom-2 -left-2 -scale-y-100`} />
      <FloralCorner className={`${corner} -right-2 -bottom-2 rotate-180`} />

      <div className="relative grid aspect-square w-[min(80cqi,26rem)] place-items-center rounded-full border border-inv-accent/70 bg-white/55 shadow-[0_20px_60px_-30px_rgba(168,71,95,0.6)]">
        <div aria-hidden className="absolute inset-[3%] rounded-full border border-dashed border-inv-accent/50" />
        <div className="relative px-[8%]">
          <p className="text-[clamp(0.55rem,2.6cqi,0.75rem)] tracking-[0.4em] text-inv-primary uppercase">Save the date</p>
          <CoverHeading mode={mode} className="mt-[3cqi] text-[clamp(1.9rem,11cqi,3.75rem)] text-inv-primary">
            <span className="block">{groom.shortName}</span>
            <span className="block text-[clamp(1.2rem,6cqi,2rem)] text-inv-accent">&amp;</span>
            <span className="block">{bride.shortName}</span>
          </CoverHeading>
        </div>
      </div>
      {main && (
        <p className="relative mt-[max(1.25rem,6cqi)] font-inv-heading text-[clamp(1rem,5cqi,1.5rem)] tracking-[0.25em] text-inv-primary">
          {formatDateDots(main.startsAt)}
        </p>
      )}
      <CoverGreeting mode={mode} className="relative mt-6" />
    </header>
  );
}
