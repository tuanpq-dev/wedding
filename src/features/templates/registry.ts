import type { InvitationTheme } from "@/features/invitation/types";
import { classicRed } from "./classic-red/meta";
import { minimalWhite } from "./minimal-white/meta";
import type { TemplateDefinition } from "./types";

/**
 * Danh sách template (chỉ metadata, không chứa component → nhẹ, dùng được ở sitemap, gallery…).
 * Thêm template mới: tạo features/templates/<id>/meta.ts rồi đăng ký ở đây.
 */
export const TEMPLATES: readonly TemplateDefinition[] = [classicRed, minimalWhite];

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
