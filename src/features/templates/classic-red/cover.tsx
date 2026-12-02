import { COVER_HEIGHT, CoverGreeting, CoverHeading } from "@/features/invitation/components/cover-parts";
import type { SectionProps } from "@/features/invitation/types";
import { getMainEvent } from "@/features/invitation/utils";
import { formatDateDots } from "@/lib/format";

/** Bìa riêng cho template truyền thống: khung viền đôi + chữ Song Hỷ. */
export function ClassicRedCover({ invitation, mode }: SectionProps) {
  const { groom, bride } = invitation.content;
  const main = getMainEvent(invitation);

  return (
    <header className={`flex ${COVER_HEIGHT} items-center justify-center bg-inv-primary p-3 text-center text-[#fbe7c6] @md:p-4`}>
      <div className="flex w-full max-w-xl flex-col items-center self-stretch rounded-[2rem] border-2 border-inv-accent p-2">
        <div className="flex w-full flex-1 flex-col items-center justify-center rounded-[1.6rem] border border-inv-accent/60 px-4 py-[max(2rem,10cqi)] @md:px-6">
          <p aria-hidden className="text-[clamp(3rem,18cqi,4.5rem)] leading-none text-inv-accent">
            囍
          </p>
          <p className="mt-[max(1rem,4cqi)] text-[clamp(0.6rem,3cqi,0.75rem)] tracking-[0.4em] uppercase">Lễ thành hôn</p>
          <CoverHeading mode={mode} className="mt-[max(1rem,4cqi)] text-[clamp(2.2rem,14cqi,4.5rem)]">
            <span className="block">{groom.shortName}</span>
            <span className="block text-[clamp(1.5rem,8cqi,2.25rem)] text-inv-accent">&amp;</span>
            <span className="block">{bride.shortName}</span>
          </CoverHeading>
          {main && (
            <p className="mt-[max(1.25rem,5cqi)] font-inv-heading text-[clamp(0.9rem,4.5cqi,1.25rem)] tracking-[0.2em]">
              {formatDateDots(main.startsAt)}
            </p>
          )}
          <CoverGreeting mode={mode} className="mt-10" />
        </div>
      </div>
    </header>
  );
}
