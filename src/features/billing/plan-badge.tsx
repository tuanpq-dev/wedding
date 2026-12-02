import { cn } from "@/lib/utils";

export function PremiumBadge({ className, children = "Premium ✦" }: { className?: string; children?: React.ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full bg-gradient-to-r from-gold-400 to-gold-600 px-2.5 py-0.5 text-xs font-semibold text-white shadow-sm",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function FreeBadge({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex shrink-0 items-center rounded-full bg-white px-2.5 py-0.5 text-xs font-medium text-emerald-700 ring-1 ring-emerald-200", className)}>
      Miễn phí
    </span>
  );
}
