"use client";

import { LayoutList, Plus, Trash2, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { SortableItem } from "@/components/dnd/SortableItem";
import { SortableList } from "@/components/dnd/SortableSection";
import { useCVStore } from "@/store/cv-store";

import { Field, SectionCard } from "./SectionCard";

export function CustomSectionsForm() {
  const sections = useCVStore((s) => s.data.customSections);
  const addCustomSection = useCVStore((s) => s.addCustomSection);
  const updateCustomSection = useCVStore((s) => s.updateCustomSection);
  const removeCustomSection = useCVStore((s) => s.removeCustomSection);
  const reorderCustomSections = useCVStore((s) => s.reorderCustomSections);
  const addCustomSectionItem = useCVStore((s) => s.addCustomSectionItem);
  const updateCustomSectionItem = useCVStore((s) => s.updateCustomSectionItem);
  const removeCustomSectionItem = useCVStore((s) => s.removeCustomSectionItem);

  return (
    <SectionCard
      title="Custom Sections"
      icon={<LayoutList className="h-4 w-4" />}
    >
      {sections.length === 0 ? (
        <EmptyState text="Add custom sections like Awards, Volunteering, Hobbies..." />
      ) : (
        <SortableList
          items={sections}
          onReorder={reorderCustomSections}
          className="space-y-3"
        >
          {(section) => (
            <SortableItem key={section.id} id={section.id}>
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <Field label="Section title" className="flex-1">
                    <Input
                      value={section.title}
                      onChange={(e) =>
                        updateCustomSection(section.id, { title: e.target.value })
                      }
                      placeholder="Awards"
                    />
                  </Field>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => removeCustomSection(section.id)}
                    aria-label="Remove section"
                  >
                    <Trash2 className="h-4 w-4 text-zinc-500" />
                  </Button>
                </div>

                <div className="space-y-2">
                  {section.items.map((item) => (
                    <div
                      key={item.id}
                      className="space-y-2 rounded-md border border-zinc-200 bg-zinc-50/40 p-2"
                    >
                      <div className="flex items-center gap-2">
                        <Input
                          value={item.title}
                          onChange={(e) =>
                            updateCustomSectionItem(section.id, item.id, {
                              title: e.target.value,
                            })
                          }
                          placeholder="Item title (optional)"
                        />
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() =>
                            removeCustomSectionItem(section.id, item.id)
                          }
                          aria-label="Remove item"
                        >
                          <X className="h-4 w-4 text-zinc-500" />
                        </Button>
                      </div>
                      <Textarea
                        value={item.content}
                        rows={2}
                        onChange={(e) =>
                          updateCustomSectionItem(section.id, item.id, {
                            content: e.target.value,
                          })
                        }
                        placeholder="Item content"
                      />
                    </div>
                  ))}
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => addCustomSectionItem(section.id)}
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Add item
                  </Button>
                </div>
              </div>
            </SortableItem>
          )}
        </SortableList>
      )}

      <div className="mt-3">
        <Button variant="secondary" onClick={addCustomSection}>
          <Plus className="h-4 w-4" />
          Add custom section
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
