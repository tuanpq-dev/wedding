import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { coupleNames } from "@/features/invitation/utils";
import { getTemplate } from "@/features/templates/registry";
import { listInvitationsByOwner } from "@/server/invitations/repository";

export const metadata = { title: "Thiệp của tôi" };

async function InvitationList() {
  // TODO(auth): lấy ownerId từ session (cookies) — đã nằm trong Suspense nên không chặn shell
  const invitations = await listInvitationsByOwner("user_demo");
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {invitations.map((inv) => (
        <li key={inv.id} className="rounded-2xl border border-stone-200 bg-white p-5">
          <p className="font-semibold">{coupleNames(inv)}</p>
          <p className="text-sm text-stone-500">
            {getTemplate(inv.templateId).name} · {inv.status === "published" ? "Đã xuất bản" : "Bản nháp"} ·{" "}
            {inv.plan === "premium" ? "Premium" : "Miễn phí"}
          </p>
          <div className="mt-4 flex gap-3 text-sm">
            <Link href={`/dashboard/thiep/${inv.id}`} className="text-rose-700">
              Chỉnh sửa
            </Link>
            <Link href={`/thiep/${inv.slug}`} className="text-stone-600" target="_blank">
              Xem thiệp ↗
            </Link>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function DashboardPage() {
  return (
    <Container className="py-10">
      <h1 className="font-display text-3xl text-stone-900">Thiệp của tôi</h1>
      <div className="mt-6">
        <Suspense fallback={<p className="text-stone-500">Đang tải…</p>}>
          <InvitationList />
        </Suspense>
      </div>
    </Container>
  );
}
