import type { Metadata } from "next";

// Khu vực quản lý: không index. Header dùng chung ở root layout.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return <div className="flex-1 bg-blush-50/60">{children}</div>;
}
