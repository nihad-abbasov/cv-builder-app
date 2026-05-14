import type { CVData, CustomSection, SectionId } from "@/types/cv";
import { formatDateRange } from "@/utils/format";

import { getTemplateStyles } from "./template-utils";

interface MinimalTemplateProps {
  data: CVData;
}

export function MinimalTemplate({ data }: MinimalTemplateProps) {
  const styles = getTemplateStyles(data.customization);
  const { personal } = data;

  return (
    <div
      className={`cv-page ${styles.fontClass} ${styles.textSize} ${styles.pagePadding}`}
      style={{ color: "#111827" }}
    >
      <header>
        <h1
          className="text-[28px] font-light tracking-tight"
          style={{ color: "#0f172a" }}
        >
          {personal.fullName || "Your Name"}
        </h1>
        {personal.jobTitle ? (
          <p className="mt-1 text-[12px] uppercase tracking-[0.22em] text-zinc-500">
            {personal.jobTitle}
          </p>
        ) : null}
        <ContactRow data={data} />
        <div
          className="mt-5 h-px w-full"
          style={{ backgroundColor: styles.primary, opacity: 0.6 }}
        />
      </header>

      <div className={`${styles.sectionGap} mt-6`}>
        {data.sectionOrder.map((sid) =>
          renderSection(sid, data, styles.primary)
        )}
      </div>
    </div>
  );
}

function ContactRow({ data }: { data: CVData }) {
  const { personal } = data;
  const parts: string[] = [];
  if (personal.email) parts.push(personal.email);
  if (personal.phone) parts.push(personal.phone);
  if (personal.location) parts.push(personal.location);
  if (personal.website) parts.push(personal.website);
  if (personal.linkedin) parts.push(personal.linkedin);
  if (personal.github) parts.push(personal.github);
  if (parts.length === 0) return null;
  return (
    <p className="mt-3 text-[11px] text-zinc-500">{parts.join(" · ")}</p>
  );
}

function SectionHeading({ title, color }: { title: string; color: string }) {
  return (
    <h2
      className="mb-2 text-[10px] font-semibold uppercase tracking-[0.22em]"
      style={{ color }}
    >
      {title}
    </h2>
  );
}

function renderSection(sid: SectionId, data: CVData, color: string) {
  if (sid === "summary") {
    if (!data.personal.summary) return null;
    return (
      <section key={sid}>
        <SectionHeading title="Profile" color={color} />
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
        <SectionHeading title="Experience" color={color} />
        <div className="space-y-3">
          {data.experience.map((exp) => (
            <div key={exp.id} className="grid grid-cols-[100px_1fr] gap-3">
              <p className="text-[11px] text-zinc-500 pt-0.5">
                {formatDateRange(exp.startDate, exp.endDate, exp.current)}
              </p>
              <div>
                <p className="font-semibold text-zinc-900">
                  {exp.position || "Position"}
                  {exp.company ? (
                    <span className="font-normal text-zinc-500">
                      , {exp.company}
                    </span>
                  ) : null}
                </p>
                {exp.location ? (
                  <p className="text-[11px] text-zinc-500">{exp.location}</p>
                ) : null}
                {exp.description.filter(Boolean).length > 0 ? (
                  <ul className="mt-1 list-disc space-y-0.5 pl-5 text-zinc-700 marker:text-zinc-400">
                    {exp.description
                      .filter((l) => l.trim().length > 0)
                      .map((l, i) => (
                        <li key={i}>{l}</li>
                      ))}
                  </ul>
                ) : null}
              </div>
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
            <div key={ed.id} className="grid grid-cols-[100px_1fr] gap-3">
              <p className="text-[11px] text-zinc-500 pt-0.5">
                {formatDateRange(ed.startDate, ed.endDate)}
              </p>
              <div>
                <p className="font-semibold text-zinc-900">
                  {ed.school || "Institution"}
                </p>
                <p className="text-zinc-700">
                  {[ed.degree, ed.field].filter(Boolean).join(", ")}
                </p>
                {ed.description ? (
                  <p className="text-zinc-600">{ed.description}</p>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }
  if (sid === "skills") {
    if (data.skills.length === 0) return null;
    return (
      <section key={sid}>
        <SectionHeading title="Skills" color={color} />
        <p className="text-zinc-700">
          {data.skills
            .map((s) => (s.level ? `${s.name} (${s.level})` : s.name))
            .filter(Boolean)
            .join(" · ")}
        </p>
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
              </p>
              {p.description ? (
                <p className="text-zinc-700">{p.description}</p>
              ) : null}
              <p className="text-[11px] text-zinc-500">
                {[p.tech, p.link, p.github].filter(Boolean).join(" · ")}
              </p>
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
                {c.issuer ? <span> — {c.issuer}</span> : null}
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
            .map((l) => `${l.name} — ${l.proficiency}`)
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
