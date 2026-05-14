import Link from "next/link";

const templates = [
  {
    name: "Classic",
    description: "Traditional, polished layout. Ideal for corporate roles.",
    accent: "from-zinc-900 to-zinc-700",
    Preview: ClassicPreview,
  },
  {
    name: "Modern",
    description: "Sidebar layout that highlights skills and contact info.",
    accent: "from-indigo-600 to-violet-500",
    Preview: ModernPreview,
  },
  {
    name: "Minimal",
    description: "Clean typography, generous whitespace, simple dividers.",
    accent: "from-emerald-600 to-teal-500",
    Preview: MinimalPreview,
  },
  {
    name: "Executive",
    description: "Statement header band with refined blocks for each role.",
    accent: "from-rose-600 to-red-500",
    Preview: ExecutivePreview,
  },
  {
    name: "Studio",
    description: "Bold rules, monospace labels, and gallery-catalog rhythm.",
    accent: "from-zinc-800 to-zinc-600",
    Preview: StudioPreview,
  },
  {
    name: "Aura",
    description: "Gradient wash, soft cards, and pill-shaped skills.",
    accent: "from-violet-600 to-fuchsia-500",
    Preview: AuraPreview,
  },
];

export function TemplatePreview() {
  return (
    <section
      id="templates"
      className="border-t border-zinc-200/70 bg-zinc-50 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-medium text-indigo-600">
            Pick a starting point
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            Beautiful, recruiter-friendly templates
          </h2>
          <p className="mt-4 text-base text-zinc-600">
            Switch templates anytime — your content stays intact.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {templates.map(({ name, description, accent, Preview }) => (
            <div
              key={name}
              className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div
                className={`h-1.5 w-full bg-linear-to-r ${accent}`}
                aria-hidden
              />
              <div className="bg-zinc-50 p-4">
                <Preview />
              </div>
              <div className="px-5 pb-5 pt-3">
                <h3 className="text-base font-semibold text-zinc-900">
                  {name}
                </h3>
                <p className="mt-1 text-sm leading-6 text-zinc-600">
                  {description}
                </p>
                <Link
                  href="/builder"
                  className="mt-4 inline-flex h-9 items-center justify-center rounded-md bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-800"
                >
                  Use this template
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClassicPreview() {
  return (
    <div className="aspect-3/4 rounded-md bg-white p-4 shadow ring-1 ring-zinc-200">
      <div className="border-b border-zinc-200 pb-2 text-center">
        <div className="mx-auto h-3 w-28 rounded bg-zinc-900" />
        <div className="mx-auto mt-1.5 h-2 w-20 rounded bg-zinc-300" />
      </div>
      <div className="mt-3 space-y-2">
        <div className="h-2 w-16 rounded bg-zinc-700" />
        <div className="h-1.5 w-full rounded bg-zinc-100" />
        <div className="h-1.5 w-11/12 rounded bg-zinc-100" />
        <div className="h-2 w-20 rounded bg-zinc-700" />
        <div className="h-1.5 w-1/2 rounded bg-zinc-300" />
        <div className="h-1.5 w-full rounded bg-zinc-100" />
        <div className="h-1.5 w-4/5 rounded bg-zinc-100" />
      </div>
    </div>
  );
}

function ModernPreview() {
  return (
    <div className="aspect-3/4 overflow-hidden rounded-md bg-white shadow ring-1 ring-zinc-200">
      <div className="flex h-full">
        <div className="w-1/3 bg-indigo-600/95 p-3">
          <div className="h-8 w-8 rounded-full bg-white/30" />
          <div className="mt-3 h-1.5 w-full rounded bg-white/40" />
          <div className="mt-1 h-1.5 w-3/4 rounded bg-white/30" />
          <div className="mt-4 h-1.5 w-1/2 rounded bg-white/60" />
          <div className="mt-1 h-1.5 w-2/3 rounded bg-white/30" />
        </div>
        <div className="flex-1 p-3">
          <div className="h-2.5 w-24 rounded bg-zinc-900" />
          <div className="mt-1 h-1.5 w-20 rounded bg-zinc-300" />
          <div className="mt-3 h-2 w-16 rounded bg-indigo-600" />
          <div className="mt-1 space-y-1">
            <div className="h-1.5 w-full rounded bg-zinc-100" />
            <div className="h-1.5 w-11/12 rounded bg-zinc-100" />
            <div className="h-1.5 w-4/5 rounded bg-zinc-100" />
          </div>
          <div className="mt-3 h-2 w-16 rounded bg-indigo-600" />
          <div className="mt-1 space-y-1">
            <div className="h-1.5 w-full rounded bg-zinc-100" />
            <div className="h-1.5 w-3/4 rounded bg-zinc-100" />
          </div>
        </div>
      </div>
    </div>
  );
}

function MinimalPreview() {
  return (
    <div className="aspect-3/4 rounded-md bg-white p-5 shadow ring-1 ring-zinc-200">
      <div className="h-3 w-28 rounded bg-zinc-900" />
      <div className="mt-1.5 h-1.5 w-20 rounded bg-zinc-400" />
      <div className="my-3 h-px w-full bg-zinc-200" />
      <div className="space-y-2">
        <div className="h-1.5 w-12 rounded bg-emerald-600" />
        <div className="h-1.5 w-full rounded bg-zinc-100" />
        <div className="h-1.5 w-5/6 rounded bg-zinc-100" />
        <div className="mt-2 h-1.5 w-16 rounded bg-emerald-600" />
        <div className="h-1.5 w-2/3 rounded bg-zinc-200" />
        <div className="h-1.5 w-3/4 rounded bg-zinc-100" />
        <div className="h-1.5 w-1/2 rounded bg-zinc-100" />
      </div>
    </div>
  );
}

function ExecutivePreview() {
  return (
    <div className="aspect-3/4 overflow-hidden rounded-md bg-white shadow ring-1 ring-zinc-200">
      <div className="bg-rose-600 px-4 py-4">
        <div className="h-3 w-32 rounded bg-white/90" />
        <div className="mt-2 h-2 w-24 rounded bg-white/50" />
      </div>
      <div className="space-y-2 p-4">
        <div className="h-2 w-20 rounded bg-rose-600/90" />
        <div className="rounded-md border border-zinc-100 bg-zinc-50 p-2">
          <div className="h-1.5 w-full rounded bg-zinc-200" />
          <div className="mt-1 h-1.5 w-11/12 rounded bg-zinc-100" />
        </div>
        <div className="rounded-md border border-zinc-100 bg-zinc-50 p-2">
          <div className="h-1.5 w-4/5 rounded bg-zinc-200" />
        </div>
      </div>
    </div>
  );
}

function StudioPreview() {
  return (
    <div className="aspect-3/4 rounded-md bg-white p-4 shadow ring-1 ring-zinc-200">
      <div className="h-1 w-full bg-zinc-900" />
      <div className="mt-4 h-3 w-36 rounded bg-zinc-900" />
      <div className="mt-2 h-2 w-24 rounded bg-zinc-300" />
      <div className="mt-5 flex gap-2">
        <div className="w-1 shrink-0 bg-zinc-900" />
        <div className="flex-1 space-y-2 pt-0.5">
          <div className="h-1.5 w-16 rounded bg-zinc-400" />
          <div className="h-1.5 w-full rounded bg-zinc-100" />
          <div className="h-1.5 w-5/6 rounded bg-zinc-100" />
          <div className="mt-3 h-1.5 w-16 rounded bg-zinc-400" />
          <div className="h-1.5 w-full rounded bg-zinc-100" />
        </div>
      </div>
    </div>
  );
}

function AuraPreview() {
  return (
    <div className="relative aspect-3/4 overflow-hidden rounded-md bg-white shadow ring-1 ring-zinc-200">
      <div className="absolute inset-0 bg-linear-to-br from-violet-200/90 via-fuchsia-100/40 to-transparent" />
      <div className="relative p-4">
        <div className="h-3 w-32 rounded bg-zinc-900" />
        <div className="mt-2 h-5 w-28 rounded-full bg-violet-600" />
        <div className="mt-4 flex flex-wrap gap-1">
          <div className="h-5 w-14 rounded-full border border-violet-300 bg-white/90" />
          <div className="h-5 w-16 rounded-full border border-violet-300 bg-white/90" />
          <div className="h-5 w-12 rounded-full border border-violet-300 bg-white/90" />
        </div>
        <div className="mt-4 space-y-2 rounded-xl border border-zinc-100 bg-white/90 p-2 shadow-sm">
          <div className="h-2 w-24 rounded bg-zinc-800" />
          <div className="h-1.5 w-full rounded bg-zinc-100" />
          <div className="h-1.5 w-5/6 rounded bg-zinc-100" />
        </div>
      </div>
    </div>
  );
}
