import type { InvitationTheme, SectionType } from "@/features/invitation/types";

export type TemplateTier = "free" | "premium";

export interface TemplateDefinition {
  id: string;
  name: string;
  description: string;
  tier: TemplateTier;
  tags: string[];
  theme: InvitationTheme;
  /** Thứ tự section mặc định khi tạo thiệp mới từ template */
  defaultSections: SectionType[];
}
