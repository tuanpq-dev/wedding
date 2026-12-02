import Image from "next/image";
import type { SectionProps } from "../types";
import { vietQrUrl } from "../utils";
import { SectionShell, SectionTitle } from "../components/section-title";

const OWNER_LABEL = { "chu-re": "Mừng cưới chú rể", "co-dau": "Mừng cưới cô dâu" } as const;

export function GiftSection({ invitation, section }: SectionProps) {
  const { giftAccounts } = invitation.content;
  if (giftAccounts.length === 0) return null;

  return (
    <SectionShell>
      <SectionTitle eyebrow="Wedding gift">{section.title ?? "Hộp mừng cưới"}</SectionTitle>
      <div className="grid gap-6 @xl:grid-cols-2">
        {giftAccounts.map((acc) => (
          <div key={acc.accountNumber} className="rounded-3xl bg-white/70 p-6 text-center shadow-sm">
            <p className="font-inv-heading text-lg text-inv-primary">{OWNER_LABEL[acc.owner]}</p>
            <Image
              src={vietQrUrl(acc.bankBin, acc.accountNumber, acc.accountName)}
              alt={`Mã QR chuyển khoản ${acc.bankName} – ${acc.accountName}`}
              width={200}
              height={200}
              unoptimized
              className="mx-auto my-4 size-48 object-contain"
            />
            <p className="font-medium">{acc.accountName}</p>
            <p className="text-sm opacity-80">
              {acc.bankName} · <span className="tabular-nums select-all">{acc.accountNumber}</span>
            </p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
