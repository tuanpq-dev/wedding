"use client";

import { useRef, useState } from "react";

/** Nút bật nhạc nền. preload="none": không tải file nhạc cho tới khi khách bấm. */
export function MusicPlayer({ src }: { src: string }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      await audio.play().catch(() => undefined);
      setPlaying(!audio.paused);
    } else {
      audio.pause();
      setPlaying(false);
    }
  };

  return (
    <>
      <audio ref={audioRef} src={src} loop preload="none" />
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? "Tắt nhạc" : "Bật nhạc"}
        className="fixed right-4 bottom-4 z-50 grid size-12 place-items-center rounded-full bg-inv-primary text-white shadow-lg"
      >
        <span aria-hidden className={playing ? "animate-spin [animation-duration:3s]" : ""}>
          ♪
        </span>
      </button>
    </>
  );
}
