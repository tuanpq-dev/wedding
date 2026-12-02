import type { TemplateDefinition } from "../types";

export const blushFloral: TemplateDefinition = {
  id: "blush-floral",
  name: "Hồng Phấn Hoa Lá",
  description:
    "Vòng hoa tròn, cành hoa bốn góc và cánh hoa rơi nhẹ trên nền hồng phấn — lãng mạn, ngọt ngào như một buổi sáng mùa xuân.",
  tier: "premium",
  tags: ["lãng mạn", "hồng phấn", "hoa"],
  ornament: "flourish",
  petals: { palette: "rose", roses: true },
  featured: true,
  theme: {
    primary: "#a8475f",
    accent: "#c98f6b",
    background: "#fff6f4",
    foreground: "#4a2c33",
    headingFont: "playfair",
    bodyFont: "be-vietnam",
    scriptFont: "great-vibes",
  },
  defaultSections: ["cover", "countdown", "invitation", "couple", "events", "gallery", "gift", "rsvp", "footer"],
};
