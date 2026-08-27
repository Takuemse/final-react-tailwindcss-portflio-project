const Badge = ({ children, className = "" }) => {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1 font-[Manrope] text-xs font-medium text-[var(--color-text-muted)] ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;
