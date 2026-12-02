import Link from "next/link";
import { LogoMark } from "@/components/brand/logo";
import { FloralCorner } from "@/components/decor/floral-corner";
import { Flourish } from "@/components/decor/flourish";
import { Sparkles } from "@/components/decor/sparkles";
import { Container } from "@/components/ui/container";
import { mainNav, siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-gold-300/40 bg-blush-50">
      <Sparkles />
      <FloralCorner className="absolute -top-2 -left-2 text-gold-500/70" />
      <FloralCorner className="absolute -top-2 -right-2 -scale-x-100 text-gold-500/70" />
      <Container className="relative flex flex-col items-center gap-4 py-16 text-center">
        <LogoMark className="size-12" />
        <p className="font-script text-4xl text-rose-700 sm:text-5xl">Trăm năm hạnh phúc</p>
        <Flourish className="text-gold-500" />
        <nav aria-label="Liên kết chân trang" className="mt-2 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {mainNav.map((item) => (
            <Link key={item.href} href={item.href} className="font-display text-stone-700 transition-colors hover:text-rose-700">
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="mt-4 text-xs tracking-wide text-stone-600">
          © {siteConfig.name} · Thiệp cưới online cho các cặp đôi Việt
        </p>
      </Container>
    </footer>
  );
}
