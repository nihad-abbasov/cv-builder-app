"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/utils/cn";

interface SectionCardProps {
  title: string;
  description?: string;
  icon?: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

export function SectionCard({
  title,
  description,
  icon,
  defaultOpen = true,
  children,
}: SectionCardProps) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <section className="rounded-xl border border-zinc-200 bg-white shadow-sm">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          {icon ? (
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-zinc-900 text-white">
              {icon}
            </span>
          ) : null}
          <div>
            <h2 className="text-sm font-semibold text-zinc-900">{title}</h2>
            {description ? (
              <p className="text-xs text-zinc-500">{description}</p>
            ) : null}
          </div>
        </div>
        <ChevronDown
          className={cn(
            "h-4 w-4 text-zinc-400 transition-transform",
            open && "rotate-180"
          )}
        />
      </button>
      {open ? (
        <div className="border-t border-zinc-100 p-4">{children}</div>
      ) : null}
    </section>
  );
}

interface FieldGridProps {
  children: React.ReactNode;
  cols?: 1 | 2;
  className?: string;
}

export function FieldGrid({ children, cols = 2, className }: FieldGridProps) {
  return (
    <div
      className={cn(
        "grid gap-3",
        cols === 2 ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1",
        className
      )}
    >
      {children}
    </div>
  );
}

interface FieldProps {
  label: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}

export function Field({ label, htmlFor, hint, error, children, className }: FieldProps) {
  return (
    <div className={cn("space-y-1", className)}>
      <label
        htmlFor={htmlFor}
        className="text-xs font-medium text-zinc-700"
      >
        {label}
      </label>
      {children}
      {error ? (
        <p className="text-xs text-red-600">{error}</p>
      ) : hint ? (
        <p className="text-xs text-zinc-500">{hint}</p>
      ) : null}
    </div>
  );
}
