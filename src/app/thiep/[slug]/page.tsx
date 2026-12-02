import { notFound } from "next/navigation";
import { InvitationRenderer } from "@/features/invitation/invitation-renderer";
import { coupleNames, getMainEvent } from "@/features/invitation/utils";
import { formatDate } from "@/lib/format";
import { createMetadata } from "@/lib/seo";
import { getPrerenderSlugs, getPublishedInvitationBySlug } from "@/server/invitations/repository";

/**
 * Trang thiệp công khai — trang quan trọng nhất về performance.
 * - Prerender sẵn một số slug; slug khác render lần đầu rồi lưu cache (ISR).
 * - Dữ liệu cache theo tag → sửa thiệp chỉ cần updateTag(invitationTag(slug)).
 * - Tên khách (?to=) đọc ở client, nên HTML dùng chung cho mọi khách.
 */
export async function generateStaticParams() {
  const slugs = await getPrerenderSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/thiep/[slug]">) {
  const { slug } = await params;
  const invitation = await getPublishedInvitationBySlug(slug);
  if (!invitation) return {};

  const main = getMainEvent(invitation);
  const names = coupleNames(invitation);
  return createMetadata({
    title: `Thiệp cưới ${names}`,
    description: `Trân trọng kính mời bạn đến dự lễ cưới của ${names}${main ? ` vào ngày ${formatDate(main.startsAt)}` : ""}.`,
    path: `/thiep/${slug}`,
    // Thiệp chứa thông tin cá nhân → không index trên Google, nhưng vẫn có OG để chia sẻ Zalo/Facebook
    noIndex: true,
  });
}

export default async function InvitationPage({ params }: PageProps<"/thiep/[slug]">) {
  const { slug } = await params;
  const invitation = await getPublishedInvitationBySlug(slug);
  if (!invitation) notFound();

  return (
<InvitationRenderer invitation={invitation} />
  );
}
