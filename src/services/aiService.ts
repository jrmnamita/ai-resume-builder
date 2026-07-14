import type { ApiFailure, EnhancedResume, ResumeData } from "../types/resume";
import { sanitizeResume } from "../utils/validation";
import { uid } from "../utils/id";

/**
 * aiService — the ONLY place the frontend talks to the backend.
 * The frontend never calls the ngrok AI Gateway directly; it calls our
 * Netlify Function, which holds the API key server-side.
 */

const ENDPOINT = "/.netlify/functions/generate-resume";
const TIMEOUT_MS = 90_000;
const MAX_RETRIES = 2;

export class AiServiceError extends Error {
  retryable: boolean;
  constructor(message: string, retryable = false) {
    super(message);
    this.name = "AiServiceError";
    this.retryable = retryable;
  }
}

async function requestOnce(data: ResumeData, signal: AbortSignal): Promise<EnhancedResume> {
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ resume: sanitizeResume(data) }),
    signal,
  });

  let body: unknown;
  try {
    body = await res.json();
  } catch {
    throw new AiServiceError("The server returned an unexpected response. Please try again.", true);
  }

  if (!res.ok) {
    const failure = body as ApiFailure;
    const retryable = failure.retryable ?? (res.status >= 500 || res.status === 429);
    throw new AiServiceError(
      failure.error || `Something went wrong (error ${res.status}). Please try again.`,
      retryable
    );
  }

  const resume = (body as { resume?: EnhancedResume }).resume;
  if (!resume || typeof resume !== "object" || !("summary" in resume)) {
    throw new AiServiceError("The AI returned an unexpected result. Please try again.", true);
  }
  return resume;
}

/**
 * Generate an enhanced resume, with timeout + automatic retry on
 * transient failures (network blips, 5xx, rate limits).
 */
export async function generateResume(data: ResumeData): Promise<EnhancedResume> {
  let lastError: AiServiceError | null = null;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      return await requestOnce(data, controller.signal);
    } catch (err) {
      if (err instanceof AiServiceError) {
        lastError = err;
        if (!err.retryable) throw err;
      } else if ((err as Error).name === "AbortError") {
        lastError = new AiServiceError(
          "The AI took too long to respond. Please try again in a moment.",
          true
        );
      } else {
        lastError = new AiServiceError(
          "Could not reach the server. Please check your internet connection and try again.",
          true
        );
      }
      // exponential backoff before retrying (0.8s, 1.6s)
      if (attempt < MAX_RETRIES) {
        await new Promise((r) => setTimeout(r, 800 * 2 ** attempt));
      }
    } finally {
      clearTimeout(timer);
    }
  }

  throw lastError ?? new AiServiceError("Unknown error. Please try again.", true);
}

/* ------------------- Import: parse an existing resume ------------------- */

const PARSE_ENDPOINT = "/.netlify/functions/parse-resume";

type ParsedPayload = Omit<ResumeData, "workExperience" | "education" | "projects" | "languages" | "certifications"> & {
  workExperience: Array<Omit<ResumeData["workExperience"][number], "id">>;
  education: Array<Omit<ResumeData["education"][number], "id">>;
  projects: Array<Omit<ResumeData["projects"][number], "id">>;
  languages: Array<Omit<ResumeData["languages"][number], "id">>;
  certifications: Array<Omit<ResumeData["certifications"][number], "id">>;
};

/**
 * Send extracted resume TEXT to the backend, get back structured form
 * data with fresh ids attached (list rows need stable ids in the UI).
 */
export async function parseResumeText(text: string): Promise<ResumeData> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(PARSE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
      signal: controller.signal,
    });

    let body: unknown;
    try {
      body = await res.json();
    } catch {
      throw new AiServiceError("The server returned an unexpected response. Please try again.", true);
    }

    if (!res.ok) {
      const failure = body as ApiFailure;
      throw new AiServiceError(
        failure.error || `Could not read your resume (error ${res.status}). Please try again.`,
        failure.retryable ?? res.status >= 500
      );
    }

    const data = (body as { data?: ParsedPayload }).data;
    if (!data || typeof data !== "object") {
      throw new AiServiceError("The AI returned an unexpected result. Please try again.", true);
    }

    return {
      ...data,
      workExperience: (data.workExperience ?? []).map((w) => ({ ...w, id: uid() })),
      education: (data.education ?? []).map((e) => ({ ...e, id: uid() })),
      projects: (data.projects ?? []).map((p) => ({ ...p, id: uid() })),
      languages: (data.languages ?? []).map((l) => ({ ...l, id: uid() })),
      certifications: (data.certifications ?? []).map((c) => ({ ...c, id: uid() })),
      skills: data.skills ?? [],
      achievements: data.achievements ?? [],
    };
  } catch (err) {
    if (err instanceof AiServiceError) throw err;
    if ((err as Error).name === "AbortError") {
      throw new AiServiceError("Reading your resume took too long. Please try again.", true);
    }
    throw new AiServiceError("Could not reach the server. Please check your connection and try again.", true);
  } finally {
    clearTimeout(timer);
  }
}
