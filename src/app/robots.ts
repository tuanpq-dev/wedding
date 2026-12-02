import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // /thiep/* KHÔNG chặn ở đây để Zalo/Facebook vẫn đọc được OG;
      // trang thiệp tự gắn meta noindex để bảo vệ riêng tư.
      disallow: ["/dashboard", "/api/"],
    },
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  };
}
