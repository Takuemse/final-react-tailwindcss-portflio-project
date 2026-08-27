const SkillCard = ({ icon: Icon, name, category }) => {
  return (
    <div className="group flex flex-col items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 text-center transition-all duration-300 hover:border-[var(--color-accent)]/50 hover:-translate-y-1">
      <Icon className="h-8 w-8 text-[var(--color-text-muted)] transition-colors duration-300 group-hover:text-[var(--color-accent-text)]" />
      <span className="font-[Manrope] text-sm font-medium text-[var(--color-text)]">{name}</span>
      {category && (
        <span className="font-[Manrope] text-xs text-[var(--color-text-muted)]">{category}</span>
      )}
    </div>
  );
};

export default SkillCard;
