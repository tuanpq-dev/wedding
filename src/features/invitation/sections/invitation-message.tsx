import type { Person, SectionProps } from "../types";
import { SectionShell } from "../components/section-title";

function Family({ label, person }: { label: string; person: Person }) {
  return (
    <div>
      <p className="mb-2 font-inv-heading text-lg text-inv-primary uppercase">{label}</p>
      {person.father && <p>Ông: {person.father}</p>}
      {person.mother && <p>Bà: {person.mother}</p>}
      {person.address && <p className="mt-1 text-sm opacity-75">{person.address}</p>}
    </div>
  );
}

export function InvitationMessageSection({ invitation }: SectionProps) {
  const { groom, bride, message, quote } = invitation.content;
  return (
    <SectionShell className="text-center">
      {quote && <blockquote className="mb-10 font-inv-heading text-lg italic opacity-80">“{quote}”</blockquote>}
      <div className="grid gap-8 @xl:grid-cols-2">
        <Family label="Nhà trai" person={groom} />
        <Family label="Nhà gái" person={bride} />
      </div>
      <p className="mt-12 leading-relaxed whitespace-pre-line">{message}</p>
      <div className="mt-8 grid items-center gap-2">
        <p className="font-inv-script text-4xl text-inv-primary">{groom.fullName}</p>
        <p className="font-inv-script text-3xl text-inv-accent">&amp;</p>
        <p className="font-inv-script text-4xl text-inv-primary">{bride.fullName}</p>
      </div>
    </SectionShell>
  );
}
