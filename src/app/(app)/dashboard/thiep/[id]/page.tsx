import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Container } from "@/components/ui/container";
import { canUseTemplate, getEntitlements } from "@/features/billing/entitlements";
import { PremiumBadge } from "@/features/billing/plan-badge";
import { InvitationRenderer } from "@/features/invitation/invitation-renderer";
import { SECTION_LABEL } from "@/features/invitation/sections/registry";
import { findTemplate, TEMPLATES } from "@/features/templates/registry";
import { cn } from "@/lib/utils";
import { getViewer } from "@/server/auth/session";
import { getInvitationById } from "@/server/invitations/repository";

export const metadata = { title: "Chỉnh sửa thiệp" };

type Props = PageProps<"/dashboard/thiep/[id]">;

/** Khung trình chỉnh sửa: bảng điều khiển bên trái + xem trước bên phải. */
async function Editor({ params, searchParams }: Pick<Props, "params" | "searchParams">) {
  const [{ id }, sp, viewer] = await Promise.all([params, searchParams, getViewer()]);
  const invitation = await getInvitationById(id);
  if (!invitation) notFound();

  const ent = getEntitlements(viewer, invitation);
  // Xem thử mẫu khác với chính nội dung thiệp (chưa lưu) — ?template=<id>
  const chosen = (typeof sp.template === "string" && findTemplate(sp.template)) || findTemplate(invitation.templateId)!;
  const locked = !canUseTemplate(ent, chosen);
  const preview = { ...invitation, templateId: chosen.id };

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,420px)_1fr]">
      <aside className="grid content-start gap-6">
        <section className="rounded-2xl border border-stone-200 bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg text-stone-900">Mẫu thiệp</h2>
            {ent.isAdmin && <span className="rounded-full bg-stone-900 px-2.5 py-0.5 text-xs text-white">Admin · mở khoá tất cả</span>}
          </div>
          <ul className="mt-4 grid grid-cols-[repeat(auto-fill,112px)] justify-between gap-3">
            {TEMPLATES.map((t) => {
              const active = t.id === chosen.id;
              const usable = canUseTemplate(ent, t);
              return (
                <li key={t.id}>
                  <Link
                    href={`?template=${t.id}`}
                    scroll={false}
                    aria-current={active ? "true" : undefined}
                    className="group block"
                    title={t.name}
                  >
                    <div
                      className={cn(
                        "relative h-[149px] w-[112px] overflow-hidden rounded-xl ring-1 ring-stone-200 transition",
                        active ? "ring-2 ring-rose-600 ring-offset-2" : "group-hover:ring-gold-400",
                      )}
                    >
                      {/* Render bìa ở khổ chuẩn 320px rồi thu nhỏ → giữ đúng tỉ lệ thiết kế */}
                      <div aria-hidden className="pointer-events-none absolute top-0 left-0 h-[426px] w-[320px] origin-top-left scale-[0.35]">
                        <InvitationRenderer invitation={{ ...invitation, templateId: t.id }} mode="thumbnail" />
                      </div>
                      {t.tier === "premium" && (
                        <PremiumBadge className="absolute top-1.5 right-1.5 px-1.5 text-[10px]">{usable ? "✦" : "🔒"}</PremiumBadge>
                      )}
                    </div>
                    <p className="mt-1.5 w-[112px] truncate text-xs text-stone-600">{t.name}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="rounded-2xl border border-stone-200 bg-white p-5">
          <h2 className="font-display text-lg text-stone-900">Các phần của thiệp</h2>
          <p className="mt-1 text-xs text-stone-500">TODO: kéo thả sắp xếp, bật/tắt, form nội dung, theme</p>
          <ol className="mt-4 grid gap-2">
            {invitation.sections.map((s) => (
              <li key={s.id} className="flex items-center justify-between rounded-xl border border-stone-200 px-3 py-2 text-sm">
                {SECTION_LABEL[s.type]}
                <span className={s.enabled ? "text-emerald-600" : "text-stone-400"}>{s.enabled ? "Bật" : "Tắt"}</span>
              </li>
            ))}
          </ol>
        </section>
      </aside>

      <div className="grid content-start gap-4">
        <div
          className={cn(
            "mx-auto w-full max-w-[420px] rounded-2xl px-4 py-3 text-sm",
            locked ? "bg-amber-50 text-amber-900 ring-1 ring-amber-200" : "bg-white/80 text-stone-700 ring-1 ring-gold-300/50",
          )}
        >
          {locked ? (
            <>Đang xem thử <strong>{chosen.name}</strong> — mẫu Premium. Nâng cấp để dùng cho thiệp của bạn.</>
          ) : (
            <>
              Xem trước với mẫu <strong>{chosen.name}</strong>
              {chosen.id !== invitation.templateId && " (chưa lưu)"}
            </>
          )}
        </div>
        <div className="mx-auto w-full max-w-[420px] overflow-hidden rounded-[2.5rem] border-8 border-stone-900">
          <div className="no-scrollbar max-h-[78svh] overflow-y-auto overscroll-contain">
            <InvitationRenderer invitation={preview} mode="embedded" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EditInvitationPage({ params, searchParams }: Props) {
  return (
    <Container className="py-10">
      <h1 className="mb-6 font-display text-3xl text-stone-900">Chỉnh sửa thiệp</h1>
      <Suspense fallback={<p className="text-stone-500">Đang tải trình chỉnh sửa…</p>}>
        <Editor params={params} searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}
