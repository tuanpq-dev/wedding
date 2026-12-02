import type { TemplateDefinition } from "../types";

export const royalNavy: TemplateDefinition = {
  id: "royal-navy",
  name: "Navy Hoàng Gia",
  description:
    "Nền xanh navy sâu thẳm, khung Art Deco viền vàng và monogram chữ cái đầu — sang trọng, quyền quý cho tiệc cưới khách sạn.",
  tier: "premium",
  tags: ["sang trọng", "navy", "art deco"],
  ornament: "flourish",
  petals: { palette: "gold", roses: false },
  featured: true,
  theme: {
    primary: "#1f2d4d",
    accent: "#b8924a",
    background: "#f8f6f1",
    foreground: "#1f2d4d",
    headingFont: "playfair",
    bodyFont: "be-vietnam",
    scriptFont: "great-vibes",
  },
  defaultSections: ["cover", "invitation", "events", "countdown", "couple", "gallery", "rsvp", "gift", "footer"],
};
