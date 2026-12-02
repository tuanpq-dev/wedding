import type { Invitation, InvitationContent } from "@/features/invitation/types";
import { getTemplate } from "./registry";

/** Nội dung mẫu dùng cho trang xem thử template và dữ liệu giả lập. */
export const DEMO_CONTENT: InvitationContent = {
  groom: {
    fullName: "Nguyễn Minh Tuấn",
    shortName: "Minh Tuấn",
    father: "Nguyễn Văn An",
    mother: "Lê Thị Bình",
    address: "Phường Phú Hội, TP. Huế",
    bio: "Kỹ sư phần mềm, mê cà phê và những chuyến đi xa.",
  },
  bride: {
    fullName: "Trần Thu Hà",
    shortName: "Thu Hà",
    father: "Trần Văn Cường",
    mother: "Phạm Thị Dung",
    address: "Phường Vĩnh Ninh, TP. Huế",
    bio: "Giáo viên tiểu học, thích nấu ăn và trồng hoa.",
  },
  quote: "Yêu là cùng nhau nhìn về một hướng.",
  message:
    "Trân trọng kính mời Quý khách đến dự buổi tiệc chung vui cùng gia đình chúng tôi.\nSự hiện diện của Quý khách là niềm vinh hạnh cho gia đình chúng tôi.",
  gallery: [],
  events: [
    {
      id: "ev-vu-quy",
      kind: "le-vu-quy",
      title: "Lễ Vu Quy",
      startsAt: "2027-01-10T08:00:00+07:00",
      venueName: "Tư gia nhà gái",
      address: "12 Lê Lợi, phường Vĩnh Ninh, TP. Huế",
    },
    {
      id: "ev-thanh-hon",
      kind: "le-thanh-hon",
      title: "Lễ Thành Hôn",
      startsAt: "2027-01-10T10:00:00+07:00",
      venueName: "Tư gia nhà trai",
      address: "45 Chi Lăng, phường Phú Hội, TP. Huế",
    },
    {
      id: "ev-tiec",
      kind: "tiec-cuoi",
      title: "Tiệc Cưới",
      startsAt: "2027-01-10T17:30:00+07:00",
      venueName: "Nhà hàng Hoa Sen",
      address: "1 Nguyễn Huệ, phường Vĩnh Ninh, TP. Huế",
    },
  ],
  giftAccounts: [
    {
      owner: "chu-re",
      bankName: "Vietcombank",
      bankBin: "970436",
      accountNumber: "0123456789",
      accountName: "NGUYEN MINH TUAN",
    },
  ],
};

export function buildDemoInvitation(templateId: string): Invitation {
  const template = getTemplate(templateId);
  return {
    id: `demo-${template.id}`,
    slug: `demo-${template.id}`,
    ownerId: "demo",
    templateId: template.id,
    plan: "premium",
    status: "draft", // demo không nhận RSVP thật
    sections: template.defaultSections.map((type) => ({ id: type, type, enabled: true })),
    content: DEMO_CONTENT,
    createdAt: "2026-12-01T00:00:00+07:00",
    updatedAt: "2026-12-01T00:00:00+07:00",
  };
}
