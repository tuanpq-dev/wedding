import type { EventKind, FontKey, GiftAccount } from "@/features/invitation/types";

export const FONT_OPTIONS: { key: FontKey; label: string }[] = [
  { key: "playfair", label: "Playfair Display — serif cổ điển" },
  { key: "cormorant", label: "Cormorant Garamond — serif mảnh" },
  { key: "great-vibes", label: "Great Vibes — viết tay bay bướm" },
  { key: "dancing", label: "Dancing Script — viết tay mềm mại" },
  { key: "be-vietnam", label: "Be Vietnam Pro — hiện đại, dễ đọc" },
];

export const EVENT_KIND_OPTIONS: { value: EventKind; label: string }[] = [
  { value: "le-an-hoi", label: "Lễ Ăn Hỏi" },
  { value: "le-vu-quy", label: "Lễ Vu Quy" },
  { value: "le-thanh-hon", label: "Lễ Thành Hôn" },
  { value: "tiec-cuoi", label: "Tiệc Cưới" },
];

/** Mã BIN ngân hàng (Napas) dùng để tạo QR VietQR */
export const BANKS: { bin: string; name: string }[] = [
  { bin: "970436", name: "Vietcombank" },
  { bin: "970415", name: "VietinBank" },
  { bin: "970418", name: "BIDV" },
  { bin: "970405", name: "Agribank" },
  { bin: "970407", name: "Techcombank" },
  { bin: "970422", name: "MB Bank" },
  { bin: "970416", name: "ACB" },
  { bin: "970432", name: "VPBank" },
  { bin: "970423", name: "TPBank" },
  { bin: "970403", name: "Sacombank" },
];

export const GIFT_OWNER_OPTIONS: { value: GiftAccount["owner"]; label: string }[] = [
  { value: "chu-re", label: "Chú rể" },
  { value: "co-dau", label: "Cô dâu" },
];

/** ISO "2027-01-10T17:30:00+07:00" ↔ giá trị input datetime-local (giờ Việt Nam) */
export const toLocalInput = (iso: string) => (iso ? iso.slice(0, 16) : "");
export const fromLocalInput = (v: string) => (v ? `${v}:00+07:00` : "");
