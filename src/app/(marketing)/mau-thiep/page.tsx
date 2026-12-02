import { FloralCorner } from "@/components/decor/floral-corner";
import { Petals } from "@/components/decor/petals";
import { Sparkles } from "@/components/decor/sparkles";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { TemplateCard } from "@/features/marketing/template-card";
import { TEMPLATES } from "@/features/templates/registry";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Mẫu thiệp cưới online đẹp",
  description:
    "Bộ sưu tập mẫu thiệp cưới online: truyền thống, tối giản, hiện đại. Xem thử miễn phí, tuỳ biến màu sắc, font chữ và gửi qua Zalo.",
  path: "/mau-thiep",
});

export default function TemplatesPage() {
  return (
    <section className="relative overflow-hidden py-20">
      <Petals />
      <Sparkles />
      <FloralCorner className="absolute -top-4 -left-4 size-48 text-gold-500/50" />
      <FloralCorner className="absolute -top-4 -right-4 size-48 -scale-x-100 text-gold-500/50" />
      <Container>
        <SectionHeading
          as="h1"
          eyebrow="Bộ sưu tập"
          title="Mẫu thiệp cưới"
          description="Chọn một mẫu bạn thương, rồi tuỳ biến màu sắc, font chữ và nội dung theo câu chuyện của hai bạn."
        />
        <div className="mx-auto mt-16 grid max-w-5xl gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {TEMPLATES.map((t) => (
            <TemplateCard key={t.id} template={t} headingLevel="h2" />
          ))}
        </div>
      </Container>
    </section>
  );
}
