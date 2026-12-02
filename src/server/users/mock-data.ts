import "server-only";
import type { UserRole, Viewer } from "@/features/billing/entitlements";

/**
 * Tài khoản giả lập. Vai trò của tài khoản demo lấy từ DEMO_USER_ROLE (mặc định "admin"
 * để xem toàn bộ tính năng Premium). TODO(auth): thay bằng bảng profiles + phiên đăng nhập.
 */
const demoRole: UserRole = process.env.DEMO_USER_ROLE === "user" ? "user" : "admin";

export const MOCK_USERS: Viewer[] = [{ id: "user_demo", name: "Tài khoản demo", role: demoRole }];

export const findUser = (id: string) => MOCK_USERS.find((u) => u.id === id) ?? null;
