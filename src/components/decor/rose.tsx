/** Bông hồng nhìn từ trên xuống (SVG, màu phẳng — không dùng gradient id để tránh trùng id). */
export function Rose({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden className={className}>
      <path d="M10 22c-4-.4-7 1.4-8.6 4.6 4.2 1.2 7.4-.6 8.6-4.6z" fill="#5f8f2e" />
      <path d="M22 22c4-.4 7 1.4 8.6 4.6-4.2 1.2-7.4-.6-8.6-4.6z" fill="#4d7c0f" />
      <circle cx="16" cy="15" r="10" fill="#e11d48" />
      <circle cx="15.2" cy="13.8" r="7.4" fill="#f43f5e" />
      <path
        d="M7.6 13.4c2-4 6-5.2 9.2-4.2M24.4 12.4c-1-3.2-4-5.2-7.4-4.4M8.6 19.2c3.2 3.2 9.6 3.4 13.6.2M23.8 17.6c.8-1.8.8-3.6.2-5.2"
        fill="none"
        stroke="#9f1239"
        strokeWidth="1.1"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M16 15.6c-1.4 0-2.2-1-2-2.2.3-1.4 1.8-2.1 3.2-1.6 1.6.6 2.2 2.4 1.5 3.9-.8 1.7-2.9 2.4-4.6 1.6-1.9-.9-2.5-3.3-1.4-5.1"
        fill="none"
        stroke="#881337"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <ellipse cx="12" cy="10" rx="2.6" ry="1.4" fill="#fff" opacity="0.28" transform="rotate(-30 12 10)" />
    </svg>
  );
}
