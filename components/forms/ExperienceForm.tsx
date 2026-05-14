"use client";

import * as React from "react";
import { Briefcase, Plus, Trash2, Plus as PlusIcon, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input, Label, Textarea } from "@/components/ui/input";
import { SortableItem } from "@/components/dnd/SortableItem";
import { SortableList } from "@/components/dnd/SortableSection";
import { useCVStore } from "@/store/cv-store";

import { Field, FieldGrid, SectionCard } from "./SectionCard";

export function ExperienceForm() {
  const experience = useCVStore((s) => s.data.experience);
  const addExperience = useCVStore((s) => s.addExperience);
  const updateExperience = useCVStore((s) => s.updateExperience);
  const removeExperience = useCVStore((s) => s.removeExperience);
  const reorderExperience = useCVStore((s) => s.reorderExperience);

  return (
    <SectionCard
      title="Work Experience"
      icon={<Briefcase className="h-4 w-4" />}
    >
      {experience.length === 0 ? (
        <EmptyState text="Add your first role to get started." />
      ) : (
        <SortableList
          items={experience}
          onReorder={reorderExperience}
          className="space-y-3"
        >
          {(item) => (
            <SortableItem key={item.id} id={item.id}>
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium text-zinc-700">
                    {item.position || item.company || "New role"}
                  </p>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => removeExperience(item.id)}
                    aria-label="Remove experience"
                  >
                    <Trash2 className="h-4 w-4 text-zinc-500" />
                  </Button>
                </div>
                <FieldGrid>
                  <Field label="Company">
                    <Input
                      value={item.company}
                      onChange={(e) =>
                        updateExperience(item.id, { company: e.target.value })
                      }
                      placeholder="Acme Corp"
                    />
                  </Field>
                  <Field label="Position">
                    <Input
                      value={item.position}
                      onChange={(e) =>
                        updateExperience(item.id, { position: e.target.value })
                      }
                      placeholder="Senior Frontend Engineer"
                    />
                  </Field>
                  <Field label="Location">
                    <Input
                      value={item.location}
                      onChange={(e) =>
                        updateExperience(item.id, { location: e.target.value })
                      }
                      placeholder="Remote, USA"
                    />
                  </Field>
                  <Field label="Start date">
                    <Input
                      type="month"
                      value={item.startDate}
                      onChange={(e) =>
                        updateExperience(item.id, { startDate: e.target.value })
                      }
                    />
                  </Field>
                  <Field label="End date">
                    <Input
                      type="month"
                      value={item.endDate}
                      onChange={(e) =>
                        updateExperience(item.id, { endDate: e.target.value })
                      }
                      disabled={item.current}
                    />
                  </Field>
                  <div className="flex items-end">
                    <label className="inline-flex items-center gap-2 text-sm text-zinc-700">
                      <input
                        type="checkbox"
                        className="h-4 w-4 rounded border-zinc-300"
                        checked={item.current}
                        onChange={(e) =>
                          updateExperience(item.id, {
                            current: e.target.checked,
                            endDate: e.target.checked ? "" : item.endDate,
                          })
                        }
                      />
                      I currently work here
                    </label>
                  </div>
                </FieldGrid>

                <BulletList
                  bullets={item.description}
                  onChange={(next) =>
                    updateExperience(item.id, { description: next })
                  }
                />
              </div>
            </SortableItem>
          )}
        </SortableList>
      )}

      <div className="mt-3">
        <Button variant="secondary" onClick={addExperience}>
          <Plus className="h-4 w-4" />
          Add experience
        </Button>
      </div>
    </SectionCard>
  );
}

interface BulletListProps {
  bullets: string[];
  onChange: (next: string[]) => void;
}

function BulletList({ bullets, onChange }: BulletListProps) {
  const update = (index: number, value: string) => {
    const next = [...bullets];
    next[index] = value;
    onChange(next);
  };
  const remove = (index: number) => {
    const next = bullets.filter((_, i) => i !== index);
    onChange(next.length === 0 ? [""] : next);
  };
  const add = () => onChange([...bullets, ""]);

  return (
    <div className="space-y-2">
      <Label>Description (bullet points)</Label>
      <div className="space-y-2">
        {bullets.map((bullet, i) => (
          <div key={i} className="flex items-start gap-2">
            <Textarea
              value={bullet}
              rows={2}
              onChange={(e) => update(i, e.target.value)}
              placeholder="Describe an impact-driven achievement (use numbers!)"
            />
            <Button
              size="icon"
              variant="ghost"
              onClick={() => remove(i)}
              aria-label="Remove bullet"
            >
              <X className="h-4 w-4 text-zinc-500" />
            </Button>
          </div>
        ))}
      </div>
      <Button size="sm" variant="ghost" onClick={add}>
        <PlusIcon className="h-3.5 w-3.5" />
        Add bullet
      </Button>
    </div>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="rounded-md border border-dashed border-zinc-200 bg-zinc-50/40 px-4 py-6 text-center text-sm text-zinc-500">
      {text}
    </div>
  );
}
