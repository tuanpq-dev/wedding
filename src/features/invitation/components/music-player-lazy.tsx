"use client";

import dynamic from "next/dynamic";

/** Nút nhạc không cần cho lần hiển thị đầu → tách chunk, chỉ chạy ở client. */
export const LazyMusicPlayer = dynamic(() => import("./music-player").then((m) => m.MusicPlayer), {
  ssr: false,
});
