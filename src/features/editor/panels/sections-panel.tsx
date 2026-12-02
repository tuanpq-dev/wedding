"use client";

import { PREMIUM_SECTIONS } from "@/features/billing/entitlements";
import { PremiumBadge } from "@/features/billing/plan-badge";
import { SECTION_LABEL } from "@/features/invitation/sections/registry";
import type { SectionConfig } from "@/features/invitation/types";
import type { PanelProps } from "../types";
import { Card, SmallButton } from "../ui";

/** Bìa luôn đứng đầu, lời cảm ơn luôn ở cuối */
const PINNED = new Set(["cover", "footer"]);

export function SectionsPanel({ draft, update, canUsePremium }: PanelProps) {
  const sections = draft.sections;
  const setSections = (fn: (s: SectionConfig[]) => SectionConfig[]) => update((d) => ({ ...d, sections: fn(d.sections) }));

  const move = (index: number, dir: -1 | 1) =>
    setSections((list) => {
      const target = index + dir;
      if (target < 0 || target >= list.length || PINNED.has(list[target].type)) return list;
      const next = [...list];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });

  return (
    <Card title="Các phần của thiệp">
      <p className="-mt-2 text-sm text-stone-500">Bật/tắt và sắp xếp thứ tự hiển thị.</p>
      <ol className="grid gap-2">
        {sections.map((s, i) => {
          const pinned = PINNED.has(s.type);
          const premium = PREMIUM_SECTIONS.includes(s.type);
          return (
            <li key={s.id} className="flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-3 py-2">
              <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  className="size-4 accent-rose-600"
                  checked={s.enabled}
                  disabled={pinned}
                  onChange={(e) => setSections((list) => list.map((x) => (x.id === s.id ? { ...x, enabled: e.target.checked } : x)))}
                />
                <span className="truncate text-sm text-stone-800">{SECTION_LABEL[s.type]}</span>
                {premium && !canUsePremium && <PremiumBadge className="text-[10px]" />}
              </label>
              {!pinned && (
                <span className="flex shrink-0 gap-1">
                  <SmallButton onClick={() => move(i, -1)} disabled={PINNED.has(sections[i - 1]?.type ?? "cover")} aria-label={`Đưa ${SECTION_LABEL[s.type]} lên`}>
                    ↑
                  </SmallButton>
                  <SmallButton onClick={() => move(i, 1)} disabled={PINNED.has(sections[i + 1]?.type ?? "footer")} aria-label={`Đưa ${SECTION_LABEL[s.type]} xuống`}>
                    ↓
                  </SmallButton>
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </Card>
  );
}
