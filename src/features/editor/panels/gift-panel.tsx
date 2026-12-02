"use client";

import { PremiumBadge } from "@/features/billing/plan-badge";
import type { GiftAccount } from "@/features/invitation/types";
import { BANKS, GIFT_OWNER_OPTIONS } from "../options";
import type { PanelProps } from "../types";
import { Card, Field, inputCls, SmallButton } from "../ui";

/** Tên chủ tài khoản theo chuẩn ngân hàng: IN HOA, không dấu */
const normalizeName = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toUpperCase();

export function GiftPanel({ draft, update, canUsePremium }: PanelProps) {
  const accounts = draft.content.giftAccounts;
  const setAccounts = (fn: (a: GiftAccount[]) => GiftAccount[]) =>
    update((d) => ({ ...d, content: { ...d.content, giftAccounts: fn(d.content.giftAccounts) } }));
  const patchAt = (index: number, patch: Partial<GiftAccount>) =>
    setAccounts((list) => list.map((a, i) => (i === index ? { ...a, ...patch } : a)));

  return (
    <div className="grid gap-5">
      {!canUsePremium && (
        <p className="flex items-center gap-2 rounded-xl bg-amber-50 px-3 py-2 text-sm text-amber-900 ring-1 ring-amber-200">
          <PremiumBadge /> Hộp mừng cưới chỉ hiển thị trên thiệp Premium.
        </p>
      )}
      {accounts.map((acc, i) => (
        <Card
          key={i}
          title={`Tài khoản ${i + 1}`}
          action={<SmallButton onClick={() => setAccounts((list) => list.filter((_, j) => j !== i))}>Xoá</SmallButton>}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Của">
              <select className={inputCls} value={acc.owner} onChange={(e) => patchAt(i, { owner: e.target.value as GiftAccount["owner"] })}>
                {GIFT_OWNER_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Ngân hàng">
              <select
                className={inputCls}
                value={acc.bankBin}
                onChange={(e) => {
                  const bank = BANKS.find((b) => b.bin === e.target.value);
                  if (bank) patchAt(i, { bankBin: bank.bin, bankName: bank.name });
                }}
              >
                {BANKS.map((b) => (
                  <option key={b.bin} value={b.bin}>
                    {b.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Số tài khoản">
              <input
                className={inputCls}
                inputMode="numeric"
                value={acc.accountNumber}
                onChange={(e) => patchAt(i, { accountNumber: e.target.value.replace(/\D/g, "") })}
              />
            </Field>
            <Field label="Tên chủ tài khoản" hint="Tự chuyển IN HOA, không dấu">
              <input className={inputCls} value={acc.accountName} onChange={(e) => patchAt(i, { accountName: normalizeName(e.target.value) })} />
            </Field>
          </div>
        </Card>
      ))}
      <SmallButton
        className="justify-self-start px-4 py-2 text-sm"
        onClick={() =>
          setAccounts((list) => [
            ...list,
            { owner: list.some((a) => a.owner === "chu-re") ? "co-dau" : "chu-re", bankBin: BANKS[0].bin, bankName: BANKS[0].name, accountNumber: "", accountName: "" },
          ])
        }
      >
        + Thêm tài khoản
      </SmallButton>
    </div>
  );
}
