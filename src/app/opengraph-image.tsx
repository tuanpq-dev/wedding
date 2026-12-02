import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { loadOgFonts, OG_SIZE } from "@/lib/og";

export const alt = `${siteConfig.name} – Tạo thiệp cưới online`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #fff1f2 0%, #ffe4e6 100%)",
          color: "#881337",
          fontFamily: "Be Vietnam Pro",
        }}
      >
        <div style={{ fontFamily: "Great Vibes", fontSize: 120 }}>{siteConfig.name}</div>
        <div style={{ fontSize: 40, marginTop: 16 }}>Tạo thiệp cưới online đẹp trong 5 phút</div>
      </div>
    ),
    { ...size, fonts: await loadOgFonts() },
  );
}
