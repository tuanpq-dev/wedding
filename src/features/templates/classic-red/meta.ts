import type { TemplateDefinition } from "../types";

export const classicRed: TemplateDefinition = {
  id: "classic-red",
  name: "Hỷ Đỏ Truyền Thống",
  description:
    "Sắc đỏ – vàng kim truyền thống với chữ Song Hỷ, trang trọng và ấm áp, hợp với lễ cưới mang đậm nét Việt.",
  tier: "free",
  tags: ["truyền thống", "đỏ", "song hỷ"],
  ornament: "flourish",
  petals: { palette: "gold", roses: true },
  featured: true,
  theme: {
    primary: "#9f1d1d",
    accent: "#c08a2b",
    background: "#fff8ef",
    foreground: "#3b1f1a",
    headingFont: "playfair",
    bodyFont: "be-vietnam",
    scriptFont: "great-vibes",
  },
  defaultSections: ["cover", "invitation", "countdown", "events", "couple", "gallery", "gift", "rsvp", "footer"],
};
