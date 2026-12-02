import { Sparkles } from "@/components/decor/sparkles";
import { COVER_HEIGHT, CoverGreeting, CoverHeading } from "@/features/invitation/components/cover-parts";
import type { SectionProps } from "@/features/invitation/types";
import { getMainEvent } from "@/features/invitation/utils";
import { formatDateDots } from "@/lib/format";

const petal = (len: number, w: number) =>
  `M0 0C${w} ${-len * 0.35} ${w * 0.6} ${-len * 0.85} 0 ${-len}C${-w * 0.6} ${-len * 0.85} ${-w} ${-len * 0.35} 0 0Z`;

/** Hoa sen nở trên mặt nước (SVG thuần) */
function Lotus({ className }: { className?: string }) {
  const back = [-72, -48, -24, 24, 48, 72];
  const front = [-50, -25, 25, 50];
  return (
    <svg viewBox="0 0 200 130" aria-hidden className={className}>
      <g fill="none" stroke="var(--inv-accent)" strokeOpacity="0.35">
        <ellipse cx="100" cy="116" rx="92" ry="9" />
        <ellipse cx="100" cy="118" rx="64" ry="6" />
      </g>
      <path d="M8 112c14-14 52-16 72-2-18 10-54 12-72 2z" fill="var(--inv-accent)" fillOpacity="0.85" />
      <path d="M44 104l-2 6" stroke="#fdf7f2" strokeOpacity="0.5" />
      <path d="M192 112c-14-14-52-16-72-2 18 10 54 12 72 2z" fill="var(--inv-accent)" fillOpacity="0.7" />
      <g transform="translate(100 104)">
        {back.map((a) => (
          <path key={a} d={petal(64, 15)} transform={`rotate(${a})`} fill="#f6c3d0" />
        ))}
        {front.map((a) => (
          <path key={a} d={petal(76, 17)} transform={`rotate(${a})`} fill="#ec92ac" />
        ))}
        <path d={petal(86, 19)} fill="#dc6d8f" />
        <path d={petal(70, 7)} fill="#fff" fillOpacity="0.25" transform="rotate(-4)" />
        <ellipse cx="0" cy="-6" rx="14" ry="5" fill="#e8b04a" />
      </g>
    </svg>
  );
}

/** Bìa hoa sen trên mặt nước. */
export function LotusPinkCover({ invitation, mode }: SectionProps) {
  const { groom, bride } = invitation.content;
  const main = getMainEvent(invitation);

  return (
    <header
      className={`relative isolate flex ${COVER_HEIGHT} flex-col items-center overflow-hidden bg-[linear-gradient(180deg,#fdf7f2_0%,#fbeae8_60%,#e9f1ec_100%)] px-6 pt-[max(2.5rem,12cqi)] text-center text-inv-fg`}
    >
      <Sparkles tone="gold" />
      <div className="relative flex flex-1 flex-col items-center justify-center">
        <p className="text-[clamp(0.55rem,2.6cqi,0.75rem)] tracking-[0.45em] text-inv-accent uppercase">Lễ tân hôn</p>
        <CoverHeading mode={mode} className="mt-[max(0.75rem,4cqi)] text-[clamp(2.2rem,13cqi,4.5rem)] text-inv-primary">
          <span className="block">{groom.shortName}</span>
          <span className="block text-[clamp(1.2rem,6cqi,2rem)] text-inv-accent">&amp;</span>
          <span className="block">{bride.shortName}</span>
        </CoverHeading>
        {main && (
          <p className="mt-[max(1rem,5cqi)] font-inv-heading text-[clamp(1rem,5cqi,1.5rem)] tracking-[0.25em] text-inv-primary">
            {formatDateDots(main.startsAt)}
          </p>
        )}
        <CoverGreeting mode={mode} className="mt-6" />
      </div>
      <Lotus className="relative mt-[max(1.5rem,6cqi)] w-[min(92cqi,30rem)]" />
    </header>
  );
}
