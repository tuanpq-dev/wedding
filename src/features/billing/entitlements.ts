import type { Invitation, SectionType } from "@/features/invitation/types";
import type { TemplateDefinition } from "@/features/templates/types";

/**
 * Quyền lợi theo gói. Nguồn sự thật duy nhất để kiểm tra "được dùng tính năng X không".
 * Admin luôn có toàn quyền Premium (để xem/kiểm thử mọi tính năng).
 */
export type UserRole = "user" | "admin";

export interface Viewer {
  id: string;
  name: string;
  role: UserRole;
}

export interface Entitlements {
  isAdmin: boolean;
  /** Có quyền Premium (admin hoặc thiệp đã nâng cấp) */
  premium: boolean;
  premiumTemplates: boolean;
  removeBranding: boolean;
  giftQr: boolean;
  music: boolean;
  unlimitedGuests: boolean;
}

export function getEntitlements(viewer: Pick<Viewer, "role">, invitation?: Pick<Invitation, "plan">): Entitlements {
  const isAdmin = viewer.role === "admin";
  const premium = isAdmin || invitation?.plan === "premium";
  return {
    isAdmin,
    premium,
    premiumTemplates: premium,
    removeBranding: premium,
    giftQr: premium,
    music: premium,
    unlimitedGuests: premium,
  };
}

export const canUseTemplate = (e: Entitlements, t: Pick<TemplateDefinition, "tier">) => t.tier === "free" || e.premiumTemplates;

/** Section chỉ hiển thị với thiệp Premium */
export const PREMIUM_SECTIONS: readonly SectionType[] = ["gift"];

export const PREMIUM_FEATURES = [
  "Tất cả mẫu thiệp Premium",
  "Bỏ logo trên thiệp",
  "Hộp mừng cưới QR",
  "Nhạc nền",
  "Link cá nhân hoá & khách mời không giới hạn",
] as const;
