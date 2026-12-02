import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { Invitation } from "@/features/invitation/types";
import { findUser } from "@/server/users/mock-data";
import { MOCK_INVITATIONS } from "./mock-data";

/**
 * Tầng truy cập dữ liệu thiệp. Hàm đọc công khai được cache ("use cache")
 * và gắn tag → khi người dùng sửa thiệp chỉ cần updateTag(invitationTag(slug)).
 */
export const invitationTag = (slug: string) => `invitation:${slug}`;

/** Gói hiệu lực: thiệp của tài khoản admin luôn là Premium. */
function withEffectivePlan(inv: Invitation): Invitation {
  return findUser(inv.ownerId)?.role === "admin" ? { ...inv, plan: "premium" } : inv;
}

export async function getPublishedInvitationBySlug(slug: string): Promise<Invitation | null> {
  "use cache";
  cacheTag(invitationTag(slug));
  cacheLife("days");
  // TODO(db): SELECT * FROM invitations WHERE slug = $1 AND status = 'published'
  const inv = MOCK_INVITATIONS.find((i) => i.slug === slug && i.status === "published");
  return inv ? withEffectivePlan(inv) : null;
}

/** Slug được prerender lúc build. Cache Components yêu cầu ít nhất 1 phần tử. */
export async function getPrerenderSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("hours");
  return MOCK_INVITATIONS.filter((i) => i.status === "published").map((i) => i.slug);
}

/** Không cache: dùng trong server action / trang quản lý cần dữ liệu mới nhất */
export async function getInvitationById(id: string): Promise<Invitation | null> {
  const inv = MOCK_INVITATIONS.find((i) => i.id === id);
  return inv ? withEffectivePlan(inv) : null;
}

export async function listInvitationsByOwner(ownerId: string): Promise<Invitation[]> {
  return MOCK_INVITATIONS.filter((i) => i.ownerId === ownerId).map(withEffectivePlan);
}
