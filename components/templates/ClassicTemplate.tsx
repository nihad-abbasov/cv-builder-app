import {
  Mail,
  Phone,
  MapPin,
  Globe,
  Link2,
  Briefcase,
  GraduationCap,
  Wrench,
  FolderGit2,
  Award,
  Languages as LanguagesIcon,
} from "lucide-react";

import type { CVData, CustomSection, SectionId } from "@/types/cv";
import { formatDateRange } from "@/utils/format";

import { getTemplateStyles } from "./template-utils";

interface ClassicTemplateProps {
  data: CVData;
}

export function ClassicTemplate({ data }: ClassicTemplateProps) {
  const styles = getTemplateStyles(data.customization);
  const { personal, sectionOrder, customization } = data;

  const sections = sectionOrder.map((sid) =>
    renderSection(sid, data, styles.primary, customization.showIcons)
  );

  return (
    <div
      className={`cv-page ${styles.fontClass} ${styles.textSize} ${styles.pagePadding}`}
      style={{ color: "#0f172a" }}
    >
      <header
        className="border-b pb-4 text-center"
        style={{ borderColor: "#e5e7eb" }}
      >
        <h1
          className="text-[26px] font-semibold tracking-tight"
          style={{ color: "#0f172a" }}
        >
          {personal.fullName || "Your Name"}
        </h1>
        {personal.jobTitle ? (
          <p
            className="mt-0.5 text-[13px] tracking-wide"
            style={{ color: styles.primary }}
          >
            {personal.jobTitle}
          </p>
        ) : null}
        <ContactRow data={data} />
      </header>

      <div className={`${styles.sectionGap} mt-5`}>{sections}</div>
    </div>
  );
}

function ContactRow({ data }: { data: CVData }) {
  const { personal, customization } = data;
  const items: { icon: typeof Mail; label: string }[] = [];
  if (personal.email) items.push({ icon: Mail, label: personal.email });
  if (personal.phone) items.push({ icon: Phone, label: personal.phone });
  if (personal.location) items.push({ icon: MapPin, label: personal.location });
  if (personal.website) items.push({ icon: Globe, label: personal.website });
  if (personal.linkedin)
    items.push({ icon: Link2, label: personal.linkedin });
  if (personal.github) items.push({ icon: Link2, label: personal.github });

  if (items.length === 0) return null;

  return (
    <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-zinc-600">
      {items.map(({ icon: Icon, label }, i) => (
        <span key={i} className="inline-flex items-center gap-1.5">
          {customization.showIcons ? (
            <Icon className="h-3 w-3" aria-hidden />
          ) : null}
          {label}
        </span>
      ))}
    </div>
  );
}

function SectionHeading({
  icon: Icon,
  title,
  color,
  showIcon,
}: {
  icon: typeof Briefcase;
  title: string;
  color: string;
  showIcon: boolean;
}) {
  return (
    <div className="mb-2 flex items-center gap-2">
      {showIcon ? (
        <Icon className="h-4 w-4" style={{ color }} aria-hidden />
      ) : null}
      <h2
        className="text-[11px] font-bold uppercase tracking-[0.14em]"
        style={{ color }}
      >
        {title}
      </h2>
      <div
        className="h-px flex-1"
        style={{ backgroundColor: color, opacity: 0.25 }}
      />
    </div>
  );
}

