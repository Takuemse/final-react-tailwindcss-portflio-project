import { createContext, useCallback, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(undefined);

const STORAGE_KEY = "portfolio-theme";

const getSystemTheme = () =>
  window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";

const getInitialTheme = () => {
  if (typeof window === "undefined") return "dark";

  // The inline script in index.html already applied this to <html>
  // before React mounted, so read it back to avoid a mismatch/flash.
  const applied = document.documentElement.getAttribute("data-theme");
  if (applied === "light" || applied === "dark") return applied;

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "light" || stored === "dark") return stored;
  } catch {
    // localStorage may be unavailable (e.g. private browsing); ignore.
  }

  return getSystemTheme();
};

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(getInitialTheme);

  // Reflect the theme on <html data-theme="..."> so every CSS variable
  // defined in index.css swaps instantly, and persist the choice.
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore write failures (private browsing, storage disabled, etc.)
    }
  }, [theme]);

  // If the user never explicitly chose a theme, keep following the OS
  // preference live.
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: light)");

    const handleChange = (event) => {
      let hasExplicitChoice = false;
      try {
        hasExplicitChoice = Boolean(window.localStorage.getItem(STORAGE_KEY + ":explicit"));
      } catch {
        hasExplicitChoice = false;
      }
      if (!hasExplicitChoice) {
        setTheme(event.matches ? "light" : "dark");
      }
    };

    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  const setThemeExplicitly = useCallback((next) => {
    try {
      window.localStorage.setItem(STORAGE_KEY + ":explicit", "1");
    } catch {
      // no-op
    }
    setTheme(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeExplicitly(theme === "dark" ? "light" : "dark");
  }, [theme, setThemeExplicitly]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme: setThemeExplicitly }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
};
