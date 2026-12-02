import { FloralCorner } from "@/components/decor/floral-corner";
import { Petals } from "@/components/decor/petals";
import { Sparkles } from "@/components/decor/sparkles";
import { CheckIcon } from "@/components/decor/icons";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Bảng giá thiệp cưới online",
  description:
    "Tạo thiệp cưới online miễn phí. Nâng cấp Premium một lần cho mỗi thiệp để mở mẫu cao cấp, bỏ logo và quản lý khách mời.",
  path: "/bang-gia",
});

// TODO: đưa vào config/DB khi tích hợp thanh toán (PayOS)
const PLANS = [
  {
    name: "Miễn phí",
    price: "0đ",
    note: "trọn đời",
    features: ["Mẫu thiệp cơ bản", "Xác nhận tham dự (RSVP)", "Bản đồ chỉ đường", "Có logo của chúng tôi"],
    cta: "Bắt đầu miễn phí",
    highlight: false,
  },
  {
    name: "Premium",
    price: "199.000đ",
    note: "/ thiệp · trả một lần",
    features: [
      "Tất cả mẫu Premium",
      "Bỏ logo",
      "Link cá nhân hoá không giới hạn",
      "Hộp mừng cưới QR",
      "Album ảnh & nhạc nền",
      "Quản lý & xuất danh sách khách",
    ],
    cta: "Nâng cấp Premium",
    highlight: true,
  },
];

export default function PricingPage() {
  return (
    <section className="relative overflow-hidden py-20">
      <Petals />
      <Sparkles />
      <FloralCorner className="absolute -top-4 -left-4 size-48 text-gold-500/50" />
      <FloralCorner className="absolute -top-4 -right-4 size-48 -scale-x-100 text-gold-500/50" />
      <Container>
        <SectionHeading
          as="h1"
          eyebrow="Bảng giá"
          title="Một lần cho trọn ngày vui"
          description="Trả một lần cho mỗi thiệp, không thuê bao hàng tháng."
        />
        <div className="mx-auto mt-16 grid max-w-4xl items-stretch gap-8 md:grid-cols-2">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={cn(
                "min-w-0 rounded-[2rem] p-px",
                p.highlight
                  ? "bg-gradient-to-b from-gold-300 via-gold-500 to-rose-300 shadow-[0_30px_60px_-30px_rgba(136,19,55,0.5)]"
                  : "bg-gold-300/50",
              )}
            >
              <div className="relative flex h-full flex-col rounded-[calc(2rem-1px)] bg-white/95 p-6 sm:p-9">
                {p.highlight && (
                  <span className="absolute -top-px right-8 rounded-b-xl bg-gradient-to-r from-gold-400 to-gold-600 px-4 py-1.5 text-xs font-semibold tracking-wide text-white">
                    Trọn vẹn nhất ✦
                  </span>
                )}
                <h2 className="mt-2 font-script text-4xl text-rose-700">{p.name}</h2>
                <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
                  <span className="font-display text-4xl text-stone-900 sm:text-5xl">{p.price}</span>
                  <span className="text-sm text-stone-500">{p.note}</span>
                </p>
                <ul className="mt-8 grid flex-1 content-start gap-3 text-stone-700">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-blush-100 text-rose-700">
                        <CheckIcon className="size-3.5" />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <ButtonLink href="/dashboard" variant={p.highlight ? "primary" : "outline"} size="lg" className="mt-10 w-full">
                  {p.cta}
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
