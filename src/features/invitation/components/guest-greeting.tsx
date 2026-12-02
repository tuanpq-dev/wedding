"use client";

import { useSearchParams } from "next/navigation";

/**
 * Lời mời cá nhân hoá theo link: /thiep/minh-tuan-thu-ha?to=Anh%20Minh
 * Đọc ở client để trang thiệp vẫn là HTML tĩnh (cache CDN cho mọi khách).
 */
export function GuestGreeting() {
  const to = useSearchParams().get("to")?.trim().slice(0, 60);
  return <GreetingText name={to || undefined} />;
}

export function GreetingText({ name }: { name?: string }) {
  return (
    <p className="text-sm tracking-wide opacity-90">
      Trân trọng kính mời <span className="font-inv-heading text-lg font-semibold">{name ?? "Quý khách"}</span>
    </p>
  );
}
