import { HiArrowDownTray } from "react-icons/hi2";

const ResumeButton = () => {
  return (
    
      <a href="/Takudzwa-William-Musemwa-CV.pdf"
      download="Takudzwa-William-Musemwa-CV.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-5 py-2.5 font-[Manrope] text-sm font-medium text-[var(--color-text)] transition-all duration-300 hover:border-[var(--color-accent)] hover:text-[var(--color-accent-text)]"
    >
      Resume
      <HiArrowDownTray className="h-4 w-4" />
    </a>
  );
};

export default ResumeButton;
