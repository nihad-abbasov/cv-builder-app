import { Mail, Phone, MapPin, Globe, Link2 } from "lucide-react";

import type { CVData, CustomSection, SectionId } from "@/types/cv";
import { formatDateRange } from "@/utils/format";

import { getTemplateStyles } from "./template-utils";

interface AuraTemplateProps {
  data: CVData;
}

export function AuraTemplate({ data }: AuraTemplateProps) {
  const styles = getTemplateStyles(data.customization);
  const { personal, customization } = data;
  const primary = styles.primary;

  return (
    <div
      className={`cv-page ${styles.fontClass} ${styles.textSize} relative overflow-hidden`}
      style={{ color: "#1e293b" }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[38%] min-h-[100mm]"
        style={{
          background: `linear-gradient(165deg, ${withAlpha(primary, 0.16)} 0%, transparent 72%)`,
        }}
        aria-hidden
      />
      <div
        className={`relative z-1 ${styles.pagePadding} ${styles.sectionGap}`}
      >
        <header className="flex flex-wrap items-start justify-between gap-6">
          <div className="min-w-0">
            <h1 className="text-[28px] font-semibold tracking-tight text-slate-900">
              {personal.fullName || "Your Name"}
            </h1>
            {personal.jobTitle ? (
              <span
                className="mt-2 inline-block rounded-full px-3 py-1 text-[11px] font-medium text-white shadow-sm"
                style={{ backgroundColor: primary }}
              >
                {personal.jobTitle}
              </span>
            ) : null}
            <ContactRow data={data} showIcons={customization.showIcons} accent={primary} />
          </div>
          {customization.showPhoto && personal.photo ? (
            <div
              className="h-[26mm] w-[26mm] shrink-0 overflow-hidden rounded-2xl shadow-lg ring-4 ring-white"
              style={{ boxShadow: `0 12px 28px -8px ${withAlpha(primary, 0.35)}` }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={personal.photo}
                alt={personal.fullName || "Profile photo"}
                className="h-full w-full object-cover"
              />
            </div>
          ) : null}
        </header>

        {data.sectionOrder.map((sid) => renderSection(sid, data, primary))}
      </div>
    </div>
  );
}

function withAlpha(hex: string, alpha: number): string {
  const h = hex.replace("#", "");
  if (h.length === 6) {
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  }
  return hex;
}

function ContactRow({
  data,
  showIcons,
  accent,
}: {
  data: CVData;
  showIcons: boolean;
  accent: string;
}) {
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
    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[11px] text-slate-600">
      {items.map(({ icon: Icon, label }, i) => (
        <span key={i} className="inline-flex items-center gap-1.5">
          {showIcons ? (
            <Icon className="h-3.5 w-3.5 shrink-0" style={{ color: accent }} aria-hidden />
          ) : null}
          {label}
        </span>
      ))}
    </div>
  );
}

function SectionHeading({ title, accent }: { title: string; accent: string }) {
  return (
    <h2
      className="mb-2.5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-800"
    >
      <span
        className="inline-block h-2 w-2 rotate-45 rounded-sm"
        style={{ backgroundColor: accent }}
        aria-hidden
      />
      {title}
    </h2>
  );
}

function renderSection(sid: SectionId, data: CVData, accent: string) {
  if (sid === "summary") {
    if (!data.personal.summary) return null;
    return (
      <section key={sid}>
        <SectionHeading title="About" accent={accent} />
        <p className="rounded-xl border border-slate-100 bg-white/90 px-3.5 py-3 text-slate-700 shadow-sm whitespace-pre-wrap">
          {data.personal.summary}
        </p>
      </section>
    );
  }
  if (sid === "experience") {
    if (data.experience.length === 0) return null;
    return (
      <section key={sid}>
        <SectionHeading title="Experience" accent={accent} />
        <div className="space-y-3">
          {data.experience.map((exp) => (
            <div
              key={exp.id}
              className="rounded-xl border border-slate-100 bg-white/90 p-3.5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1">
                <div>
                  <p className="font-semibold text-slate-900">
                    {exp.position || "Position"}
                  </p>
                  <p className="text-[12px] text-slate-600">
                    {exp.company}
                    {exp.location ? (
                      <span className="text-slate-400"> · {exp.location}</span>
                    ) : null}
                  </p>
                </div>
                <span
                  className="shrink-0 rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-white"
                  style={{ backgroundColor: accent }}
                >
                  {formatDateRange(exp.startDate, exp.endDate, exp.current)}
                </span>
              </div>
              {exp.description.filter(Boolean).length > 0 ? (
                <ul className="mt-2 list-disc space-y-0.5 pl-4 text-slate-700 marker:text-slate-300">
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
        <SectionHeading title="Education" accent={accent} />
        <div className="space-y-2.5">
          {data.education.map((ed) => (
            <div
              key={ed.id}
              className="rounded-lg border border-slate-100 bg-slate-50/80 px-3 py-2"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                <p className="font-semibold text-slate-900">
                  {ed.school || "Institution"}
                </p>
                <p className="text-[11px] text-slate-500">
                  {formatDateRange(ed.startDate, ed.endDate)}
                </p>
              </div>
              <p className="text-slate-700">
                {[ed.degree, ed.field].filter(Boolean).join(", ")}
              </p>
              {ed.description ? (
                <p className="text-slate-600">{ed.description}</p>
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
        <SectionHeading title="Skills" accent={accent} />
        {Object.keys(groups).length === 1 && Object.keys(groups)[0] === "" ? (
          <div className="flex flex-wrap gap-1.5">
            {data.skills.map((s) => (
              <SkillPill key={s.id} name={s.name} level={s.level} accent={accent} />
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {Object.entries(groups).map(([group, items]) => (
              <div key={group}>
                {group ? (
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                    {group}
                  </p>
                ) : null}
                <div className="flex flex-wrap gap-1.5">
                  {items.map((s) => (
                    <SkillPill key={s.id} name={s.name} level={s.level} accent={accent} />
                  ))}
                </div>
              </div>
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
        <SectionHeading title="Projects" accent={accent} />
        <div className="space-y-2.5">
          {data.projects.map((p) => (
            <div
              key={p.id}
              className="rounded-xl border border-slate-100 bg-white/90 p-3 shadow-sm"
            >
              <p className="font-semibold text-slate-900">{p.name || "Project"}</p>
              {p.description ? (
                <p className="text-slate-700">{p.description}</p>
              ) : null}
              <p className="mt-1 text-[11px] text-slate-500">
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
        <SectionHeading title="Certifications" accent={accent} />
        <div className="space-y-1.5">
          {data.certifications.map((c) => (
            <div
              key={c.id}
              className="flex flex-wrap items-baseline justify-between gap-x-4 rounded-lg border border-slate-100 bg-slate-50/60 px-2.5 py-1.5"
            >
              <p className="text-slate-800">
                <span className="font-semibold">{c.name || "Certificate"}</span>
                {c.issuer ? <span className="text-slate-600"> — {c.issuer}</span> : null}
              </p>
              <p className="text-[11px] text-slate-500">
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
        <SectionHeading title="Languages" accent={accent} />
        <div className="flex flex-wrap gap-1.5">
          {data.languages
            .filter((l) => l.name)
            .map((l) => (
              <span
                key={l.id}
                className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[10px] text-slate-700"
                style={{ borderColor: withAlpha(accent, 0.35) }}
              >
                {l.name}
                <span className="text-slate-400"> · {l.proficiency}</span>
              </span>
            ))}
        </div>
      </section>
    );
  }
  if (sid.startsWith("custom-")) {
    const customId = sid.slice("custom-".length);
    const section = data.customSections.find((s) => s.id === customId);
    if (!section) return null;
    return (
      <section key={section.id}>
        <SectionHeading title={section.title || "Custom"} accent={accent} />
        {section.items.length === 0 ? null : (
          <div className="space-y-2">
            {section.items.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-slate-100 bg-white/80 px-3 py-2"
              >
                {item.title ? (
                  <p className="font-semibold text-slate-900">{item.title}</p>
                ) : null}
                {item.content ? (
                  <p className="text-slate-700 whitespace-pre-wrap">{item.content}</p>
                ) : null}
              </div>
            ))}
          </div>
        )}
      </section>
    );
  }
  return null;
}

function SkillPill({
  name,
  level,
  accent,
}: {
  name: string;
  level?: string;
  accent: string;
}) {
  const label = level ? `${name} · ${level}` : name;
  if (!label.trim()) return null;
  return (
    <span
      className="inline-flex items-center rounded-full border bg-white px-2.5 py-1 text-[10px] font-medium text-slate-800"
      style={{ borderColor: withAlpha(accent, 0.45), color: "#0f172a" }}
    >
      {label}
    </span>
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
