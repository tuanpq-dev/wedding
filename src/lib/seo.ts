import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface CreateMetadataInput {
  title?: string;
  description?: string;
  /** Đường dẫn tương đối, ví dụ "/mau-thiep". Dùng cho canonical + og:url */
  path: string;
  noIndex?: boolean;
  /** Ảnh OG tuỳ chỉnh. Bỏ trống để dùng opengraph-image.tsx theo route */
  images?: NonNullable<Metadata["openGraph"]>["images"];
}

/**
 * Tạo Metadata đầy đủ cho một trang.
 * Lưu ý: Next.js merge openGraph theo kiểu "ghi đè cả object", nên helper
 * luôn trả về openGraph hoàn chỉnh để không mất siteName/locale.
 */
export function createMetadata({
  title,
  description = siteConfig.description,
  path,
  noIndex,
  images,
}: CreateMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      url: path,
      title: title ?? siteConfig.name,
      description,
      ...(images ? { images } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: title ?? siteConfig.name,
      description,
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}
