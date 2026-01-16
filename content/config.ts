import { defineCollection, z } from "astro:content";

const episodeSchema = z.object({
  title: z.string(),
  start: z.string().regex(/^\d{2}:\d{2}$/),
  end: z.string().regex(/^\d{2}:\d{2}$/),
  authors: z.string().optional(),
  image: z.string().optional(),
  description: z.string().optional(),
});

const schedule = defineCollection({
  type: "data",
  schema: z.object({
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    episodes: z.array(episodeSchema).default([]),
  }),
});

export const collections = {
  schedule,
};