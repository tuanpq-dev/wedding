import type { Invitation } from "@/features/invitation/types";

/**
 * Lưu bản nháp thiệp trên trình duyệt (localStorage) — tạm thời trước khi có database.
 * Khi chuyển sang Supabase chỉ cần thay 3 hàm load/save/clear (giữ nguyên chữ ký).
 */
const VERSION = 1;
const keyOf = (id: string) => `thiepcuoi:draft:v${VERSION}:${id}`;

export interface StoredDraft {
  version: number;
  savedAt: string;
  invitation: Invitation;
}

/** Kiểm tra tối thiểu để không nạp dữ liệu hỏng/cũ */
function isInvitation(x: unknown): x is Invitation {
  const v = x as Invitation | null;
  return (
    !!v &&
    typeof v === "object" &&
    typeof v.id === "string" &&
    typeof v.templateId === "string" &&
    Array.isArray(v.sections) &&
    !!v.content &&
    typeof v.content.groom?.shortName === "string" &&
    typeof v.content.bride?.shortName === "string" &&
    Array.isArray(v.content.events) &&
    Array.isArray(v.content.giftAccounts)
  );
}

export function loadDraft(id: string): StoredDraft | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(keyOf(id));
    if (!raw) return null;
    const data = JSON.parse(raw) as StoredDraft;
    return data?.version === VERSION && isInvitation(data.invitation) ? data : null;
  } catch {
    return null;
  }
}

/** Trả về bản đã lưu, hoặc null nếu lỗi (vd. bộ nhớ đầy, chế độ ẩn danh chặn storage) */
export function saveDraft(invitation: Invitation): StoredDraft | null {
  try {
    const data: StoredDraft = { version: VERSION, savedAt: new Date().toISOString(), invitation };
    window.localStorage.setItem(keyOf(invitation.id), JSON.stringify(data));
    return data;
  } catch {
    return null;
  }
}

export function clearDraft(id: string) {
  try {
    window.localStorage.removeItem(keyOf(id));
  } catch {
    /* bỏ qua */
  }
}
