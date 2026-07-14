import { TextAreaField, TextField } from "../common/Field";
import { SectionCard } from "../common/SectionCard";
import type { ResumeData, WorkExperience } from "../../types/resume";

interface Props {
  items: WorkExperience[];
  addItem: (key: "workExperience") => void;
  removeItem: (key: "workExperience", id: string) => void;
  updateItem: (key: "workExperience", id: string, patch: Partial<WorkExperience>) => void;
  data: ResumeData;
}

export function ExperienceSection({ items, addItem, removeItem, updateItem }: Omit<Props, "data">) {
  return (
    <SectionCard
      step={3}
      title="Work Experience"
      subtitle="Rough notes are fine — the AI turns them into professional bullet points"
    >
      {items.map((exp, i) => (
        <div key={exp.id} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Job #{i + 1}</p>
            {items.length > 0 && (
              <button
                type="button"
                onClick={() => removeItem("workExperience", exp.id)}
                className="rounded-lg px-2.5 py-1 text-xs font-semibold text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
                aria-label={`Remove job ${i + 1}`}
              >
                Remove
              </button>
            )}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              id={`exp-title-${exp.id}`}
              label="Job Title"
              value={exp.jobTitle}
              onChange={(v) => updateItem("workExperience", exp.id, { jobTitle: v })}
              placeholder="e.g. IT Support Specialist"
            />
            <TextField
              id={`exp-company-${exp.id}`}
              label="Company"
              value={exp.company}
              onChange={(v) => updateItem("workExperience", exp.id, { company: v })}
              placeholder="e.g. TechPoint Solutions Inc."
            />
            <TextField
              id={`exp-location-${exp.id}`}
              label="Location"
              value={exp.location}
              onChange={(v) => updateItem("workExperience", exp.id, { location: v })}
              placeholder="e.g. Cebu City"
            />
            <div className="grid grid-cols-2 gap-3">
              <TextField
                id={`exp-start-${exp.id}`}
                label="Start"
                type="month"
                value={exp.startDate}
                onChange={(v) => updateItem("workExperience", exp.id, { startDate: v })}
              />
              <TextField
                id={`exp-end-${exp.id}`}
                label="End"
                type="month"
                value={exp.current ? "" : exp.endDate}
                onChange={(v) => updateItem("workExperience", exp.id, { endDate: v })}
              />
            </div>
          </div>
          <label className="mt-3 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
            <input
              type="checkbox"
              checked={exp.current}
              onChange={(e) => updateItem("workExperience", exp.id, { current: e.target.checked })}
              className="h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
            />
            I currently work here
          </label>
          <div className="mt-4">
            <TextAreaField
              id={`exp-desc-${exp.id}`}
              label="What did you do there?"
              rows={3}
              value={exp.description}
              onChange={(v) => updateItem("workExperience", exp.id, { description: v })}
              placeholder={"One task per line, e.g.\nfixed computer and network issues for 50+ staff\ninstalled and maintained software and printers"}
              hint="Simple words are OK — the AI will polish them."
            />
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={() => addItem("workExperience")}
        className="w-full rounded-xl border-2 border-dashed border-brand-300 bg-brand-50/50 py-3 text-sm font-semibold text-brand-600 transition hover:bg-brand-50 dark:border-brand-800 dark:bg-brand-950/30 dark:text-brand-400 dark:hover:bg-brand-950/60"
      >
        ＋ Add another job
      </button>
    </SectionCard>
  );
}
