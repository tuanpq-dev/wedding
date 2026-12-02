import { Be_Vietnam_Pro, Great_Vibes, Playfair_Display } from "next/font/google";

/**
 * Font dùng chung toàn site (root layout). Thiệp cũng tái sử dụng các instance này
 * (features/invitation/fonts.ts) → không tải trùng file font.
 */
export const beVietnam = Be_Vietnam_Pro({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin", "vietnamese"],
  variable: "--font-be-vietnam",
  display: "swap",
});

/** Tiêu đề: serif cổ điển, thanh lịch */
export const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  variable: "--font-playfair",
  display: "swap",
});

/** Chữ viết tay hoa mỹ cho điểm nhấn */
export const greatVibes = Great_Vibes({
  weight: "400",
  subsets: ["latin", "vietnamese"],
  variable: "--font-great-vibes",
  display: "swap",
});
