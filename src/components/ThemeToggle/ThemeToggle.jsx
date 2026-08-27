import { HiMoon, HiSun } from "react-icons/hi2";
import { useTheme } from "../../context/ThemeContext";

const ThemeToggle = ({ className = "" }) => {
  const { theme, toggleTheme } = useTheme();
  const isLight = theme === "light";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isLight}
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      title={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className={`relative inline-flex h-9 w-[68px] shrink-0 items-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] transition-colors duration-300 hover:border-[var(--color-accent)]/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg)] ${className}`}
    >
      <HiMoon
        aria-hidden="true"
        className="pointer-events-none absolute left-2 h-4 w-4 text-[var(--color-text-subtle)]"
      />
      <HiSun
        aria-hidden="true"
        className="pointer-events-none absolute right-2 h-4 w-4 text-[var(--color-text-subtle)]"
      />
      <span
        aria-hidden="true"
        className={`relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-accent)] text-[var(--color-on-accent)] shadow-[0_2px_10px_-2px_var(--color-accent)] transition-transform duration-300 ease-out ${
          isLight ? "translate-x-9" : "translate-x-1"
        }`}
      >
        {isLight ? <HiSun className="h-4 w-4" /> : <HiMoon className="h-4 w-4" />}
      </span>
    </button>
  );
};

export default ThemeToggle;
