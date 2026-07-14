import { useState, type KeyboardEvent } from "react";
import { SectionCard } from "../common/SectionCard";

interface Props {
  skills: string[];
  addSkill: (skill: string) => void;
  removeSkill: (skill: string) => void;
}

export function SkillsSection({ skills, addSkill, removeSkill }: Props) {
  const [draft, setDraft] = useState("");

  const commit = () => {
    draft
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .forEach(addSkill);
    setDraft("");
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      commit();
    }
    if (e.key === "Backspace" && !draft && skills.length) {
      removeSkill(skills[skills.length - 1]);
    }
  };

  return (
    <SectionCard
      step={5}
      title="Skills"
      subtitle="Include skills from the job posting — great for ATS keyword matching"
    >
      <div
        className="rounded-xl border border-slate-300 bg-white p-2.5 focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-500/15 dark:border-slate-700 dark:bg-slate-900"
        onClick={() => document.getElementById("skill-input")?.focus()}
      >
        {skills.length > 0 && (
          <ul className="mb-2 flex flex-wrap gap-2" aria-label="Your skills">
            {skills.map((s) => (
              <li
                key={s}
                className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-800 dark:bg-brand-900/60 dark:text-brand-200"
              >
                {s}
                <button
                  type="button"
                  onClick={() => removeSkill(s)}
                  aria-label={`Remove skill ${s}`}
                  className="text-brand-500 transition hover:text-red-500"
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
        <input
          id="skill-input"
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKeyDown}
          onBlur={commit}
          placeholder="Type a skill and press Enter (e.g. Networking, Troubleshooting, Excel)"
          aria-label="Add a skill"
          className="w-full bg-transparent px-1 py-1 text-sm text-slate-900 placeholder-slate-400 focus:outline-none dark:text-slate-100 dark:placeholder-slate-500"
        />
      </div>
    </SectionCard>
  );
}
