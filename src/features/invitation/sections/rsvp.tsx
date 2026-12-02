import type { SectionProps } from "../types";
import { SectionShell, SectionTitle } from "../components/section-title";
import { LazyRsvpForm } from "./rsvp-form-lazy";

export function RsvpSection({ invitation, section }: SectionProps) {
  return (
    <SectionShell id="xac-nhan">
      <SectionTitle eyebrow="RSVP">{section.title ?? "Xác nhận tham dự"}</SectionTitle>
      <LazyRsvpForm invitationId={invitation.id} />
    </SectionShell>
  );
}
