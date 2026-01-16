import { defineCollection } from "astro:content";
import { z } from "zod";

// Episode schema
const episodeSchema = z.object({
  title: z.string(),
  start: z.string().regex(/^\d{2}:\d{2}$/, {
    message: "Invalid time format. Expected HH:mm.",
  }),
  end: z.string().regex(/^\d{2}:\d{2}$/, {
    message: "Invalid time format. Expected HH:mm.",
  }),
  authors: z.string().optional(),
  image: z.string().optional(),
  description: z.string().optional(),
});

// Schedule collection schema
const scheduleCollection = defineCollection({
  schema: z.object({
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, {
      message: "Invalid date format. Expected YYYY-MM-DD.",
    }),
    episodes: z.array(episodeSchema).default([]),
  }),
});

export const collections = {
  schedule: scheduleCollection,
};