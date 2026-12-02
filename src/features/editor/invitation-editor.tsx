"use client";

import Link from "next/link";
import { useDeferredValue, useEffect, useRef, useState } from "react";
import { InvitationRenderer } from "@/features/invitation/invitation-renderer";
import type { Invitation } from "@/features/invitation/types";
import { cn } from "@/lib/utils";
import { DesignPanel } from "./panels/design-panel";
import { EventsPanel } from "./panels/events-panel";
import { GiftPanel } from "./panels/gift-panel";
import { InfoPanel } from "./panels/info-panel";
import { SectionsPanel } from "./panels/sections-panel";
import { clearDraft, loadDraft, saveDraft } from "./storage";
import type { UpdateDraft } from "./types";

const TABS = [
  { id: "design", label: "Mẫu & giao diện" },
  { id: "info", label: "Thông tin" },
  { id: "events", label: "Sự kiện" },
  { id: "sections", label: "Các phần" },
  { id: "gift", label: "Mừng cưới" },
] as const;
type TabId = (typeof TABS)[number]["id"];

const timeFmt = new Intl.DateTimeFormat("vi-VN", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

interface Props {
  /** Dữ liệu gốc từ server (dùng khi chưa có bản nháp / khi khôi phục) */
  initial: Invitation;
  canUsePremium: boolean;
  /** Mẫu chọn từ trang /mau-thiep (?template=) */
  initialTemplateId?: string;
}

/**
 * Trình chỉnh sửa thiệp (chỉ chạy ở client — nạp qua dynamic ssr:false).
 * Bản nháp tự lưu vào localStorage sau 500ms ngừng gõ. Xem trước cập nhật tức thì (useDeferredValue).
 */
export function InvitationEditor({ initial, canUsePremium, initialTemplateId }: Props) {
  const [stored] = useState(() => loadDraft(initial.id));
  const [draft, setDraft] = useState<Invitation>(() => {
    const base = stored?.invitation ?? initial;
    return initialTemplateId && initialTemplateId !== base.templateId
      ? { ...base, templateId: initialTemplateId, theme: undefined }
      : base;
  });
  const [savedAt, setSavedAt] = useState<string | null>(stored?.savedAt ?? null);
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">(stored ? "saved" : "idle");
  const [tab, setTab] = useState<TabId>("design");
  const [pane, setPane] = useState<"edit" | "preview">("edit");

  // Xem trước dùng giá trị trì hoãn → gõ phím không bị khựng khi thiệp render lại
  const preview = useDeferredValue(draft);

  const update: UpdateDraft = (fn) => {
    setStatus("saving");
    setDraft(fn);
  };

  // Tự lưu (debounce 500ms). Bỏ qua lần render đầu nếu không có thay đổi.
  const isFirst = useRef(true);
  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      if (draft === (stored?.invitation ?? initial)) return;
    }
    const t = setTimeout(() => {
      const res = saveDraft(draft);
      setStatus(res ? "saved" : "error");
      if (res) setSavedAt(res.savedAt);
    }, 500);
    return () => clearTimeout(t);
  }, [draft, stored, initial]);

  const reset = () => {
    if (!window.confirm("Xoá bản nháp trên trình duyệt này và quay về dữ liệu gốc?")) return;
    clearDraft(initial.id);
    isFirst.current = true;
    setDraft(initial);
    setSavedAt(null);
    setStatus("idle");
  };

  const panelProps = { draft, update, canUsePremium };

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_440px] xl:gap-10">
      {/* Thanh trạng thái */}
      <div className="flex flex-wrap items-center justify-between gap-3 lg:col-span-2">
        <p className="flex items-center gap-2 text-sm text-stone-600" role="status" aria-live="polite">
          <span
            aria-hidden
            className={cn(
              "size-2 rounded-full",
              status === "saving" && "animate-pulse bg-amber-400",
              status === "saved" && "bg-emerald-500",
              status === "error" && "bg-red-500",
              status === "idle" && "bg-stone-300",
            )}
          />
          {status === "saving" && "Đang lưu…"}
          {status === "saved" && savedAt && `Đã lưu trên trình duyệt này · ${timeFmt.format(new Date(savedAt))}`}
          {status === "error" && "Không lưu được — bộ nhớ trình duyệt bị chặn hoặc đã đầy"}
          {status === "idle" && "Chưa có thay đổi"}
        </p>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={reset}
            className="rounded-full border border-stone-300 bg-white px-3 py-1.5 text-xs whitespace-nowrap text-stone-700 hover:border-rose-400 hover:text-rose-700 sm:px-4 sm:py-2 sm:text-sm"
          >
            Khôi phục bản gốc
          </button>
          <Link
            href={`/dashboard/thiep/${initial.id}/xem-truoc`}
            target="_blank"
            className="rounded-full bg-gradient-to-br from-rose-600 to-rose-800 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-white shadow-sm sm:px-4 sm:py-2 sm:text-sm"
          >
            Xem toàn màn hình ↗
          </Link>
        </div>
      </div>

      {/* Chuyển Chỉnh sửa / Xem trước trên màn nhỏ */}
      <div className="grid grid-cols-2 rounded-full bg-white p-1 ring-1 ring-stone-200 lg:hidden" role="tablist" aria-label="Chế độ">
        {(["edit", "preview"] as const).map((p) => (
          <button
            key={p}
            type="button"
            role="tab"
            aria-selected={pane === p}
            onClick={() => setPane(p)}
            className={cn("rounded-full py-2 text-sm font-medium", pane === p ? "bg-rose-700 text-white" : "text-stone-600")}
          >
            {p === "edit" ? "Chỉnh sửa" : "Xem trước"}
          </button>
        ))}
      </div>

      {/* Cột chỉnh sửa */}
      <div className={cn("min-w-0", pane === "preview" && "hidden lg:block")}>
        <div className="no-scrollbar -mx-4 mb-5 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0" role="tablist" aria-label="Nhóm chỉnh sửa">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={cn(
                "shrink-0 rounded-full px-4 py-2 text-sm whitespace-nowrap transition",
                tab === t.id ? "bg-stone-900 text-white" : "bg-white text-stone-700 ring-1 ring-stone-200 hover:ring-rose-300",
              )}
            >
              {t.label}
            </button>
          ))}
        </div>
        {tab === "design" && <DesignPanel {...panelProps} preview={preview} />}
        {tab === "info" && <InfoPanel {...panelProps} />}
        {tab === "events" && <EventsPanel {...panelProps} />}
        {tab === "sections" && <SectionsPanel {...panelProps} />}
        {tab === "gift" && <GiftPanel {...panelProps} />}
      </div>

      {/* Cột xem trước */}
      <div className={cn("min-w-0", pane === "edit" && "hidden lg:block")}>
        <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
          <div className="mx-auto w-full max-w-[420px] overflow-hidden rounded-[2.5rem] border-8 border-stone-900 shadow-2xl">
            <div className="no-scrollbar max-h-[78svh] overflow-y-auto overscroll-contain">
              <InvitationRenderer invitation={preview} mode="embedded" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
