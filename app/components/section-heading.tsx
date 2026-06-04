interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  inverted?: boolean;
  centered?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  inverted = false,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={centered ? "text-center mx-auto" : ""}>
      <div className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}>
        {centered && <div className="h-px w-8 bg-[var(--color-gold)]/60" />}
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-gold)]">
          {eyebrow}
        </p>
        <div className="h-px w-8 bg-[var(--color-gold)]/60" />
      </div>
      <h2
        className={`mt-4 font-[family-name:var(--font-cormorant)] text-5xl font-semibold italic leading-[0.95] sm:text-6xl lg:text-7xl ${
          inverted ? "text-white" : "text-[var(--color-text-dark)]"
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-5 text-base leading-8 ${
            inverted ? "text-[var(--color-text-light)]/75" : "text-[var(--color-text-mid)]"
          } ${centered ? "mx-auto max-w-2xl" : "max-w-lg"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
