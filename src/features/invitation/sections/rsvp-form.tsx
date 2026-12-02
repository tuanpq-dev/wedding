"use client";

import { useActionState } from "react";
import { submitRsvp, type RsvpState } from "../actions/rsvp";

const initialState: RsvpState = { status: "idle" };
const inputCls =
  "w-full rounded-xl border border-inv-accent/40 bg-white px-4 py-3 text-base outline-none focus:border-inv-primary";

export function RsvpForm({ invitationId }: { invitationId: string }) {
  const [state, action, pending] = useActionState(submitRsvp, initialState);

  if (state.status === "success") {
    return (
      <p className="rounded-2xl bg-white/70 p-6 text-center font-medium" role="status">
        {state.message}
      </p>
    );
  }

  const err = state.fieldErrors;
  return (
    <form action={action} className="grid gap-4" noValidate>
      <input type="hidden" name="invitationId" value={invitationId} />

      <label className="grid gap-1.5">
        <span className="text-sm font-medium">Tên của bạn</span>
        <input name="name" required maxLength={80} autoComplete="name" className={inputCls} />
        {err?.name && <span className="text-sm text-red-700">{err.name[0]}</span>}
      </label>

      <fieldset className="grid gap-2">
        <legend className="mb-1.5 text-sm font-medium">Bạn sẽ tham dự chứ?</legend>
        <div className="grid grid-cols-2 gap-3">
          {[
            ["yes", "Có, mình sẽ đến"],
            ["no", "Rất tiếc, không thể"],
          ].map(([value, label]) => (
            <label
              key={value}
              className="flex items-center gap-2 rounded-xl border border-inv-accent/40 bg-white px-4 py-3 has-checked:border-inv-primary"
            >
              <input type="radio" name="attending" value={value} className="accent-(--inv-primary)" />
              <span className="text-sm">{label}</span>
            </label>
          ))}
        </div>
        {err?.attending && <span className="text-sm text-red-700">{err.attending[0]}</span>}
      </fieldset>

      <div className="grid grid-cols-2 gap-3">
        <label className="grid gap-1.5">
          <span className="text-sm font-medium">Số người</span>
          <select name="guests" defaultValue="1" className={inputCls}>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-1.5">
          <span className="text-sm font-medium">Bạn là khách</span>
          <select name="side" defaultValue="nha-trai" className={inputCls}>
            <option value="nha-trai">Nhà trai</option>
            <option value="nha-gai">Nhà gái</option>
          </select>
        </label>
      </div>

      <label className="grid gap-1.5">
        <span className="text-sm font-medium">Lời chúc (không bắt buộc)</span>
        <textarea name="message" rows={3} maxLength={500} className={inputCls} />
      </label>

      {state.status === "error" && state.message && (
        <p className="text-sm text-red-700" role="alert">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="h-12 rounded-full bg-inv-primary font-medium text-white disabled:opacity-60"
      >
        {pending ? "Đang gửi…" : "Gửi xác nhận"}
      </button>
    </form>
  );
}
