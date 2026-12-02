import type { PetalPalette } from "@/components/decor/petals";
import type { InvitationTheme, SectionType } from "@/features/invitation/types";

export type TemplateTier = "free" | "premium";

/** Kiểu hoa văn dưới tiêu đề các section */
export type TemplateOrnament = "line" | "flourish" | "sprig";

export interface TemplateDefinition {
  id: string;
  name: string;
  description: string;
  tier: TemplateTier;
  tags: string[];
  ornament: TemplateOrnament;
  /** Hoa rơi phủ toàn thiệp: bảng màu cánh hoa + có bông hồng hay không */
  petals: { palette: PetalPalette; roses: boolean };
  /** Hiển thị ở mục "Mẫu thiệp được yêu thích" trên trang chủ */
  featured?: boolean;
  theme: InvitationTheme;
  /** Thứ tự section mặc định khi tạo thiệp mới từ template */
  defaultSections: SectionType[];
}
