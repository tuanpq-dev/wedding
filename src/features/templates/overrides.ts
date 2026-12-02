import type { SectionComponent, SectionType } from "@/features/invitation/types";
import { ClassicRedCover } from "./classic-red/cover";

/** Template nào muốn giao diện riêng cho section nào thì khai báo ở đây. */
export const templateSectionOverrides: Record<string, Partial<Record<SectionType, SectionComponent>>> = {
  "classic-red": { cover: ClassicRedCover },
};
