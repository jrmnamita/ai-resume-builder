import type { ReactNode } from "react";

interface Props {
  step: number;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

/** Consistent card wrapper for each form section. */
export function SectionCard({ step, title, subtitle, children }: Props) {
  return (
    <section aria-labelledby={`section-${step}`} className="card p-5 sm:p-6">
      <div className="mb-4 flex items-center gap-3">
        <span
          aria-hidden="true"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-violet-500 text-sm font-bold text-white"
        >
          {step}
        </span>
        <div>
          <h2 id={`section-${step}`} className="text-base font-bold text-slate-900 dark:text-white">
            {title}
          </h2>
          {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>}
        </div>
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  );
}
