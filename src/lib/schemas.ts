import { z } from "zod";

export const linkedinUrlSchema = z.object({
  url: z
    .string()
    .url("Invalid URL format")
    .refine(
      (val) => val.includes("linkedin.com/in/"),
      "Must be a valid LinkedIn profile URL",
    ),
});

export const personaResponseSchema = z.object({
  persona: z.object({
    name: z.string(),
    role: z.string(),
    seniority: z.string(),
    industry: z.string(),
    tone: z.string(),
    style_hint: z.string(),
    interests: z.array(z.string()),
  }),
  outputs: z.object({
    EMAIL: z.string(),
    LINKEDIN: z.string(),
    WHATSAPP: z.string(),
    INSTAGRAM: z.string(),
  }),
});

export type LinkedInUrlForm = z.infer<typeof linkedinUrlSchema>;
