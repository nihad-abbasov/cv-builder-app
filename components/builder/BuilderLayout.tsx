"use client";

import * as React from "react";

import { useCVStore } from "@/store/cv-store";
import { useAutoSave } from "@/store/use-autosave";
import { cn } from "@/utils/cn";

import { BuilderSidebar } from "./BuilderSidebar";
import { BuilderTopbar } from "./BuilderTopbar";
import { CVPreview } from "./CVPreview";

export function BuilderLayout() {
  const hydrate = useCVStore((s) => s.hydrate);
  const hydrated = useCVStore((s) => s.hydrated);
  useAutoSave();

  const [view, setView] = React.useState<"editor" | "preview">("editor");

  React.useEffect(() => {
    hydrate();
  }, [hydrate]);

  if (!hydrated) {
    return (
      <div className="flex h-screen items-center justify-center text-sm text-zinc-500">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50">
      <BuilderTopbar view={view} onChangeView={setView} />

      <div className="flex-1">
        <div className="mx-auto flex w-full max-w-[1600px] gap-4 px-3 py-4 md:px-4">
          <aside
            className={cn(
              "builder-scroll flex-1 md:max-w-[520px] lg:max-w-[560px] md:overflow-y-auto md:sticky md:top-15 md:max-h-[calc(100vh-4rem)]",
              view === "editor" ? "block" : "hidden",
              "md:block",
            )}
          >
            <BuilderSidebar />
          </aside>
          <main
            className={cn(
              "builder-scroll min-w-0 flex-1 md:overflow-y-auto md:sticky md:top-15 md:max-h-[calc(100vh-4rem)]",
              view === "preview" ? "block" : "hidden",
              "md:block",
            )}
            aria-label="CV preview"
          >
            <div className="pb-12">
              <CVPreview />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
