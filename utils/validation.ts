import { z } from "zod";

const optionalEmail = z
  .string()
  .max(200)
  .refine(
    (val) => val === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val),
    { message: "Please enter a valid email address" }
  );

export const personalInfoSchema = z.object({
  fullName: z.string().max(120),
  jobTitle: z.string().max(120),
  email: optionalEmail,
  phone: z.string().max(40),
  location: z.string().max(120),
  website: z.string().max(200),
  linkedin: z.string().max(200),
  github: z.string().max(200),
  photo: z.string(),
  summary: z.string().max(2000),
});

export type PersonalInfoSchema = z.infer<typeof personalInfoSchema>;
