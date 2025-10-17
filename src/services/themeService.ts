// src/services/themeService.ts

const THEME_KEY = "site_theme";

export function getSavedTheme(): "dark" | "light" {
  const theme = localStorage.getItem(THEME_KEY);
  return theme === "light" ? "light" : "dark"; // default is dark
}

export function saveTheme(theme: "dark" | "light") {
  localStorage.setItem(THEME_KEY, theme);
}
