import Link from "next/link";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-gradient-to-br from-rose-600 to-rose-800 text-white shadow-[0_10px_30px_-10px_rgba(190,18,60,0.6)] ring-1 ring-inset ring-white/20 hover:from-rose-700 hover:to-rose-900",
  outline: "border border-gold-400/70 bg-white/70 text-rose-800 backdrop-blur hover:border-gold-500 hover:bg-white",
  ghost: "text-rose-700 hover:bg-blush-100",
} as const;

const sizes = {
  sm: "h-10 px-5 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-13 px-8 text-base",
} as const;

type ButtonLinkProps = React.ComponentProps<typeof Link> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export function ButtonLink({ variant = "primary", size = "md", className, ...props }: ButtonLinkProps) {
  return (
    <Link
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide whitespace-nowrap transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700",
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}
