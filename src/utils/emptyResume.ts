import type { Certification, Education, LanguageItem, Project, ResumeData, WorkExperience } from "../types/resume";
import { uid } from "./id";

export const emptyExperience = (): WorkExperience => ({
  id: uid(),
  jobTitle: "",
  company: "",
  location: "",
  startDate: "",
  endDate: "",
  current: false,
  description: "",
});

export const emptyEducation = (): Education => ({
  id: uid(),
  school: "",
  degree: "",
  field: "",
  startYear: "",
  endYear: "",
  notes: "",
});

export const emptyProject = (): Project => ({
  id: uid(),
  name: "",
  link: "",
  description: "",
});

export const emptyLanguage = (): LanguageItem => ({
  id: uid(),
  name: "",
  level: "",
});

export const emptyCertification = (): Certification => ({
  id: uid(),
  name: "",
  issuer: "",
  year: "",
});

export const emptyResume = (): ResumeData => ({
  fullName: "",
  professionalTitle: "",
  email: "",
  phone: "",
  location: "",
  linkedin: "",
  portfolio: "",
  summary: "",
  workExperience: [emptyExperience()],
  education: [emptyEducation()],
  skills: [],
  projects: [],
  achievements: [],
  languages: [],
  certifications: [],
  additionalInfo: "",
});
