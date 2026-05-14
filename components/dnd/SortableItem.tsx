"use client";

import * as React from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";

import { cn } from "@/utils/cn";

interface SortableItemProps {
  id: string;
  children: React.ReactNode | ((props: { isDragging: boolean }) => React.ReactNode);
  className?: string;
  handleClassName?: string;
  handleLabel?: string;
  /**
   * When true, the item is wrapped in a card with a built-in drag handle.
   * When false, render-props receive sortable bindings via context.
   */
  withDefaultUI?: boolean;
}

export function SortableItem({
  id,
  children,
  className,
  handleClassName,
  handleLabel = "Drag to reorder",
  withDefaultUI = true,
}: SortableItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    setActivatorNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 50 : undefined,
  };

  if (!withDefaultUI) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className={cn(isDragging && "opacity-90", className)}
      >
        {typeof children === "function"
          ? children({ isDragging })
          : children}
      </div>
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "relative rounded-lg border border-zinc-200 bg-white shadow-sm",
        isDragging && "ring-2 ring-zinc-300",
        className
      )}
    >
      <button
        type="button"
        ref={setActivatorNodeRef}
        aria-label={handleLabel}
        className={cn(
          "absolute left-2 top-3 inline-flex h-7 w-7 cursor-grab items-center justify-center rounded-md text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 active:cursor-grabbing",
          handleClassName
        )}
        {...attributes}
        {...listeners}
      >
        <GripVertical className="h-4 w-4" aria-hidden />
      </button>
      <div className="pl-10 pr-3 py-3">
        {typeof children === "function"
          ? children({ isDragging })
          : children}
      </div>
    </div>
  );
}
