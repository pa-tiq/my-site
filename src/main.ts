import { renderFirstPageToCanvas } from "./services/pdfService.js";
import { runOcrOnCanvas } from "./services/ocrService.js";
import { getSavedTheme } from "./services/themeService.js";
import {
  applyTheme,
  createThemeToggleButton,
} from "./components/themeToggle.js";

let pdfData: ArrayBuffer | null = null;

window.addEventListener("DOMContentLoaded", () => {
  const savedTheme = getSavedTheme();
  applyTheme(savedTheme);
  createThemeToggleButton();

  const input = document.getElementById("fileInput") as HTMLInputElement | null;
  const runButton = document.getElementById(
    "runOcrButton"
  ) as HTMLButtonElement | null;
  const output = document.getElementById("ocrResult") as HTMLPreElement | null;

  if (!input || !runButton || !output) {
    console.error("Required DOM elements not found");
    return;
  }

  runButton.disabled = true;

  input.addEventListener("change", async () => {
    const file = input.files?.[0];
    if (!file) return;

    output.textContent = `Loaded: ${file.name}\n`;
    pdfData = await file.arrayBuffer();
    runButton.disabled = false;
  });

  runButton.addEventListener("click", async () => {
    if (!pdfData) return;
    output.textContent += "\nExecutando o OCR...\n";

    try {
      const canvas = await renderFirstPageToCanvas(pdfData);
      const text = await runOcrOnCanvas(canvas, "eng");
      output.textContent += "\n\nTexto OCR:\n\n" + text;
    } catch (err) {
      console.error(err);
      output.textContent += "\nErro ao processar o PDF/OCR.";
    }
  });
});
