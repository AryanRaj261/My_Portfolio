import { FiMoon, FiSun } from "react-icons/fi";

export function ThemeToggle({ theme, setTheme }) {
  const nextTheme = theme === "dark" ? "light" : "dark";
  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={`Switch to ${nextTheme} mode`}
      aria-pressed={theme === "light"}
      onClick={() => setTheme(nextTheme)}
    >
      <span className="theme-toggle__track" aria-hidden="true">
        <FiSun className="theme-toggle__sun" />
        <FiMoon className="theme-toggle__moon" />
        <span className="theme-toggle__thumb" />
      </span>
      <span className="sr-only">Switch to {nextTheme} mode</span>
    </button>
  );
}
