import { Mail, Phone, MapPin, Globe, Link2 } from "lucide-react";

import type { CVData, CustomSection, SectionId } from "@/types/cv";
import { formatDateRange } from "@/utils/format";

import { getTemplateStyles } from "./template-utils";

interface ModernTemplateProps {
  data: CVData;
}

export function ModernTemplate({ data }: ModernTemplateProps) {
  const styles = getTemplateStyles(data.customization);
  const { personal, customization } = data;

  return (
    <div
      className={`cv-page ${styles.fontClass} ${styles.textSize} flex`}
      style={{ color: "#0f172a" }}
    >
      <aside
        className="w-[34%] shrink-0 py-[10mm] px-[7mm]"
        style={{ backgroundColor: styles.primary, color: "#ffffff" }}
      >
        {customization.showPhoto && personal.photo ? (
          <div className="mx-auto mb-3 h-20 w-20 overflow-hidden rounded-full ring-2 ring-white/40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={personal.photo}
              alt={personal.fullName || "Profile photo"}
              className="h-full w-full object-cover"
            />
          </div>
        ) : null}

        <h1 className="text-[20px] font-semibold leading-tight">
          {personal.fullName || "Your Name"}
        </h1>
        {personal.jobTitle ? (
          <p className="mt-1 text-[12px] text-white/85">
            {personal.jobTitle}
          </p>
        ) : null}

        <SidebarHeading title="Contact" />
        <ul className="space-y-1.5 text-[11px]">
          {personal.email ? (
            <ContactItem
              icon={Mail}
              label={personal.email}
              showIcon={customization.showIcons}
            />
          ) : null}
          {personal.phone ? (
            <ContactItem
              icon={Phone}
              label={personal.phone}
              showIcon={customization.showIcons}
            />
          ) : null}
          {personal.location ? (
            <ContactItem
              icon={MapPin}
              label={personal.location}
              showIcon={customization.showIcons}
            />
          ) : null}
          {personal.website ? (
            <ContactItem
              icon={Globe}
              label={personal.website}
              showIcon={customization.showIcons}
            />
          ) : null}
          {personal.linkedin ? (
            <ContactItem
              icon={Link2}
              label={personal.linkedin}
              showIcon={customization.showIcons}
            />
          ) : null}
          {personal.github ? (
            <ContactItem
              icon={Link2}
              label={personal.github}
              showIcon={customization.showIcons}
            />
          ) : null}
        </ul>

        {data.skills.length > 0 ? (
          <>
            <SidebarHeading title="Skills" />
            <div className="space-y-1.5 text-[11px]">
              {Object.entries(groupSkills(data.skills)).map(
                ([group, items]) => (
                  <div key={group}>
                    {group ? (
                      <p className="text-[10px] uppercase tracking-wider text-white/70">
                        {group}
                      </p>
                    ) : null}
                    <p className="text-white/95">
                      {items
                        .map((s) =>
                          s.level ? `${s.name} · ${s.level}` : s.name,
                        )
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  </div>
                ),
              )}
            </div>
          </>
        ) : null}

        {data.languages.length > 0 ? (
          <>
            <SidebarHeading title="Languages" />
            <ul className="space-y-1 text-[11px]">
              {data.languages
                .filter((l) => l.name)
                .map((l) => (
                  <li key={l.id}>
                    <span className="font-semibold">{l.name}</span>
                    <span className="text-white/80"> · {l.proficiency}</span>
                  </li>
                ))}
            </ul>
          </>
        ) : null}
      </aside>

      <main className={`flex-1 ${styles.pagePadding} ${styles.sectionGap}`}>
        {data.sectionOrder
          .filter((s) => s !== "skills" && s !== "languages")
          .map((sid) => renderMainSection(sid, data, styles.primary))}
      </main>
    </div>
  );
}

function ContactItem({
  icon: Icon,
  label,
  showIcon,
}: {
  icon: typeof Mail;
  label: string;
  showIcon: boolean;
}) {
  return (
    <li className="flex items-start gap-2 break-all">
      {showIcon ? (
        <Icon className="mt-0.5 h-3 w-3 shrink-0 text-white/80" aria-hidden />
      ) : null}
      <span>{label}</span>
    </li>
  );
}

function SidebarHeading({ title }: { title: string }) {
  return (
    <h2 className="mt-5 mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80">
      {title}
    </h2>
  );
}

function MainHeading({ title, color }: { title: string; color: string }) {
  return (
    <h2
      className="mb-2 text-[12px] font-semibold uppercase tracking-[0.18em]"
      style={{ color }}
    >
      {title}
    </h2>
  );
}

function renderMainSection(sid: SectionId, data: CVData, color: string) {
  if (sid === "summary") {
    if (!data.personal.summary) return null;
    return (
      <section key={sid}>
        <MainHeading title="Profile" color={color} />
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
        <MainHeading title="Experience" color={color} />
        <div className="space-y-3">
          {data.experience.map((exp) => (
            <div key={exp.id}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <p className="font-semibold text-zinc-900">
                  {exp.position || "Position"}
                </p>
                <p className="text-[11px] text-zinc-500">
                  {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                </p>
              </div>
              <p className="text-[12px] text-zinc-600">
                {exp.company}
                {exp.location ? (
                  <span className="text-zinc-400"> · {exp.location}</span>
                ) : null}
              </p>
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
        <MainHeading title="Education" color={color} />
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
              </p>
              {ed.description ? (
                <p className="text-zinc-600">{ed.description}</p>
              ) : null}
            </div>
          ))}
        </div>
      </section>
    );
  }
  if (sid === "projects") {
    if (data.projects.length === 0) return null;
    return (
      <section key={sid}>
        <MainHeading title="Projects" color={color} />
        <div className="space-y-2.5">
          {data.projects.map((p) => (
            <div key={p.id}>
              <p className="font-semibold text-zinc-900">
                {p.name || "Project"}
              </p>
              {p.description ? (
                <p className="text-zinc-700">{p.description}</p>
              ) : null}
              <div className="flex flex-wrap gap-x-3 text-[11px] text-zinc-500">
                {p.tech ? <span>{p.tech}</span> : null}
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
        <MainHeading title="Certifications" color={color} />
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
  if (sid.startsWith("custom-")) {
    const customId = sid.slice("custom-".length);
    const section = data.customSections.find((s) => s.id === customId);
    if (!section) return null;
    return renderCustomMainSection(section, color);
  }
  return null;
}

function renderCustomMainSection(section: CustomSection, color: string) {
  return (
    <section key={section.id}>
      <MainHeading title={section.title || "Custom"} color={color} />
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
