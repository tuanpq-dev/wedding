export const siteConfig = {
  // TODO: đổi sang tên thương hiệu chính thức
  name: "Thiệp Cưới Online",
  shortName: "ThiepCuoi",
  description:
    "Tạo thiệp cưới online đẹp trong 5 phút. Nhiều mẫu thiệp, xác nhận tham dự (RSVP), bản đồ đường đi, album ảnh, mừng cưới qua mã QR. Gửi cho khách qua Zalo, Messenger chỉ với một đường link.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "vi_VN",
  keywords: [
    "thiệp cưới online",
    "thiệp cưới điện tử",
    "tạo thiệp cưới",
    "thiệp mời cưới",
    "mẫu thiệp cưới đẹp",
    "thiệp cưới gửi zalo",
    "website đám cưới",
  ],
  themeColor: "#be123c",
} as const;

export const mainNav = [
  { href: "/mau-thiep", label: "Mẫu thiệp" },
  { href: "/bang-gia", label: "Bảng giá" },
  { href: "/dashboard", label: "Thiệp của tôi" },
] as const;
