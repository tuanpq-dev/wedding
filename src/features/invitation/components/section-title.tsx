export function SectionTitle({ children, eyebrow }: { children: React.ReactNode; eyebrow?: string }) {
  return (
    <div className="mb-10 text-center">
      {eyebrow && <p className="mb-2 text-xs tracking-[0.3em] text-inv-primary/80 uppercase">{eyebrow}</p>}
      <h2 className="font-inv-heading text-[clamp(1.6rem,9cqi,2.25rem)] text-inv-primary">{children}</h2>
      <div aria-hidden className="mx-auto mt-4 h-px w-16 bg-inv-accent/60" />
    </div>
  );
}

export function SectionShell({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`px-5 py-14 [contain-intrinsic-size:auto_640px] [content-visibility:auto] @md:px-6 @xl:py-20 ${className ?? ""}`}>
      <div className="mx-auto max-w-2xl">{children}</div>
    </section>
  );
}
