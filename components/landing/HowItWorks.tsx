import { LayoutTemplate, Pencil, Sliders, Download } from "lucide-react";

const steps = [
  {
    icon: LayoutTemplate,
    title: "Choose template",
    description: "Pick from Classic, Modern, or Minimal — switch anytime.",
  },
  {
    icon: Pencil,
    title: "Fill details",
    description: "Add experience, skills, and education with smart forms.",
  },
  {
    icon: Sliders,
    title: "Customize layout",
    description: "Tune fonts, colors, spacing, and section order to taste.",
  },
  {
    icon: Download,
    title: "Download CV",
    description: "Export a clean A4 PDF with a single click.",
  },
];

export function HowItWorks() {
  return (
    <section className="border-t border-zinc-200/70 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-indigo-600">How it works</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            From blank page to PDF in four steps
          </h2>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-4">
          {steps.map(({ icon: Icon, title, description }, i) => (
            <li
              key={title}
              className="relative rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600/10 text-sm font-semibold text-indigo-700">
                  {i + 1}
                </span>
                <Icon className="h-5 w-5 text-zinc-700" aria-hidden />
              </div>
              <h3 className="mt-4 text-base font-semibold text-zinc-900">
                {title}
              </h3>
              <p className="mt-1.5 text-sm leading-6 text-zinc-600">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
