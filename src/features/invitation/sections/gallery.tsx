import Image from "next/image";
import type { SectionProps } from "../types";
import { SectionShell, SectionTitle } from "../components/section-title";

export function GallerySection({ invitation, section }: SectionProps) {
  const { gallery } = invitation.content;
  if (gallery.length === 0) return null;

  return (
    <SectionShell>
      <SectionTitle eyebrow="Our moments">{section.title ?? "Album ảnh cưới"}</SectionTitle>
      <div className="columns-2 gap-3 @xl:columns-3">
        {gallery.map((photo) => (
          <Image
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 640px) 220px, 50vw"
            placeholder={photo.blurDataURL ? "blur" : "empty"}
            blurDataURL={photo.blurDataURL}
            className="mb-3 w-full rounded-xl"
          />
        ))}
      </div>
    </SectionShell>
  );
}
