import type { SectionProps } from "../types";
import { getMainEvent } from "../utils";
import { SectionShell, SectionTitle } from "../components/section-title";
import { Countdown } from "./countdown";

export function CountdownSection({ invitation, section }: SectionProps) {
  const main = getMainEvent(invitation);
  if (!main) return null;
  return (
    <SectionShell>
      <SectionTitle eyebrow="Save the date">{section.title ?? "Đếm ngược"}</SectionTitle>
      <Countdown target={main.startsAt} />
    </SectionShell>
  );
}
