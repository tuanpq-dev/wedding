import type { InvitationTheme } from "@/features/invitation/types";
import { blushFloral } from "./blush-floral/meta";
import { classicRed } from "./classic-red/meta";
import { lotusPink } from "./lotus-pink/meta";
import { minimalWhite } from "./minimal-white/meta";
import { royalNavy } from "./royal-navy/meta";
import type { TemplateDefinition } from "./types";
import { vintageSage } from "./vintage-sage/meta";

/**
 * Danh sách template (chỉ metadata, không chứa component → nhẹ, dùng được ở sitemap, gallery…).
 * Thêm template mới: tạo features/templates/<id>/meta.ts (+ cover.tsx) rồi đăng ký ở đây và overrides.ts.
 * Thứ tự: miễn phí trước, premium sau.
 */
export const TEMPLATES: readonly TemplateDefinition[] = [
  classicRed,
  vintageSage,
  blushFloral,
  royalNavy,
  lotusPink,
  minimalWhite,
];

export const FEATURED_TEMPLATES = TEMPLATES.filter((t) => t.featured);

export const DEFAULT_TEMPLATE_ID = classicRed.id;

export function findTemplate(id: string) {
  return TEMPLATES.find((t) => t.id === id);
}

export function getTemplate(id: string): TemplateDefinition {
  return findTemplate(id) ?? classicRed;
}

export function resolveTheme(template: TemplateDefinition, overrides?: Partial<InvitationTheme>): InvitationTheme {
  return { ...template.theme, ...overrides };
}
