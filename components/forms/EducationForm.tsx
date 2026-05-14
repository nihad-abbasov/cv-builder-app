"use client";

import { GraduationCap, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { SortableItem } from "@/components/dnd/SortableItem";
import { SortableList } from "@/components/dnd/SortableSection";
import { useCVStore } from "@/store/cv-store";

import { Field, FieldGrid, SectionCard } from "./SectionCard";

export function EducationForm() {
  const education = useCVStore((s) => s.data.education);
  const addEducation = useCVStore((s) => s.addEducation);
  const updateEducation = useCVStore((s) => s.updateEducation);
  const removeEducation = useCVStore((s) => s.removeEducation);
  const reorderEducation = useCVStore((s) => s.reorderEducation);

  return (
    <SectionCard
      title="Education"
      icon={<GraduationCap className="h-4 w-4" />}
    >
      {education.length === 0 ? (
        <EmptyState text="Add a school, bootcamp, or course." />
      ) : (
        <SortableList
          items={education}
          onReorder={reorderEducation}
          className="space-y-3"
        >
          {(item) => (
            <SortableItem key={item.id} id={item.id}>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-zinc-700">
                    {item.school || "New education"}
                  </p>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => removeEducation(item.id)}
                    aria-label="Remove education"
                  >
                    <Trash2 className="h-4 w-4 text-zinc-500" />
                  </Button>
                </div>
                <FieldGrid>
                  <Field label="School / University">
                    <Input
                      value={item.school}
                      onChange={(e) =>
                        updateEducation(item.id, { school: e.target.value })
                      }
                      placeholder="UC Berkeley"
                    />
                  </Field>
                  <Field label="Degree">
                    <Input
                      value={item.degree}
                      onChange={(e) =>
                        updateEducation(item.id, { degree: e.target.value })
                      }
                      placeholder="B.S."
                    />
                  </Field>
                  <Field label="Field of study">
                    <Input
                      value={item.field}
                      onChange={(e) =>
                        updateEducation(item.id, { field: e.target.value })
                      }
                      placeholder="Computer Science"
                    />
                  </Field>
                  <Field label="Location">
                    <Input
                      value={item.location}
                      onChange={(e) =>
                        updateEducation(item.id, { location: e.target.value })
                      }
                      placeholder="Berkeley, CA"
                    />
                  </Field>
                  <Field label="Start date">
                    <Input
                      type="month"
                      value={item.startDate}
                      onChange={(e) =>
                        updateEducation(item.id, { startDate: e.target.value })
                      }
                    />
                  </Field>
                  <Field label="End date">
                    <Input
                      type="month"
                      value={item.endDate}
                      onChange={(e) =>
                        updateEducation(item.id, { endDate: e.target.value })
                      }
                    />
                  </Field>
                </FieldGrid>
                <Field label="Description">
                  <Textarea
                    value={item.description}
                    rows={2}
                    onChange={(e) =>
                      updateEducation(item.id, { description: e.target.value })
                    }
                    placeholder="GPA, honors, focus, relevant coursework..."
                  />
                </Field>
              </div>
            </SortableItem>
          )}
        </SortableList>
      )}

      <div className="mt-3">
        <Button variant="secondary" onClick={addEducation}>
          <Plus className="h-4 w-4" />
          Add education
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
