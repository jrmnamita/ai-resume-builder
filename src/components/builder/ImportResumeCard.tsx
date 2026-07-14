import { useRef, useState, type DragEvent } from "react";
import { extractTextFromFile, ExtractError } from "../../utils/extractText";
import { parseResumeText, AiServiceError } from "../../services/aiService";
import type { ResumeData } from "../../types/resume";

interface Props {
  onImported: (data: ResumeData, fileName: string) => void;
}

type ImportStatus = "idle" | "reading" | "parsing" | "confirm" | "error";

/**
 * "Import your existing resume" card.
 * Flow: pick/drop a file → text is extracted IN THE BROWSER →
 * AI structures it → user confirms "update my resume?" → form pre-fills.
 * The file never leaves the device; only extracted text is sent, and
 * nothing is stored anywhere.
 */
export function ImportResumeCard({ onImported }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<ImportStatus>("idle");
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [pending, setPending] = useState<{ data: ResumeData; fileName: string } | null>(null);

  const handleFile = async (file: File | undefined | null) => {
    if (!file || status === "reading" || status === "parsing") return;
    setError("");
    try {
      setStatus("reading");
      const text = await extractTextFromFile(file);
      setStatus("parsing");
      const data = await parseResumeText(text);
      setPending({ data, fileName: file.name });
      setStatus("confirm");
    } catch (err) {
      setStatus("error");
      setError(
        err instanceof ExtractError || err instanceof AiServiceError
          ? err.message
          : "Something went wrong while reading your file. Please try again."
      );
    } finally {
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files?.[0]);
  };

  const busy = status === "reading" || status === "parsing";

  return (
    <>
      <div
        className={`card relative p-5 text-center transition sm:p-6 ${
          dragOver ? "border-brand-500 ring-4 ring-brand-500/15" : ""
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
      >
        <p className="text-sm font-bold text-slate-900 dark:text-white">
          📥 Already have a resume?
        </p>
        <p className="mx-auto mt-1 max-w-md text-xs text-slate-500 dark:text-slate-400">
          Import it and we'll pre-fill the form so you can update it and make it ATS-friendly.
          Your file is read in your browser only — nothing is uploaded or stored.
        </p>

        {busy ? (
          <div className="mt-4 flex items-center justify-center gap-3 text-sm font-semibold text-brand-600 dark:text-brand-400" role="status">
            <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
            {status === "reading" ? "Reading your file…" : "AI is reading your resume…"}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-4 rounded-xl border border-brand-300 bg-brand-50 px-5 py-2.5 text-sm font-semibold text-brand-700 transition hover:bg-brand-100 dark:border-brand-800 dark:bg-brand-950/40 dark:text-brand-300 dark:hover:bg-brand-950/70"
          >
            Choose a file (PDF, DOCX, TXT)
          </button>
        )}
        <p className="mt-2 text-[11px] text-slate-400 dark:text-slate-500">or drag &amp; drop it here · max 5 MB</p>

        {status === "error" && error && (
          <p role="alert" className="mt-3 text-xs font-medium text-red-600 dark:text-red-400">
            ❌ {error}
          </p>
        )}

        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.docx,.doc,.txt"
          className="hidden"
          aria-label="Upload your existing resume"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </div>

      {/* Confirm dialog: "Do you want to update your resume?" */}
      {status === "confirm" && pending && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="import-confirm-title"
        >
          <div className="card w-full max-w-md p-6 text-center">
            <span className="text-4xl" role="img" aria-hidden="true">
              📄✨
            </span>
            <h3 id="import-confirm-title" className="mt-3 text-lg font-bold text-slate-900 dark:text-white">
              We read your resume!
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Do you want to update it? We'll fill the form below with the info from{" "}
              <strong className="break-all">{pending.fileName}</strong> so you can edit anything,
              then let the AI make it ATS-friendly.
            </p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => {
                  onImported(pending.data, pending.fileName);
                  setPending(null);
                  setStatus("idle");
                }}
                className="rounded-xl bg-gradient-to-r from-brand-600 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand-500/25 transition hover:scale-[1.02]"
              >
                ✅ Yes, use my data
              </button>
              <button
                type="button"
                onClick={() => {
                  setPending(null);
                  setStatus("idle");
                }}
                className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                No, discard it
              </button>
            </div>
            <p className="mt-3 text-[11px] text-slate-400 dark:text-slate-500">
              Discarding removes everything we read — nothing is kept either way.
            </p>
          </div>
        </div>
      )}
    </>
  );
}
