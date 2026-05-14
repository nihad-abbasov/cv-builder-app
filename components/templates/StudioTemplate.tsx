import type { ReactNode } from "react";
import { Mail, Phone, MapPin, Globe, Link2 } from "lucide-react";

import type { CVData, CustomSection, SectionId } from "@/types/cv";
import { formatDateRange } from "@/utils/format";

import { getTemplateStyles } from "./template-utils";

interface StudioTemplateProps {
  data: CVData;
}

export function StudioTemplate({ data }: StudioTemplateProps) {
  const styles = getTemplateStyles(data.customization);
  const { personal, customization } = data;

  return (
    <div
      className={`cv-page ${styles.fontClass} ${styles.textSize} ${styles.pagePadding}`}
      style={{ color: "#18181b" }}
    >
      <header className="border-b-4 border-zinc-900 pb-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-[30px] font-bold leading-none tracking-[-0.04em] text-zinc-950">
              {personal.fullName || "Your Name"}
            </h1>
            {personal.jobTitle ? (
              <p className="mt-2 font-mono text-[10px] font-medium uppercase tracking-[0.28em] text-zinc-500">
                {personal.jobTitle}
              </p>
            ) : null}
          </div>
          {customization.showPhoto && personal.photo ? (
            <div className="h-16 w-16 shrink-0 overflow-hidden border-2 border-zinc-900 bg-zinc-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={personal.photo}
                alt={personal.fullName || "Profile photo"}
                className="h-full w-full object-cover grayscale"
              />
            </div>
          ) : null}
        </div>
        <ContactStrip data={data} showIcons={customization.showIcons} />
      </header>

      <div className={`${styles.sectionGap} mt-6`}>
        {data.sectionOrder.map((sid) => renderSection(sid, data, styles.primary))}
      </div>
    </div>
  );
}

function ContactStrip({ data, showIcons }: { data: CVData; showIcons: boolean }) {
  const { personal } = data;
  const items: { icon: typeof Mail; label: string }[] = [];
  if (personal.email) items.push({ icon: Mail, label: personal.email });
  if (personal.phone) items.push({ icon: Phone, label: personal.phone });
  if (personal.location) items.push({ icon: MapPin, label: personal.location });
  if (personal.website) items.push({ icon: Globe, label: personal.website });
  if (personal.linkedin) items.push({ icon: Link2, label: personal.linkedin });
  if (personal.github) items.push({ icon: Link2, label: personal.github });
  if (items.length === 0) return null;
  return (
    <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-zinc-200 pt-4 font-mono text-[10px] text-zinc-600">
      {items.map(({ icon: Icon, label }, i) => (
        <span key={i} className="inline-flex max-w-full items-center gap-1.5">
          {showIcons ? <Icon className="h-3 w-3 shrink-0 text-zinc-400" aria-hidden /> : null}
          <span className="break-all">{label}</span>
        </span>
      ))}
    </div>
  );
}

function SectionLabel({ title, accent }: { title: string; accent: string }) {
  return (
    <div className="mb-2.5 flex items-center gap-2">
      <span
        className="font-mono text-[9px] font-semibold uppercase tracking-[0.22em]"
        style={{ color: accent }}
      >
        {title}
      </span>
      <span className="h-px flex-1 bg-zinc-200" aria-hidden />
    </div>
  );
}

function SectionFrame({ children }: { children: ReactNode }) {
  return (
    <div className="border-l-2 border-zinc-900 pl-4">{children}</div>
  );
}

