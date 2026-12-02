/** Hiện ngay khi mở thiệp chưa có trong cache, trong lúc server render nội dung. */
export default function Loading() {
  return (
    <div aria-busy className="flex flex-1 flex-col items-center justify-center gap-6 bg-stone-50 px-6 text-center">
      <p className="text-xs tracking-[0.4em] text-stone-400 uppercase">Thiệp mời cưới</p>
      <div className="h-16 w-64 animate-pulse rounded-2xl bg-stone-200" />
      <div className="h-5 w-40 animate-pulse rounded-full bg-stone-200" />
      <span className="sr-only">Đang mở thiệp…</span>
    </div>
  );
}
