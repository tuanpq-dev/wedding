import type { TemplateDefinition } from "../types";

export const minimalWhite: TemplateDefinition = {
  id: "minimal-white",
  name: "Tối Giản Thanh Lịch",
  description:
    "Nền trắng, chữ serif mảnh và nhiều khoảng thở — hiện đại, tinh tế, làm nổi bật ảnh cưới của bạn.",
  tier: "premium",
  tags: ["tối giản", "hiện đại", "trắng"],
  ornament: "line",
  petals: { palette: "blossom", roses: false },
  theme: {
    primary: "#1c1917",
    accent: "#a8a29e",
    background: "#ffffff",
    foreground: "#1c1917",
    headingFont: "cormorant",
    bodyFont: "be-vietnam",
    scriptFont: "dancing",
  },
  defaultSections: ["cover", "couple", "invitation", "events", "countdown", "gallery", "rsvp", "gift", "footer"],
};
