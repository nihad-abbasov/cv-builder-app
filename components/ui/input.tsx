"use client";

import * as React from "react";

import { cn } from "@/utils/cn";

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type ?? "text"}
        className={cn(
          "h-9 w-full rounded-md border border-zinc-200 bg-white px-3 text-sm",
          "placeholder:text-zinc-400 text-zinc-900",
          "focus:outline-none focus:ring-2 focus:ring-zinc-900/15 focus:border-zinc-400",
          "disabled:opacity-50",
          className
        )}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, rows, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        rows={rows ?? 4}
        className={cn(
          "w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm leading-6",
          "placeholder:text-zinc-400 text-zinc-900 resize-y",
          "focus:outline-none focus:ring-2 focus:ring-zinc-900/15 focus:border-zinc-400",
          className
        )}
        {...props}
      />
    );
  }
);
Textarea.displayName = "Textarea";

export type LabelProps = React.LabelHTMLAttributes<HTMLLabelElement>;

export const Label = React.forwardRef<HTMLLabelElement, LabelProps>(
  ({ className, ...props }, ref) => {
    return (
      <label
        ref={ref}
        className={cn(
          "text-xs font-medium text-zinc-700",
          className
        )}
        {...props}
      />
    );
  }
);
Label.displayName = "Label";

export type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement>;

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <select
        ref={ref}
        className={cn(
          "h-9 w-full rounded-md border border-zinc-200 bg-white px-2.5 text-sm text-zinc-900",
          "focus:outline-none focus:ring-2 focus:ring-zinc-900/15 focus:border-zinc-400",
          className
        )}
        {...props}
      >
        {children}
      </select>
    );
  }
);
Select.displayName = "Select";
