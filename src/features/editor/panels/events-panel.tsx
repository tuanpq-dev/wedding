"use client";

import type { EventKind, WeddingEvent } from "@/features/invitation/types";
import { EVENT_KIND_LABEL } from "@/features/invitation/utils";
import { EVENT_KIND_OPTIONS, fromLocalInput, toLocalInput } from "../options";
import type { PanelProps } from "../types";
import { Card, Field, inputCls, SmallButton } from "../ui";

export function EventsPanel({ draft, update }: PanelProps) {
  const events = draft.content.events;
  const setEvents = (fn: (events: WeddingEvent[]) => WeddingEvent[]) =>
    update((d) => ({ ...d, content: { ...d.content, events: fn(d.content.events) } }));
  const patchEvent = (id: string, patch: Partial<WeddingEvent>) =>
    setEvents((list) => list.map((e) => (e.id === id ? { ...e, ...patch } : e)));

  const addEvent = () =>
    setEvents((list) => [
      ...list,
      {
        id: `ev-${crypto.randomUUID().slice(0, 8)}`,
        kind: "tiec-cuoi",
        title: "Tiệc Cưới",
        startsAt: list.at(-1)?.startsAt ?? "",
        venueName: "",
        address: "",
      },
    ]);

  return (
    <div className="grid gap-5">
      {events.length === 0 && <p className="text-sm text-stone-500">Chưa có sự kiện nào.</p>}
      {events.map((ev, i) => (
        <Card
          key={ev.id}
          title={`${i + 1}. ${ev.title || EVENT_KIND_LABEL[ev.kind]}`}
          action={
            <SmallButton onClick={() => setEvents((list) => list.filter((e) => e.id !== ev.id))} aria-label={`Xoá ${ev.title}`}>
              Xoá
            </SmallButton>
          }
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Loại sự kiện">
              <select
                className={inputCls}
                value={ev.kind}
                onChange={(e) => {
                  const kind = e.target.value as EventKind;
                  // Tự đổi tiêu đề nếu người dùng chưa đặt tiêu đề riêng
                  const autoTitle = ev.title === EVENT_KIND_LABEL[ev.kind] || !ev.title;
                  patchEvent(ev.id, { kind, ...(autoTitle ? { title: EVENT_KIND_LABEL[kind] } : {}) });
                }}
              >
                {EVENT_KIND_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Tiêu đề hiển thị">
              <input className={inputCls} value={ev.title} onChange={(e) => patchEvent(ev.id, { title: e.target.value })} />
            </Field>
            <Field label="Ngày giờ" hint="Giờ Việt Nam (GMT+7)">
              <input
                type="datetime-local"
                className={inputCls}
                value={toLocalInput(ev.startsAt)}
                onChange={(e) => patchEvent(ev.id, { startsAt: fromLocalInput(e.target.value) })}
              />
            </Field>
            <Field label="Ngày âm lịch (không bắt buộc)" hint="Ví dụ: Tức ngày 03 tháng 12 năm Bính Ngọ">
              <input className={inputCls} value={ev.lunarDate ?? ""} onChange={(e) => patchEvent(ev.id, { lunarDate: e.target.value || undefined })} />
            </Field>
          </div>
          <Field label="Địa điểm">
            <input className={inputCls} placeholder="Nhà hàng / tư gia…" value={ev.venueName} onChange={(e) => patchEvent(ev.id, { venueName: e.target.value })} />
          </Field>
          <Field label="Địa chỉ">
            <input className={inputCls} value={ev.address} onChange={(e) => patchEvent(ev.id, { address: e.target.value })} />
          </Field>
          <Field label="Link Google Maps (không bắt buộc)" hint="Để trống: tự tìm theo địa điểm + địa chỉ.">
            <input
              type="url"
              inputMode="url"
              className={inputCls}
              value={ev.mapUrl ?? ""}
              onChange={(e) => patchEvent(ev.id, { mapUrl: e.target.value || undefined })}
            />
          </Field>
        </Card>
      ))}
      <SmallButton onClick={addEvent} className="justify-self-start px-4 py-2 text-sm">
        + Thêm sự kiện
      </SmallButton>
    </div>
  );
}
