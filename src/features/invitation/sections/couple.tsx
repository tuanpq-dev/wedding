import Image from "next/image";
import type { Person, SectionProps } from "../types";
import { SectionShell, SectionTitle } from "../components/section-title";

function Profile({ role, person }: { role: string; person: Person }) {
  return (
    <figure className="flex flex-col items-center text-center">
      <div className="relative mb-4 size-40 overflow-hidden rounded-full border-4 border-inv-accent/40 bg-inv-accent/10">
        {person.photo && (
          <Image src={person.photo.src} alt={person.photo.alt} fill sizes="160px" className="object-cover" />
        )}
      </div>
      <figcaption>
        <p className="text-xs tracking-[0.3em] text-inv-primary/80 uppercase">{role}</p>
        <p className="mt-1 font-inv-heading text-2xl text-inv-primary">{person.fullName}</p>
        {person.bio && <p className="mt-2 text-sm opacity-80">{person.bio}</p>}
      </figcaption>
    </figure>
  );
}

export function CoupleSection({ invitation, section }: SectionProps) {
  const { groom, bride } = invitation.content;
  return (
    <SectionShell>
      <SectionTitle eyebrow="Cô dâu & Chú rể">{section.title ?? "Chúng mình"}</SectionTitle>
      <div className="grid gap-12 @xl:grid-cols-2">
        <Profile role="Chú rể" person={groom} />
        <Profile role="Cô dâu" person={bride} />
      </div>
    </SectionShell>
  );
}
