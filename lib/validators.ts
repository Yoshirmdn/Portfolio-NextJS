import { z } from "zod";

export const workSchema = z.object({
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/, "Slug: huruf kecil, angka, dan strip"),
  title: z.string().min(1),
  category: z.string(),
  year: z.string(),
  client: z.string(),
  role: z.string(),
  cover: z.string(),
  summary: z.string(),
  tags: z.array(z.string()),
  story: z.array(z.object({ heading: z.string(), body: z.string() })),
  order: z.number().int(),
});

export const experimentSchema = z.object({
  title: z.string().min(1),
  year: z.string(),
  tool: z.string(),
  cover: z.string(),
  order: z.number().int(),
});

export const profileSchema = z.object({
  name: z.string().min(1),
  role: z.string(),
  tagline: z.string(),
  location: z.string(),
  coords: z.string(),
  timezone: z.string(),
  email: z.string(),
  reel: z.string(),
  statement: z.string(),
  bio: z.array(z.string()),
  services: z.array(z.string()),
  keywords: z.array(z.string()),
  socials: z.array(z.object({ label: z.string(), url: z.string() })),
});
