import { Cormorant_Garamond, Dancing_Script } from "next/font/google";
import { beVietnam, greatVibes, playfair } from "@/lib/fonts";
import type { FontKey } from "./types";

/**
 * Font dùng trong thiệp. Playfair / Great Vibes / Be Vietnam Pro dùng chung instance với site.
 * Font chỉ thiệp dùng thì preload: false — trình duyệt chỉ tải khi thật sự dùng.
 */
const cormorant = Cormorant_Garamond({
  subsets: ["latin", "vietnamese"],
  variable: "--font-cormorant",
  display: "swap",
  preload: false,
});
const dancing = Dancing_Script({
  subsets: ["latin", "vietnamese"],
  variable: "--font-dancing",
  display: "swap",
  preload: false,
});

export const INVITATION_FONTS: Record<FontKey, { className: string; cssVar: string }> = {
  "be-vietnam": { className: beVietnam.variable, cssVar: "--font-be-vietnam" },
  playfair: { className: playfair.variable, cssVar: "--font-playfair" },
  "great-vibes": { className: greatVibes.variable, cssVar: "--font-great-vibes" },
  cormorant: { className: cormorant.variable, cssVar: "--font-cormorant" },
  dancing: { className: dancing.variable, cssVar: "--font-dancing" },
};
