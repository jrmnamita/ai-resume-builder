import { TextAreaField, TextField } from "../common/Field";
import { SectionCard } from "../common/SectionCard";
import type { Project } from "../../types/resume";

interface Props {
  items: Project[];
  addItem: (key: "projects") => void;
  removeItem: (key: "projects", id: string) => void;
  updateItem: (key: "projects", id: string, patch: Partial<Project>) => void;
}

export function ProjectsSection({ items, addItem, removeItem, updateItem }: Props) {
  return (
    <SectionCard step={6} title="Projects" subtitle="Optional — personal, school, or freelance projects">
      {items.map((p, i) => (
        <div key={p.id} className="rounded-xl border border-slate-200 p-4 dark:border-slate-800">
          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Project #{i + 1}</p>
            <button
              type="button"
              onClick={() => removeItem("projects", p.id)}
              className="rounded-lg px-2.5 py-1 text-xs font-semibold text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
              aria-label={`Remove project ${i + 1}`}
            >
              Remove
            </button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              id={`proj-name-${p.id}`}
              label="Project name"
              value={p.name}
              onChange={(v) => updateItem("projects", p.id, { name: v })}
              placeholder="e.g. Online Store Website"
            />
            <TextField
              id={`proj-link-${p.id}`}
              label="Link (optional)"
              value={p.link}
              onChange={(v) => updateItem("projects", p.id, { link: v })}
              placeholder="e.g. github.com/me/store"
            />
          </div>
          <div className="mt-4">
            <TextAreaField
              id={`proj-desc-${p.id}`}
              label="What is it / what did you do?"
              rows={2}
              value={p.description}
              onChange={(v) => updateItem("projects", p.id, { description: v })}
              placeholder="e.g. built an online store for a family business using WordPress"
            />
          </div>
        </div>
      ))}
      <button
        type="button"
        onClick={() => addItem("projects")}
        className="w-full rounded-xl border-2 border-dashed border-brand-300 bg-brand-50/50 py-3 text-sm font-semibold text-brand-600 transition hover:bg-brand-50 dark:border-brand-800 dark:bg-brand-950/30 dark:text-brand-400 dark:hover:bg-brand-950/60"
      >
        ＋ Add a project
      </button>
    </SectionCard>
  );
}
