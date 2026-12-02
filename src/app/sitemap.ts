import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { TEMPLATES } from "@/features/templates/registry";

/** Chỉ trang marketing + trang mẫu thiệp. Thiệp của người dùng là riêng tư → không đưa vào. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${siteConfig.url}${path}`;
  return [
    { url: url("/"), changeFrequency: "weekly", priority: 1 },
    { url: url("/mau-thiep"), changeFrequency: "weekly", priority: 0.9 },
    { url: url("/bang-gia"), changeFrequency: "monthly", priority: 0.7 },
    ...TEMPLATES.map((t) => ({
      url: url(`/mau-thiep/${t.id}`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
