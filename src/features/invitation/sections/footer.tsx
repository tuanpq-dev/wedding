import Link from "next/link";
import { siteConfig } from "@/config/site";
import type { SectionProps } from "../types";
import { coupleNames } from "../utils";

export function FooterSection({ invitation }: SectionProps) {
  return (
    <footer className="px-6 pt-10 pb-24 text-center">
      <p className="font-inv-script text-4xl text-inv-primary">Thank you!</p>
      <p className="mt-2 text-sm opacity-80">
        Sự hiện diện của bạn là niềm vinh hạnh cho gia đình chúng mình · {coupleNames(invitation)}
      </p>
      {/* Gói miễn phí hiển thị "watermark" — kênh marketing tự nhiên */}
      {invitation.plan === "free" && (
        <p className="mt-8 text-xs opacity-85">
          Thiệp được tạo bởi{" "}
          <Link href="/" className="underline underline-offset-2">
            {siteConfig.name}
          </Link>{" "}
          · Tạo thiệp cưới miễn phí
        </p>
      )}
    </footer>
  );
}
