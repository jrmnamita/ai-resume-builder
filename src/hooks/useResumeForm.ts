import { useCallback, useState } from "react";
import type {
  Certification,
  Education,
  LanguageItem,
  Project,
  ResumeData,
  WorkExperience,
} from "../types/resume";
import {
  emptyCertification,
  emptyEducation,
  emptyLanguage,
  emptyProject,
  emptyExperience,
  emptyResume,
} from "../utils/emptyResume";

type ListKey = "workExperience" | "education" | "projects" | "languages" | "certifications";

type ListItemOf<K extends ListKey> = K extends "workExperience"
  ? WorkExperience
  : K extends "education"
    ? Education
    : K extends "projects"
      ? Project
      : K extends "languages"
        ? LanguageItem
        : Certification;

const factories: { [K in ListKey]: () => ListItemOf<K> } = {
  workExperience: emptyExperience,
  education: emptyEducation,
  projects: emptyProject,
  languages: emptyLanguage,
  certifications: emptyCertification,
};

/**
 * useResumeForm — single source of truth for the resume form state,
 * with typed helpers for scalar fields, repeatable list sections,
 * and the free-form skills / achievements lists.
 */
export function useResumeForm() {
  const [data, setData] = useState<ResumeData>(emptyResume);

  const setField = useCallback(
    <K extends keyof ResumeData>(key: K, value: ResumeData[K]) =>
      setData((d) => ({ ...d, [key]: value })),
    []
  );

  const addItem = useCallback(<K extends ListKey>(key: K) => {
    setData((d) => ({ ...d, [key]: [...d[key], factories[key]()] }));
  }, []);

  const removeItem = useCallback(<K extends ListKey>(key: K, id: string) => {
    setData((d) => ({
      ...d,
      [key]: (d[key] as Array<{ id: string }>).filter((item) => item.id !== id),
    }));
  }, []);

  const updateItem = useCallback(
    <K extends ListKey>(key: K, id: string, patch: Partial<ListItemOf<K>>) => {
      setData((d) => ({
        ...d,
        [key]: (d[key] as Array<{ id: string }>).map((item) =>
          item.id === id ? { ...item, ...patch } : item
        ),
      }));
    },
    []
  );

  const addSkill = useCallback((skill: string) => {
    const s = skill.trim();
    if (!s) return;
    setData((d) =>
      d.skills.some((x) => x.toLowerCase() === s.toLowerCase())
        ? d
        : { ...d, skills: [...d.skills, s] }
    );
  }, []);

  const removeSkill = useCallback((skill: string) => {
    setData((d) => ({ ...d, skills: d.skills.filter((s) => s !== skill) }));
  }, []);

  const setAchievements = useCallback((lines: string[]) => {
    setData((d) => ({ ...d, achievements: lines }));
  }, []);

  const reset = useCallback(() => setData(emptyResume()), []);

  /** Replace the whole form with imported data (ensures at least one row per main list). */
  const loadData = useCallback((next: ResumeData) => {
    setData({
      ...next,
      workExperience: next.workExperience.length ? next.workExperience : [emptyExperience()],
      education: next.education.length ? next.education : [emptyEducation()],
    });
  }, []);

  return {
    data,
    setField,
    addItem,
    removeItem,
    updateItem,
    addSkill,
    removeSkill,
    setAchievements,
    reset,
    loadData,
  };
}
