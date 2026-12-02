import { Suspense } from "react";
import { GreetingText, GuestGreeting } from "@/features/invitation/components/guest-greeting";
import type { SectionProps } from "@/features/invitation/types";
import { getMainEvent } from "@/features/invitation/utils";
import { formatDateDots } from "@/lib/format";

/** Bìa riêng cho template truyền thống: khung viền đôi + chữ Song Hỷ. */
export function ClassicRedCover({ invitation }: SectionProps) {
  const { groom, bride } = invitation.content;
  const main = getMainEvent(invitation);

  return (
    <header className="flex min-h-[calc(100svh-var(--header-h))] items-center justify-center bg-inv-primary p-3 text-center text-[#fbe7c6] @md:p-4">
      <div className="flex w-full max-w-xl flex-col items-center rounded-[2rem] border-2 border-inv-accent p-2">
        <div className="flex w-full flex-col items-center rounded-[1.6rem] border border-inv-accent/60 px-4 py-12 @md:px-6 @md:py-16">
          <p aria-hidden className="text-[clamp(3.5rem,18cqi,4.5rem)] leading-none text-inv-accent">
            囍
          </p>
          <p className="mt-6 text-xs tracking-[0.4em] uppercase">Lễ thành hôn</p>
          <h1 className="mt-6 font-inv-script text-[clamp(2.4rem,14cqi,4.5rem)] leading-tight">
            <span className="block">{groom.shortName}</span>
            <span className="block text-4xl text-inv-accent">&amp;</span>
            <span className="block">{bride.shortName}</span>
          </h1>
          {main && <p className="mt-8 font-inv-heading text-xl tracking-[0.2em]">{formatDateDots(main.startsAt)}</p>}
          <div className="mt-10">
            <Suspense fallback={<GreetingText />}>
              <GuestGreeting />
            </Suspense>
          </div>
        </div>
      </div>
    </header>
  );
}