function renderSection(
  sid: SectionId,
  data: CVData,
  color: string,
  showIcon: boolean
) {
  if (sid === "summary") {
    if (!data.personal.summary) return null;
    return (
      <section key={sid}>
        <SectionHeading
          icon={Briefcase}
          title="Summary"
          color={color}
          showIcon={showIcon}
        />
        <p className="text-zinc-700 whitespace-pre-wrap">
          {data.personal.summary}
        </p>
      </section>
    );
  }
  if (sid === "experience") {
    if (data.experience.length === 0) return null;
    return (
      <section key={sid}>
        <SectionHeading
          icon={Briefcase}
          title="Experience"
          color={color}
          showIcon={showIcon}
        />
        <div className="space-y-3">
          {data.experience.map((exp) => (
            <div key={exp.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <p className="font-semibold text-zinc-900">
                  {exp.position || "Position"}
                  {exp.company ? (
                    <span className="font-normal text-zinc-600">
                      {" "}— {exp.company}
                    </span>
                  ) : null}
                </p>
                <p className="text-[11px] text-zinc-500">
                  {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                </p>
              </div>
              {exp.location ? (
                <p className="text-[11px] italic text-zinc-500">
                  {exp.location}
                </p>
              ) : null}
              {exp.description.filter(Boolean).length > 0 ? (
                <ul className="mt-1 list-disc space-y-0.5 pl-5 text-zinc-700 marker:text-zinc-400">
                  {exp.description
                    .filter((line) => line.trim().length > 0)
                    .map((line, i) => (
                      <li key={i}>{line}</li>
                    ))}
                </ul>
              ) : null}
            </div>
          ))}
        </div>
      </section>
    );
  }
  if (sid === "education") {
    if (data.education.length === 0) return null;
    return (
      <section key={sid}>
        <SectionHeading
          icon={GraduationCap}
          title="Education"
          color={color}
          showIcon={showIcon}
        />
        <div className="space-y-2.5">
          {data.education.map((ed) => (
            <div key={ed.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <p className="font-semibold text-zinc-900">
                  {ed.school || "Institution"}
                </p>
                <p className="text-[11px] text-zinc-500">
                  {formatDateRange(ed.startDate, ed.endDate)}
                </p>
              </div>
              <p className="text-zinc-700">
                {[ed.degree, ed.field].filter(Boolean).join(", ")}
                {ed.location ? (
                  <span className="text-zinc-500"> · {ed.location}</span>
                ) : null}
              </p>
              {ed.description ? (
                <p className="mt-0.5 text-zinc-600">{ed.description}</p>
              ) : null}
            </div>
          ))}
        </div>
      </section>
    );
  }
  if (sid === "skills") {
    if (data.skills.length === 0) return null;
    const groups = groupSkills(data.skills);
    return (
      <section key={sid}>
        <SectionHeading
          icon={Wrench}
          title="Skills"
          color={color}
          showIcon={showIcon}
        />
        {Object.keys(groups).length === 1 && Object.keys(groups)[0] === "" ? (
          <p className="text-zinc-700">
            {data.skills
              .map((s) => (s.level ? `${s.name} (${s.level})` : s.name))
              .filter(Boolean)
              .join(" · ")}
          </p>
        ) : (
          <div className="space-y-1">
            {Object.entries(groups).map(([group, items]) => (
              <p key={group} className="text-zinc-700">
                {group ? (
                  <span className="font-semibold text-zinc-800">
                    {group}:{" "}
                  </span>
                ) : null}
                {items
                  .map((s) => (s.level ? `${s.name} (${s.level})` : s.name))
                  .filter(Boolean)
                  .join(" · ")}
              </p>
            ))}
          </div>
        )}
      </section>
    );
  }
  if (sid === "projects") {
    if (data.projects.length === 0) return null;
    return (
      <section key={sid}>
        <SectionHeading
          icon={FolderGit2}
          title="Projects"
          color={color}
          showIcon={showIcon}
        />
        <div className="space-y-2.5">
          {data.projects.map((p) => (
            <div key={p.id}>
              <p className="font-semibold text-zinc-900">
                {p.name || "Project"}
                {p.tech ? (
                  <span className="font-normal text-zinc-500">
                    {" "}— {p.tech}
                  </span>
                ) : null}
              </p>
              {p.description ? (
                <p className="text-zinc-700">{p.description}</p>
              ) : null}
              <div className="flex flex-wrap gap-x-3 text-[11px] text-zinc-500">
                {p.link ? <span>{p.link}</span> : null}
                {p.github ? <span>{p.github}</span> : null}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }
  if (sid === "certifications") {
    if (data.certifications.length === 0) return null;
    return (
      <section key={sid}>
        <SectionHeading
          icon={Award}
          title="Certifications"
          color={color}
          showIcon={showIcon}
        />
        <div className="space-y-1.5">
          {data.certifications.map((c) => (
            <div
              key={c.id}
              className="flex flex-wrap items-baseline justify-between gap-x-4"
            >
              <p className="text-zinc-800">
                <span className="font-semibold">{c.name || "Certificate"}</span>
                {c.issuer ? (
                  <span className="text-zinc-600"> — {c.issuer}</span>
                ) : null}
              </p>
              <p className="text-[11px] text-zinc-500">
                {formatDateRange(c.date, "")}
              </p>
            </div>
          ))}
        </div>
      </section>
    );
  }
  if (sid === "languages") {
    if (data.languages.length === 0) return null;
    return (
      <section key={sid}>
        <SectionHeading
          icon={LanguagesIcon}
          title="Languages"
          color={color}
          showIcon={showIcon}
        />
        <p className="text-zinc-700">
          {data.languages
            .filter((l) => l.name)
            .map((l) => `${l.name} (${l.proficiency})`)
            .join(" · ")}
        </p>
      </section>
    );
  }
  if (sid.startsWith("custom-")) {
    const customId = sid.slice("custom-".length);
    const section = data.customSections.find((s) => s.id === customId);
    if (!section) return null;
    return renderCustomSection(section, color, showIcon);
  }
  return null;
}

function renderCustomSection(
  section: CustomSection,
  color: string,
  showIcon: boolean
) {
  return (
    <section key={section.id}>
      <SectionHeading
        icon={Wrench}
        title={section.title || "Custom"}
        color={color}
        showIcon={showIcon}
      />
      {section.items.length === 0 ? null : (
        <div className="space-y-1.5">
          {section.items.map((item) => (
            <div key={item.id}>
              {item.title ? (
                <p className="font-semibold text-zinc-900">{item.title}</p>
              ) : null}
              {item.content ? (
                <p className="text-zinc-700 whitespace-pre-wrap">
                  {item.content}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function groupSkills(skills: CVData["skills"]) {
  const groups: Record<string, CVData["skills"]> = {};
  for (const s of skills) {
    const g = (s.group ?? "").trim();
    if (!groups[g]) groups[g] = [];
    groups[g].push(s);
  }
  return groups;
}
