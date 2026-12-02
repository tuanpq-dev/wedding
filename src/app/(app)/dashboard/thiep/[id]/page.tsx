import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { canUseTemplate, getEntitlements } from "@/features/billing/entitlements";
import { EditorLoader } from "@/features/editor/loaders";
import { findTemplate } from "@/features/templates/registry";
import { getViewer } from "@/server/auth/session";
import { getInvitationById } from "@/server/invitations/repository";

export const metadata = { title: "Chỉnh sửa thiệp" };

type Props = PageProps<"/dashboard/thiep/[id]">;

async function Editor({ params, searchParams }: Pick<Props, "params" | "searchParams">) {
  const [{ id }, sp, viewer] = await Promise.all([params, searchParams, getViewer()]);
  const invitation = await getInvitationById(id);
  // TODO(auth): kiểm tra invitation.ownerId === viewer.id (hoặc admin)
  if (!invitation) notFound();

  const ent = getEntitlements(viewer, invitation);
  const picked = typeof sp.template === "string" ? findTemplate(sp.template) : undefined;

  return (
    <EditorLoader
      initial={invitation}
      canUsePremium={canUseTemplate(ent, { tier: "premium" })}
      initialTemplateId={picked?.id}
    />
  );
}

export default function EditInvitationPage({ params, searchParams }: Props) {
  return (
    <Container className="py-8 sm:py-10">
      <h1 className="mb-6 font-display text-3xl text-stone-900">Chỉnh sửa thiệp</h1>
      <Suspense fallback={<p className="text-stone-500">Đang tải trình chỉnh sửa…</p>}>
        <Editor params={params} searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}
