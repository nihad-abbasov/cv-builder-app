"use client";

import { Check } from "lucide-react";

import { useCVStore } from "@/store/cv-store";
import type { TemplateType } from "@/types/cv";
import { cn } from "@/utils/cn";

const templates: { id: TemplateType; name: string; description: string }[] = [
  { id: "classic", name: "Classic", description: "Polished, traditional layout." },
  { id: "modern", name: "Modern", description: "Sidebar layout with accent color." },
  { id: "minimal", name: "Minimal", description: "Clean and timeline-oriented." },
  {
    id: "executive",
    name: "Executive",
    description: "Bold header band and structured experience blocks.",
  },
  {
    id: "studio",
    name: "Studio",
    description: "Editorial Swiss style with monospace structure.",
  },
  {
    id: "aura",
    name: "Aura",
    description: "Soft gradient, cards, and skill pills.",
  },
];

export function TemplateSelector() {
  const template = useCVStore((s) => s.data.template);
  const setTemplate = useCVStore((s) => s.setTemplate);

  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
      {templates.map((t) => {
        const active = template === t.id;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => setTemplate(t.id)}
            className={cn(
              "group relative overflow-hidden rounded-lg border bg-white p-3 text-left transition",
              active
                ? "border-zinc-900 ring-1 ring-zinc-900"
                : "border-zinc-200 hover:border-zinc-300"
            )}
            aria-pressed={active}
          >
            <TemplateThumb id={t.id} />
            <div className="mt-2 flex items-center justify-between gap-2">
              <p className="text-sm font-semibold text-zinc-900">{t.name}</p>
              {active ? (
                <Check className="h-4 w-4 text-zinc-900" aria-hidden />
              ) : null}
            </div>
            <p className="text-xs text-zinc-500">{t.description}</p>
          </button>
        );
      })}
    </div>
  );
}

function TemplateThumb({ id }: { id: TemplateType }) {
  if (id === "modern") {
    return (
      <div className="flex h-20 overflow-hidden rounded bg-zinc-50 ring-1 ring-zinc-200">
        <div className="w-1/3 bg-indigo-600" />
        <div className="flex-1 p-2">
          <div className="h-1.5 w-12 rounded bg-zinc-700" />
          <div className="mt-1 h-1 w-10 rounded bg-zinc-300" />
          <div className="mt-2 h-1 w-full rounded bg-zinc-200" />
          <div className="mt-1 h-1 w-4/5 rounded bg-zinc-200" />
        </div>
      </div>
    );
  }
  if (id === "minimal") {
    return (
      <div className="h-20 rounded bg-zinc-50 p-2 ring-1 ring-zinc-200">
        <div className="h-1.5 w-14 rounded bg-zinc-800" />
        <div className="mt-1 h-1 w-10 rounded bg-zinc-300" />
        <div className="my-1.5 h-px w-full bg-emerald-500" />
        <div className="h-1 w-full rounded bg-zinc-200" />
        <div className="mt-1 h-1 w-4/5 rounded bg-zinc-200" />
        <div className="mt-1 h-1 w-3/5 rounded bg-zinc-200" />
      </div>
    );
  }
  if (id === "executive") {
    return (
      <div className="h-20 overflow-hidden rounded ring-1 ring-zinc-200">
        <div className="h-8 bg-rose-600 px-2 pt-1.5">
          <div className="h-1.5 w-14 rounded bg-white/90" />
          <div className="mt-1 h-1 w-10 rounded bg-white/50" />
        </div>
        <div className="space-y-1 bg-white p-2">
          <div className="h-1 w-10 rounded bg-rose-600/80" />
          <div className="rounded border border-zinc-100 bg-zinc-50 p-1">
            <div className="h-1 w-full rounded bg-zinc-200" />
            <div className="mt-0.5 h-1 w-3/4 rounded bg-zinc-200" />
          </div>
        </div>
      </div>
    );
  }
  if (id === "studio") {
    return (
      <div className="h-20 rounded bg-white p-2 ring-1 ring-zinc-200">
        <div className="h-1 w-full bg-zinc-900" />
        <div className="mt-2 h-1.5 w-16 rounded bg-zinc-900" />
        <div className="mt-1 h-1 w-12 rounded bg-zinc-300" />
        <div className="mt-2 flex gap-2">
          <div className="w-0.5 shrink-0 bg-zinc-900" />
          <div className="flex-1 space-y-0.5 pt-0.5">
            <div className="h-1 w-full rounded bg-zinc-200" />
            <div className="h-1 w-5/6 rounded bg-zinc-200" />
          </div>
        </div>
      </div>
    );
  }
  if (id === "aura") {
    return (
      <div className="relative h-20 overflow-hidden rounded bg-white ring-1 ring-zinc-200">
        <div className="absolute inset-0 bg-linear-to-br from-violet-200/80 to-transparent" />
        <div className="relative p-2">
          <div className="h-1.5 w-14 rounded bg-zinc-900" />
          <div className="mt-1 h-2 w-16 rounded-full bg-violet-600" />
          <div className="mt-2 flex flex-wrap gap-0.5">
            <div className="h-2.5 w-7 rounded-full border border-violet-300 bg-white" />
            <div className="h-2.5 w-9 rounded-full border border-violet-300 bg-white" />
            <div className="h-2.5 w-6 rounded-full border border-violet-300 bg-white" />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className="h-20 rounded bg-zinc-50 p-2 ring-1 ring-zinc-200">
      <div className="border-b border-zinc-300 pb-1 text-center">
        <div className="mx-auto h-1.5 w-12 rounded bg-zinc-800" />
        <div className="mx-auto mt-1 h-1 w-10 rounded bg-zinc-400" />
      </div>
      <div className="mt-1.5 space-y-1">
        <div className="h-1 w-8 rounded bg-zinc-700" />
        <div className="h-1 w-full rounded bg-zinc-200" />
        <div className="h-1 w-5/6 rounded bg-zinc-200" />
      </div>
    </div>
  );
}
