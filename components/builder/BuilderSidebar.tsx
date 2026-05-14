"use client";

import { CertificationsForm } from "@/components/forms/CertificationsForm";
import { CustomSectionsForm } from "@/components/forms/CustomSectionsForm";
import { EducationForm } from "@/components/forms/EducationForm";
import { ExperienceForm } from "@/components/forms/ExperienceForm";
import { LanguagesForm } from "@/components/forms/LanguagesForm";
import { PersonalInfoForm } from "@/components/forms/PersonalInfoForm";
import { ProjectsForm } from "@/components/forms/ProjectsForm";
import { SectionOrderForm } from "@/components/forms/SectionOrderForm";
import { SkillsForm } from "@/components/forms/SkillsForm";

export function BuilderSidebar() {
  return (
    <div className="space-y-4 pb-12">
      <PersonalInfoForm />
      <ExperienceForm />
      <EducationForm />
      <SkillsForm />
      <ProjectsForm />
      <CertificationsForm />
      <LanguagesForm />
      <CustomSectionsForm />
      <SectionOrderForm />
    </div>
  );
}
