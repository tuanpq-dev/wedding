"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Chỉ render children khi phần tử sắp vào viewport.
 * Kết hợp với next/dynamic để trì hoãn cả việc tải JS chunk của component con.
 */
export function LazyWhenVisible({
  children,
  fallback = null,
  rootMargin = "300px",
}: {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  rootMargin?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return <div ref={ref}>{visible ? children : fallback}</div>;
}
