// src/services/ocrService.ts

export async function runOcrOnCanvas(
  canvas: HTMLCanvasElement,
  language: string = "eng"
): Promise<string> {
  const result = await Tesseract.recognize(canvas, language, {
    logger: (m: any) => console.log(m),
  });
  return (result?.data?.text ?? "").trim();
}
