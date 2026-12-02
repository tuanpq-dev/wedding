import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { InvitationRenderer } from "@/features/invitation/invitation-renderer";
import { SECTION_LABEL } from "@/features/invitation/sections/registry";
import { getInvitationById } from "@/server/invitations/repository";

export const metadata = { title: "Chỉnh sửa thiệp" };

/** Khung trình chỉnh sửa: bảng điều khiển bên trái + xem trước bên phải. */
async function Editor({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const invitation = await getInvitationById(id);
  if (!invitation) notFound();

  return (
    <div className="grid gap-8 lg:grid-cols-[360px_1fr]">
      <aside className="rounded-2xl border border-stone-200 bg-white p-5">
        <h2 className="font-semibold">Các phần của thiệp</h2>
        <p className="mt-1 text-xs text-stone-500">TODO: kéo thả sắp xếp, bật/tắt, form nội dung, theme</p>
        <ol className="mt-4 grid gap-2">
          {invitation.sections.map((s) => (
            <li
              key={s.id}
              className="flex items-center justify-between rounded-xl border border-stone-200 px-3 py-2 text-sm"
            >
              {SECTION_LABEL[s.type]}
              <span className={s.enabled ? "text-emerald-600" : "text-stone-400"}>{s.enabled ? "Bật" : "Tắt"}</span>
            </li>
          ))}
        </ol>
      </aside>
      <div className="mx-auto w-full max-w-[420px] overflow-hidden rounded-[2.5rem] border-8 border-stone-900">
        <div className="max-h-[80svh] overflow-y-auto">
          <InvitationRenderer invitation={invitation} />
        </div>
      </div>
    </div>
  );
}

export default function EditInvitationPage({ params }: PageProps<"/dashboard/thiep/[id]">) {
  return (
    <Container className="py-10">
      <h1 className="mb-6 font-display text-3xl text-stone-900">Chỉnh sửa thiệp</h1>
      <Suspense fallback={<p className="text-stone-500">Đang tải trình chỉnh sửa…</p>}>
        <Editor params={params} />
      </Suspense>
    </Container>
  );
}
