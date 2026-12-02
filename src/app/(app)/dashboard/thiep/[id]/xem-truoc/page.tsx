import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DraftPreviewLoader } from "@/features/editor/loaders";
import { getInvitationById } from "@/server/invitations/repository";

export const metadata = { title: "Xem trước thiệp" };

async function Preview({ params }: { params: PageProps<"/dashboard/thiep/[id]/xem-truoc">["params"] }) {
  const { id } = await params;
  const invitation = await getInvitationById(id);
  if (!invitation) notFound();
  return <DraftPreviewLoader initial={invitation} />;
}

export default function DraftPreviewPage({ params }: PageProps<"/dashboard/thiep/[id]/xem-truoc">) {
  return (
    <Suspense fallback={<div className="min-h-svh" aria-busy />}>
      <Preview params={params} />
    </Suspense>
  );
}
