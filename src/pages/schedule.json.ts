import type { APIRoute } from "astro";
import { getSchedule } from "@scripts/schedule";

export const GET: APIRoute = async () =>
  Response.json(
    (await getSchedule()).map(({ date, episodes }) => ({
      date,
      episodes: episodes.map(({ title, authors, description, startIso, endIso }) => ({
        title,
        authors,
        description,
        start: startIso,
        end: endIso,
      })),
    }))
  );
