import "server-only";
import type { Viewer } from "@/features/billing/entitlements";
import { MOCK_USERS } from "@/server/users/mock-data";

/**
 * Người dùng hiện tại. TODO(auth): đọc phiên từ cookies (Supabase Auth).
 * Khi đó mọi nơi gọi hàm này phải nằm trong <Suspense> (dữ liệu theo request).
 */
export async function getViewer(): Promise<Viewer> {
  return MOCK_USERS[0];
}
