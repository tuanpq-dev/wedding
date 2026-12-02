"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 py-24 text-center">
      <h1 className="text-2xl font-semibold">Đã có lỗi xảy ra</h1>
      <button onClick={reset} className="rounded-full bg-rose-700 px-6 py-2.5 text-white">
        Thử lại
      </button>
    </div>
  );
}
