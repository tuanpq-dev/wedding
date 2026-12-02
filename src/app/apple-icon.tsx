import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/** Icon khi lưu ra màn hình chính iOS — cùng thiết kế với src/app/icon.svg */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <svg viewBox="0 0 32 32" width="180" height="180">
        <rect width="32" height="32" fill="#be123c" />
        <path
          d="M7 11.5A1.5 1.5 0 0 1 8.5 10h15a1.5 1.5 0 0 1 1.5 1.5v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 7 21.5z"
          fill="none"
          stroke="#fff"
          strokeWidth="1.6"
        />
        <path d="M7.6 11 16 17l8.4-6" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        <path
          d="M16 20.4c-.25 0-2.8-1.6-2.8-3.3 0-.95.72-1.6 1.5-1.6.55 0 1 .3 1.3.75.3-.45.75-.75 1.3-.75.78 0 1.5.65 1.5 1.6 0 1.7-2.55 3.3-2.8 3.3z"
          fill="#fbbf24"
        />
      </svg>
    ),
    size,
  );
}
