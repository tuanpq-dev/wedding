export default function Loading() {
  return (
    <div aria-busy className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      <div className="h-8 w-48 animate-pulse rounded-lg bg-stone-200" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {[0, 1].map((i) => (
          <div key={i} className="h-32 animate-pulse rounded-2xl bg-stone-200/70" />
        ))}
      </div>
      <span className="sr-only">Đang tải trình chỉnh sửa…</span>
    </div>
  );
}
