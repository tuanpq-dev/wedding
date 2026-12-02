import type { SectionComponent, SectionType } from "@/features/invitation/types";
import { BlushFloralCover } from "./blush-floral/cover";
import { ClassicRedCover } from "./classic-red/cover";
import { LotusPinkCover } from "./lotus-pink/cover";
import { RoyalNavyCover } from "./royal-navy/cover";
import { VintageSageCover } from "./vintage-sage/cover";

/** Template nào muốn giao diện riêng cho section nào thì khai báo ở đây. */
export const templateSectionOverrides: Record<string, Partial<Record<SectionType, SectionComponent>>> = {
  "classic-red": { cover: ClassicRedCover },
  "vintage-sage": { cover: VintageSageCover },
  "blush-floral": { cover: BlushFloralCover },
  "royal-navy": { cover: RoyalNavyCover },
  "lotus-pink": { cover: LotusPinkCover },
};
