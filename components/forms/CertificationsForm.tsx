"use client";

import { Award, Plus, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SortableItem } from "@/components/dnd/SortableItem";
import { SortableList } from "@/components/dnd/SortableSection";
import { useCVStore } from "@/store/cv-store";

import { Field, FieldGrid, SectionCard } from "./SectionCard";

export function CertificationsForm() {
  const items = useCVStore((s) => s.data.certifications);
  const addCertification = useCVStore((s) => s.addCertification);
  const updateCertification = useCVStore((s) => s.updateCertification);
  const removeCertification = useCVStore((s) => s.removeCertification);
  const reorderCertifications = useCVStore((s) => s.reorderCertifications);

  return (
    <SectionCard
      title="Certifications"
      icon={<Award className="h-4 w-4" />}
    >
      {items.length === 0 ? (
        <EmptyState text="Add courses and certifications that count." />
      ) : (
        <SortableList
          items={items}
          onReorder={reorderCertifications}
          className="space-y-3"
        >
          {(item) => (
            <SortableItem key={item.id} id={item.id}>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-zinc-700">
                    {item.name || "New certification"}
                  </p>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => removeCertification(item.id)}
                    aria-label="Remove certification"
                  >
                    <Trash2 className="h-4 w-4 text-zinc-500" />
                  </Button>
                </div>
                <FieldGrid>
                  <Field label="Name">
                    <Input
                      value={item.name}
                      onChange={(e) =>
                        updateCertification(item.id, { name: e.target.value })
                      }
                      placeholder="AWS Certified Developer"
                    />
                  </Field>
                  <Field label="Issuer">
                    <Input
                      value={item.issuer}
                      onChange={(e) =>
                        updateCertification(item.id, { issuer: e.target.value })
                      }
                      placeholder="Amazon Web Services"
                    />
                  </Field>
                  <Field label="Date">
                    <Input
                      type="month"
                      value={item.date}
                      onChange={(e) =>
                        updateCertification(item.id, { date: e.target.value })
                      }
                    />
                  </Field>
                  <Field label="Link">
                    <Input
                      value={item.link}
                      onChange={(e) =>
                        updateCertification(item.id, { link: e.target.value })
                      }
                      placeholder="credly.com/..."
                    />
                  </Field>
                </FieldGrid>
              </div>
            </SortableItem>
          )}
        </SortableList>
      )}

      <div className="mt-3">
        <Button variant="secondary" onClick={addCertification}>
          <Plus className="h-4 w-4" />
          Add certification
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
