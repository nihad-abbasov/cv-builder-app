"use client";

import { create } from "zustand";

import type {
  CVData,
  CertificationItem,
  CustomSection,
  CustomSectionItem,
  CustomizationSettings,
  EducationItem,
  ExperienceItem,
  LanguageItem,
  PersonalInfo,
  ProjectItem,
  SectionId,
  SkillItem,
  TemplateType,
} from "@/types/cv";
import {
  DEFAULT_CV_DATA,
  DEFAULT_PERSONAL,
  DEFAULT_SECTION_ORDER,
} from "@/utils/default-cv-data";
import {
  clearCVStorage,
  loadCVFromStorage,
  saveCVToStorage,
} from "@/utils/local-storage";
import { uid } from "@/utils/format";

const cloneDefault = (): CVData => ({
  ...DEFAULT_CV_DATA,
  personal: { ...DEFAULT_PERSONAL },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  customSections: [],
  sectionOrder: [...DEFAULT_SECTION_ORDER],
  customization: { ...DEFAULT_CV_DATA.customization },
});

interface CVStore {
  data: CVData;
  hydrated: boolean;
  /**
   * Incremented whenever the store is replaced wholesale (load/reset/hydrate).
   * Use as a `key` to force remount of forms when external data changes.
   */
  externalVersion: number;
  hydrate: () => void;
  setData: (data: CVData) => void;
  loadFromStorage: () => boolean;
  saveToStorage: () => void;
  reset: () => void;

  setPersonal: (updates: Partial<PersonalInfo>) => void;
  setSummary: (summary: string) => void;

  addExperience: () => void;
  updateExperience: (id: string, updates: Partial<ExperienceItem>) => void;
  removeExperience: (id: string) => void;
  reorderExperience: (orderedIds: string[]) => void;

  addEducation: () => void;
  updateEducation: (id: string, updates: Partial<EducationItem>) => void;
  removeEducation: (id: string) => void;
  reorderEducation: (orderedIds: string[]) => void;

  addSkill: () => void;
  updateSkill: (id: string, updates: Partial<SkillItem>) => void;
  removeSkill: (id: string) => void;
  reorderSkills: (orderedIds: string[]) => void;

  addProject: () => void;
  updateProject: (id: string, updates: Partial<ProjectItem>) => void;
  removeProject: (id: string) => void;
  reorderProjects: (orderedIds: string[]) => void;

  addCertification: () => void;
  updateCertification: (id: string, updates: Partial<CertificationItem>) => void;
  removeCertification: (id: string) => void;
  reorderCertifications: (orderedIds: string[]) => void;

  addLanguage: () => void;
  updateLanguage: (id: string, updates: Partial<LanguageItem>) => void;
  removeLanguage: (id: string) => void;
  reorderLanguages: (orderedIds: string[]) => void;

  addCustomSection: () => void;
  updateCustomSection: (
    id: string,
    updates: Partial<Omit<CustomSection, "items" | "id">>
  ) => void;
  removeCustomSection: (id: string) => void;
  reorderCustomSections: (orderedIds: string[]) => void;
  addCustomSectionItem: (sectionId: string) => void;
  updateCustomSectionItem: (
    sectionId: string,
    itemId: string,
    updates: Partial<CustomSectionItem>
  ) => void;
  removeCustomSectionItem: (sectionId: string, itemId: string) => void;

  setSectionOrder: (order: SectionId[]) => void;
  setTemplate: (template: TemplateType) => void;
  setCustomization: (updates: Partial<CustomizationSettings>) => void;
}

