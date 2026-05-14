export type TemplateType =
  | "classic"
  | "modern"
  | "minimal"
  | "executive"
  | "studio"
  | "aura";

export type SkillLevel = "Beginner" | "Intermediate" | "Advanced" | "Expert";

export type LanguageProficiency =
  | "Elementary"
  | "Limited Working"
  | "Professional"
  | "Full Professional"
  | "Native";

export type FontFamily =
  | "inter"
  | "geist"
  | "georgia"
  | "merriweather"
  | "roboto"
  | "playfair";

export type TextSize = "sm" | "md" | "lg";
export type Spacing = "compact" | "comfortable" | "spacious";
export type Margin = "narrow" | "normal" | "wide";

export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
  github: string;
  photo: string;
  summary: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string[];
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface SkillItem {
  id: string;
  name: string;
  level?: SkillLevel;
  group?: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  description: string;
  tech: string;
  link: string;
  github: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  date: string;
  link: string;
}

export interface LanguageItem {
  id: string;
  name: string;
  proficiency: LanguageProficiency;
}

export interface CustomSectionItem {
  id: string;
  title: string;
  content: string;
}

export interface CustomSection {
  id: string;
  title: string;
  items: CustomSectionItem[];
}

export type SectionId =
  | "summary"
  | "experience"
  | "education"
  | "skills"
  | "projects"
  | "certifications"
  | "languages"
  | `custom-${string}`;

export interface CustomizationSettings {
  fontFamily: FontFamily;
  primaryColor: string;
  textSize: TextSize;
  spacing: Spacing;
  margin: Margin;
  showPhoto: boolean;
  showIcons: boolean;
}

export interface CVData {
  personal: PersonalInfo;
  experience: ExperienceItem[];
  education: EducationItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  languages: LanguageItem[];
  customSections: CustomSection[];
  sectionOrder: SectionId[];
  template: TemplateType;
  customization: CustomizationSettings;
}
