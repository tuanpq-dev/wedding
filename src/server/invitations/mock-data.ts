import "server-only";
import type { Invitation } from "@/features/invitation/types";
import { classicRed } from "@/features/templates/classic-red/meta";
import { DEMO_CONTENT } from "@/features/templates/demo";

/** Dữ liệu giả lập — sẽ thay bằng database (Supabase/Postgres). */
export const MOCK_INVITATIONS: Invitation[] = [
  {
    id: "inv_01",
    slug: "minh-tuan-thu-ha",
    ownerId: "user_demo",
    templateId: classicRed.id,
    plan: "free",
    status: "published",
    sections: classicRed.defaultSections.map((type) => ({ id: type, type, enabled: true })),
    content: DEMO_CONTENT,
    createdAt: "2026-12-01T09:00:00+07:00",
    updatedAt: "2026-12-01T09:00:00+07:00",
  },
];
