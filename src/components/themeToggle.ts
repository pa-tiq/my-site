// src/components/themeToggle.ts
import { getSavedTheme, saveTheme } from "../services/themeService.js";

export function applyTheme(theme: "dark" | "light") {
  document.body.setAttribute("data-theme", theme);
  saveTheme(theme);
}

export function createThemeToggleButton() {
  const button = document.createElement("button");
  button.innerText = "🌙"; // icon for dark mode
  button.id = "theme-toggle";
  button.title = "Alternar tema";

  button.addEventListener("click", () => {
    const currentTheme =
      (document.body.getAttribute("data-theme") as "dark" | "light") ?? "dark";
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(newTheme);
    button.innerText = newTheme === "dark" ? "☀️" : "🌙";
  });

  document.body.appendChild(button);
}
