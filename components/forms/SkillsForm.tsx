"use client";

import { Plus, Trash2, Wrench } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/input";
import { SortableItem } from "@/components/dnd/SortableItem";
import { SortableList } from "@/components/dnd/SortableSection";
import { useCVStore } from "@/store/cv-store";
import type { SkillLevel } from "@/types/cv";

import { SectionCard } from "./SectionCard";

const LEVELS: SkillLevel[] = ["Beginner", "Intermediate", "Advanced", "Expert"];

export function SkillsForm() {
  const skills = useCVStore((s) => s.data.skills);
  const addSkill = useCVStore((s) => s.addSkill);
  const updateSkill = useCVStore((s) => s.updateSkill);
  const removeSkill = useCVStore((s) => s.removeSkill);
  const reorderSkills = useCVStore((s) => s.reorderSkills);

  return (
    <SectionCard title="Skills" icon={<Wrench className="h-4 w-4" />}>
      {skills.length === 0 ? (
        <EmptyState text="Add the tools and technologies you know best." />
      ) : (
        <SortableList
          items={skills}
          onReorder={reorderSkills}
          className="space-y-2"
        >
          {(item) => (
            <SortableItem key={item.id} id={item.id}>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1.4fr_1fr_1fr_auto] sm:items-center">
                <Input
                  value={item.name}
                  onChange={(e) =>
                    updateSkill(item.id, { name: e.target.value })
                  }
                  placeholder="Skill (e.g. TypeScript)"
                  aria-label="Skill name"
                />
                <Input
                  value={item.group ?? ""}
                  onChange={(e) =>
                    updateSkill(item.id, { group: e.target.value })
                  }
                  placeholder="Group (optional)"
                  aria-label="Skill group"
                />
                <Select
                  value={item.level ?? ""}
                  onChange={(e) =>
                    updateSkill(item.id, {
                      level: (e.target.value || undefined) as
                        | SkillLevel
                        | undefined,
                    })
                  }
                  aria-label="Skill level"
                >
                  <option value="">No level</option>
                  {LEVELS.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </Select>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => removeSkill(item.id)}
                  aria-label="Remove skill"
                >
                  <Trash2 className="h-4 w-4 text-zinc-500" />
                </Button>
              </div>
            </SortableItem>
          )}
        </SortableList>
      )}

      <div className="mt-3">
        <Button variant="secondary" onClick={addSkill}>
          <Plus className="h-4 w-4" />
          Add skill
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
