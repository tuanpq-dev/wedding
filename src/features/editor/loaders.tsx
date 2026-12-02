"use client";

import dynamic from "next/dynamic";

/**
 * Editor & bản xem trước chỉ chạy ở client (đọc localStorage) → nạp với ssr:false,
 * tránh lệch hydration và giữ JS editor ngoài các trang công khai.
 */
function EditorSkeleton() {
  return (
    <div aria-busy className="grid animate-pulse gap-6 lg:grid-cols-[minmax(0,1fr)_440px]">
      <div className="grid content-start gap-4">
        <div className="h-10 w-72 rounded-full bg-stone-200" />
        <div className="h-64 rounded-2xl bg-stone-200/70" />
        <div className="h-48 rounded-2xl bg-stone-200/70" />
      </div>
      <div className="mx-auto hidden h-[78svh] w-full max-w-[420px] rounded-[2.5rem] bg-stone-200/70 lg:block" />
      <span className="sr-only">Đang tải trình chỉnh sửa…</span>
    </div>
  );
}

export const EditorLoader = dynamic(() => import("./invitation-editor").then((m) => m.InvitationEditor), {
  ssr: false,
  loading: EditorSkeleton,
});

export const DraftPreviewLoader = dynamic(() => import("./draft-preview").then((m) => m.DraftPreview), {
  ssr: false,
  loading: () => <div className="min-h-svh" aria-busy />,
});
