import { CheckIcon } from "@/components/decor/icons";
import { getEntitlements, PREMIUM_FEATURES, type Viewer } from "./entitlements";
import { FreeBadge, PremiumBadge } from "./plan-badge";

/** Khối thông tin tài khoản + quyền lợi ở đầu dashboard. */
export function AccountBanner({ viewer }: { viewer: Viewer }) {
  const e = getEntitlements(viewer);
  return (
    <section className="rounded-3xl bg-white/80 p-5 ring-1 ring-gold-300/50 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <p className="font-display text-lg text-stone-900">{viewer.name}</p>
        {e.isAdmin && <span className="rounded-full bg-stone-900 px-2.5 py-0.5 text-xs font-medium text-white">Quản trị viên</span>}
        {e.premium ? <PremiumBadge>Toàn quyền Premium ✦</PremiumBadge> : <FreeBadge />}
      </div>
      {e.premium ? (
        <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-stone-600">
          {PREMIUM_FEATURES.map((f) => (
            <li key={f} className="flex items-center gap-1.5">
              <CheckIcon className="size-4 text-gold-600" /> {f}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-stone-600">Nâng cấp Premium để mở khoá mẫu cao cấp, bỏ logo và hộp mừng cưới QR.</p>
      )}
    </section>
  );
}
