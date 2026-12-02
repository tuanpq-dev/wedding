import { FloralCorner } from "@/components/decor/floral-corner";
import { Flourish } from "@/components/decor/flourish";
import { BoltIcon, GiftIcon, HeartCheckIcon, LinkIcon, MapPinIcon, SparkIcon } from "@/components/decor/icons";
import { Petals } from "@/components/decor/petals";
import { SPARKLE_CLUSTER, Sparkles } from "@/components/decor/sparkles";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/config/site";
import { FAQ } from "@/features/marketing/faq";
import { HeroCards } from "@/features/marketing/hero-cards";
import { TemplateCard } from "@/features/marketing/template-card";
import { FEATURED_TEMPLATES, TEMPLATES } from "@/features/templates/registry";

const FEATURES = [
  { Icon: SparkIcon, title: "Mẫu thiệp tinh tế", desc: "Tuỳ biến màu sắc, font chữ, nhạc nền; bật/tắt và sắp xếp từng phần của thiệp." },
  { Icon: LinkIcon, title: "Lời mời riêng từng khách", desc: "“Trân trọng kính mời anh Minh” — mỗi khách một đường link mang tên mình." },
  { Icon: HeartCheckIcon, title: "Xác nhận tham dự", desc: "Khách xác nhận ngay trên thiệp, bạn biết chính xác số người để đặt bàn." },
  { Icon: MapPinIcon, title: "Chỉ đường tận nơi", desc: "Một chạm mở Google Maps tới tư gia hay nhà hàng tiệc cưới." },
  { Icon: GiftIcon, title: "Hộp mừng cưới QR", desc: "Hiển thị mã VietQR để khách gửi lời chúc và quà mừng từ xa." },
  { Icon: BoltIcon, title: "Mở tức thì trên Zalo", desc: "Tối ưu cho điện thoại — thiệp hiện ngay cả khi mạng chập chờn." },
];

