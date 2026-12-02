import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
];

const nextConfig: NextConfig = {
  // Cache Components + Partial Prerendering: HTML shell tĩnh phục vụ từ CDN,
  // phần động (RSVP, tên khách…) stream sau.
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30, // ảnh cưới hiếm khi đổi → cache 30 ngày
    remotePatterns: [
      // Ảnh QR mừng cưới (VietQR)
      { protocol: "https", hostname: "img.vietqr.io" },
      // TODO: thêm domain storage (Supabase/S3/R2) khi có upload ảnh
    ],
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
