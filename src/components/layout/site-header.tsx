import { Suspense } from "react";
import { Logo } from "@/components/brand/logo";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { DesktopNav, DesktopNavView, MobileMenu, MobileMenuView } from "./main-nav";

/**
 * Header toàn cục — nằm ở root layout nên KHÔNG bị render lại khi chuyển trang.
 * Bố cục 3 cột cân đối: [logo | điều hướng (giữa) | hành động].
 * Giữ component tĩnh (không đọc cookies/headers); phần phụ thuộc request đặt trong <Suspense>
 * với fallback có cùng kích thước để không nháy bố cục.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 h-(--header-h) border-b border-gold-300/40 bg-ivory/85 backdrop-blur-md">
      <Container className="relative grid h-full grid-cols-[1fr_auto] items-center gap-4 md:grid-cols-[1fr_auto_1fr]">
        <Logo className="justify-self-start" />

        <Suspense fallback={<DesktopNavView pathname={null} />}>
          <DesktopNav />
        </Suspense>

        <div className="flex items-center gap-2 justify-self-end">
          {/* TODO(auth): nút Đăng nhập / avatar — bọc <Suspense> vì đọc cookies */}
          <ButtonLink href="/dashboard" size="sm">
            Tạo thiệp
          </ButtonLink>
          <Suspense fallback={<MobileMenuView pathname={null} />}>
            <MobileMenu />
          </Suspense>
        </div>
      </Container>
    </header>
  );
}
