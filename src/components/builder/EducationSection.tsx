import { TextField } from "../common/Field";
import { SectionCard } from "../common/SectionCard";
import type { Education } from "../../types/resume";

interface Props {
  items: Education[];
  addItem: (key: "education") => void;
  removeItem: (key: "education", id: string) => void;
  updateItem: (key: "education", id: string, patch: Partial<Education>) => void;
}

export function EducationSection({ items, addItem, removeItem, updateItem }: Props) {
  return (
    <SectionCard step={4} title="Education" subtitle="Schools, degrees, or relevant coursework">
      {items.map((ed, i) => (
        <div key={ed.id} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Education #{i + 1}</p>
            <button
              type="button"
              onClick={() => removeItem("education", ed.id)}
              className="rounded-lg px-2.5 py-1 text-xs font-semibold text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
              aria-label={`Remove education ${i + 1}`}
            >
              Remove
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              id={`edu-school-${ed.id}`}
              label="School / University"
              value={ed.school}
              onChange={(v) => updateItem("education", ed.id, { school: v })}
              placeholder="e.g. University of the Philippines"
            />
            <TextField
              id={`edu-degree-${ed.id}`}
              label="Degree / Level"
              value={ed.degree}
              onChange={(v) => updateItem("education", ed.id, { degree: v })}
              placeholder="e.g. BS Information Technology"
            />
            <TextField
              id={`edu-field-${ed.id}`}
              label="Field / Major (optional)"
              value={ed.field}
              onChange={(v) => updateItem("education", ed.id, { field: v })}
              placeholder="e.g. Software Engineering"
            />
            <div className="grid grid-cols-2 gap-3">
              <TextField
                id={`edu-start-${ed.id}`}
                label="Start year"
                value={ed.startYear}
                onChange={(v) => updateItem("education", ed.id, { startYear: v })}
                placeholder="2018"
              />
              <TextField
                id={`edu-end-${ed.id}`}
                label="End year"
                value={ed.endYear}
                onChange={(v) => updateItem("education", ed.id, { endYear: v })}
                placeholder="2022"
              />
            </div>
          </div>
          <div className="mt-4">
            <TextField
              id={`edu-notes-${ed.id}`}
              label="Honors / notes (optional)"
              value={ed.notes}
              onChange={(v) => updateItem("education", ed.id, { notes: v })}
              placeholder="e.g. Cum Laude, Dean's Lister"
            />
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={() => addItem("education")}
        className="w-full rounded-xl border-2 border-dashed border-brand-300 bg-brand-50/50 py-3 text-sm font-semibold text-brand-600 transition hover:bg-brand-50 dark:border-brand-800 dark:bg-brand-950/30 dark:text-brand-400 dark:hover:bg-brand-950/60"
      >
        ＋ Add another education
      </button>
    </SectionCard>
  );
}
