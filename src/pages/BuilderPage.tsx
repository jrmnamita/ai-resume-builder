import { useCallback, useRef, useState } from "react";
import { PersonalInfoSection } from "../components/builder/PersonalInfoSection";
import { ExperienceSection } from "../components/builder/ExperienceSection";
import { EducationSection } from "../components/builder/EducationSection";
import { SkillsSection } from "../components/builder/SkillsSection";
import { ProjectsSection } from "../components/builder/ProjectsSection";
import { ExtrasSection } from "../components/builder/ExtrasSection";
import { ImportResumeCard } from "../components/builder/ImportResumeCard";
import { ResumePreview } from "../components/resume/ResumePreview";
import { TextAreaField } from "../components/common/Field";
import { SectionCard } from "../components/common/SectionCard";
import { useResumeForm } from "../hooks/useResumeForm";
import { generateResume, AiServiceError } from "../services/aiService";
import { validateResume } from "../utils/validation";
import type { EnhancedResume, GenerationStatus } from "../types/resume";

export function BuilderPage() {
  const form = useResumeForm();
  const [status, setStatus] = useState<GenerationStatus>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [apiError, setApiError] = useState<string>("");
  const [result, setResult] = useState<EnhancedResume | null>(null);
  const [importedFrom, setImportedFrom] = useState<string>("");
  const resultRef = useRef<HTMLDivElement>(null);

  const onGenerate = useCallback(async () => {
    const { valid, errors: vErrors } = validateResume(form.data);
    setErrors(vErrors);
    if (!valid) {
      setApiError("");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setStatus("loading");
    setApiError("");
    try {
      const enhanced = await generateResume(form.data);
      setResult(enhanced);
      setStatus("success");
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
    } catch (err) {
      setStatus("error");
      setApiError(
        err instanceof AiServiceError
          ? err.message
          : "Something unexpected went wrong. Please try again."
      );
    }
  }, [form.data]);

  const onDownloadPdf = useCallback(() => {
    const prev = document.title;
    document.title = `${result?.fullName || "Resume"} - Resume`;
    window.print();
    document.title = prev;
  }, [result]);

  const onEditAgain = useCallback(() => {
    setResult(null);
    setStatus("idle");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  /* ---------- Result view ---------- */
  if (result) {
    return (
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6" ref={resultRef}>
        <div className="mb-6 flex flex-col items-center gap-4 text-center print:hidden">
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-semibold text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            ✅ Your resume is ready!
          </span>
          <p className="max-w-xl text-sm text-slate-600 dark:text-slate-400">
            Review it below. In the print dialog, choose <strong>“Save as PDF”</strong> as the
            destination to download it.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onDownloadPdf}
              className="rounded-xl bg-gradient-to-r from-brand-600 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand-500/25 transition hover:scale-[1.02]"
            >
              ⬇️ Download PDF
            </button>
            <button
              type="button"
              onClick={onEditAgain}
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              ← Edit my details
            </button>
          </div>
        </div>
        <ResumePreview resume={result} />
      </main>
    );
  }

  /* ---------- Form view ---------- */
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Let's build your resume
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Fill in what you have — rough notes are fine. The AI will make it shine. ✨
        </p>
      </div>

      {/* Import existing resume */}
      <div className="mb-6">
        {importedFrom ? (
          <div
            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-emerald-300 bg-emerald-50 px-4 py-3 dark:border-emerald-800 dark:bg-emerald-950/40"
            role="status"
          >
            <p className="text-sm text-emerald-800 dark:text-emerald-200">
              📥 Imported from <strong className="break-all">{importedFrom}</strong> — review and
              edit everything below.
            </p>
            <button
              type="button"
              onClick={() => {
                form.reset();
                setImportedFrom("");
                setErrors({});
                setApiError("");
                setStatus("idle");
              }}
              className="rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-100 dark:border-emerald-700 dark:bg-emerald-950 dark:text-emerald-200 dark:hover:bg-emerald-900"
            >
              ✕ Remove imported data
            </button>
          </div>
        ) : (
          <ImportResumeCard
            onImported={(data, fileName) => {
              form.loadData(data);
              setImportedFrom(fileName);
              setErrors({});
              setApiError("");
            }}
          />
        )}
      </div>

      {errors.content && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-200"
        >
          ⚠️ {errors.content}
        </div>
      )}

      <form
        className="space-y-6"
        onSubmit={(e) => {
          e.preventDefault();
          onGenerate();
        }}
        noValidate
      >
        <PersonalInfoSection data={form.data} errors={errors} setField={form.setField} />

        <SectionCard
          step={2}
          title="Professional Summary"
          subtitle="A short intro about you — or leave it blank and the AI will write one"
        >
          <TextAreaField
            id="summary"
            label="Summary (optional)"
            rows={3}
            value={form.data.summary}
            onChange={(v) => form.setField("summary", v)}
            placeholder="e.g. IT expert with experience in troubleshooting, networking, and helping teams with their tech problems"
          />
        </SectionCard>

        <ExperienceSection
          items={form.data.workExperience}
          addItem={form.addItem}
          removeItem={form.removeItem}
          updateItem={form.updateItem}
        />

        <EducationSection
          items={form.data.education}
          addItem={form.addItem}
          removeItem={form.removeItem}
          updateItem={form.updateItem}
        />

        <SkillsSection
          skills={form.data.skills}
          addSkill={form.addSkill}
          removeSkill={form.removeSkill}
        />

        <ProjectsSection
          items={form.data.projects}
          addItem={form.addItem}
          removeItem={form.removeItem}
          updateItem={form.updateItem}
        />

        <ExtrasSection
          data={form.data}
          setField={form.setField}
          setAchievements={form.setAchievements}
          addItem={form.addItem}
          removeItem={form.removeItem}
          updateItem={form.updateItem}
        />

        {/* Error from the API */}
        {status === "error" && apiError && (
          <div
            role="alert"
            className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950/50 dark:text-red-300"
          >
            ❌ {apiError}
          </div>
        )}

        {/* Generate */}
        <div className="sticky bottom-4 z-30">
          <button
            type="submit"
            disabled={status === "loading"}
            className="w-full rounded-2xl bg-gradient-to-r from-brand-600 to-violet-600 px-8 py-4 text-base font-bold text-white shadow-xl shadow-brand-500/30 transition hover:scale-[1.01] disabled:cursor-wait disabled:opacity-80"
          >
            {status === "loading" ? (
              <span className="inline-flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="h-5 w-5 animate-spin rounded-full border-[3px] border-white/40 border-t-white"
                />
                <span className="animate-pulse-soft">The AI is polishing your resume…</span>
              </span>
            ) : (
              "✨ Generate my resume"
            )}
          </button>
          {status === "loading" && (
            <p className="mt-2 text-center text-xs text-slate-500 dark:text-slate-400" role="status">
              This usually takes 10–30 seconds. Please keep this tab open.
            </p>
          )}
        </div>
      </form>
    </main>
  );
}
