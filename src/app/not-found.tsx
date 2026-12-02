import { FloralCorner } from "@/components/decor/floral-corner";
import { Petals } from "@/components/decor/petals";
import { Sparkles } from "@/components/decor/sparkles";
import { Flourish } from "@/components/decor/flourish";
import { ButtonLink } from "@/components/ui/button-link";

export default function NotFound() {
  return (
    <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-6 py-28 text-center">
      <Petals />
      <Sparkles />
      <FloralCorner className="absolute -top-4 -left-4 size-48 text-gold-500/50" />
      <FloralCorner className="absolute -right-4 -bottom-4 size-48 rotate-180 text-gold-500/50" />
      <p className="font-script text-6xl text-rose-600">Ôi…</p>
      <h1 className="mt-2 font-display text-3xl text-stone-900 sm:text-4xl">Không tìm thấy trang</h1>
      <Flourish className="mt-5 text-gold-500" />
      <p className="mt-5 max-w-md text-stone-600">Trang hoặc tấm thiệp này không tồn tại, hoặc đã được gỡ xuống.</p>
      <ButtonLink href="/" className="mt-8">
        Về trang chủ
      </ButtonLink>
    </div>
  );
}
