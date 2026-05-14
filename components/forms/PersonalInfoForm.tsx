"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { User, Upload, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { useCVStore } from "@/store/cv-store";
import type { PersonalInfo } from "@/types/cv";
import { personalInfoSchema, type PersonalInfoSchema } from "@/utils/validation";

import { Field, FieldGrid, SectionCard } from "./SectionCard";

export function PersonalInfoForm() {
  const externalVersion = useCVStore((s) => s.externalVersion);
  return (
    <SectionCard
      title="Personal Information"
      icon={<User className="h-4 w-4" />}
    >
      <PersonalInfoFormInner key={externalVersion} />
    </SectionCard>
  );
}

function PersonalInfoFormInner() {
  const initialPersonal = useCVStore.getState().data.personal;
  const photo = useCVStore((s) => s.data.personal.photo);
  const setPersonal = useCVStore((s) => s.setPersonal);

  const {
    register,
    formState: { errors },
    watch,
  } = useForm<PersonalInfoSchema>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: initialPersonal,
    mode: "onChange",
  });

  React.useEffect(() => {
    const subscription = watch((value, info) => {
      if (!info.name) return;
      const next: Partial<PersonalInfo> = {
        [info.name]: value[info.name] ?? "",
      };
      setPersonal(next);
    });
    return () => subscription.unsubscribe();
  }, [watch, setPersonal]);

  const onPhotoChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPersonal({ photo: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const clearPhoto = () => setPersonal({ photo: "" });

  return (
    <>
      <div className="flex items-start gap-4">
        <PhotoUploader
          photo={photo}
          onChange={onPhotoChange}
          onClear={clearPhoto}
        />
        <div className="flex-1 space-y-3">
          <FieldGrid>
            <Field
              label="Full name"
              htmlFor="fullName"
              error={errors.fullName?.message}
            >
              <Input
                id="fullName"
                placeholder="Jane Doe"
                {...register("fullName")}
              />
            </Field>
            <Field
              label="Job title"
              htmlFor="jobTitle"
              error={errors.jobTitle?.message}
            >
              <Input
                id="jobTitle"
                placeholder="Senior Frontend Engineer"
                {...register("jobTitle")}
              />
            </Field>
          </FieldGrid>
        </div>
      </div>

      <div className="mt-3">
        <FieldGrid>
          <Field label="Email" htmlFor="email" error={errors.email?.message}>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              {...register("email")}
            />
          </Field>
          <Field label="Phone" htmlFor="phone" error={errors.phone?.message}>
            <Input id="phone" placeholder="+1 555 123 4567" {...register("phone")} />
          </Field>
          <Field
            label="Location"
            htmlFor="location"
            error={errors.location?.message}
          >
            <Input
              id="location"
              placeholder="San Francisco, CA"
              {...register("location")}
            />
          </Field>
          <Field
            label="Website"
            htmlFor="website"
            error={errors.website?.message}
          >
            <Input
              id="website"
              placeholder="yoursite.com"
              {...register("website")}
            />
          </Field>
          <Field
            label="LinkedIn"
            htmlFor="linkedin"
            error={errors.linkedin?.message}
          >
            <Input
              id="linkedin"
              placeholder="linkedin.com/in/yourprofile"
              {...register("linkedin")}
            />
          </Field>
          <Field label="GitHub" htmlFor="github" error={errors.github?.message}>
            <Input
              id="github"
              placeholder="github.com/yourusername"
              {...register("github")}
            />
          </Field>
        </FieldGrid>
      </div>

      <div className="mt-3">
        <Field
          label="Professional summary"
          htmlFor="summary"
          hint="A short pitch that recruiters see first."
          error={errors.summary?.message}
        >
          <Textarea
            id="summary"
            placeholder="Frontend engineer with 7+ years of experience..."
            rows={4}
            {...register("summary")}
          />
        </Field>
      </div>
    </>
  );
}

interface PhotoUploaderProps {
  photo: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onClear: () => void;
}

function PhotoUploader({ photo, onChange, onClear }: PhotoUploaderProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative h-20 w-20 overflow-hidden rounded-full border border-zinc-200 bg-zinc-50">
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={photo}
            alt="Profile"
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-zinc-300">
            <User className="h-7 w-7" aria-hidden />
          </div>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={onChange}
      />
      <div className="flex gap-1">
        <Button
          size="sm"
          variant="secondary"
          onClick={() => inputRef.current?.click()}
        >
          <Upload className="h-3.5 w-3.5" />
          Upload
        </Button>
        {photo ? (
          <Button size="icon" variant="ghost" onClick={onClear} aria-label="Remove photo">
            <X className="h-4 w-4" />
          </Button>
        ) : null}
      </div>
    </div>
  );
}
