import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-zinc-50 via-white to-white" />
      <div
        className="pointer-events-none absolute inset-x-0 -top-40 -z-10 transform-gpu blur-3xl"
        aria-hidden
      >
        <div
          className="relative left-1/2 -translate-x-1/2 aspect-1155/678 w-7xl bg-linear-to-tr from-indigo-300 via-sky-200 to-violet-200 opacity-30"
          style={{
            clipPath:
              "polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)",
          }}
        />
      </div>

      <div className="mx-auto max-w-6xl px-6 pt-20 pb-24 sm:pt-28 lg:pt-32">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-700 shadow-sm backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-indigo-500" />
            Free · No sign up · Saves locally
          </span>
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
            Build a professional CV in minutes
          </h1>
          <p className="mt-5 text-lg leading-7 text-zinc-600 sm:text-xl">
            Create, customize, save, and download a polished CV — entirely in
            your browser. No accounts, no databases, no fuss. Your data never
            leaves your device.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/builder"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-zinc-900 px-6 text-sm font-medium text-white shadow-sm transition-colors hover:bg-zinc-800"
            >
              Build CV
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="#templates"
              className="inline-flex h-12 items-center justify-center rounded-lg border border-zinc-200 bg-white px-6 text-sm font-medium text-zinc-800 shadow-sm transition-colors hover:bg-zinc-50"
            >
              View Templates
            </Link>
          </div>
          <p className="mt-4 text-xs text-zinc-500">
            Works offline once loaded · Exports to clean A4 PDF
          </p>
        </div>

        <HeroPreview />
      </div>
    </section>
  );
}

function HeroPreview() {
  return (
    <div className="relative mx-auto mt-16 max-w-5xl">
      <div className="rounded-2xl border border-zinc-200 bg-white/80 p-3 shadow-xl shadow-zinc-900/5 backdrop-blur">
        <div className="rounded-xl bg-linear-to-br from-zinc-50 to-white p-4 sm:p-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.4fr]">
            <div className="space-y-3 rounded-lg border border-zinc-200 bg-white p-5 shadow-sm">
              <div className="h-3 w-24 rounded-full bg-zinc-200" />
              <div className="h-2 w-full rounded-full bg-zinc-100" />
              <div className="h-2 w-3/4 rounded-full bg-zinc-100" />
              <div className="mt-4 h-3 w-20 rounded-full bg-zinc-200" />
              <div className="h-2 w-full rounded-full bg-zinc-100" />
              <div className="h-2 w-5/6 rounded-full bg-zinc-100" />
              <div className="h-2 w-2/3 rounded-full bg-zinc-100" />
              <div className="mt-4 h-3 w-20 rounded-full bg-zinc-200" />
              <div className="grid grid-cols-3 gap-2">
                <div className="h-6 rounded-md bg-zinc-100" />
                <div className="h-6 rounded-md bg-zinc-100" />
                <div className="h-6 rounded-md bg-zinc-100" />
              </div>
            </div>

            <div className="rounded-lg bg-white p-8 shadow-md ring-1 ring-zinc-200">
              <div className="border-b border-zinc-200 pb-4">
                <div className="h-5 w-48 rounded bg-zinc-900" />
                <div className="mt-2 h-3 w-64 rounded bg-zinc-300" />
                <div className="mt-3 flex gap-3">
                  <div className="h-2 w-24 rounded bg-zinc-200" />
                  <div className="h-2 w-20 rounded bg-zinc-200" />
                  <div className="h-2 w-28 rounded bg-zinc-200" />
                </div>
              </div>
              <div className="mt-5 space-y-3">
                <div className="h-3 w-28 rounded bg-indigo-500" />
                <div className="space-y-1.5">
                  <div className="h-2 w-full rounded bg-zinc-100" />
                  <div className="h-2 w-11/12 rounded bg-zinc-100" />
                  <div className="h-2 w-4/5 rounded bg-zinc-100" />
                </div>
                <div className="h-3 w-32 rounded bg-indigo-500" />
                <div className="space-y-1.5">
                  <div className="h-2.5 w-1/2 rounded bg-zinc-300" />
                  <div className="h-2 w-3/4 rounded bg-zinc-100" />
                  <div className="h-2 w-2/3 rounded bg-zinc-100" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
