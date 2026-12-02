"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { mainNav } from "@/config/site";
import { cn } from "@/lib/utils";

const isActive = (pathname: string | null, href: string) =>
  pathname !== null && (pathname === href || pathname.startsWith(`${href}/`));

/** Link điều hướng. Độ đậm chữ KHÔNG đổi theo trạng thái active → không xô lệch bố cục. */
function NavLinks({ pathname, onNavigate, className }: { pathname: string | null; onNavigate?: () => void; className?: string }) {
  return mainNav.map((item) => {
    const active = isActive(pathname, item.href);
    return (
      <Link
        key={item.href}
        href={item.href}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        className={cn(
          // Gạch chân vàng bằng ::after (scale) → không đổi kích thước link, không xô bố cục
          "relative px-4 py-2 font-display text-[1.05rem] tracking-wide transition-colors",
          "after:absolute after:inset-x-4 after:bottom-0.5 after:h-px after:origin-center after:bg-gold-500 after:transition-transform after:duration-300",
          active ? "text-rose-700 after:scale-x-100" : "text-stone-700 after:scale-x-0 hover:text-rose-700 hover:after:scale-x-100",
          className,
        )}
      >
        {item.label}
      </Link>
    );
  });
}

/* ---------- Cột giữa (desktop) ---------- */
export function DesktopNavView({ pathname }: { pathname: string | null }) {
  return (
    <nav aria-label="Điều hướng chính" className="hidden items-center gap-1 md:flex">
      <NavLinks pathname={pathname} />
    </nav>
  );
}
export function DesktopNav() {
  return <DesktopNavView pathname={usePathname()} />;
}

/* ---------- Menu mobile ---------- */
export function MobileMenuView({ pathname }: { pathname: string | null }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Đóng menu" : "Mở menu"}
        className="grid size-10 place-items-center rounded-full text-rose-800 hover:bg-blush-100"
      >
        <svg viewBox="0 0 24 24" aria-hidden className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Điều hướng chính"
          className="absolute inset-x-0 top-full flex flex-col items-center gap-1 border-b border-gold-300/50 bg-ivory/95 px-4 py-4 shadow-lg shadow-rose-900/5 backdrop-blur"
        >
          <NavLinks pathname={pathname} onNavigate={() => setOpen(false)} className="py-3" />
        </nav>
      )}
    </div>
  );
}
export function MobileMenu() {
  return <MobileMenuView pathname={usePathname()} />;
}
