"use client";

import * as React from "react";
import Link from "next/link";
import {
  ChevronDown,
  FileText,
  FolderOpen,
  Palette,
  RotateCcw,
  Save,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { hasSavedCV } from "@/utils/local-storage";
import { useCVStore } from "@/store/cv-store";
import { cn } from "@/utils/cn";

import { DownloadButton } from "./DownloadButton";
import { CustomizationPanel } from "./CustomizationPanel";
import { TemplateSelector } from "./TemplateSelector";

type View = "editor" | "preview";

interface BuilderTopbarProps {
  view: View;
  onChangeView: (view: View) => void;
}

export function BuilderTopbar({ view, onChangeView }: BuilderTopbarProps) {
  const saveToStorage = useCVStore((s) => s.saveToStorage);
  const loadFromStorage = useCVStore((s) => s.loadFromStorage);
  const reset = useCVStore((s) => s.reset);

  const [confirmReset, setConfirmReset] = React.useState(false);
  const [openMenu, setOpenMenu] = React.useState<"template" | "customize" | null>(
    null
  );

  const handleSave = () => {
    saveToStorage();
    toast.success("Saved to your browser");
  };

  const handleLoad = () => {
    if (!hasSavedCV()) {
      toast.info("No saved CV found yet.");
      return;
    }
    const loaded = loadFromStorage();
    if (loaded) toast.success("Loaded saved CV");
  };

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/90 backdrop-blur">
        <div className="flex h-14 items-center justify-between gap-3 px-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-zinc-900"
              aria-label="Back to home"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-white">
                <FileText className="h-4 w-4" />
              </span>
              <span className="hidden text-sm font-semibold sm:inline">
                CV Builder
              </span>
            </Link>
            <div className="hidden h-6 w-px bg-zinc-200 sm:block" />
            <div className="flex items-center gap-1 rounded-md bg-zinc-100 p-0.5 md:hidden">
              <SegmentedBtn
                active={view === "editor"}
                onClick={() => onChangeView("editor")}
                label="Editor"
              />
              <SegmentedBtn
                active={view === "preview"}
                onClick={() => onChangeView("preview")}
                label="Preview"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <DropdownButton
              label="Template"
              icon={<ChevronDown className="h-3.5 w-3.5" />}
              open={openMenu === "template"}
              onToggle={() =>
                setOpenMenu((v) => (v === "template" ? null : "template"))
              }
            >
              <div className="w-[min(80vw,28rem)] p-4">
                <TemplateSelector />
              </div>
            </DropdownButton>
            <DropdownButton
              label="Customize"
              icon={<Palette className="h-3.5 w-3.5" />}
              open={openMenu === "customize"}
              onToggle={() =>
                setOpenMenu((v) => (v === "customize" ? null : "customize"))
              }
            >
              <div className="w-[min(85vw,22rem)] p-4">
                <CustomizationPanel />
              </div>
            </DropdownButton>

            <div className="hidden items-center gap-2 sm:flex">
              <Button variant="secondary" size="md" onClick={handleLoad}>
                <FolderOpen className="h-4 w-4" />
                Load
              </Button>
              <Button variant="secondary" size="md" onClick={handleSave}>
                <Save className="h-4 w-4" />
                Save
              </Button>
              <Button
                variant="secondary"
                size="md"
                onClick={() => setConfirmReset(true)}
              >
                <RotateCcw className="h-4 w-4" />
                Reset
              </Button>
            </div>
            <DownloadButton />
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-zinc-100 px-4 py-2 sm:hidden">
          <Button size="sm" variant="secondary" onClick={handleLoad}>
            <FolderOpen className="h-3.5 w-3.5" />
            Load
          </Button>
          <Button size="sm" variant="secondary" onClick={handleSave}>
            <Save className="h-3.5 w-3.5" />
            Save
          </Button>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => setConfirmReset(true)}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </Button>
        </div>
      </header>

      <ConfirmDialog
        open={confirmReset}
        title="Reset CV?"
        description="This will clear all CV data and remove the saved copy in your browser. This cannot be undone."
        confirmLabel="Reset everything"
        destructive
        onCancel={() => setConfirmReset(false)}
        onConfirm={() => {
          reset();
          setConfirmReset(false);
          toast.success("CV reset");
        }}
      />
    </>
  );
}

function SegmentedBtn({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded px-3 py-1 text-xs font-medium transition",
        active ? "bg-white text-zinc-900 shadow-sm" : "text-zinc-600 hover:text-zinc-900"
      )}
    >
      {label}
    </button>
  );
}

interface DropdownButtonProps {
  label: string;
  icon: React.ReactNode;
  open: boolean;
  onToggle: () => void;
  children: React.ReactNode;
}

function DropdownButton({
  label,
  icon,
  open,
  onToggle,
  children,
}: DropdownButtonProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!open) return;
    const handler = (event: MouseEvent) => {
      if (!ref.current) return;
      if (!ref.current.contains(event.target as Node)) onToggle();
    };
    const escHandler = (event: KeyboardEvent) => {
      if (event.key === "Escape") onToggle();
    };
    window.addEventListener("mousedown", handler);
    window.addEventListener("keydown", escHandler);
    return () => {
      window.removeEventListener("mousedown", handler);
      window.removeEventListener("keydown", escHandler);
    };
  }, [open, onToggle]);

  return (
    <div className="relative" ref={ref}>
      <Button
        variant="secondary"
        size="md"
        onClick={onToggle}
        aria-expanded={open}
      >
        {label}
        {icon}
      </Button>
      {open ? (
        <div className="absolute right-0 z-40 mt-2 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xl">
          {children}
        </div>
      ) : null}
    </div>
  );
}
