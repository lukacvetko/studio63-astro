import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

// Episode schema
const episodeSchema = z.object({
  title: z.string(),
  start: z.string().regex(/^\d{2}:\d{2}$/, {
    error: "Invalid time format. Expected HH:mm.",
  }),
  end: z.string().regex(/^\d{2}:\d{2}$/, {
    error: "Invalid time format. Expected HH:mm.",
  }),
  authors: z.string().optional(),
  image: z.string().optional(),
  description: z.string().optional(),
});

// Schedule collection schema
const scheduleCollection = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/schedule" }),
  schema: z.object({
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, {
      error: "Invalid date format. Expected YYYY-MM-DD.",
    }),
    episodes: z.array(episodeSchema).default([]),
  }),
});

export const collections = {
  schedule: scheduleCollection,
};