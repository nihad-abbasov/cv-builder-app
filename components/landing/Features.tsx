import {
  GripVertical,
  LayoutTemplate,
  Eye,
  Palette,
  Download,
  Save,
} from "lucide-react";

const features = [
  {
    icon: GripVertical,
    title: "Drag-and-drop sections",
    description:
      "Reorder sections and items with friction-free drag and drop powered by dnd-kit.",
  },
  {
    icon: LayoutTemplate,
    title: "Multiple templates",
    description:
      "Switch between Classic, Modern, and Minimal layouts without losing any data.",
  },
  {
    icon: Eye,
    title: "Live preview",
    description:
      "See every change reflected on the document instantly as you type.",
  },
  {
    icon: Palette,
    title: "Custom styling",
    description:
      "Pick fonts, colors, spacing, and margins to match your personal brand.",
  },
  {
    icon: Download,
    title: "Download as PDF",
    description:
      "Export a clean, print-ready A4 PDF straight from the preview pane.",
  },
  {
    icon: Save,
    title: "Auto-save locally",
    description:
      "Your work is debounced and saved to your browser — your data never leaves your device.",
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="border-t border-zinc-200/70 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-indigo-600">Everything you need</p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            A focused tool that just works
          </h2>
          <p className="mt-4 text-base text-zinc-600">
            All the essentials for building a great CV — without the bloat.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-900 text-white">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="mt-4 text-base font-semibold text-zinc-900">
                {title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
