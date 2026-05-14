"use client";

import { Languages, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/input";
import { SortableItem } from "@/components/dnd/SortableItem";
import { SortableList } from "@/components/dnd/SortableSection";
import { useCVStore } from "@/store/cv-store";
import type { LanguageProficiency } from "@/types/cv";

import { SectionCard } from "./SectionCard";

const PROFICIENCIES: LanguageProficiency[] = [
  "Elementary",
  "Limited Working",
  "Professional",
  "Full Professional",
  "Native",
];

export function LanguagesForm() {
  const items = useCVStore((s) => s.data.languages);
  const addLanguage = useCVStore((s) => s.addLanguage);
  const updateLanguage = useCVStore((s) => s.updateLanguage);
  const removeLanguage = useCVStore((s) => s.removeLanguage);
  const reorderLanguages = useCVStore((s) => s.reorderLanguages);

  return (
    <SectionCard title="Languages" icon={<Languages className="h-4 w-4" />}>
      {items.length === 0 ? (
        <EmptyState text="Tell us which languages you speak." />
      ) : (
        <SortableList
          items={items}
          onReorder={reorderLanguages}
          className="space-y-2"
        >
          {(item) => (
            <SortableItem key={item.id} id={item.id}>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1.4fr_1.2fr_auto] sm:items-center">
                <Input
                  value={item.name}
                  onChange={(e) =>
                    updateLanguage(item.id, { name: e.target.value })
                  }
                  placeholder="Language (e.g. English)"
                  aria-label="Language name"
                />
                <Select
                  value={item.proficiency}
                  onChange={(e) =>
                    updateLanguage(item.id, {
                      proficiency: e.target.value as LanguageProficiency,
                    })
                  }
                  aria-label="Proficiency"
                >
                  {PROFICIENCIES.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </Select>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => removeLanguage(item.id)}
                  aria-label="Remove language"
                >
                  <Trash2 className="h-4 w-4 text-zinc-500" />
                </Button>
              </div>
            </SortableItem>
          )}
        </SortableList>
      )}

      <div className="mt-3">
        <Button variant="secondary" onClick={addLanguage}>
          <Plus className="h-4 w-4" />
          Add language
        </Button>
      </div>
    </SectionCard>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="rounded-md border border-dashed border-zinc-200 bg-zinc-50/40 px-4 py-6 text-center text-sm text-zinc-500">
      {text}
    </div>
  );
}
