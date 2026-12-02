import { FloralCorner } from "@/components/decor/floral-corner";
import { Sparkles } from "@/components/decor/sparkles";

/** Minh hoạ 2 tấm thiệp xếp chồng (thuần CSS/SVG, không ảnh → không ảnh hưởng LCP). */
export function HeroCards() {
  return (
    <div aria-hidden className="relative mx-auto aspect-[4/5] w-full max-w-[min(26rem,88vw)] select-none lg:max-w-[24rem] xl:max-w-[26rem] short:max-w-[18rem]">
      <Sparkles
        className="z-10"
        items={[
          { top: "2%", left: "60%", size: 22, delay: 0, dur: 2.6 },
          { top: "18%", left: "98%", size: 14, delay: 1.1, dur: 2.2 },
          { top: "48%", left: "-4%", size: 16, delay: 0.5, dur: 3 },
          { top: "70%", left: "102%", size: 20, delay: 1.7, dur: 2.8 },
          { top: "96%", left: "40%", size: 12, delay: 0.9, dur: 2.4 },
          { top: "30%", left: "34%", size: 10, delay: 2.1, dur: 2 },
        ]}
      />
      {/* Thiệp đỏ truyền thống (phía sau) */}
      <div className="absolute top-6 left-0 h-[82%] w-[68%] -rotate-6 animate-float-slow rounded-[1.75rem] bg-gradient-to-br from-[#a51d24] to-[#7f1118] p-2 shadow-2xl shadow-rose-950/30">
        <div className="flex h-full flex-col items-center justify-center rounded-[1.35rem] border border-gold-300/70 px-4 text-center text-[#fbe7c6]">
          <span className="text-5xl text-gold-300">囍</span>
          <span className="mt-5 text-[10px] tracking-[0.45em] uppercase">Lễ thành hôn</span>
          <span className="mt-3 font-script text-3xl leading-tight whitespace-nowrap sm:text-4xl short:text-2xl">Minh Tuấn</span>
          <span className="font-script text-2xl text-gold-300">&amp;</span>
          <span className="font-script text-3xl leading-tight whitespace-nowrap sm:text-4xl short:text-2xl">Thu Hà</span>
        </div>
      </div>

      {/* Thiệp ngà hoa lá (phía trước) */}
      <div className="absolute right-0 bottom-0 h-[86%] w-[72%] rotate-3 animate-float rounded-[1.75rem] bg-ivory p-2.5 shadow-2xl shadow-rose-900/20 ring-1 ring-gold-300/60">
        <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-[1.35rem] border border-gold-400/60 px-5 text-center">
          <FloralCorner className="absolute -top-3 -left-3 size-20 text-gold-500 sm:size-28" />
          <FloralCorner className="absolute -right-3 -bottom-3 size-20 rotate-180 text-gold-500 sm:size-28" />
          <span className="text-[10px] tracking-[0.45em] text-gold-600 uppercase">Save the date</span>
          <span className="mt-4 font-script text-4xl leading-tight whitespace-nowrap text-rose-800 sm:text-5xl short:text-3xl">Minh Tuấn</span>
          <span className="font-script text-3xl text-gold-500">&amp;</span>
          <span className="font-script text-4xl leading-tight whitespace-nowrap text-rose-800 sm:text-5xl short:text-3xl">Thu Hà</span>
          <span className="mt-5 font-display text-base tracking-[0.25em] whitespace-nowrap text-stone-700 sm:text-lg short:mt-3 short:text-xs">10 · 01 · 2027</span>
          <span className="mt-4 text-xs text-stone-500">Trân trọng kính mời</span>
          <span className="font-display text-base text-rose-800 italic">Anh Minh</span>
        </div>
      </div>

    </div>
  );
}
