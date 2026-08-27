import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link
      to="/"
      className="font-[Space_Grotesk] text-xl font-bold text-[var(--color-text)] transition-colors duration-300 hover:text-[var(--color-accent-text)]"
    >
      Takudzwa<span className="text-[var(--color-accent-text)]">.</span>
    </Link>
  );
};

export default Logo;
