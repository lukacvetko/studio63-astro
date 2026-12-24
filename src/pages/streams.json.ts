import type { APIRoute } from "astro";
import { getEnabledStreams } from "@scripts/streams";

// Dugme "Ponovo učitaj" odavde čita listu streamova bez ponovnog učitavanja stranice
export const GET: APIRoute = async () => Response.json(await getEnabledStreams());
