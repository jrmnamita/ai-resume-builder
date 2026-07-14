/**
 * Shared resume data types.
 * The same shape is used by the form (input), the Netlify Function (transport)
 * and the AI-enhanced result (output), so everything stays strongly typed
 * end to end.
 */

export interface WorkExperience {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  field: string;
  startYear: string;
  endYear: string;
  notes: string;
}

export interface Project {
  id: string;
  name: string;
  link: string;
  description: string;
}

export interface LanguageItem {
  id: string;
  name: string;
  level: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  year: string;
}

export interface ResumeData {
  fullName: string;
  professionalTitle: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  portfolio: string;
  summary: string;
  workExperience: WorkExperience[];
  education: Education[];
  skills: string[];
  projects: Project[];
  achievements: string[];
  languages: LanguageItem[];
  certifications: Certification[];
  additionalInfo: string;
}

/** The AI-enhanced resume returned by the Netlify Function. */
export interface EnhancedResume {
  fullName: string;
  professionalTitle: string;
  contact: {
    email: string;
    phone: string;
    location: string;
    linkedin: string;
    portfolio: string;
  };
  summary: string;
  workExperience: Array<{
    jobTitle: string;
    company: string;
    location: string;
    dates: string;
    bullets: string[];
  }>;
  education: Array<{
    degree: string;
    school: string;
    dates: string;
    notes: string;
  }>;
  skills: string[];
  projects: Array<{
    name: string;
    link: string;
    bullets: string[];
  }>;
  achievements: string[];
  languages: string[];
  certifications: string[];
  additionalInfo: string;
}

export type GenerationStatus = "idle" | "loading" | "success" | "error";

export interface ApiSuccess {
  resume: EnhancedResume;
}

export interface ApiFailure {
  error: string;
  retryable?: boolean;
}
