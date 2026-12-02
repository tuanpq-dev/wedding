"use client";

import Link from "next/link";
import { useState } from "react";
import { InvitationRenderer } from "@/features/invitation/invitation-renderer";
import type { Invitation } from "@/features/invitation/types";
import { loadDraft } from "./storage";

/** Xem bản nháp toàn màn hình đúng như khách sẽ thấy (đọc từ localStorage). */
export function DraftPreview({ initial }: { initial: Invitation }) {
  const [invitation] = useState(() => loadDraft(initial.id)?.invitation ?? initial);
  return (
    <>
      <InvitationRenderer invitation={invitation} mode="page" />
      <div className="fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
        <div className="flex items-center gap-3 rounded-full bg-stone-900/90 py-2 pr-2 pl-4 text-sm text-white shadow-xl backdrop-blur">
          <span>Bản xem trước · chưa xuất bản</span>
          <Link href={`/dashboard/thiep/${initial.id}`} className="rounded-full bg-white px-3 py-1.5 font-medium text-stone-900">
            ← Chỉnh sửa
          </Link>
        </div>
      </div>
    </>
  );
}