const STEPS = [
  { title: "Chọn mẫu thiệp", desc: "Hàng loạt phong cách: truyền thống, tối giản, hiện đại." },
  { title: "Kể câu chuyện của hai bạn", desc: "Điền thông tin, lịch cưới, ảnh cưới và lời mời." },
  { title: "Gửi trao yêu thương", desc: "Chia sẻ link qua Zalo, Messenger tới từng vị khách." },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          { "@context": "https://schema.org", "@type": "WebSite", name: siteConfig.name, url: siteConfig.url, inLanguage: "vi-VN" },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          },
        ]}
      />

      {/* ---------- HERO ---------- */}
      <section className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_at_top_left,#fde8e7_0%,transparent_55%),radial-gradient(ellipse_at_bottom_right,#f1e2bd_0%,transparent_50%)]">
        <Petals />
        <Sparkles />
        <FloralCorner className="absolute -top-4 -left-4 size-56 text-gold-500/60" />
        <FloralCorner className="absolute -right-4 -bottom-4 size-56 rotate-180 text-gold-500/60" />
        <Container className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-10 xl:gap-14 xl:py-24 short:py-10 spanning:grid-cols-2 spanning:gap-x-(--hinge)">
          <div className="text-center lg:text-left spanning:text-left">
            <p className="font-script text-[1.75rem] text-rose-600 sm:text-4xl short:text-3xl">Thiệp cưới online</p>
            <h1 className="mt-2 font-display text-[2rem] leading-[1.15] font-medium text-balance text-stone-900 min-[360px]:text-4xl sm:text-6xl lg:text-5xl xl:text-6xl short:text-4xl">
              Gửi trọn{" "}
              <span className="relative inline-block font-script text-[3.25rem] font-normal text-rose-700 min-[360px]:text-6xl sm:text-8xl lg:text-7xl xl:text-8xl short:text-6xl">
                yêu thương
                <Sparkles items={SPARKLE_CLUSTER} />
              </span>
              <br className="hidden sm:block" /> trong từng tấm thiệp
            </h1>
            <Flourish className="mx-auto mt-6 text-gold-500 lg:mx-0" />
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg lg:mx-0">
              Tạo thiệp cưới online sang trọng chỉ trong 5 phút. Gửi qua Zalo, khách xác nhận tham dự, xem đường đi và gửi lời chúc ngay
              trên thiệp.
            </p>
            <div className="mt-10 flex flex-col items-stretch justify-center gap-3 min-[400px]:flex-row min-[400px]:flex-wrap min-[400px]:items-center sm:gap-4 lg:justify-start short:mt-6">
              <ButtonLink href="/dashboard" size="lg">
                Tạo thiệp miễn phí
              </ButtonLink>
              <ButtonLink href="/mau-thiep" size="lg" variant="outline">
                Xem mẫu thiệp
              </ButtonLink>
            </div>
            <ul className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm tracking-wide text-stone-500 lg:justify-start">
              {["Miễn phí khởi tạo", "Không cần cài ứng dụng", "Gửi trong 1 chạm"].map((t) => (
                <li key={t} className="whitespace-nowrap">
                  <span className="mr-1.5 text-gold-500">✦</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <HeroCards />
        </Container>
      </section>

      {/* ---------- TÍNH NĂNG ---------- */}
      <section aria-labelledby="tinh-nang" className="py-24">
        <Container>
          <SectionHeading
            id="tinh-nang"
            eyebrow="Trọn vẹn ngày vui"
            title="Mọi điều cho một tấm thiệp hoàn hảo"
            description="Không chỉ là lời mời — đó là trang kỷ niệm đầu tiên của hai bạn."
          />
          <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ Icon, title, desc }) => (
              <li
                key={title}
                className="group relative rounded-[1.75rem] bg-white/70 p-8 text-center ring-1 ring-gold-300/40 transition-all duration-500 hover:-translate-y-1 hover:bg-white hover:shadow-[0_24px_50px_-28px_rgba(136,19,55,0.35)]"
              >
                <span className="mx-auto grid size-16 place-items-center rounded-full bg-gradient-to-br from-blush-50 to-blush-100 text-rose-700 ring-1 ring-gold-300/70 ring-offset-4 ring-offset-white/0 transition-transform duration-500 group-hover:scale-110">
                  <Icon className="size-7" />
                </span>
                <h3 className="mt-6 font-display text-xl text-stone-900">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">{desc}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ---------- MẪU THIỆP ---------- */}
      <section aria-labelledby="mau-noi-bat" className="relative overflow-hidden bg-blush-50 py-24">
        <Sparkles tone="rose" className="opacity-60" />
        <FloralCorner className="absolute -top-4 -right-4 size-48 -scale-x-100 text-gold-500/50" />
        <Container>
          <SectionHeading
            id="mau-noi-bat"
            eyebrow="Bộ sưu tập"
            title="Mẫu thiệp được yêu thích"
            description="Mỗi mẫu là một câu chuyện — chọn phong cách hợp với hai bạn nhất."
          />
          <div className="mx-auto mt-16 grid max-w-5xl gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_TEMPLATES.map((t) => (
              <TemplateCard key={t.id} template={t} />
            ))}
          </div>
          <div className="mt-14 text-center">
            <ButtonLink href="/mau-thiep" variant="outline" className="h-auto min-h-11 max-w-full py-2.5 text-center whitespace-normal">
              Khám phá tất cả {TEMPLATES.length} mẫu thiệp
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* ---------- 3 BƯỚC ---------- */}
      <section aria-labelledby="cach-lam" className="py-24">
        <Container>
          <SectionHeading id="cach-lam" eyebrow="Thật đơn giản" title="Ba bước cho tấm thiệp trao tay" />
          <ol className="relative mt-16 grid gap-12 sm:grid-cols-3">
            <div aria-hidden className="absolute top-10 right-[16%] left-[16%] hidden border-t border-dashed border-gold-400/70 sm:block" />
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative text-center">
                <span className="relative mx-auto grid size-20 place-items-center rounded-full bg-ivory font-script text-5xl text-rose-700 ring-1 ring-gold-400/70 ring-offset-4 ring-offset-ivory">
                  {i + 1}
                </span>
                <h3 className="mt-6 font-display text-xl text-stone-900">{s.title}</h3>
                <p className="mx-auto mt-2 max-w-xs text-sm leading-relaxed text-stone-600">{s.desc}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ---------- DẢI TRÍCH DẪN ---------- */}
      <section className="relative overflow-hidden bg-gradient-to-br from-rose-800 via-rose-700 to-rose-900 py-20 text-center text-white">
        <Petals distance="460px" />
        <Sparkles tone="white" />
        <FloralCorner className="absolute -top-4 -left-4 size-48 text-gold-300/60" />
        <FloralCorner className="absolute -right-4 -bottom-4 size-48 rotate-180 text-gold-300/60" />
        <Container className="relative">
          <p className="font-script text-4xl leading-snug text-balance sm:text-6xl">
            “Yêu nhau là cùng nhau nhìn về một hướng”
          </p>
          <Flourish className="mx-auto mt-6 text-gold-300" />
        </Container>
      </section>

      {/* ---------- HỎI ĐÁP ---------- */}
      <section aria-labelledby="hoi-dap" className="py-24">
        <Container>
          <SectionHeading id="hoi-dap" eyebrow="Giải đáp" title="Câu hỏi thường gặp" />
          <div className="mx-auto mt-14 grid max-w-3xl gap-4">
            {FAQ.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl bg-white/80 px-6 py-5 ring-1 ring-gold-300/50 transition-shadow open:shadow-[0_18px_40px_-28px_rgba(136,19,55,0.4)]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg text-stone-900 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span
                    aria-hidden
                    className="grid size-8 shrink-0 place-items-center rounded-full text-xl text-gold-600 ring-1 ring-gold-300 transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 leading-relaxed text-stone-600">{f.a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------- CTA CUỐI ---------- */}
      <section className="pb-24">
        <Container>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-blush-100 via-ivory to-gold-200 p-1.5 shadow-[0_30px_70px_-35px_rgba(136,19,55,0.45)]">
            <div className="relative overflow-hidden rounded-[2.2rem] border border-gold-400/60 px-4 py-14 text-center sm:px-6 sm:py-16">
              <Petals distance="420px" />
              <Sparkles />
              <FloralCorner className="absolute -top-3 -left-3 size-36 text-gold-500/80" />
              <FloralCorner className="absolute -right-3 -bottom-3 size-36 rotate-180 text-gold-500/80" />
              <p className="font-script text-4xl text-rose-600">Bắt đầu thôi</p>
              <h2 className="mt-2 font-display text-3xl font-medium text-balance text-stone-900 sm:text-5xl">
                Tấm thiệp của hai bạn đang chờ được viết
              </h2>
              <div className="mt-10 flex justify-center">
                <ButtonLink href="/dashboard" size="lg" className="max-w-full px-6 whitespace-normal sm:px-8">
                  Tạo thiệp miễn phí ngay
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
