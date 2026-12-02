import type { TemplateDefinition } from "../types";

export const lotusPink: TemplateDefinition = {
  id: "lotus-pink",
  name: "Sen Hồng Á Đông",
  description:
    "Đoá sen hồng vươn lên mặt nước xanh ngọc — thanh khiết, đậm hồn Việt, gửi gắm ước nguyện trăm năm bền chặt.",
  tier: "premium",
  tags: ["á đông", "hoa sen", "thanh khiết"],
  ornament: "flourish",
  petals: { palette: "lotus", roses: false },
  theme: {
    primary: "#a23b5a",
    accent: "#3f7f6e",
    background: "#fdf7f2",
    foreground: "#3b2a2a",
    headingFont: "playfair",
    bodyFont: "be-vietnam",
    scriptFont: "great-vibes",
  },
  defaultSections: ["cover", "invitation", "events", "countdown", "couple", "gallery", "gift", "rsvp", "footer"],
};
