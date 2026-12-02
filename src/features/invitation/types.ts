/**
 * Mô hình dữ liệu thiệp cưới.
 * Thiệp = template + theme (tuỳ biến) + danh sách section (bật/tắt, sắp xếp) + nội dung.
 * Cấu trúc này lưu thẳng vào DB dạng JSON (jsonb) để thêm section mới không cần migrate.
 */

export type FontKey = "be-vietnam" | "playfair" | "great-vibes" | "cormorant" | "dancing";

export const SECTION_TYPES = [
  "cover",
  "invitation",
  "couple",
  "countdown",
  "events",
  "gallery",
  "gift",
  "rsvp",
  "footer",
] as const;
export type SectionType = (typeof SECTION_TYPES)[number];

export interface SectionConfig {
  id: string;
  type: SectionType;
  enabled: boolean;
  /** Ghi đè tiêu đề mặc định của section */
  title?: string;
}

export interface InvitationTheme {
  primary: string;
  accent: string;
  background: string;
  foreground: string;
  headingFont: FontKey;
  bodyFont: FontKey;
  scriptFont: FontKey;
}

export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
  blurDataURL?: string;
}

export interface Person {
  fullName: string;
  /** Tên gọi ngắn hiển thị trên bìa, ví dụ "Minh Tuấn" */
  shortName: string;
  father?: string;
  mother?: string;
  /** Địa chỉ tư gia (hiển thị phần "Nhà trai / Nhà gái") */
  address?: string;
  bio?: string;
  photo?: Photo;
}

export type EventKind = "le-an-hoi" | "le-vu-quy" | "le-thanh-hon" | "tiec-cuoi";

export interface WeddingEvent {
  id: string;
  kind: EventKind;
  title: string;
  /** ISO 8601 kèm múi giờ, ví dụ "2027-01-10T17:30:00+07:00" */
  startsAt: string;
  /** Ví dụ "Tức ngày 03 tháng 12 năm Bính Ngọ" */
  lunarDate?: string;
  venueName: string;
  address: string;
  mapUrl?: string;
}

export interface GiftAccount {
  owner: "chu-re" | "co-dau";
  bankName: string;
  /** Mã BIN ngân hàng (Napas) để tạo QR VietQR */
  bankBin: string;
  accountNumber: string;
  accountName: string;
}

export interface InvitationContent {
  groom: Person;
  bride: Person;
  /** Lời mời */
  message: string;
  quote?: string;
  coverPhoto?: Photo;
  gallery: Photo[];
  events: WeddingEvent[];
  giftAccounts: GiftAccount[];
  musicUrl?: string;
}

export type InvitationPlan = "free" | "premium";
export type InvitationStatus = "draft" | "published";

export interface Invitation {
  id: string;
  slug: string;
  ownerId: string;
  templateId: string;
  plan: InvitationPlan;
  status: InvitationStatus;
  /** Chỉ lưu phần người dùng đổi; phần còn lại lấy từ template */
  theme?: Partial<InvitationTheme>;
  sections: SectionConfig[];
  content: InvitationContent;
  createdAt: string;
  updatedAt: string;
}

/**
 * page: trang thiệp thật (tên cô dâu chú rể là <h1>)
 * embedded: nhúng trong trang khác (xem thử mẫu, editor) → không dùng <h1>
 * thumbnail: ảnh thu nhỏ trong thẻ mẫu → chỉ bìa, không hiệu ứng nặng, không lời mời khách
 */
export type RenderMode = "page" | "embedded" | "thumbnail";

export interface SectionProps {
  invitation: Invitation;
  section: SectionConfig;
  mode: RenderMode;
}

export type SectionComponent = (props: SectionProps) => React.ReactNode | Promise<React.ReactNode>;
