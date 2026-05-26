type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
};

export default function SectionHeading({ eyebrow, title, text, align = "left" }: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow && (
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-[var(--color-accent-strong)]">{eyebrow}</p>
      )}
      <h2 className="text-primary text-3xl font-extrabold leading-tight md:text-5xl">{title}</h2>
      {text && <p className="text-muted mt-5 text-base leading-8 md:text-lg">{text}</p>}
    </div>
  );
}
