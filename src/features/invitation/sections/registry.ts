import type { SectionComponent, SectionType } from "../types";
import { CountdownSection } from "./countdown-section";
import { CoupleSection } from "./couple";
import { CoverSection } from "./cover";
import { EventsSection } from "./events";
import { FooterSection } from "./footer";
import { GallerySection } from "./gallery";
import { GiftSection } from "./gift";
import { InvitationMessageSection } from "./invitation-message";
import { RsvpSection } from "./rsvp";

/** Component mặc định cho từng loại section. Template có thể ghi đè từng cái (xem templates/overrides.ts). */
export const defaultSections: Record<SectionType, SectionComponent> = {
  cover: CoverSection,
  invitation: InvitationMessageSection,
  couple: CoupleSection,
  countdown: CountdownSection,
  events: EventsSection,
  gallery: GallerySection,
  gift: GiftSection,
  rsvp: RsvpSection,
  footer: FooterSection,
};

/** Tên hiển thị trong trình chỉnh sửa */
export const SECTION_LABEL: Record<SectionType, string> = {
  cover: "Ảnh bìa",
  invitation: "Lời mời & gia đình",
  couple: "Cô dâu & chú rể",
  countdown: "Đếm ngược",
  events: "Sự kiện & địa điểm",
  gallery: "Album ảnh",
  gift: "Mừng cưới (QR)",
  rsvp: "Xác nhận tham dự",
  footer: "Lời cảm ơn",
};
