import { Flourish } from "@/components/decor/flourish";
import { cn } from "@/lib/utils";

/** Tiêu đề section kiểu thiệp cưới: dòng chữ viết tay + tiêu đề serif + hoa văn. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  as: Tag = "h2",
  id,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  as?: "h1" | "h2";
  id?: string;
  className?: string;
}) {
  return (
    <div className={cn("mx-auto max-w-3xl text-center", className)}>
      {eyebrow && <p className="font-script text-3xl text-rose-600 sm:text-4xl">{eyebrow}</p>}
      <Tag
        id={id}
        className={cn(
          "mt-1 font-display font-medium text-balance text-stone-900",
          Tag === "h1" ? "text-4xl sm:text-6xl" : "text-3xl sm:text-5xl",
        )}
      >
        {title}
      </Tag>
      <Flourish className="mx-auto mt-5 text-gold-500" />
      {description && <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg">{description}</p>}
    </div>
  );
}
