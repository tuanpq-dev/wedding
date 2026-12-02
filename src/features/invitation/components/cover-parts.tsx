import { Suspense } from "react";
import { cn } from "@/lib/utils";
import type { RenderMode } from "../types";
import { GreetingText, GuestGreeting } from "./guest-greeting";

/** Chiều cao bìa: do InvitationRenderer đặt qua --inv-cover-h (toàn màn hình, hoặc 100% khung thumbnail). */
export const COVER_HEIGHT = "min-h-(--inv-cover-h)";

/** Tên cô dâu chú rể: <h1> trên trang thiệp thật, <p> khi nhúng/thu nhỏ (tránh nhiều h1). */
export function CoverHeading({
  mode,
  className,
  children,
}: {
  mode: RenderMode;
  className?: string;
  children: React.ReactNode;
}) {
  const Tag = mode === "page" ? "h1" : "p";
  return <Tag className={cn("font-inv-script leading-tight", className)}>{children}</Tag>;
}

/** Dòng "Trân trọng kính mời …" — đọc ?to= ở client. Ẩn trong thumbnail. */
export function CoverGreeting({ mode, className }: { mode: RenderMode; className?: string }) {
  if (mode === "thumbnail") return null;
  return (
    <div className={className}>
      <Suspense fallback={<GreetingText />}>
        <GuestGreeting />
      </Suspense>
    </div>
  );
}

/** Chữ cái đầu của tên gọi (tên tiếng Việt: lấy từ cuối) — dùng cho monogram */
export function initialOf(name: string) {
  const parts = name.trim().split(/\s+/);
  return (parts.at(-1) ?? name).charAt(0).toUpperCase();
}
