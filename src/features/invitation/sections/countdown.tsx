"use client";

import { useSyncExternalStore } from "react";

const subscribe = (cb: () => void) => {
  const id = setInterval(cb, 1000);
  return () => clearInterval(id);
};
const getNow = () => Math.floor(Date.now() / 1000);
const getServerNow = () => null; // Server/prerender: chưa biết giờ → hiển thị "--"

const UNITS = [
  ["Ngày", 86400],
  ["Giờ", 3600],
  ["Phút", 60],
  ["Giây", 1],
] as const;

export function Countdown({ target }: { target: string }) {
  const now = useSyncExternalStore(subscribe, getNow, getServerNow);
  const targetSec = Math.floor(new Date(target).getTime() / 1000);
  const remaining = now === null ? null : Math.max(0, targetSec - now);

  return (
    <div className="grid grid-cols-4 gap-1.5 @xs:gap-3" role="timer" aria-live="off">
      {UNITS.map(([label, size], i) => {
        const upper = i === 0 ? Infinity : UNITS[i - 1][1];
        const value =
          remaining === null ? "--" : String(Math.floor((remaining % upper) / size)).padStart(2, "0");
        return (
          <div key={label} className="rounded-2xl bg-inv-primary/5 py-4 text-center">
            <p className="font-inv-heading text-[clamp(1.4rem,8cqi,1.875rem)] text-inv-primary tabular-nums">{value}</p>
            <p className="mt-1 text-[10px] tracking-wider uppercase opacity-70 @xs:text-xs @xs:tracking-widest">{label}</p>
          </div>
        );
      })}
    </div>
  );
}
