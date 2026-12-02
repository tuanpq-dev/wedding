import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { Invitation } from "@/features/invitation/types";
import { MOCK_INVITATIONS } from "./mock-data";

/**
 * Tầng truy cập dữ liệu thiệp. Hàm đọc công khai được cache ("use cache")
 * và gắn tag → khi người dùng sửa thiệp chỉ cần updateTag(invitationTag(slug)).
 */
export const invitationTag = (slug: string) => `invitation:${slug}`;

export async function getPublishedInvitationBySlug(slug: string): Promise<Invitation | null> {
  "use cache";
  cacheTag(invitationTag(slug));
  cacheLife("days");
  // TODO(db): SELECT * FROM invitations WHERE slug = $1 AND status = 'published'
  return MOCK_INVITATIONS.find((i) => i.slug === slug && i.status === "published") ?? null;
}

/** Slug được prerender lúc build. Cache Components yêu cầu ít nhất 1 phần tử. */
export async function getPrerenderSlugs(): Promise<string[]> {
  "use cache";
  cacheLife("hours");
  return MOCK_INVITATIONS.filter((i) => i.status === "published").map((i) => i.slug);
}

/** Không cache: dùng trong server action / trang quản lý cần dữ liệu mới nhất */
export async function getInvitationById(id: string): Promise<Invitation | null> {
  return MOCK_INVITATIONS.find((i) => i.id === id) ?? null;
}

export async function listInvitationsByOwner(ownerId: string): Promise<Invitation[]> {
  return MOCK_INVITATIONS.filter((i) => i.ownerId === ownerId);
}
