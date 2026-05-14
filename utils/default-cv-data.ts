import type {
  CVData,
  CustomizationSettings,
  PersonalInfo,
  SectionId,
} from "@/types/cv";

export const DEFAULT_SECTION_ORDER: SectionId[] = [
  "summary",
  "experience",
  "education",
  "skills",
  "projects",
  "certifications",
  "languages",
];

export const DEFAULT_PERSONAL: PersonalInfo = {
  fullName: "",
  jobTitle: "",
  email: "",
  phone: "",
  location: "",
  website: "",
  linkedin: "",
  github: "",
  photo: "",
  summary: "",
};

export const DEFAULT_CUSTOMIZATION: CustomizationSettings = {
  fontFamily: "inter",
  primaryColor: "#2563eb",
  textSize: "md",
  spacing: "comfortable",
  margin: "normal",
  showPhoto: true,
  showIcons: true,
};

export const DEFAULT_CV_DATA: CVData = {
  personal: { ...DEFAULT_PERSONAL },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: [],
  customSections: [],
  sectionOrder: [...DEFAULT_SECTION_ORDER],
  template: "classic",
  customization: { ...DEFAULT_CUSTOMIZATION },
};

export const SAMPLE_CV_DATA: CVData = {
  personal: {
    fullName: "Alex Morgan",
    jobTitle: "Senior Frontend Engineer",
    email: "alex.morgan@example.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    website: "alexmorgan.dev",
    linkedin: "linkedin.com/in/alexmorgan",
    github: "github.com/alexmorgan",
    photo: "",
    summary:
      "Frontend engineer with 7+ years of experience building delightful, accessible web products. Specialized in React, TypeScript, and design systems. Passionate about performance, DX, and shipping user-centric features.",
  },
  experience: [
    {
      id: "exp-1",
      company: "Acme Corp",
      position: "Senior Frontend Engineer",
      location: "Remote",
      startDate: "2022-03",
      endDate: "",
      current: true,
      description: [
        "Led the redesign of the customer dashboard, lifting weekly active usage by 28%.",
        "Built a reusable component library used across 6 product teams.",
        "Mentored 4 mid-level engineers and ran weekly frontend office hours.",
      ],
    },
    {
      id: "exp-2",
      company: "Nimbus Labs",
      position: "Frontend Engineer",
      location: "New York, NY",
      startDate: "2019-06",
      endDate: "2022-02",
      current: false,
      description: [
        "Shipped a real-time collaboration editor used by 50k+ teams.",
        "Improved Largest Contentful Paint by 1.8s through bundle splitting and caching.",
      ],
    },
  ],
  education: [
    {
      id: "edu-1",
      school: "University of California, Berkeley",
      degree: "B.S.",
      field: "Computer Science",
      location: "Berkeley, CA",
      startDate: "2015-09",
      endDate: "2019-05",
      description: "Focus on Human-Computer Interaction and Distributed Systems.",
    },
  ],
  skills: [
    { id: "sk-1", name: "TypeScript", level: "Expert", group: "Languages" },
    { id: "sk-2", name: "React", level: "Expert", group: "Frameworks" },
    { id: "sk-3", name: "Next.js", level: "Advanced", group: "Frameworks" },
    { id: "sk-4", name: "Tailwind CSS", level: "Advanced", group: "Styling" },
    { id: "sk-5", name: "Node.js", level: "Intermediate", group: "Languages" },
  ],
  projects: [
    {
      id: "pr-1",
      name: "OpenKanban",
      description:
        "Open-source kanban board with offline-first sync and rich keyboard navigation.",
      tech: "Next.js, TypeScript, IndexedDB",
      link: "openkanban.app",
      github: "github.com/alexmorgan/openkanban",
    },
  ],
  certifications: [
    {
      id: "ct-1",
      name: "AWS Certified Developer – Associate",
      issuer: "Amazon Web Services",
      date: "2023-08",
      link: "",
    },
  ],
  languages: [
    { id: "ln-1", name: "English", proficiency: "Native" },
    { id: "ln-2", name: "Spanish", proficiency: "Professional" },
  ],
  customSections: [],
  sectionOrder: [...DEFAULT_SECTION_ORDER],
  template: "classic",
  customization: { ...DEFAULT_CUSTOMIZATION },
};
