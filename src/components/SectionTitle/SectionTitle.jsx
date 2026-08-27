const SectionTitle = ({ eyebrow, title, description, align = "left" }) => {
  const alignment = align === "center" ? "items-center text-center" : "items-start text-left";

  return (
    <div className={`flex flex-col gap-4 ${alignment}`}>
      {eyebrow && (
        <span className="font-[Manrope] text-sm font-medium uppercase tracking-wider text-[var(--color-accent-text)]">
          {eyebrow}
        </span>
      )}
      <h2 className="font-[Space_Grotesk] text-3xl font-semibold text-[var(--color-text)] md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl font-[Manrope] text-base text-[var(--color-text-muted)] md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
