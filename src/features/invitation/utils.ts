import type { EventKind, Invitation, WeddingEvent } from "./types";

export const EVENT_KIND_LABEL: Record<EventKind, string> = {
  "le-an-hoi": "Lễ Ăn Hỏi",
  "le-vu-quy": "Lễ Vu Quy",
  "le-thanh-hon": "Lễ Thành Hôn",
  "tiec-cuoi": "Tiệc Cưới",
};

export const coupleNames = (inv: Invitation) =>
  `${inv.content.groom.shortName} & ${inv.content.bride.shortName}`;

/** Sự kiện chính để hiển thị trên bìa / đếm ngược: ưu tiên tiệc cưới */
export function getMainEvent(inv: Invitation): WeddingEvent | undefined {
  const { events } = inv.content;
  return (
    events.find((e) => e.kind === "tiec-cuoi") ??
    events.find((e) => e.kind === "le-thanh-hon") ??
    events[0]
  );
}

export const googleMapsUrl = (event: WeddingEvent) =>
  event.mapUrl ??
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${event.venueName}, ${event.address}`)}`;

export const vietQrUrl = (bin: string, account: string, name: string) =>
  `https://img.vietqr.io/image/${bin}-${account}-compact.png?accountName=${encodeURIComponent(name)}`;
