import Image from "next/image";
import { formatDateDots } from "@/lib/format";
import { COVER_HEIGHT, CoverGreeting, CoverHeading } from "../components/cover-parts";
import type { SectionProps } from "../types";
import { getMainEvent } from "../utils";

export function CoverSection({ invitation, mode }: SectionProps) {
  const { groom, bride, coverPhoto } = invitation.content;
  const main = getMainEvent(invitation);

  return (
    <header className={`relative isolate flex ${COVER_HEIGHT} flex-col items-center justify-center overflow-hidden px-6 py-20 text-center`}>
      {coverPhoto ? (
        <>
          <Image
            src={coverPhoto.src}
            alt={coverPhoto.alt}
            fill
            preload={mode === "page"}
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
        <CoverHeading mode={mode} className="text-[clamp(2.6rem,15cqi,6rem)]">
          <span className="block">{groom.shortName}</span>
          <span className="block text-[clamp(1.8rem,9cqi,3rem)] text-inv-accent">&amp;</span>
          <span className="block">{bride.shortName}</span>
        </CoverHeading>
        {main && <p className="mt-8 font-inv-heading text-xl tracking-[0.2em]">{formatDateDots(main.startsAt)}</p>}
        <CoverGreeting mode={mode} className="mt-10" />
      </div>
    </header>
  );
}
