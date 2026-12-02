import { COVER_HEIGHT, CoverGreeting, CoverHeading } from "@/features/invitation/components/cover-parts";
import { Sprig } from "@/features/invitation/components/ornaments";
import type { SectionProps } from "@/features/invitation/types";
import { getMainEvent } from "@/features/invitation/utils";
import { formatDate, formatWeekday } from "@/lib/format";

/** Bìa khung vòm cổng + cành bạch đàn. */
export function VintageSageCover({ invitation, mode }: SectionProps) {
  const { groom, bride } = invitation.content;
  const main = getMainEvent(invitation);

  return (
    <header
      className={`relative isolate flex ${COVER_HEIGHT} items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top,rgb(74_93_74/0.14),transparent_65%)] px-[max(0.75rem,5cqi)] py-[max(1.25rem,6cqi)] text-center text-inv-fg`}
    >
      <div className="relative flex w-full max-w-md flex-col self-stretch rounded-t-[999px] border border-inv-accent p-[max(0.375rem,1.5cqi)]">
        <div className="flex flex-1 flex-col items-center justify-center rounded-t-[999px] border border-inv-accent/50 bg-white/45 px-[max(1rem,5cqi)] pt-[max(3rem,19cqi)] pb-[max(1.5rem,7cqi)]">
          <div aria-hidden className="flex items-center text-inv-primary">
            <Sprig className="h-[max(1.5rem,7cqi)] w-auto -scale-x-100" />
            <Sprig className="h-[max(1.5rem,7cqi)] w-auto" />
          </div>
          <p className="mt-[max(0.5rem,2.5cqi)] font-inv-heading text-[clamp(0.7rem,3.4cqi,1.05rem)] tracking-[0.18em] text-balance text-inv-primary uppercase">
            Chúng mình về chung một nhà
          </p>
          <CoverHeading mode={mode} className="mt-[max(0.5rem,2.5cqi)] text-[clamp(2rem,12cqi,4.25rem)] text-inv-primary">
            <span className="block">{groom.shortName}</span>
            <span className="block font-inv-heading text-[clamp(1.25rem,6cqi,2rem)] text-inv-accent italic">và</span>
            <span className="block">{bride.shortName}</span>
          </CoverHeading>
          {main && (
            <div className="mt-[max(0.75rem,4cqi)] font-inv-heading text-inv-fg">
              <p className="text-[clamp(0.7rem,3.2cqi,1rem)] tracking-[0.25em] uppercase">{formatWeekday(main.startsAt)}</p>
              <p className="mt-1 border-y border-inv-accent/60 px-4 py-0.5 text-[clamp(1rem,5cqi,1.6rem)] tracking-[0.15em]">
                {formatDate(main.startsAt).replaceAll("/", ".")}
              </p>
            </div>
          )}
          <CoverGreeting mode={mode} className="mt-8" />
          <Sprig className="mt-[max(0.75rem,4cqi)] h-[max(1.1rem,5cqi)] w-auto text-inv-primary" />
        </div>
      </div>
    </header>
  );
}
