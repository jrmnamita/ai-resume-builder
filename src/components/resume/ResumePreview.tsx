import type { EnhancedResume } from "../../types/resume";

interface Props {
  resume: EnhancedResume;
}

function SectionHeading({ children }: { children: string }) {
  return (
    <h3 className="mb-2 mt-6 border-b-2 border-slate-800 pb-1 text-[13px] font-bold uppercase tracking-[0.08em] text-slate-900">
      {children}
    </h3>
  );
}

/**
 * The polished resume sheet. Rendered on screen inside a card and used
 * as-is for printing (print CSS isolates #resume-sheet onto A4 paper).
 * Layout is deliberately single-column with standard fonts = ATS-safe.
 */
export function ResumePreview({ resume }: Props) {
  const contactLine = [
    resume.contact.email,
    resume.contact.phone,
    resume.contact.location,
    resume.contact.linkedin,
    resume.contact.portfolio,
  ]
    .filter(Boolean)
    .join("  |  ");

  return (
    <div
      id="resume-sheet"
      className="mx-auto w-full max-w-[210mm] rounded-lg bg-white p-8 font-resume leading-relaxed text-slate-900 shadow-xl ring-1 ring-slate-200 sm:p-12"
    >
      {/* Header */}
      <header className="text-center">
        <h2 className="text-3xl font-bold uppercase tracking-wide">{resume.fullName}</h2>
        {resume.professionalTitle && (
          <p className="mt-1 text-[15px] font-semibold text-slate-700">{resume.professionalTitle}</p>
        )}
        {contactLine && <p className="mt-2 text-[12.5px] text-slate-600">{contactLine}</p>}
      </header>

      {/* Summary */}
      {resume.summary && (
        <section className="print-avoid-break">
          <SectionHeading>Professional Summary</SectionHeading>
          <p className="text-[13.5px]">{resume.summary}</p>
        </section>
      )}

      {/* Experience */}
      {resume.workExperience.length > 0 && (
        <section>
          <SectionHeading>Work Experience</SectionHeading>
          <div className="space-y-4">
            {resume.workExperience.map((job, i) => (
              <div key={i} className="print-avoid-break">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <p className="text-[14px] font-bold">
                    {job.jobTitle}
                    {job.company && <span className="font-semibold text-slate-700"> · {job.company}</span>}
                  </p>
                  <p className="text-[12.5px] text-slate-600">
                    {[job.location, job.dates].filter(Boolean).join("  ·  ")}
                  </p>
                </div>
                {job.bullets.length > 0 && (
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[13px]">
                    {job.bullets.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {resume.education.length > 0 && (
        <section className="print-avoid-break">
          <SectionHeading>Education</SectionHeading>
          <div className="space-y-2.5">
            {resume.education.map((ed, i) => (
              <div key={i} className="flex flex-wrap items-baseline justify-between gap-x-4">
                <div>
                  <p className="text-[14px] font-bold">{ed.degree || ed.school}</p>
                  {ed.degree && ed.school && <p className="text-[13px] italic text-slate-700">{ed.school}</p>}
                  {ed.notes && <p className="text-[12.5px] text-slate-600">{ed.notes}</p>}
                </div>
                <p className="text-[12.5px] text-slate-600">{ed.dates}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {resume.skills.length > 0 && (
        <section className="print-avoid-break">
          <SectionHeading>Skills</SectionHeading>
          <p className="text-[13px]">{resume.skills.join("  •  ")}</p>
        </section>
      )}

      {/* Projects */}
      {resume.projects.length > 0 && (
        <section>
          <SectionHeading>Projects</SectionHeading>
          <div className="space-y-3">
            {resume.projects.map((p, i) => (
              <div key={i} className="print-avoid-break">
                <p className="text-[14px] font-bold">
                  {p.name}
                  {p.link && <span className="text-[12.5px] font-normal text-slate-600"> — {p.link}</span>}
                </p>
                {p.bullets.length > 0 && (
                  <ul className="mt-1 list-disc space-y-1 pl-5 text-[13px]">
                    {p.bullets.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Achievements */}
      {resume.achievements.length > 0 && (
        <section className="print-avoid-break">
          <SectionHeading>Achievements</SectionHeading>
          <ul className="list-disc space-y-1 pl-5 text-[13px]">
            {resume.achievements.map((a, i) => (
              <li key={i}>{a}</li>
            ))}
          </ul>
        </section>
      )}

      {/* Languages / Certifications side info */}
      {resume.languages.length > 0 && (
        <section className="print-avoid-break">
          <SectionHeading>Languages</SectionHeading>
          <p className="text-[13px]">{resume.languages.join("  •  ")}</p>
        </section>
      )}

      {resume.certifications.length > 0 && (
        <section className="print-avoid-break">
          <SectionHeading>Certifications</SectionHeading>
          <ul className="list-disc space-y-1 pl-5 text-[13px]">
            {resume.certifications.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </section>
      )}

      {resume.additionalInfo && (
        <section className="print-avoid-break">
          <SectionHeading>Additional Information</SectionHeading>
          <p className="text-[13px]">{resume.additionalInfo}</p>
        </section>
      )}
    </div>
  );
}
