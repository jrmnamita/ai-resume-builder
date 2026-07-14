import { TextAreaField, TextField } from "../common/Field";
import { SectionCard } from "../common/SectionCard";
import type { Certification, LanguageItem, ResumeData } from "../../types/resume";

interface Props {
  data: ResumeData;
  setField: <K extends keyof ResumeData>(key: K, value: ResumeData[K]) => void;
  setAchievements: (lines: string[]) => void;
  addItem: (key: "languages" | "certifications") => void;
  removeItem: (key: "languages" | "certifications", id: string) => void;
  updateItem: {
    (key: "languages", id: string, patch: Partial<LanguageItem>): void;
    (key: "certifications", id: string, patch: Partial<Certification>): void;
  };
}

/**
 * Achievements, Languages, Certifications & Additional Info —
 * all optional sections grouped in one card to keep the form light.
 */
export function ExtrasSection({ data, setField, setAchievements, addItem, removeItem, updateItem }: Props) {
  return (
    <SectionCard step={7} title="Extras" subtitle="Optional — achievements, languages, certifications, anything else">
      <TextAreaField
        id="achievements"
        label="Achievements & awards"
        rows={3}
        value={data.achievements.join("\n")}
        onChange={(v) => setAchievements(v.split("\n"))}
        placeholder={"One per line, e.g.\nEmployee of the Month, June 2024\nTop 10% of graduating class"}
        hint="One achievement per line."
      />

      {/* Languages */}
      <div>
        <p className="label-base">Languages</p>
        <div className="space-y-3">
          {data.languages.map((lang) => (
            <div key={lang.id} className="flex items-end gap-3">
              <div className="flex-1">
                <TextField
                  id={`lang-name-${lang.id}`}
                  label="Language"
                  value={lang.name}
                  onChange={(v) => updateItem("languages", lang.id, { name: v })}
                  placeholder="e.g. English"
                />
              </div>
              <div className="flex-1">
                <TextField
                  id={`lang-level-${lang.id}`}
                  label="Level"
                  value={lang.level}
                  onChange={(v) => updateItem("languages", lang.id, { level: v })}
                  placeholder="e.g. Fluent"
                />
              </div>
              <button
                type="button"
                onClick={() => removeItem("languages", lang.id)}
                aria-label={`Remove language ${lang.name || ""}`}
                className="mb-1 rounded-lg px-2.5 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
              >
                ✕
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => addItem("languages")}
            className="rounded-lg border border-dashed border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:text-slate-400"
          >
            ＋ Add language
          </button>
        </div>
      </div>

      {/* Certifications */}
      <div>
        <p className="label-base">Certifications & trainings</p>
        <div className="space-y-3">
          {data.certifications.map((cert) => (
            <div key={cert.id} className="flex items-end gap-3">
              <div className="flex-[2]">
                <TextField
                  id={`cert-name-${cert.id}`}
                  label="Certification"
                  value={cert.name}
                  onChange={(v) => updateItem("certifications", cert.id, { name: v })}
                  placeholder="e.g. AWS Cloud Practitioner"
                />
              </div>
              <div className="flex-1">
                <TextField
                  id={`cert-issuer-${cert.id}`}
                  label="Issuer"
                  value={cert.issuer}
                  onChange={(v) => updateItem("certifications", cert.id, { issuer: v })}
                  placeholder="e.g. Amazon"
                />
              </div>
              <div className="w-24">
                <TextField
                  id={`cert-year-${cert.id}`}
                  label="Year"
                  value={cert.year}
                  onChange={(v) => updateItem("certifications", cert.id, { year: v })}
                  placeholder="2024"
                />
              </div>
              <button
                type="button"
                onClick={() => removeItem("certifications", cert.id)}
                aria-label={`Remove certification ${cert.name || ""}`}
                className="mb-1 rounded-lg px-2.5 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40"
              >
                ✕
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => addItem("certifications")}
            className="rounded-lg border border-dashed border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:text-slate-400"
          >
            ＋ Add certification
          </button>
        </div>
      </div>

      <TextAreaField
        id="additionalInfo"
        label="Additional information"
        rows={2}
        value={data.additionalInfo}
        onChange={(v) => setField("additionalInfo", v)}
        placeholder="Anything else worth mentioning — availability, volunteer work, interests..."
      />
    </SectionCard>
  );
}
