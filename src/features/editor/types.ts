import type { Invitation } from "@/features/invitation/types";

/** Cập nhật bản nháp bằng hàm thuần (không mutate) */
export type UpdateDraft = (fn: (draft: Invitation) => Invitation) => void;

export interface PanelProps {
  draft: Invitation;
  update: UpdateDraft;
  canUsePremium: boolean;
}