export const useCVStore = create<CVStore>((set, get) => ({
  data: cloneDefault(),
  hydrated: false,
  externalVersion: 0,

  hydrate: () => {
    if (get().hydrated) return;
    const stored = loadCVFromStorage();
    if (stored) {
      set((state) => ({
        data: mergeWithDefaults(stored),
        hydrated: true,
        externalVersion: state.externalVersion + 1,
      }));
    } else {
      set({ hydrated: true });
    }
  },

  setData: (data) =>
    set((state) => ({
      data,
      externalVersion: state.externalVersion + 1,
    })),

  loadFromStorage: () => {
    const stored = loadCVFromStorage();
    if (stored) {
      set((state) => ({
        data: mergeWithDefaults(stored),
        externalVersion: state.externalVersion + 1,
      }));
      return true;
    }
    return false;
  },

  saveToStorage: () => {
    saveCVToStorage(get().data);
  },

  reset: () => {
    clearCVStorage();
    set((state) => ({
      data: cloneDefault(),
      externalVersion: state.externalVersion + 1,
    }));
  },

  setPersonal: (updates) =>
    set((state) => ({
      data: { ...state.data, personal: { ...state.data.personal, ...updates } },
    })),

  setSummary: (summary) =>
    set((state) => ({
      data: { ...state.data, personal: { ...state.data.personal, summary } },
    })),

  addExperience: () =>
    set((state) => ({
      data: {
        ...state.data,
        experience: [
          ...state.data.experience,
          {
            id: uid("exp"),
            company: "",
            position: "",
            location: "",
            startDate: "",
            endDate: "",
            current: false,
            description: [""],
          },
        ],
      },
    })),
  updateExperience: (id, updates) =>
    set((state) => ({
      data: {
        ...state.data,
        experience: state.data.experience.map((item) =>
          item.id === id ? { ...item, ...updates } : item
        ),
      },
    })),
  removeExperience: (id) =>
    set((state) => ({
      data: {
        ...state.data,
        experience: state.data.experience.filter((item) => item.id !== id),
      },
    })),
  reorderExperience: (orderedIds) =>
    set((state) => ({
      data: {
        ...state.data,
        experience: reorderById(state.data.experience, orderedIds),
      },
    })),

  addEducation: () =>
    set((state) => ({
      data: {
        ...state.data,
        education: [
          ...state.data.education,
          {
            id: uid("edu"),
            school: "",
            degree: "",
            field: "",
            location: "",
            startDate: "",
            endDate: "",
            description: "",
          },
        ],
      },
    })),
  updateEducation: (id, updates) =>
    set((state) => ({
      data: {
        ...state.data,
        education: state.data.education.map((item) =>
          item.id === id ? { ...item, ...updates } : item
        ),
      },
    })),
  removeEducation: (id) =>
    set((state) => ({
      data: {
        ...state.data,
        education: state.data.education.filter((item) => item.id !== id),
      },
    })),
  reorderEducation: (orderedIds) =>
    set((state) => ({
      data: {
        ...state.data,
        education: reorderById(state.data.education, orderedIds),
      },
    })),

  addSkill: () =>
    set((state) => ({
      data: {
        ...state.data,
        skills: [
          ...state.data.skills,
          { id: uid("sk"), name: "", level: undefined, group: "" },
        ],
      },
    })),
  updateSkill: (id, updates) =>
    set((state) => ({
      data: {
        ...state.data,
        skills: state.data.skills.map((item) =>
          item.id === id ? { ...item, ...updates } : item
        ),
      },
    })),
  removeSkill: (id) =>
    set((state) => ({
      data: {
        ...state.data,
        skills: state.data.skills.filter((item) => item.id !== id),
      },
    })),
  reorderSkills: (orderedIds) =>
    set((state) => ({
      data: {
        ...state.data,
        skills: reorderById(state.data.skills, orderedIds),
      },
    })),

  addProject: () =>
    set((state) => ({
      data: {
        ...state.data,
        projects: [
          ...state.data.projects,
          {
            id: uid("pr"),
            name: "",
            description: "",
            tech: "",
            link: "",
            github: "",
          },
        ],
      },
    })),
  updateProject: (id, updates) =>
    set((state) => ({
      data: {
        ...state.data,
        projects: state.data.projects.map((item) =>
          item.id === id ? { ...item, ...updates } : item
        ),
      },
    })),
  removeProject: (id) =>
    set((state) => ({
      data: {
        ...state.data,
        projects: state.data.projects.filter((item) => item.id !== id),
      },
    })),
  reorderProjects: (orderedIds) =>
    set((state) => ({
      data: {
        ...state.data,
        projects: reorderById(state.data.projects, orderedIds),
      },
    })),

  addCertification: () =>
    set((state) => ({
      data: {
        ...state.data,
        certifications: [
          ...state.data.certifications,
          { id: uid("ct"), name: "", issuer: "", date: "", link: "" },
        ],
      },
    })),
  updateCertification: (id, updates) =>
    set((state) => ({
      data: {
        ...state.data,
        certifications: state.data.certifications.map((item) =>
          item.id === id ? { ...item, ...updates } : item
        ),
      },
    })),
  removeCertification: (id) =>
    set((state) => ({
      data: {
        ...state.data,
        certifications: state.data.certifications.filter((item) => item.id !== id),
      },
    })),
  reorderCertifications: (orderedIds) =>
    set((state) => ({
      data: {
        ...state.data,
        certifications: reorderById(state.data.certifications, orderedIds),
      },
    })),

  addLanguage: () =>
    set((state) => ({
      data: {
        ...state.data,
        languages: [
          ...state.data.languages,
          { id: uid("ln"), name: "", proficiency: "Professional" },
        ],
      },
    })),
  updateLanguage: (id, updates) =>
    set((state) => ({
      data: {
        ...state.data,
        languages: state.data.languages.map((item) =>
          item.id === id ? { ...item, ...updates } : item
        ),
      },
    })),
  removeLanguage: (id) =>
    set((state) => ({
      data: {
        ...state.data,
        languages: state.data.languages.filter((item) => item.id !== id),
      },
    })),
  reorderLanguages: (orderedIds) =>
    set((state) => ({
      data: {
        ...state.data,
        languages: reorderById(state.data.languages, orderedIds),
      },
    })),

  addCustomSection: () =>
    set((state) => {
      const id = uid("cs");
      const sectionId: SectionId = `custom-${id}`;
      return {
        data: {
          ...state.data,
          customSections: [
            ...state.data.customSections,
            { id, title: "Custom Section", items: [] },
          ],
          sectionOrder: [...state.data.sectionOrder, sectionId],
        },
      };
    }),
  updateCustomSection: (id, updates) =>
    set((state) => ({
      data: {
        ...state.data,
        customSections: state.data.customSections.map((section) =>
          section.id === id ? { ...section, ...updates } : section
        ),
      },
    })),
  removeCustomSection: (id) =>
    set((state) => ({
      data: {
        ...state.data,
        customSections: state.data.customSections.filter((s) => s.id !== id),
        sectionOrder: state.data.sectionOrder.filter(
          (sid) => sid !== `custom-${id}`
        ),
      },
    })),
  reorderCustomSections: (orderedIds) =>
    set((state) => ({
      data: {
        ...state.data,
        customSections: reorderById(state.data.customSections, orderedIds),
      },
    })),
  addCustomSectionItem: (sectionId) =>
    set((state) => ({
      data: {
        ...state.data,
        customSections: state.data.customSections.map((section) =>
          section.id === sectionId
            ? {
                ...section,
                items: [
                  ...section.items,
                  { id: uid("csi"), title: "", content: "" },
                ],
              }
            : section
        ),
      },
    })),
  updateCustomSectionItem: (sectionId, itemId, updates) =>
    set((state) => ({
      data: {
        ...state.data,
        customSections: state.data.customSections.map((section) =>
          section.id === sectionId
            ? {
                ...section,
                items: section.items.map((item) =>
                  item.id === itemId ? { ...item, ...updates } : item
                ),
              }
            : section
        ),
      },
    })),
  removeCustomSectionItem: (sectionId, itemId) =>
    set((state) => ({
      data: {
        ...state.data,
        customSections: state.data.customSections.map((section) =>
          section.id === sectionId
            ? {
                ...section,
                items: section.items.filter((item) => item.id !== itemId),
              }
            : section
        ),
      },
    })),

  setSectionOrder: (order) =>
    set((state) => ({ data: { ...state.data, sectionOrder: order } })),
  setTemplate: (template) =>
    set((state) => ({ data: { ...state.data, template } })),
  setCustomization: (updates) =>
    set((state) => ({
      data: {
        ...state.data,
        customization: { ...state.data.customization, ...updates },
      },
    })),
}));

