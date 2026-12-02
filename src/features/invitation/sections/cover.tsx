import Image from "next/image";
import { Suspense } from "react";
import { formatDateDots } from "@/lib/format";
import { GreetingText, GuestGreeting } from "../components/guest-greeting";
import type { SectionProps } from "../types";
import { getMainEvent } from "../utils";

export function CoverSection({ invitation }: SectionProps) {
  const { groom, bride, coverPhoto } = invitation.content;
  const main = getMainEvent(invitation);

  return (
    <header className="relative isolate flex min-h-[calc(100svh-var(--header-h))] flex-col items-center justify-center overflow-hidden px-6 py-20 text-center">
      {coverPhoto ? (
        <>
          <Image
            src={coverPhoto.src}
            alt={coverPhoto.alt}
            fill
            preload
            sizes="100vw"
            placeholder={coverPhoto.blurDataURL ? "blur" : "empty"}
            blurDataURL={coverPhoto.blurDataURL}
            className="-z-10 object-cover"
          />
          <div aria-hidden className="absolute inset-0 -z-10 bg-black/40" />
        </>
      ) : (
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,var(--inv-accent)_0%,transparent_60%)] opacity-25"
        />
      )}

      <div className={coverPhoto ? "text-white" : "text-inv-fg"}>
        <p className="mb-6 text-xs tracking-[0.4em] uppercase">Thiệp mời cưới</p>
        <h1 className="font-inv-script text-[clamp(2.6rem,15cqi,6rem)] leading-tight">
          <span className="block">{groom.shortName}</span>
          <span className="block text-[clamp(1.8rem,9cqi,3rem)] text-inv-accent">&amp;</span>
          <span className="block">{bride.shortName}</span>
        </h1>
        {main && <p className="mt-8 font-inv-heading text-xl tracking-[0.2em]">{formatDateDots(main.startsAt)}</p>}
        <div className="mt-10">
          <Suspense fallback={<GreetingText />}>
            <GuestGreeting />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
