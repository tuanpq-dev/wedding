import type { TemplateDefinition } from "../types";

export const vintageSage: TemplateDefinition = {
  id: "vintage-sage",
  name: "Xanh Sage Cổ Điển",
  description:
    "Khung vòm cổ điển, cành bạch đàn và sắc xanh sage dịu mắt — mộc mạc, thanh lịch, hợp tiệc cưới ngoài trời hay phong cách vintage.",
  tier: "free",
  tags: ["vintage", "xanh sage", "botanical"],
  ornament: "sprig",
  petals: { palette: "blossom", roses: false },
  theme: {
    primary: "#4a5d4a",
    accent: "#a98552",
    background: "#f6f3ea",
    foreground: "#2f3a2f",
    headingFont: "cormorant",
    bodyFont: "be-vietnam",
    scriptFont: "great-vibes",
  },
  defaultSections: ["cover", "invitation", "couple", "events", "countdown", "gallery", "rsvp", "gift", "footer"],
};