const VALID_TEMPLATES: TemplateType[] = [
  "classic",
  "modern",
  "minimal",
  "executive",
  "studio",
  "aura",
];

function coerceTemplate(
  stored: unknown,
  fallback: TemplateType
): TemplateType {
  return VALID_TEMPLATES.includes(stored as TemplateType)
    ? (stored as TemplateType)
    : fallback;
}

function reorderById<T extends { id: string }>(items: T[], orderedIds: string[]): T[] {
  const lookup = new Map(items.map((item) => [item.id, item]));
  const ordered: T[] = [];
  for (const id of orderedIds) {
    const item = lookup.get(id);
    if (item) {
      ordered.push(item);
      lookup.delete(id);
    }
  }
  for (const remaining of lookup.values()) ordered.push(remaining);
  return ordered;
}

function mergeWithDefaults(stored: Partial<CVData>): CVData {
  const base = cloneDefault();
  return {
    ...base,
    ...stored,
    personal: { ...base.personal, ...(stored.personal ?? {}) },
    experience: stored.experience ?? [],
    education: stored.education ?? [],
    skills: stored.skills ?? [],
    projects: stored.projects ?? [],
    certifications: stored.certifications ?? [],
    languages: stored.languages ?? [],
    customSections: stored.customSections ?? [],
    sectionOrder:
      stored.sectionOrder && stored.sectionOrder.length > 0
        ? stored.sectionOrder
        : base.sectionOrder,
    template: coerceTemplate(stored.template, base.template),
    customization: { ...base.customization, ...(stored.customization ?? {}) },
  };
}
