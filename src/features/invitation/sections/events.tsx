import { formatDate, formatTime, formatWeekday } from "@/lib/format";
import type { SectionProps } from "../types";
import { EVENT_KIND_LABEL, googleMapsUrl } from "../utils";
import { SectionShell, SectionTitle } from "../components/section-title";

export function EventsSection({ invitation, section }: SectionProps) {
  // Luôn hiển thị theo thứ tự thời gian, dù người dùng nhập theo thứ tự nào
  const events = [...invitation.content.events].sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  if (events.length === 0) return null;

  return (
    <SectionShell id="su-kien">
      <SectionTitle eyebrow="Wedding events">{section.title ?? "Sự kiện cưới"}</SectionTitle>
      <ol className="grid gap-6">
        {events.map((event) => (
          <li key={event.id} className="rounded-3xl border border-inv-accent/30 bg-white/60 p-6 text-center">
            <p className="text-xs tracking-[0.3em] text-inv-primary/80 uppercase">{EVENT_KIND_LABEL[event.kind]}</p>
            <h3 className="mt-1 font-inv-heading text-2xl text-inv-primary">{event.title}</h3>
            <p className="mt-4 text-3xl font-semibold tabular-nums">{formatTime(event.startsAt)}</p>
            <p className="mt-1">
              {formatWeekday(event.startsAt)}, ngày <time dateTime={event.startsAt}>{formatDate(event.startsAt)}</time>
            </p>
            {event.lunarDate && <p className="text-sm italic opacity-70">({event.lunarDate})</p>}
            <address className="mt-4 not-italic">
              <p className="font-medium">{event.venueName}</p>
              <p className="text-sm opacity-80">{event.address}</p>
            </address>
            <a
              href={googleMapsUrl(event)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-10 items-center rounded-full bg-inv-primary px-5 text-sm text-white"
            >
              Chỉ đường
            </a>
          </li>
        ))}
      </ol>
    </SectionShell>
  );
}
