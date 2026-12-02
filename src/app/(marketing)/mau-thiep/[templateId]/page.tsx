import { notFound } from "next/navigation";
import { FloralCorner } from "@/components/decor/floral-corner";
import { Flourish } from "@/components/decor/flourish";
import { CheckIcon } from "@/components/decor/icons";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { InvitationRenderer } from "@/features/invitation/invitation-renderer";
import { SECTION_LABEL } from "@/features/invitation/sections/registry";
import { buildDemoInvitation } from "@/features/templates/demo";
import { findTemplate, TEMPLATES } from "@/features/templates/registry";
import { createMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return TEMPLATES.map((t) => ({ templateId: t.id }));
}

export async function generateMetadata({ params }: PageProps<"/mau-thiep/[templateId]">) {
  const template = findTemplate((await params).templateId);
  if (!template) return {};
  return createMetadata({
    title: `Mẫu thiệp cưới ${template.name}`,
    description: template.description,
    path: `/mau-thiep/${template.id}`,
  });
}

export default async function TemplateDetailPage({ params }: PageProps<"/mau-thiep/[templateId]">) {
  const template = findTemplate((await params).templateId);
  if (!template) notFound();

  return (
    <section className="relative overflow-hidden py-16">
      <FloralCorner className="absolute -top-4 -left-4 size-48 text-gold-500/50" />
      <Container className="grid gap-14 lg:grid-cols-[1fr_440px] lg:items-start spanning:grid-cols-2 spanning:gap-x-(--hinge)">
        <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
          <p className="font-script text-3xl text-rose-600">{template.tier === "free" ? "Mẫu miễn phí" : "Mẫu Premium"}</p>
          <h1 className="mt-1 font-display text-4xl font-medium text-stone-900 sm:text-5xl">{template.name}</h1>
          <Flourish className="mt-5 text-gold-500" />
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-stone-600">{template.description}</p>
          <ul className="mt-8 grid max-w-md gap-2.5 sm:grid-cols-2">
            {template.defaultSections
              .filter((s) => s !== "footer")
              .map((s) => (
                <li key={s} className="flex items-center gap-2 text-sm text-stone-700">
                  <CheckIcon className="size-4 text-gold-600" /> {SECTION_LABEL[s]}
                </li>
              ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href={`/dashboard?template=${template.id}`} size="lg">
              Dùng mẫu này
            </ButtonLink>
            <ButtonLink href="/mau-thiep" variant="outline" size="lg">
              Xem mẫu khác
            </ButtonLink>
          </div>
        </div>

        {/* Xem thử trực tiếp trong khung điện thoại */}
        <div className="relative mx-auto w-full max-w-[440px]">
          <div aria-hidden className="absolute -inset-6 -z-10 rounded-[3.5rem] bg-gradient-to-br from-blush-100 to-gold-200 blur-2xl" />
          <div className="overflow-hidden rounded-[2.75rem] border-[10px] border-stone-900 bg-stone-900 shadow-2xl ring-1 ring-gold-400/60">
            <div className="no-scrollbar max-h-[78svh] overflow-y-auto overscroll-contain rounded-[2rem]">
              <InvitationRenderer invitation={buildDemoInvitation(template.id)} mode="embedded" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
