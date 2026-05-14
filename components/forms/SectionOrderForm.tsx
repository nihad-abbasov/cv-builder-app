"use client";

import { GripVertical, LayoutList } from "lucide-react";

import { SortableItem } from "@/components/dnd/SortableItem";
import { SortableList } from "@/components/dnd/SortableSection";
import { useCVStore } from "@/store/cv-store";
import type { SectionId } from "@/types/cv";

import { SectionCard } from "./SectionCard";

const SECTION_LABELS: Record<string, string> = {
  summary: "Summary",
  experience: "Experience",
  education: "Education",
  skills: "Skills",
  projects: "Projects",
  certifications: "Certifications",
  languages: "Languages",
};

export function SectionOrderForm() {
  const sectionOrder = useCVStore((s) => s.data.sectionOrder);
  const customSections = useCVStore((s) => s.data.customSections);
  const setSectionOrder = useCVStore((s) => s.setSectionOrder);

  const items = sectionOrder.map((sid) => ({ id: sid }));

  const getLabel = (sid: SectionId): string => {
    if (sid.startsWith("custom-")) {
      const customId = sid.slice("custom-".length);
      const section = customSections.find((s) => s.id === customId);
      return section?.title || "Custom section";
    }
    return SECTION_LABELS[sid] ?? sid;
  };

  return (
    <SectionCard
      title="Section Order"
      description="Drag to reorder how sections appear on your CV."
      icon={<LayoutList className="h-4 w-4" />}
      defaultOpen={false}
    >
      <SortableList
        items={items}
        onReorder={(orderedIds) =>
          setSectionOrder(orderedIds as SectionId[])
        }
        className="space-y-1.5"
      >
        {(item) => (
          <SortableItem
            key={item.id}
            id={item.id}
            withDefaultUI={false}
          >
            {({ isDragging }) => (
              <SortableSectionRow
                id={item.id}
                label={getLabel(item.id as SectionId)}
                isDragging={isDragging}
              />
            )}
          </SortableItem>
        )}
      </SortableList>
    </SectionCard>
  );
}

import { useSortable } from "@dnd-kit/sortable";
import { cn } from "@/utils/cn";

function SortableSectionRow({
  id,
  label,
  isDragging,
}: {
  id: string;
  label: string;
  isDragging: boolean;
}) {
  const { attributes, listeners, setActivatorNodeRef } = useSortable({ id });
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-2 py-2",
        isDragging && "ring-2 ring-zinc-300 shadow"
      )}
    >
      <button
        ref={setActivatorNodeRef}
        type="button"
        aria-label="Drag to reorder"
        className="inline-flex h-7 w-7 cursor-grab items-center justify-center rounded-md text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600 active:cursor-grabbing"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="h-4 w-4" aria-hidden />
      </button>
      <span className="text-sm font-medium text-zinc-800">{label}</span>
    </div>
  );
}
