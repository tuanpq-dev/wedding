import { readFile } from "node:fs/promises";
import { join } from "node:path";

const fontsDir = join(process.cwd(), "assets/fonts");

/** Font có đủ dấu tiếng Việt cho ImageResponse (font mặc định của next/og không có). */
export async function loadOgFonts() {
  const [sans, script] = await Promise.all([
    readFile(join(fontsDir, "BeVietnamPro-SemiBold.ttf")),
    readFile(join(fontsDir, "GreatVibes-Regular.ttf")),
  ]);
  return [
    { name: "Be Vietnam Pro", data: sans, style: "normal" as const, weight: 600 as const },
    { name: "Great Vibes", data: script, style: "normal" as const, weight: 400 as const },
  ];
}

export const OG_SIZE = { width: 1200, height: 630 };
