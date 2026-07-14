import type { ResumeData } from "../types/resume";

/** Max characters we allow for the whole payload (mirrors the server limit). */
export const MAX_PAYLOAD_CHARS = 20_000;

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Strip control characters that could confuse the model or break JSON. */
export function sanitizeText(value: string): string {
  // eslint-disable-next-line no-control-regex
  return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
}

/** Recursively sanitize every string field of the resume payload. */
export function sanitizeResume(data: ResumeData): ResumeData {
  const clean = <T>(v: T): T => {
    if (typeof v === "string") return sanitizeText(v) as unknown as T;
    if (Array.isArray(v)) return v.map(clean) as unknown as T;
    if (v && typeof v === "object") {
      const out: Record<string, unknown> = {};
      for (const [k, val] of Object.entries(v)) out[k] = clean(val);
      return out as unknown as T;
    }
    return v;
  };
  return clean(data);
}

/** Client-side validation before sending anything to the API. */
export function validateResume(data: ResumeData): ValidationResult {
  const errors: Record<string, string> = {};

  if (!data.fullName.trim()) errors.fullName = "Please enter your full name.";
  if (!data.professionalTitle.trim())
    errors.professionalTitle = "Please enter the job title you're aiming for.";
  if (data.email.trim() && !EMAIL_RE.test(data.email.trim()))
    errors.email = "That email doesn't look right — please double-check it.";

  const hasAnyContent =
    data.summary.trim() ||
    data.workExperience.some((w) => w.jobTitle || w.company || w.description) ||
    data.education.some((e) => e.school || e.degree) ||
    data.skills.length > 0;

  if (!hasAnyContent)
    errors.content =
      "Add at least one section (summary, experience, education, or skills) so the AI has something to work with.";

  if (JSON.stringify(data).length > MAX_PAYLOAD_CHARS)
    errors.content =
      "Your resume content is too long. Please shorten some descriptions and try again.";

  return { valid: Object.keys(errors).length === 0, errors };
}
