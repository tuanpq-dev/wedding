"use client";

import { PremiumBadge } from "@/features/billing/plan-badge";
import { InvitationRenderer } from "@/features/invitation/invitation-renderer";
import type { FontKey, Invitation, InvitationTheme } from "@/features/invitation/types";
import { getTemplate, resolveTheme, TEMPLATES } from "@/features/templates/registry";
import { cn } from "@/lib/utils";
import { FONT_OPTIONS } from "../options";
import type { PanelProps } from "../types";
import { Card, Field, inputCls, SmallButton } from "../ui";

const COLOR_FIELDS: { key: keyof Pick<InvitationTheme, "primary" | "accent" | "background" | "foreground">; label: string }[] = [
  { key: "primary", label: "Màu chủ đạo" },
  { key: "accent", label: "Màu nhấn" },
  { key: "background", label: "Màu nền" },
  { key: "foreground", label: "Màu chữ" },
];
const FONT_FIELDS: { key: keyof Pick<InvitationTheme, "headingFont" | "scriptFont" | "bodyFont">; label: string }[] = [
  { key: "scriptFont", label: "Font tên cô dâu chú rể" },
  { key: "headingFont", label: "Font tiêu đề" },
  { key: "bodyFont", label: "Font nội dung" },
];

export function DesignPanel({ draft, update, canUsePremium, preview }: PanelProps & { preview: Invitation }) {
  const template = getTemplate(draft.templateId);
  const theme = resolveTheme(template, draft.theme);
  const setTheme = (patch: Partial<InvitationTheme>) => update((d) => ({ ...d, theme: { ...d.theme, ...patch } }));

  return (
    <div className="grid gap-5">
      <Card title="Mẫu thiệp">
        <ul className="grid grid-cols-[repeat(auto-fill,104px)] justify-between gap-3">
          {TEMPLATES.map((t) => {
            const active = t.id === draft.templateId;
            const locked = t.tier === "premium" && !canUsePremium;
            return (
              <li key={t.id}>
                <button
                  type="button"
                  onClick={() => update((d) => ({ ...d, templateId: t.id, theme: undefined }))}
                  aria-pressed={active}
                  className="group block text-left"
                  title={t.name}
                >
                  <span
                    className={cn(
                      "relative block h-[139px] w-[104px] overflow-hidden rounded-xl ring-1 ring-stone-200 transition",
                      active ? "ring-2 ring-rose-600 ring-offset-2" : "group-hover:ring-gold-400",
                    )}
                  >
                    {/* Bìa render ở khổ 320px rồi thu nhỏ → đúng tỉ lệ thiết kế */}
                    <span aria-hidden className="pointer-events-none absolute top-0 left-0 block h-[427px] w-[320px] origin-top-left scale-[0.325]">
                      <InvitationRenderer invitation={{ ...preview, templateId: t.id, theme: undefined }} mode="thumbnail" />
                    </span>
                    {t.tier === "premium" && (
                      <PremiumBadge className="absolute top-1.5 right-1.5 px-1.5 text-[10px]">{locked ? "🔒" : "✦"}</PremiumBadge>
                    )}
                  </span>
                  <span className="mt-1.5 block w-[104px] truncate text-xs text-stone-600">{t.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
        {template.tier === "premium" && !canUsePremium && (
          <p className="rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900 ring-1 ring-amber-200">
            <strong>{template.name}</strong> là mẫu Premium — bạn vẫn chỉnh sửa & xem trước được, cần nâng cấp khi xuất bản.
          </p>
        )}
      </Card>

      <Card
        title="Màu sắc & font chữ"
        action={
          <SmallButton onClick={() => update((d) => ({ ...d, theme: undefined }))} disabled={!draft.theme}>
            Mặc định của mẫu
          </SmallButton>
        }
      >
        <div className="grid grid-cols-2 gap-3">
          {COLOR_FIELDS.map(({ key, label }) => (
            <Field key={key} label={label}>
              <span className="flex items-center gap-2 rounded-xl border border-stone-300 bg-white p-1.5 pr-3">
                <input
                  type="color"
                  value={theme[key]}
                  onChange={(e) => setTheme({ [key]: e.target.value })}
                  className="h-8 w-10 shrink-0 cursor-pointer rounded-lg border-0 bg-transparent p-0"
                />
                <span className="font-mono text-xs text-stone-600 uppercase">{theme[key]}</span>
              </span>
            </Field>
          ))}
        </div>
        {FONT_FIELDS.map(({ key, label }) => (
          <Field key={key} label={label}>
            <select className={inputCls} value={theme[key]} onChange={(e) => setTheme({ [key]: e.target.value as FontKey })}>
              {FONT_OPTIONS.map((f) => (
                <option key={f.key} value={f.key}>
                  {f.label}
                </option>
              ))}
            </select>
          </Field>
        ))}
      </Card>

      <Card title="Nhạc nền" action={!canUsePremium ? <PremiumBadge /> : undefined}>
        <Field label="Đường dẫn file nhạc (.mp3)" hint="Nhạc chỉ phát khi khách bấm nút ♪ trên thiệp.">
          <input
            className={inputCls}
            type="url"
            inputMode="url"
            placeholder="https://…/bai-hat.mp3"
            disabled={!canUsePremium}
            value={draft.content.musicUrl ?? ""}
            onChange={(e) => update((d) => ({ ...d, content: { ...d.content, musicUrl: e.target.value || undefined } }))}
          />
        </Field>
      </Card>
    </div>
  );
}