function renderSection(sid: SectionId, data: CVData, accent: string) {
  if (sid === "summary") {
    if (!data.personal.summary) return null;
    return (
      <section key={sid}>
        <SectionFrame>
          <SectionLabel title="Statement" accent={accent} />
          <p className="text-zinc-700 whitespace-pre-wrap leading-relaxed">
            {data.personal.summary}
          </p>
        </SectionFrame>
      </section>
    );
  }
  if (sid === "experience") {
    if (data.experience.length === 0) return null;
    return (
      <section key={sid}>
        <SectionFrame>
          <SectionLabel title="Experience" accent={accent} />
          <div className="space-y-4">
            {data.experience.map((exp) => (
              <div key={exp.id} className="relative pl-3">
                <span
                  className="absolute left-0 top-1.5 h-1.5 w-1.5 rounded-full bg-zinc-900"
                  aria-hidden
                />
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <p className="font-semibold text-zinc-950">
                    {exp.position || "Position"}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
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
                  <ul className="mt-1.5 space-y-0.5 border-l border-dashed border-zinc-200 pl-3 text-zinc-700">
                    {exp.description
                      .filter((line) => line.trim().length > 0)
                      .map((line, i) => (
                        <li key={i} className="text-[11px] leading-snug">
                          {line}
                        </li>
                      ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        </SectionFrame>
      </section>
    );
  }
  if (sid === "education") {
    if (data.education.length === 0) return null;
    return (
      <section key={sid}>
        <SectionFrame>
          <SectionLabel title="Education" accent={accent} />
          <div className="space-y-3">
            {data.education.map((ed) => (
              <div key={ed.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                  <p className="font-semibold text-zinc-950">
                    {ed.school || "Institution"}
                  </p>
                  <p className="font-mono text-[10px] text-zinc-500">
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
        </SectionFrame>
      </section>
    );
  }
  if (sid === "skills") {
    if (data.skills.length === 0) return null;
    const groups = groupSkills(data.skills);
    return (
      <section key={sid}>
        <SectionFrame>
          <SectionLabel title="Capabilities" accent={accent} />
          {Object.keys(groups).length === 1 && Object.keys(groups)[0] === "" ? (
            <p className="font-mono text-[11px] leading-relaxed text-zinc-700">
              {data.skills
                .map((s) => (s.level ? `${s.name} · ${s.level}` : s.name))
                .filter(Boolean)
                .join(" / ")}
            </p>
          ) : (
            <div className="space-y-2">
              {Object.entries(groups).map(([group, items]) => (
                <p key={group} className="font-mono text-[11px] text-zinc-700">
                  {group ? (
                    <span className="font-semibold text-zinc-900">{group}: </span>
                  ) : null}
                  {items
                    .map((s) => (s.level ? `${s.name} (${s.level})` : s.name))
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              ))}
            </div>
          )}
        </SectionFrame>
      </section>
    );
  }
  if (sid === "projects") {
    if (data.projects.length === 0) return null;
    return (
      <section key={sid}>
        <SectionFrame>
          <SectionLabel title="Selected work" accent={accent} />
          <div className="space-y-3">
            {data.projects.map((p) => (
              <div key={p.id}>
                <p className="font-semibold text-zinc-950">{p.name || "Project"}</p>
                {p.description ? (
                  <p className="text-zinc-700">{p.description}</p>
                ) : null}
                <p className="font-mono text-[10px] text-zinc-500">
                  {[p.tech, p.link, p.github].filter(Boolean).join(" · ")}
                </p>
              </div>
            ))}
          </div>
        </SectionFrame>
      </section>
    );
  }
  if (sid === "certifications") {
    if (data.certifications.length === 0) return null;
    return (
      <section key={sid}>
        <SectionFrame>
          <SectionLabel title="Certifications" accent={accent} />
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
                <p className="font-mono text-[10px] text-zinc-500">
                  {formatDateRange(c.date, "")}
                </p>
              </div>
            ))}
          </div>
        </SectionFrame>
      </section>
    );
  }
  if (sid === "languages") {
    if (data.languages.length === 0) return null;
    return (
      <section key={sid}>
        <SectionFrame>
          <SectionLabel title="Languages" accent={accent} />
          <p className="font-mono text-[11px] text-zinc-700">
            {data.languages
              .filter((l) => l.name)
              .map((l) => `${l.name} — ${l.proficiency}`)
              .join(" · ")}
          </p>
        </SectionFrame>
      </section>
    );
  }
  if (sid.startsWith("custom-")) {
    const customId = sid.slice("custom-".length);
    const section = data.customSections.find((s) => s.id === customId);
    if (!section) return null;
    return (
      <section key={section.id}>
        <SectionFrame>
          <SectionLabel title={section.title || "Custom"} accent={accent} />
          {section.items.length === 0 ? null : (
            <div className="space-y-1.5">
              {section.items.map((item) => (
                <div key={item.id}>
                  {item.title ? (
                    <p className="font-semibold text-zinc-950">{item.title}</p>
                  ) : null}
                  {item.content ? (
                    <p className="text-zinc-700 whitespace-pre-wrap">{item.content}</p>
                  ) : null}
                </div>
              ))}
            </div>
          )}
        </SectionFrame>
      </section>
    );
  }
  return null;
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
