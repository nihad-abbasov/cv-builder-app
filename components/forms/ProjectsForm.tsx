"use client";

import { FolderGit2, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { SortableItem } from "@/components/dnd/SortableItem";
import { SortableList } from "@/components/dnd/SortableSection";
import { useCVStore } from "@/store/cv-store";

import { Field, FieldGrid, SectionCard } from "./SectionCard";

export function ProjectsForm() {
  const projects = useCVStore((s) => s.data.projects);
  const addProject = useCVStore((s) => s.addProject);
  const updateProject = useCVStore((s) => s.updateProject);
  const removeProject = useCVStore((s) => s.removeProject);
  const reorderProjects = useCVStore((s) => s.reorderProjects);

  return (
    <SectionCard
      title="Projects"
      icon={<FolderGit2 className="h-4 w-4" />}
    >
      {projects.length === 0 ? (
        <EmptyState text="Show off the things you've built." />
      ) : (
        <SortableList
          items={projects}
          onReorder={reorderProjects}
          className="space-y-3"
        >
          {(item) => (
            <SortableItem key={item.id} id={item.id}>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-zinc-700">
                    {item.name || "New project"}
                  </p>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => removeProject(item.id)}
                    aria-label="Remove project"
                  >
                    <Trash2 className="h-4 w-4 text-zinc-500" />
                  </Button>
                </div>
                <FieldGrid>
                  <Field label="Project name">
                    <Input
                      value={item.name}
                      onChange={(e) =>
                        updateProject(item.id, { name: e.target.value })
                      }
                      placeholder="OpenKanban"
                    />
                  </Field>
                  <Field label="Tech stack">
                    <Input
                      value={item.tech}
                      onChange={(e) =>
                        updateProject(item.id, { tech: e.target.value })
                      }
                      placeholder="Next.js, TypeScript, Prisma"
                    />
                  </Field>
                  <Field label="Live link">
                    <Input
                      value={item.link}
                      onChange={(e) =>
                        updateProject(item.id, { link: e.target.value })
                      }
                      placeholder="openkanban.app"
                    />
                  </Field>
                  <Field label="GitHub link">
                    <Input
                      value={item.github}
                      onChange={(e) =>
                        updateProject(item.id, { github: e.target.value })
                      }
                      placeholder="github.com/you/openkanban"
                    />
                  </Field>
                </FieldGrid>
                <Field label="Description">
                  <Textarea
                    value={item.description}
                    rows={2}
                    onChange={(e) =>
                      updateProject(item.id, { description: e.target.value })
                    }
                    placeholder="A one or two-sentence summary of impact."
                  />
                </Field>
              </div>
            </SortableItem>
          )}
        </SortableList>
      )}

      <div className="mt-3">
        <Button variant="secondary" onClick={addProject}>
          <Plus className="h-4 w-4" />
          Add project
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
