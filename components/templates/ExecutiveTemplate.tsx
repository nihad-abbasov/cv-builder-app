import { Mail, Phone, MapPin, Globe, Link2 } from "lucide-react";

import type { CVData, CustomSection, SectionId } from "@/types/cv";
import { formatDateRange } from "@/utils/format";

import { getTemplateStyles } from "./template-utils";

interface ExecutiveTemplateProps {
  data: CVData;
}

export function ExecutiveTemplate({ data }: ExecutiveTemplateProps) {
  const styles = getTemplateStyles(data.customization);
  const { personal, customization } = data;

  return (
    <div
      className={`cv-page ${styles.fontClass} ${styles.textSize} flex flex-col`}
      style={{ color: "#0f172a" }}
    >
      <header
        className="shrink-0 px-[16mm] pb-[10mm] pt-[12mm] text-white"
        style={{ backgroundColor: styles.primary }}
      >
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="flex min-w-0 flex-1 items-start gap-4">
            {customization.showPhoto && personal.photo ? (
              <div className="h-[22mm] w-[22mm] shrink-0 overflow-hidden rounded-lg ring-2 ring-white/35">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={personal.photo}
                  alt={personal.fullName || "Profile photo"}
                  className="h-full w-full object-cover"
                />
              </div>
            ) : null}
            <div className="min-w-0">
              <h1 className="text-[26px] font-semibold leading-[1.1] tracking-tight">
                {personal.fullName || "Your Name"}
              </h1>
              {personal.jobTitle ? (
                <p className="mt-1.5 text-[12px] font-medium uppercase tracking-[0.2em] text-white/80">
                  {personal.jobTitle}
                </p>
              ) : null}
            </div>
          </div>
          <ContactBlock data={data} showIcons={customization.showIcons} />
        </div>
      </header>

      <div className={`flex-1 ${styles.pagePadding} ${styles.sectionGap}`}>
        {data.sectionOrder.map((sid) => renderSection(sid, data, styles.primary))}
      </div>
    </div>
  );
}

function ContactBlock({
  data,
  showIcons,
}: {
  data: CVData;
  showIcons: boolean;
}) {
  const { personal } = data;
  const rows: { icon: typeof Mail; label: string }[] = [];
  if (personal.email) rows.push({ icon: Mail, label: personal.email });
  if (personal.phone) rows.push({ icon: Phone, label: personal.phone });
  if (personal.location) rows.push({ icon: MapPin, label: personal.location });
  if (personal.website) rows.push({ icon: Globe, label: personal.website });
  if (personal.linkedin) rows.push({ icon: Link2, label: personal.linkedin });
  if (personal.github) rows.push({ icon: Link2, label: personal.github });
  if (rows.length === 0) return null;
  return (
    <ul className="max-w-[72mm] shrink-0 space-y-1 text-[10px] leading-snug text-white/95 sm:text-right">
      {rows.map(({ icon: Icon, label }, i) => (
        <li key={i} className="flex items-start gap-2 sm:justify-end">
          {showIcons ? (
            <Icon
              className="mt-0.5 h-3 w-3 shrink-0 text-white/70 sm:order-2"
              aria-hidden
            />
          ) : null}
          <span className="min-w-0 break-all sm:text-right">{label}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionHeading({ title, color }: { title: string; color: string }) {
  return (
    <div className="mb-2 flex items-center gap-2">
      <span
        className="h-1 w-6 shrink-0 rounded-full"
        style={{ backgroundColor: color }}
        aria-hidden
      />
      <h2
        className="text-[11px] font-bold uppercase tracking-[0.16em]"
        style={{ color }}
      >
        {title}
      </h2>
      <div
        className="h-px min-w-8 flex-1"
        style={{ backgroundColor: color, opacity: 0.2 }}
      />
    </div>
  );
}

function renderSection(sid: SectionId, data: CVData, color: string) {
  if (sid === "summary") {
    if (!data.personal.summary) return null;
    return (
      <section key={sid}>
        <SectionHeading title="Profile" color={color} />
        <p className="text-zinc-700 whitespace-pre-wrap">{data.personal.summary}</p>
      </section>
    );
  }
  if (sid === "experience") {
    if (data.experience.length === 0) return null;
    return (
      <section key={sid}>
        <SectionHeading title="Experience" color={color} />
        <div className="space-y-3">
          {data.experience.map((exp) => (
            <div
              key={exp.id}
              className="rounded-lg border border-zinc-100 bg-zinc-50/60 px-3 py-2.5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                <p className="font-semibold text-zinc-900">
                  {exp.position || "Position"}
                  {exp.company ? (
                    <span className="font-medium text-zinc-600"> · {exp.company}</span>
                  ) : null}
                </p>
                <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
                  {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                </p>
              </div>
              {exp.location ? (
                <p className="text-[11px] text-zinc-500">{exp.location}</p>
              ) : null}
              {exp.description.filter(Boolean).length > 0 ? (
                <ul className="mt-1.5 list-disc space-y-0.5 pl-4 text-zinc-700 marker:text-zinc-400">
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
        <SectionHeading title="Education" color={color} />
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
                <p className="text-zinc-600">{ed.description}</p>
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
        <SectionHeading title="Skills" color={color} />
        {Object.keys(groups).length === 1 && Object.keys(groups)[0] === "" ? (
          <p className="text-zinc-700">
            {data.skills
              .map((s) => (s.level ? `${s.name} (${s.level})` : s.name))
              .filter(Boolean)
              .join(" · ")}
          </p>
        ) : (
          <div className="space-y-1.5">
            {Object.entries(groups).map(([group, items]) => (
              <p key={group} className="text-zinc-700">
                {group ? (
                  <span className="font-semibold text-zinc-800">{group}: </span>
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
        <SectionHeading title="Projects" color={color} />
        <div className="space-y-2.5">
          {data.projects.map((p) => (
            <div key={p.id}>
              <p className="font-semibold text-zinc-900">
                {p.name || "Project"}
                {p.tech ? (
                  <span className="font-normal text-zinc-500"> — {p.tech}</span>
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
        <SectionHeading title="Certifications" color={color} />
        <div className="space-y-1.5">
          {data.certifications.map((c) => (
            <div
              key={c.id}
              className="flex flex-wrap items-baseline justify-between gap-x-4"
            >
              <p className="text-zinc-800">
                <span className="font-semibold">{c.name || "Certificate"}</span>
                {c.issuer ? <span className="text-zinc-600"> — {c.issuer}</span> : null}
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
        <SectionHeading title="Languages" color={color} />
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
    return renderCustom(section, color);
  }
  return null;
}

function renderCustom(section: CustomSection, color: string) {
  return (
    <section key={section.id}>
      <SectionHeading title={section.title || "Custom"} color={color} />
      {section.items.length === 0 ? null : (
        <div className="space-y-1.5">
          {section.items.map((item) => (
            <div key={item.id}>
              {item.title ? (
                <p className="font-semibold text-zinc-900">{item.title}</p>
              ) : null}
              {item.content ? (
                <p className="text-zinc-700 whitespace-pre-wrap">{item.content}</p>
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
