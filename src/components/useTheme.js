import { useEffect, useState } from "react";

const storageKey = "aryan-portfolio-theme";

function preferredTheme() {
  if (typeof window === "undefined") return "dark";
  let saved;
  try { saved = window.localStorage.getItem(storageKey); } catch { /* Storage can be unavailable in private contexts. */ }
  if (saved === "light" || saved === "dark") return saved;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export function useTheme() {
  const [theme, setTheme] = useState(preferredTheme);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", theme === "light" ? "#edf3ef" : "#101719");
    try { window.localStorage.setItem(storageKey, theme); } catch { /* Theme still works for this session. */ }
  }, [theme]);
  return [theme, setTheme];
}
