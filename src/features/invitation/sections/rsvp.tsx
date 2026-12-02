import type { SectionProps } from "../types";
import { SectionShell, SectionTitle } from "../components/section-title";
import { LazyRsvpForm } from "./rsvp-form-lazy";

const field = "h-12 rounded-xl border border-inv-accent/40 bg-white/70 px-4 text-left text-sm leading-[3rem] opacity-70";

/**
 * Bản xem trước của form (khung xem thử mẫu / editor): tĩnh, không JS, không gọi server action
 * → không tạo RSVP giả, không báo lỗi "thiệp chưa xuất bản".
 */
function RsvpPreview() {
  return (
    <div className="grid gap-3" aria-label="Xem trước form xác nhận tham dự">
      <div className={field}>Tên của bạn</div>
      <div className="grid grid-cols-2 gap-3">
        <div className={field}>Có, mình sẽ đến</div>
        <div className={field}>Rất tiếc, không thể</div>
      </div>
      <div className="h-12 rounded-full bg-inv-primary/60 text-center text-sm leading-[3rem] font-medium text-white">Gửi xác nhận</div>
      <p className="text-center text-xs opacity-70">Xem trước — khách mời sẽ gửi xác nhận tại đây trên thiệp thật.</p>
    </div>
  );
}

export function RsvpSection({ invitation, section, mode }: SectionProps) {
  return (
    <SectionShell id="xac-nhan">
      <SectionTitle eyebrow="RSVP">{section.title ?? "Xác nhận tham dự"}</SectionTitle>
      {mode === "page" ? <LazyRsvpForm invitationId={invitation.id} /> : <RsvpPreview />}
    </SectionShell>
  );
}
