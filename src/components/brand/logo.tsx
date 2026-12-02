import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Biểu tượng: phong thư cưới niêm phong trái tim. Đồng bộ với src/app/icon.svg (favicon). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={cn("size-10 shrink-0", className)}>
      <defs>
        <linearGradient id="logo-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e11d48" />
          <stop offset="1" stopColor="#9f1239" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#logo-bg)" />
      <rect x="1.5" y="1.5" width="29" height="29" rx="7.5" fill="none" stroke="#e6cf9a" strokeOpacity="0.7" strokeWidth="0.8" />
      <path
        d="M7 11.5A1.5 1.5 0 0 1 8.5 10h15a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 7 21.5z"
        fill="none"
        stroke="#fff"
        strokeWidth="1.6"
      />
      <path d="M7.6 11 16 17l8.4-6" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M16 20.4c-.25 0-2.8-1.6-2.8-3.3 0-.95.72-1.6 1.5-1.6.55 0 1 .3 1.3.75.3-.45.75-.75 1.3-.75.78 0 1.5.65 1.5 1.6 0 1.7-2.55 3.3-2.8 3.3z"
        fill="#fbbf24"
      />
    </svg>
  );
}

/** Logo chỉ gồm biểu tượng; tên thương hiệu nằm trong aria-label cho trình đọc màn hình & SEO. */
export function Logo({ className, markClassName }: { className?: string; markClassName?: string }) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} – Trang chủ`}
      className={cn(
        "inline-flex rounded-xl transition-transform duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-700",
        className,
      )}
    >
      <LogoMark className={markClassName} />
    </Link>
  );
}
