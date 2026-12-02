import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { AccountBanner } from "@/features/billing/account-banner";
import { FreeBadge, PremiumBadge } from "@/features/billing/plan-badge";
import { coupleNames } from "@/features/invitation/utils";
import { findTemplate, getTemplate } from "@/features/templates/registry";
import { getViewer } from "@/server/auth/session";
import { listInvitationsByOwner } from "@/server/invitations/repository";

export const metadata = { title: "Thiệp của tôi" };

async function DashboardContent({ searchParams }: { searchParams: PageProps<"/dashboard">["searchParams"] }) {
  const [viewer, sp] = await Promise.all([getViewer(), searchParams]);
  const invitations = await listInvitationsByOwner(viewer.id);
  // Đến từ nút "Dùng mẫu này" → mở editor với mẫu đã chọn
  const picked = typeof sp.template === "string" ? findTemplate(sp.template) : undefined;

  return (
    <>
      <AccountBanner viewer={viewer} />
      {picked && (
        <p className="mt-4 rounded-2xl bg-blush-100 px-4 py-3 text-sm text-rose-900">
          Bạn đã chọn mẫu <strong>{picked.name}</strong> — bấm “Chỉnh sửa” để áp dụng cho thiệp.
        </p>
      )}
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {invitations.map((inv) => (
          <li key={inv.id} className="rounded-2xl border border-stone-200 bg-white p-5">
            <div className="flex items-start justify-between gap-2">
              <p className="font-display text-lg text-stone-900">{coupleNames(inv)}</p>
              {inv.plan === "premium" ? <PremiumBadge /> : <FreeBadge />}
            </div>
            <p className="mt-1 text-sm text-stone-500">
              {getTemplate(inv.templateId).name} · {inv.status === "published" ? "Đã xuất bản" : "Bản nháp"}
            </p>
            <div className="mt-4 flex gap-4 text-sm">
              <Link href={`/dashboard/thiep/${inv.id}${picked ? `?template=${picked.id}` : ""}`} className="font-medium text-rose-700">
                Chỉnh sửa
              </Link>
              <Link href={`/thiep/${inv.slug}`} className="text-stone-600" target="_blank">
                Xem thiệp ↗
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function DashboardPage({ searchParams }: PageProps<"/dashboard">) {
  return (
    <Container className="py-10">
      <h1 className="font-display text-3xl text-stone-900">Thiệp của tôi</h1>
      <div className="mt-6">
        <Suspense fallback={<p className="text-stone-500">Đang tải…</p>}>
          <DashboardContent searchParams={searchParams} />
        </Suspense>
      </div>
    </Container>
  );
}
