/**
 * Client-side text extraction from an uploaded resume file.
 * Everything happens in the browser — the file itself never leaves
 * the user's device; only the extracted TEXT is sent to the AI for
 * structuring, and nothing is stored anywhere.
 *
 * pdfjs-dist and mammoth are lazy-loaded so they don't bloat the
 * initial bundle — they download only when someone actually imports.
 */

const MAX_TEXT_CHARS = 15_000;
const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_PDF_PAGES = 10;

export class ExtractError extends Error {}

async function extractPdf(file: File): Promise<string> {
  const pdfjs = await import("pdfjs-dist");
  const workerUrl = (await import("pdfjs-dist/build/pdf.worker.min.mjs?url")).default;
  pdfjs.GlobalWorkerOptions.workerSrc = workerUrl;

  const doc = await pdfjs.getDocument({ data: await file.arrayBuffer() }).promise;
  const parts: string[] = [];
  const pages = Math.min(doc.numPages, MAX_PDF_PAGES);
  for (let i = 1; i <= pages; i++) {
    const page = await doc.getPage(i);
    const content = await page.getTextContent();
    parts.push(
      content.items
        .map((item) => ("str" in item ? (item as { str: string }).str : ""))
        .join(" ")
    );
  }
  return parts.join("\n");
}

async function extractDocx(file: File): Promise<string> {
  const mammoth = (await import("mammoth/mammoth.browser")).default;
  const result = await mammoth.extractRawText({ arrayBuffer: await file.arrayBuffer() });
  return result.value;
}

export async function extractTextFromFile(file: File): Promise<string> {
  if (file.size > MAX_FILE_BYTES) {
    throw new ExtractError("That file is too large (max 5 MB). Please use a smaller file.");
  }

  const name = file.name.toLowerCase();
  let text: string;

  try {
    if (name.endsWith(".txt")) {
      text = await file.text();
    } else if (name.endsWith(".pdf")) {
      text = await extractPdf(file);
    } else if (name.endsWith(".docx") || name.endsWith(".doc")) {
      text = await extractDocx(file);
    } else {
      throw new ExtractError("Unsupported file type. Please upload a PDF, Word (.docx), or text file.");
    }
  } catch (err) {
    if (err instanceof ExtractError) throw err;
    throw new ExtractError(
      "We couldn't read that file. If it's an old .doc file, please save it as .docx or PDF and try again."
    );
  }

  const cleaned = text.replace(/[ \t]+/g, " ").replace(/\s*\n\s*/g, "\n").trim();

  if (cleaned.length < 40) {
    throw new ExtractError(
      "We couldn't find readable text in that file. If it's a scanned or photo PDF, please fill out the form manually instead."
    );
  }

  return cleaned.slice(0, MAX_TEXT_CHARS);
}
